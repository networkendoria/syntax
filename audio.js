// SYNTAX — ses efektleri ve arka plan müziği (harici ses dosyası gerekmez).

let sesAcik = false;
let muzikAcik = false;
let audioContext = null;
let muzikOscillatorlari = [];
let muzikKazanci = null;
let muzikZamanlayici = null;
let muzikNotaIndex = 0;

function sesMotorunuHazirla() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    toastGoster("Bu tarayıcı ses efektlerini desteklemiyor.");
    return null;
  }

  if (!audioContext) {
    audioContext = new AudioContextClass();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume().catch(() => {
      toastGoster("Ses için tarayıcı izin vermedi. Düğmeye tekrar dokun.");
    });
  }

  return audioContext;
}

// Küçük, kısa sesler üretir. Harici ses dosyası gerekmez.
function efektCal(tur) {
  if (!sesAcik) return;

  const ctx = sesMotorunuHazirla();
  if (!ctx) return;

  const ayarlar = {
    secim: [520, 0.07, "sine"],
    dogru: [740, 0.16, "sine"],
    yanlis: [210, 0.18, "triangle"],
    tamam: [880, 0.24, "sine"]
  };

  const [frekans, sure, dalga] = ayarlar[tur] || ayarlar.secim;
  const osilator = ctx.createOscillator();
  const kazanc = ctx.createGain();

  osilator.type = dalga;
  osilator.frequency.setValueAtTime(frekans, ctx.currentTime);
  if (tur === "dogru" || tur === "tamam") {
    osilator.frequency.exponentialRampToValueAtTime(frekans * 1.35, ctx.currentTime + sure);
  }

  kazanc.gain.setValueAtTime(0.0001, ctx.currentTime);
  kazanc.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.015);
  kazanc.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + sure);

  osilator.connect(kazanc);
  kazanc.connect(ctx.destination);
  osilator.start();
  osilator.stop(ctx.currentTime + sure + 0.02);
}

function muzikBaslat() {
  const ctx = sesMotorunuHazirla();
  if (!ctx || muzikOscillatorlari.length) return;

  muzikKazanci = ctx.createGain();
  muzikKazanci.gain.value = Number(document.getElementById("musicVolume").value) / 100;
  muzikKazanci.connect(ctx.destination);

  // Sakin, düşük sesli arka plan akorları.
  [110, 164.81, 220].forEach((frekans, index) => {
    const osilator = ctx.createOscillator();
    const katman = ctx.createGain();
    osilator.type = index === 1 ? "triangle" : "sine";
    osilator.frequency.value = frekans;
    katman.gain.value = index === 0 ? 0.42 : 0.2;
    osilator.connect(katman);
    katman.connect(muzikKazanci);
    osilator.start();
    muzikOscillatorlari.push(osilator);
  });

  // Arka planda yavaşça tekrarlanan hafif nota dizisi.
  const notalar = [392, 493.88, 587.33, 493.88, 440, 523.25, 659.25, 523.25];
  muzikZamanlayici = setInterval(() => {
    if (!muzikKazanci) return;

    const nota = ctx.createOscillator();
    const notaKazanci = ctx.createGain();
    nota.type = "sine";
    nota.frequency.value = notalar[muzikNotaIndex % notalar.length];
    muzikNotaIndex += 1;

    notaKazanci.gain.setValueAtTime(0.0001, ctx.currentTime);
    notaKazanci.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.04);
    notaKazanci.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.48);

    nota.connect(notaKazanci);
    notaKazanci.connect(muzikKazanci);
    nota.start();
    nota.stop(ctx.currentTime + 0.5);
  }, 620);
}

function muzikDurdur() {
  if (muzikZamanlayici) {
    clearInterval(muzikZamanlayici);
    muzikZamanlayici = null;
  }

  muzikOscillatorlari.forEach((osilator) => {
    try { osilator.stop(); } catch (hata) {}
  });
  muzikOscillatorlari = [];
  if (muzikKazanci) {
    muzikKazanci.disconnect();
    muzikKazanci = null;
  }
}

function sesKontrolleriniKur() {
  const sesButonu = document.getElementById("soundToggle");
  const muzikButonu = document.getElementById("musicToggle");
  const sesSeviyesi = document.getElementById("musicVolume");

  sesButonu.addEventListener("click", () => {
    sesAcik = !sesAcik;
    sesButonu.classList.toggle("active", sesAcik);
    sesButonu.setAttribute("aria-pressed", String(sesAcik));
    sesButonu.textContent = sesAcik ? "Ses açık" : "Ses kapalı";
    if (sesAcik) {
      sesMotorunuHazirla();
      efektCal("tamam");
      toastGoster("Ses efektleri açıldı.");
    } else {
      toastGoster("Ses efektleri kapatıldı.");
    }
  });

  muzikButonu.addEventListener("click", () => {
    muzikAcik = !muzikAcik;
    muzikButonu.classList.toggle("active", muzikAcik);
    muzikButonu.setAttribute("aria-pressed", String(muzikAcik));
    muzikButonu.textContent = muzikAcik ? "Müzik açık" : "Müzik kapalı";

    if (muzikAcik) {
      muzikBaslat();
      toastGoster("Fon müziği açıldı.");
    } else {
      muzikDurdur();
      toastGoster("Fon müziği kapatıldı.");
    }
  });

  sesSeviyesi.addEventListener("input", () => {
    if (muzikKazanci) {
      muzikKazanci.gain.value = Number(sesSeviyesi.value) / 100;
    }
  });
}
