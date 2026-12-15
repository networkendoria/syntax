// SYNTAX - küçük adımlarla yazılım öğrenme platformu

const dersler = [
  {
    baslik: "Python ile tanış",
    sure: "3 dakika",
    aciklama: "Python, okunması kolay ve birçok alanda kullanılan bir programlama dilidir.",
    konu: "Python kodları genellikle soldan sağa okunur. Bir programı çalıştırdığında bilgisayar yazdığın komutları sırayla yerine getirir.",
    ornek: 'print("Merhaba Dünya")',
    soruKod: 'print("Merhaba Dünya")',
    soru: "Python'da ekrana yazı yazdırmak için hangi komut kullanılır?",
    secenekler: ["show('Merhaba')", 'print("Merhaba")', "write('Merhaba')"],
    dogru: 1,
    aciklamaCevap: "print() komutu, verdiğin değeri ekrana yazdırır."
  },
  {
    baslik: "Print komutu",
    sure: "4 dakika",
    aciklama: "print() komutuyla metinleri ve değerleri ekrana yazdırabilirsin.",
    konu: 'Metin yazdırırken tırnak işareti kullanılır. Örneğin print("Selam") komutu ekrana Selam yazar. Parantezler de komutun bir parçasıdır.',
    ornek: 'print("Bugün kod yazıyorum!")',
    soruKod: 'print("Python")',
    soru: 'Aşağıdaki kod ekrana ne yazdırır? print("Python")',
    secenekler: ["JavaScript", "Python", "Ekrana hiçbir şey yazmaz"],
    dogru: 1,
    aciklamaCevap: "print() parantezinin içindeki metin ekrana yazdırılır."
  },
  {
    baslik: "Değişkenler",
    sure: "5 dakika",
    aciklama: "Değişkenler, bilgileri daha sonra kullanabilmek için saklamanı sağlar.",
    konu: 'Bir değişkene isim verip değer atayabilirsin. Örneğin isim = "Ada" yazarsan isim değişkeninde Ada metni saklanır. Değişken adları anlaşılır olmalıdır.',
    ornek: 'isim = "Ada"\nprint(isim)',
    soruKod: "isim = \"Ece\"\nprint(isim)",
    soru: 'isim = "Ece" kodundan sonra print(isim) ne yazdırır?',
    secenekler: ["isim", "Ece", "print(isim)"],
    dogru: 1,
    aciklamaCevap: "isim değişkeninin içinde Ece metni saklanır. print(isim) bu değeri gösterir."
  },
  {
    baslik: "Sayılar ve işlemler",
    sure: "4 dakika",
    aciklama: "Python ile sayılar üzerinde matematiksel işlemler yapabilirsin.",
    konu: "Toplama için +, çıkarma için -, çarpma için * ve bölme için / kullanılır. İşlem sonucunu bir değişkende de saklayabilirsin.",
    ornek: "toplam = 8 + 4\nprint(toplam)",
    soruKod: "print(6 + 3)",
    soru: "print(6 + 3) komutu hangi sonucu verir?",
    secenekler: ["63", "9", "18"],
    dogru: 1,
    aciklamaCevap: "6 ile 3 toplanır ve sonuç 9 olur."
  },
  {
    baslik: "Metinleri birleştirme",
    sure: "4 dakika",
    aciklama: "Metinleri + işaretiyle birleştirerek yeni bir metin oluşturabilirsin.",
    konu: 'İki metni birleştirmek için + kullanılır. Boşluk da bir karakterdir. "Merhaba " metninin sonunda boşluk olduğu için sonraki kelime bitişik görünmez.',
    ornek: 'ad = "Ada"\nprint("Merhaba " + ad)',
    soruKod: "print(\"Kod\" + \"lama\")",
    soru: '"Kod" + "lama" ifadesinin sonucu nedir?',
    secenekler: ["Kod lama", "Kodlama", "Kod + lama"],
    dogru: 1,
    aciklamaCevap: 'İki metin araya boşluk eklenmeden birleştirilir: "Kodlama".'
  },
  {
    baslik: "Kullanıcıdan bilgi alma",
    sure: "5 dakika",
    aciklama: "input() komutu, program çalışırken kullanıcıdan bilgi almanı sağlar.",
    konu: "input() komutu ekranda bir soru gösterebilir ve kullanıcının yazdığı metni alır. Gelen cevabı bir değişkende saklayabilirsin.",
    ornek: 'isim = input("Adın ne? ")\nprint(isim)',
    soruKod: "isim = input(\"Adın ne? \")\nprint(isim)",
    soru: "Kullanıcıdan klavyeyle bilgi almak için hangi komut kullanılır?",
    secenekler: ["input()", "print()", "answer()"],
    dogru: 0,
    aciklamaCevap: "input() kullanıcıdan bir giriş alır ve bu değeri geri döndürür."
  },
  {
    baslik: "Koşullar",
    sure: "5 dakika",
    aciklama: "if ve else komutları, bir koşula göre farklı kodlar çalıştırmanı sağlar.",
    konu: "if bir koşulu kontrol eder. Koşul doğruysa altındaki girintili kod çalışır. İstersen koşul doğru değilken çalışacak kodu else ile yazabilirsin.",
    ornek: 'yas = 18\nif yas >= 18:\n    print("Yetişkin")\nelse:\n    print("Genç")',
    soruKod: "yas = 16\nif yas >= 18:\n    print(\"Yetişkin\")\nelse:\n    print(\"Genç\")",
    soru: "Python'da koşul kontrolü için hangi kelime kullanılır?",
    secenekler: ["when", "if", "check"],
    dogru: 1,
    aciklamaCevap: "if, verilen koşulun doğru olup olmadığını kontrol eder."
  },
  {
    baslik: "İlk mini projen",
    sure: "5 dakika",
    aciklama: "Şimdi öğrendiklerini bir araya getirerek küçük bir programı tamamlayalım.",
    konu: "Bir programda değişkenleri, print() komutunu ve metinleri birlikte kullanabilirsin. Kodunu küçük parçalara ayırmak hata bulmayı kolaylaştırır.",
    ornek: 'oyun = "SYNTAX"\nmesaj = "Hoş geldin " + oyun\nprint(mesaj)',
    soruKod: "oyun = \"SYNTAX\"\nmesaj = \"Hoş geldin \" + oyun\nprint(mesaj)",
    soru: "Bir değişkenin içindeki mesajı ekrana yazdırmak için hangisi doğrudur?",
    secenekler: ["print(mesaj)", "show mesaj", "mesaj = print"],
    dogru: 0,
    aciklamaCevap: "print(mesaj), mesaj değişkeninde saklanan değeri ekrana yazdırır. İlk Python bölümünü tamamladın!"
  }
];

function varsayilanDurumOlustur() {
  return { xp: 0, tamamlananlar: [], cozulenSorular: [], sonAktivite: "", seri: 0 };
}

let durum = yukleDurum();
let aktifDers = 0;
let secilenCevap = null;
let cevapKontrolEdildi = false;
let yanlisSayisi = 0;
let toastZamanlayici;
let sesAcik = false;
let muzikAcik = false;
let audioContext = null;
let muzikOscillatorlari = [];
let muzikKazanci = null;
let muzikZamanlayici = null;
let muzikNotaIndex = 0;
let pyodide = null;
let aktifOkulDersi = 0;

// Daha önce kaydedilmiş ilerlemeyi yükle.
function yukleDurum() {
  const temiz = varsayilanDurumOlustur();
  try {
    const kayit = JSON.parse(localStorage.getItem("syntax-progress"));
    if (kayit && typeof kayit === "object") {
      Object.assign(temiz, kayit);
    }
  } catch (hata) {
    // Kayıt okunamazsa sıfırdan başla.
  }
  if (!Array.isArray(temiz.tamamlananlar)) temiz.tamamlananlar = [];
  if (!Array.isArray(temiz.cozulenSorular)) temiz.cozulenSorular = [];
  temiz.xp = Number(temiz.xp) || 0;
  temiz.seri = Number(temiz.seri) || 0;
  if (typeof temiz.sonAktivite !== "string") temiz.sonAktivite = "";
  return temiz;
}

// İlerleme değiştiğinde tarayıcıya kaydet.
function kaydetDurum() {
  try {
    localStorage.setItem("syntax-progress", JSON.stringify(durum));
  } catch (hata) {
    // Gizli sekme veya dolu depolama: uygulama kayıt olmadan çalışmaya devam eder.
  }
}

function bugun() {
  const tarih = new Date();
  const yil = tarih.getFullYear();
  const ay = String(tarih.getMonth() + 1).padStart(2, "0");
  const gun = String(tarih.getDate()).padStart(2, "0");
  return yil + "-" + ay + "-" + gun;
}

function gunFarki(eskiTarih, yeniTarih) {
  const ilk = new Date(eskiTarih + "T00:00:00");
  const ikinci = new Date(yeniTarih + "T00:00:00");
  return Math.round((ikinci - ilk) / 86400000);
}

// Günlük seriyi, kullanıcı bir ders tamamladığında güncelle.
function aktiviteyiKaydet() {
  const bugunTarih = bugun();

  if (durum.sonAktivite !== bugunTarih) {
    if (durum.sonAktivite && gunFarki(durum.sonAktivite, bugunTarih) === 1) {
      durum.seri += 1;
    } else {
      durum.seri = 1;
    }

    durum.sonAktivite = bugunTarih;
  }
}

// Dün veya bugün çalışıldıysa seri geçerlidir; daha eskiyse sıfırlanmış görünür.
function gecerliSeri() {
  if (!durum.sonAktivite) return 0;
  return gunFarki(durum.sonAktivite, bugun()) <= 1 ? durum.seri : 0;
}

// Her soru için XP yalnızca bir kez verilir (tekrar çözerek XP kasılamaz).
function soruOduluVer(anahtar, xp) {
  if (durum.cozulenSorular.includes(anahtar)) return false;
  durum.cozulenSorular.push(anahtar);
  durum.xp += xp;
  aktiviteyiKaydet();
  kaydetDurum();
  arayuzuGuncelle();
  return true;
}

function tamamlandiMi(index) {
  return durum.tamamlananlar.includes(index);
}

function ilerlemeYuzdesi() {
  return Math.round((durum.tamamlananlar.length / dersler.length) * 100);
}

function toastGoster(mesaj) {
  const toast = document.getElementById("toast");
  toast.textContent = mesaj;
  toast.classList.add("show");
  clearTimeout(toastZamanlayici);
  toastZamanlayici = setTimeout(() => toast.classList.remove("show"), 2400);
}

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
    sesButonu.textContent = sesAcik ? "♫ Ses açık" : "♫ Ses kapalı";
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
    muzikButonu.textContent = muzikAcik ? "♪ Müzik açık" : "♪ Müzik kapalı";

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

function sayfaAc(sayfa) {
  document.querySelectorAll(".page").forEach((alan) => alan.classList.remove("active"));
  const hedef = document.getElementById(sayfa + "Page");

  if (hedef) {
    hedef.classList.add("active");
  }

  document.querySelectorAll(".nav-link").forEach((buton) => {
    buton.classList.toggle("active", buton.dataset.page === sayfa);
  });

  const isimler = {
    home: "Genel Bakış",
    learn: "Öğrenme Yolu",
    lesson: "Ders",
    practice: "Pratik Alanı",
    study: "Serbest Çalış",
    school: "Okul Derslerim",
    achievements: "Başarılar"
  };

  document.getElementById("pageName").textContent = isimler[sayfa] || "SYNTAX";
  document.getElementById("sidebar").classList.remove("open");
  if (sayfa === "school") okulDersleriniCiz();
  if (sayfa === "practice") pythonEditoriniKur();
  if (sayfa === "study" && !document.getElementById("studySubject")) calismaArayuzunuKur();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function arayuzuGuncelle() {
  const tamamlanan = durum.tamamlananlar.length;
  const yuzde = ilerlemeYuzdesi();

  document.getElementById("xpCount").textContent = durum.xp + " XP";
  document.getElementById("streakCount").textContent = gecerliSeri();
  document.getElementById("statXp").innerHTML = durum.xp + " <small>XP</small>";
  document.getElementById("statLessons").innerHTML = tamamlanan + " <small>/ " + dersler.length + "</small>";
  document.getElementById("statStreak").innerHTML = gecerliSeri() + " <small>gün</small>";
  document.getElementById("courseProgress").style.width = yuzde + "%";
  document.getElementById("courseProgressText").textContent = tamamlanan + " / " + dersler.length + " ders tamamlandı";
  const bugunCalisildi = durum.sonAktivite === bugun();
  document.getElementById("goalProgress").style.width = (bugunCalisildi ? 100 : 0) + "%";
  document.getElementById("goalText").textContent = (bugunCalisildi ? 1 : 0) + " / 1";
  const toplamDakika = dersler.reduce((toplam, ders) => toplam + (parseInt(ders.sure, 10) || 0), 0);
  const yolBilgisi = document.getElementById("pathMeta");
  if (yolBilgisi) yolBilgisi.textContent = "Başlangıç · " + dersler.length + " ders · Yaklaşık " + toplamDakika + " dakika";
  document.getElementById("achievementXp").textContent = durum.xp + " XP";
  document.getElementById("todayDate").textContent = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long" }).format(new Date()).toLocaleUpperCase("tr-TR");

  rozetleriGuncelle();
}

function ogrenmeYolunuCiz() {
  const alan = document.getElementById("lessonPath");
  alan.innerHTML = "";

  dersler.forEach((ders, index) => {
    const tamam = tamamlandiMi(index);
    const kilitli = index > 0 && !tamamlandiMi(index - 1);
    const siradaki = !kilitli && !tamam;

    const buton = document.createElement("button");
    buton.className = "path-lesson" + (tamam ? " done" : "") + (siradaki ? " current" : "");
    buton.disabled = kilitli;
    buton.innerHTML = `
      <span class="path-node"></span>
      <span class="lesson-number">${tamam ? "✓" : String(index + 1).padStart(2, "0")}</span>
      <span class="path-lesson-copy">
        <strong>${ders.baslik}</strong>
        <small>Python temelleri · ${ders.sure}</small>
      </span>
      <span class="path-status">${tamam ? "Tamamlandı" : kilitli ? "Kilitli" : "Başla →"}</span>
    `;

    buton.addEventListener("click", () => dersAc(index));
    alan.appendChild(buton);
  });
}

function dersAc(index) {
  if (index > 0 && !tamamlandiMi(index - 1)) {
    toastGoster("Önce önceki dersi tamamla.");
    return;
  }

  aktifDers = index;
  secilenCevap = null;
  cevapKontrolEdildi = false;
  yanlisSayisi = 0;

  const ders = dersler[index];
  document.getElementById("lessonCounter").textContent = "DERS " + String(index + 1).padStart(2, "0") + " / " + String(dersler.length).padStart(2, "0");
  document.getElementById("lessonProgressBar").style.width = ((index / dersler.length) * 100) + "%";
  document.getElementById("lessonCategory").textContent = "PYTHON TEMELLERİ · " + ders.sure.toLocaleUpperCase("tr-TR");
  document.getElementById("lessonTitle").textContent = ders.baslik;
  document.getElementById("lessonDescription").textContent = ders.aciklama;

  const aciklama = document.getElementById("lessonExplanation");
  aciklama.textContent = ders.konu;

  const kod = document.createElement("pre");
  kod.textContent = ders.ornek;
  aciklama.appendChild(kod);

  document.getElementById("questionText").textContent = ders.soru;
  document.getElementById("questionCode").textContent = ders.soruKod || ders.ornek;
  document.getElementById("answerFeedback").textContent = "";
  document.getElementById("answerFeedback").className = "answer-feedback";
  document.getElementById("checkAnswer").classList.remove("hidden");
  document.getElementById("nextLesson").classList.add("hidden");

  const secenekAlan = document.getElementById("questionOptions");
  secenekAlan.innerHTML = "";

  ders.secenekler.forEach((secenek, indexSecenek) => {
    const secenekButonu = document.createElement("button");
    secenekButonu.className = "answer-option";
    secenekButonu.textContent = String.fromCharCode(65 + indexSecenek) + "   " + secenek;
    secenekButonu.addEventListener("click", () => {
      if (cevapKontrolEdildi || secenekButonu.classList.contains("wrong")) return;
      secilenCevap = indexSecenek;
      efektCal("secim");
      secenekAlan.querySelectorAll("button").forEach((b) => b.classList.remove("selected"));
      secenekButonu.classList.add("selected");
    });
    secenekAlan.appendChild(secenekButonu);
  });

  sayfaAc("lesson");
}

function cevabiKontrolEt() {
  if (cevapKontrolEdildi) return;

  if (secilenCevap === null) {
    toastGoster("Önce bir cevap seç.");
    return;
  }

  const ders = dersler[aktifDers];
  const secenekler = document.querySelectorAll("#questionOptions .answer-option");
  const geriBildirim = document.getElementById("answerFeedback");
  const dogruMu = secilenCevap === ders.dogru;
  efektCal(dogruMu ? "dogru" : "yanlis");

  if (!dogruMu) {
    // Yanlış cevapta doğru seçeneği gösterme: kullanıcı tekrar denesin.
    yanlisSayisi += 1;
    secenekler[secilenCevap].classList.remove("selected");
    secenekler[secilenCevap].classList.add("wrong");
    secilenCevap = null;
    geriBildirim.textContent = yanlisSayisi >= 2
      ? "Bu cevap doğru değil. İpucu: " + ders.aciklamaCevap
      : "Bu cevap doğru değil. Tekrar dene.";
    geriBildirim.className = "answer-feedback bad";
    return;
  }

  cevapKontrolEdildi = true;
  secenekler[ders.dogru].classList.remove("selected");
  secenekler[ders.dogru].classList.add("correct");
  geriBildirim.textContent = "Harika! " + ders.aciklamaCevap;
  geriBildirim.className = "answer-feedback good";

  if (!tamamlandiMi(aktifDers)) {
    durum.tamamlananlar.push(aktifDers);
    durum.xp += 20;
    efektCal("tamam");
    aktiviteyiKaydet();
    kaydetDurum();
    arayuzuGuncelle();
    ogrenmeYolunuCiz();
  }

  document.getElementById("checkAnswer").classList.add("hidden");
  document.getElementById("nextLesson").classList.remove("hidden");
  document.getElementById("nextLesson").textContent = aktifDers === dersler.length - 1 ? "Öğrenme yolunu bitir ✓" : "Sonraki derse geç →";
}

function sonrakiDerseGit() {
  if (aktifDers < dersler.length - 1) {
    if (!tamamlandiMi(aktifDers)) {
      toastGoster("Devam etmek için doğru cevabı bul.");
      return;
    }
    dersAc(aktifDers + 1);
  } else {
    if (tamamlandiMi(aktifDers)) {
      sayfaAc("achievements");
      toastGoster("Python başlangıç bölümünü tamamladın!");
    } else {
      toastGoster("Önce bu dersin sorusunu tamamla.");
    }
  }
}

function rozetleriGuncelle() {
  const rozetler = [
    { simge: "✦", ad: "İlk adım", bilgi: "İlk dersini tamamla", kosul: durum.tamamlananlar.length >= 1 },
    { simge: "⌘", ad: "Kod yolcusu", bilgi: "3 dersi tamamla", kosul: durum.tamamlananlar.length >= 3 },
    { simge: "⚡", ad: "İstikrarlı", bilgi: "5 dersi tamamla", kosul: durum.tamamlananlar.length >= 5 },
    { simge: "♨", ad: "Seri başladı", bilgi: "Bir öğrenme serisi başlat", kosul: durum.seri >= 1 },
    { simge: "◇", ad: "Python temelleri", bilgi: dersler.length + " dersi tamamla", kosul: durum.tamamlananlar.length >= dersler.length },
    { simge: "★", ad: "Deneyim sahibi", bilgi: "100 XP kazan", kosul: durum.xp >= 100 }
  ];

  const alan = document.getElementById("badgeGrid");
  alan.innerHTML = "";

  rozetler.forEach((rozet) => {
    const kart = document.createElement("div");
    kart.className = "achievement-badge" + (rozet.kosul ? " unlocked" : "");
    kart.innerHTML = `
      <span class="badge-symbol">${rozet.kosul ? rozet.simge : "◇"}</span>
      <span><strong>${rozet.ad}</strong><small>${rozet.kosul ? "Kazanıldı" : rozet.bilgi}</small></span>
    `;
    alan.appendChild(kart);
  });
}

// Menüdeki butonları sayfalara bağla.
document.querySelectorAll("[data-page]").forEach((buton) => {
  buton.addEventListener("click", () => sayfaAc(buton.dataset.page));
});

document.querySelectorAll("[data-go]").forEach((buton) => {
  buton.addEventListener("click", () => {
    sayfaAc(buton.dataset.go);
    if (buton.dataset.go === "learn") ogrenmeYolunuCiz();
  });
});

document.getElementById("menuButton").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

document.getElementById("profileButton").addEventListener("click", () => {
  toastGoster("İlerleme bilgilerin bu tarayıcıda saklanır.");
});

document.getElementById("checkAnswer").addEventListener("click", cevabiKontrolEt);
document.getElementById("nextLesson").addEventListener("click", sonrakiDerseGit);
document.getElementById("runCode").addEventListener("click", () => { pythonKodunuCalistir(); efektCal("secim"); });

document.getElementById("resetCode").addEventListener("click", () => {
  const starter = '# İlk Python programın\nisim = "Dünya"\nprint("Merhaba, " + isim)';
  if (pythonEditor) pythonEditor.setValue(starter);
  else document.getElementById("codeEditor").value = starter;
  efektCal("secim");
});
document.getElementById("clearConsole").addEventListener("click", konsoluTemizle);
document.getElementById("sendConsoleInput").addEventListener("click", konsolGirdisiGonder);
document.getElementById("consoleInput").addEventListener("keydown", event => {
  if (event.key === "Enter") konsolGirdisiGonder();
});

document.getElementById("studyReview").addEventListener("click", konuTekrariBaslat);
document.getElementById("studyQuiz").addEventListener("click", karisikTestBaslat);

// İlk açılışta sayfayı ve kayıtlı ilerlemeyi hazırla.
sesKontrolleriniKur();
calismaArayuzunuKur();
arayuzuGuncelle();
ogrenmeYolunuCiz();

let pythonEditor = null;
let pythonStdout = "";
let pythonInputQueue = [];
let pythonInputWaiter = null;
let pythonRunCount = 0;
let pythonCalisiyor = false;

// Pyodide içinde kullanıcı kodunu çalıştıran Python tarafı.
// Üst düzey input() çağrıları konsol kutusunu bekler; fonksiyon içindekiler tarayıcı penceresini (prompt) kullanır.
const PYTHON_CALISTIRICI = `
import ast, builtins
from js import prompt as _js_prompt
from syntax_console import read_line

async def _syntax_input(istem=''):
    return await read_line(str(istem))

def _fallback_input(istem=''):
    cevap = _js_prompt(str(istem))
    return '' if cevap is None else str(cevap)

builtins.input = _fallback_input

class _InputAwaiter(ast.NodeTransformer):
    def _atla(self, node):
        return node
    visit_FunctionDef = _atla
    visit_AsyncFunctionDef = _atla
    visit_Lambda = _atla
    visit_ClassDef = _atla
    visit_ListComp = _atla
    visit_SetComp = _atla
    visit_DictComp = _atla
    visit_GeneratorExp = _atla
    def visit_Call(self, node):
        self.generic_visit(node)
        if isinstance(node.func, ast.Name) and node.func.id == 'input':
            return ast.copy_location(ast.Await(ast.Call(ast.Name('_syntax_input', ast.Load()), node.args, node.keywords)), node)
        return node

async def _syntax_run(source):
    tree = _InputAwaiter().visit(ast.parse(source, filename='<main.py>'))
    ast.fix_missing_locations(tree)
    compiled = compile(tree, '<main.py>', 'exec', flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
    ortam = {'__name__': '__main__', '_syntax_input': _syntax_input}
    sonuc = eval(compiled, ortam)
    if sonuc is not None:
        await sonuc
`;

function editordenKoduAl() {
  return pythonEditor ? pythonEditor.getValue() : document.getElementById("codeEditor").value;
}
function konsolaYaz(metin, tur = "normal") {
  const alan = document.getElementById("codeOutput");
  const welcome = alan.querySelector(".console-welcome");
  if (welcome) welcome.remove();
  const satir = document.createElement("div");
  satir.className = "console-line " + tur;
  satir.textContent = metin;
  alan.appendChild(satir);
  alan.scrollTop = alan.scrollHeight;
}
function konsoluTemizle() {
  document.getElementById("codeOutput").innerHTML = '<div class="console-welcome">Konsol temizlendi. Yeni kodunu çalıştırabilirsin.</div>';
}
function konsolGirdisiBekle(istem) {
  if (istem) konsolaYaz(String(istem), "prompt");
  const kutu = document.getElementById("consoleInput");
  if (kutu) kutu.focus();
  if (pythonInputQueue.length) return Promise.resolve(pythonInputQueue.shift());
  return new Promise(resolve => { pythonInputWaiter = resolve; });
}
function konsolGirdisiGonder() {
  const input = document.getElementById("consoleInput");
  if (!pythonCalisiyor) {
    toastGoster("Program çalışmıyor. Önce kodu çalıştır.");
    return;
  }
  const value = input.value;
  input.value = "";
  if (pythonInputWaiter) { pythonInputWaiter(value); pythonInputWaiter = null; }
  else pythonInputQueue.push(value);
  konsolaYaz("› " + value, "command");
}
async function pyodideMotorunuYukle() {
  if (pyodide) return pyodide;
  if (window.pyodideLoadPromise) return window.pyodideLoadPromise;
  const status = document.getElementById("pythonStatus");
  const button = document.getElementById("runCode");
  status.textContent = "● Python motoru indiriliyor...";
  button.disabled = true;
  window.pyodideLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js";
    script.onload = async () => {
      try {
        pyodide = await loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/" });
        pyodide.registerJsModule("syntax_console", { read_line: istem => konsolGirdisiBekle(istem) });
        await pyodide.runPythonAsync(PYTHON_CALISTIRICI);
        status.textContent = "● Python 3 hazır";
        status.classList.add("python-ready");
        document.getElementById("consoleState").textContent = "Python 3 hazır";
        button.disabled = false;
        resolve(pyodide);
      } catch (error) {
        window.pyodideLoadPromise = null;
        status.textContent = "● Python yüklenemedi";
        button.disabled = false;
        reject(error);
      }
    };
    script.onerror = () => {
      window.pyodideLoadPromise = null;
      status.textContent = "● İnternet bağlantısı gerekli";
      button.disabled = false;
      reject(new Error("Python motoru indirilemedi. İnternet bağlantısını kontrol et."));
    };
    document.head.appendChild(script);
  });
  return window.pyodideLoadPromise;
}
// Python hata metninden Pyodide'in iç satırlarını ayıklar; yalnızca kullanıcı kodunu gösterir.
function hataMetniniSadelestir(mesaj) {
  const satirlar = String(mesaj).replace(/\s+$/, "").split("\n");
  const ilk = satirlar.findIndex(satir => satir.includes('File "<main.py>"'));
  if (ilk === -1) return satirlar.slice(-3).join("\n");
  return ["Traceback (most recent call last):"].concat(satirlar.slice(ilk)).join("\n");
}
async function pythonKodunuCalistir() {
  if (pythonCalisiyor) {
    toastGoster("Program zaten çalışıyor.");
    return;
  }
  pythonCalisiyor = true;
  const code = editordenKoduAl();
  const button = document.getElementById("runCode");
  button.disabled = true;
  document.getElementById("consoleState").textContent = "Çalışıyor...";
  pythonInputQueue = [];
  pythonInputWaiter = null;
  let ciktiVar = false;
  let kodBasladi = false;
  konsolaYaz(">>> Çalıştırma " + (++pythonRunCount), "command");
  try {
    const runtime = await pyodideMotorunuYukle();
    runtime.setStdout({ batched: text => { ciktiVar = true; konsolaYaz(text, "normal"); } });
    runtime.setStderr({ batched: text => { ciktiVar = true; konsolaYaz(text, "error"); } });
    runtime.globals.set("__syntax_user_code", code);
    kodBasladi = true;
    await runtime.runPythonAsync("await _syntax_run(__syntax_user_code)");
    if (!ciktiVar) konsolaYaz("Program tamamlandı (çıktı üretmedi).", "success");
    konsolaYaz("Process finished with exit code 0", "success");
    document.getElementById("consoleState").textContent = "Hazır";
    efektCal("tamam");
  } catch (error) {
    konsolaYaz(hataMetniniSadelestir(error.message || String(error)), "error");
    if (kodBasladi) konsolaYaz("Process finished with exit code 1", "error");
    document.getElementById("consoleState").textContent = "Hata";
    efektCal("yanlis");
  } finally {
    pythonCalisiyor = false;
    pythonInputWaiter = null;
    button.disabled = false;
  }
}
function pythonEditoriniKur() {
  if (pythonEditor || !window.CodeMirror) return;
  const textarea = document.getElementById("codeEditor");
  pythonEditor = CodeMirror.fromTextArea(textarea, {
    mode: "python", theme: "dracula", lineNumbers: true,
    indentUnit: 4, tabSize: 4, indentWithTabs: false,
    autoCloseBrackets: true, lineWrapping: false,
    extraKeys: { "Ctrl-Enter": pythonKodunuCalistir, "Cmd-Enter": pythonKodunuCalistir }
  });
  pythonEditor.setSize("100%", 390);
  pythonEditor.on("cursorActivity", () => {
    document.getElementById("editorCursor").textContent = "Satır " + (pythonEditor.getCursor().line + 1);
  });
}
function okulDersleriniCiz() {
  const liste = document.getElementById("schoolCourseList");
  if (!liste || !window.SYNTAX_SCHOOL) return;
  liste.innerHTML = "";
  window.SYNTAX_SCHOOL.forEach((ders,i) => {
    const b = document.createElement("button");
    b.className = "school-course-button" + (i===aktifOkulDersi ? " active" : "");
    b.innerHTML = "<strong>"+ders.baslik+"</strong><small>"+ders.ders+" · "+ders.konular.length+" konu</small>";
    b.addEventListener("click",()=>{aktifOkulDersi=i;okulDersleriniCiz();});
    liste.appendChild(b);
  });
  const ders = window.SYNTAX_SCHOOL[aktifOkulDersi];
  const alan = document.getElementById("schoolDetail");
  alan.innerHTML = "<div class='eyebrow'>"+ders.ders.toLocaleUpperCase("tr-TR")+"</div><h2>"+ders.baslik+"</h2><div class='school-meta'>"+ders.seviye+" · "+ders.sure+" · "+ders.konular.length+" konu</div>";
  ders.konular.forEach(k => {
    const section=document.createElement("section");section.className="school-topic";
    const h=document.createElement("h3");h.textContent=k.baslik;
    const p=document.createElement("p");p.textContent=k.icerik;section.append(h,p);
    if(k.kod){const pre=document.createElement("pre");pre.textContent=k.kod;section.appendChild(pre);}
    alan.appendChild(section);
  });
  const kaynak=document.createElement("div");kaynak.className="school-sources";
  kaynak.innerHTML="<strong>PDF KAYNAKLARI</strong><br>"+ders.kaynaklar.map(k=>"• "+k).join("<br>");
  alan.appendChild(kaynak);
  if(ders.sorular && ders.sorular.length){
    const test=document.createElement("section");test.className="school-quiz";test.innerHTML="<div class='eyebrow'>KENDİNİ DENE</div><h3>Konu testi</h3>";
    ders.sorular.forEach((q,i)=>{
      const item=document.createElement("div");item.className="quiz-item";
      const title=document.createElement("p");title.textContent=(i+1)+". "+q.soru;item.appendChild(title);
      if(q.kod){const pre=document.createElement("pre");pre.textContent=q.kod;item.appendChild(pre);}
      const choices=document.createElement("div");choices.className="study-answer";
      const feedback=document.createElement("div");feedback.className="quiz-feedback";
      const anahtar="school-"+ders.id+"-"+i;
      let cozuldu=false;
      q.secenekler.forEach((s,n)=>{const b=document.createElement("button");b.textContent=s;b.addEventListener("click",()=>{
        if(cozuldu||b.classList.contains("wrong"))return;
        if(n===q.dogru){
          cozuldu=true;
          choices.querySelectorAll("button").forEach(x=>{x.disabled=true;});
          b.classList.add("correct");
          const odul=soruOduluVer(anahtar,5);
          feedback.textContent="Doğru. "+q.aciklama+(odul?" +5 XP":"");
          feedback.style.color="#8ce0b2";
          efektCal("dogru");
        }else{
          b.classList.add("wrong");
          b.disabled=true;
          feedback.textContent="Tekrar dene.";
          feedback.style.color="#e9a1a1";
          efektCal("yanlis");
        }
      });choices.appendChild(b);});
      item.append(choices,feedback);test.appendChild(item);
    });
    alan.appendChild(test);
  }
}
let studyIndex = 0;
let studyPool = [];
let studyScore = 0;
let studyAnswered = false;
function calismaArayuzunuKur(mode = "quiz") {
  const panel = document.getElementById("studyPanel");
  if (!panel) return;
  const courses = window.SYNTAX_SCHOOL || [];
  let options = '<option value="all">Tüm konular</option><option value="python">Python temelleri</option>';
  courses.forEach((course, index) => { options += '<option value="school-' + index + '">' + course.baslik + '</option>'; });
  panel.innerHTML = '<div class="study-picker"><label for="studySubject">Çalışma konusu</label><select id="studySubject">' + options + '</select><p>İstediğin kadar soru çöz. Enerji veya günlük soru sınırı yok.</p></div><div class="study-session" id="studySession"><div class="eyebrow">SINIRSIZ ÇALIŞMA</div><h3>Çalışma konunu seç.</h3><p class="muted">Konu tekrarı veya test başlat. İlerlemen bu oturum boyunca takip edilir.</p><button class="primary-button" id="startStudy">Çalışmaya başla →</button></div>';
  document.getElementById("startStudy").addEventListener("click", mode === "review" ? konuTekrariIcerikBaslat : calismayiBaslat);
}
function karistir(dizi) {
  for (let i = dizi.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [dizi[i], dizi[j]] = [dizi[j], dizi[i]];
  }
  return dizi;
}
function tumCalismaSorulari() {
  const pool = [];
  dersler.forEach((d, index) => pool.push({ anahtar:"python-" + index, ders:d.baslik, soru:d.soru, kod:d.soruKod || d.ornek, secenekler:d.secenekler, dogru:d.dogru, aciklama:d.aciklamaCevap, kategori:"python" }));
  (window.SYNTAX_SCHOOL || []).forEach((course, index) => (course.sorular || []).forEach((q, i) => pool.push({ anahtar:"school-" + course.id + "-" + i, ders:course.baslik, soru:q.soru, kod:q.kod || "", secenekler:q.secenekler, dogru:q.dogru, aciklama:q.aciklama, kategori:"school-" + index })));
  return pool;
}
function calismayiBaslat() {
  const selected = document.getElementById("studySubject").value;
  studyPool = karistir(tumCalismaSorulari().filter(q => selected === "all" || q.kategori === selected));
  studyIndex = 0;
  studyScore = 0;
  studySorusuGoster();
}
function studySorusuGoster() {
  const panel = document.getElementById("studySession");
  if (!studyPool.length) {
    panel.innerHTML = '<h3>Bu konuda henüz test sorusu yok.</h3><p class="muted">Başka bir konu seçebilir veya konu tekrarını kullanabilirsin.</p>';
    return;
  }
  if (studyIndex >= studyPool.length) {
    panel.innerHTML = '<div class="eyebrow">TUR TAMAMLANDI</div><h3></h3><p class="muted">İstediğin kadar yeniden başlayabilir veya başka bir konu seçebilirsin.</p><div class="study-answer"><button class="primary-button" id="studyRestart">Yeniden başla →</button><button class="secondary-button" id="studyChange">Konu değiştir</button></div>';
    panel.querySelector("h3").textContent = studyScore + " / " + studyPool.length + " doğru";
    document.getElementById("studyRestart").addEventListener("click", () => { karistir(studyPool); studyIndex = 0; studyScore = 0; studySorusuGoster(); });
    document.getElementById("studyChange").addEventListener("click", () => calismaArayuzunuKur("quiz"));
    return;
  }
  const q = studyPool[studyIndex];
  studyAnswered = false;
  panel.innerHTML = '<div class="study-session-top"><span class="eyebrow">SORU ' + (studyIndex + 1) + ' / ' + studyPool.length + '</span><span class="study-score">' + studyScore + ' doğru</span></div><h3></h3><p class="study-question-text"></p><pre class="study-code"></pre><div class="study-answer" id="studyAnswers"></div><div class="study-feedback" id="studyFeedback" aria-live="polite"></div>';
  panel.querySelector("h3").textContent = q.ders;
  panel.querySelector(".study-question-text").textContent = q.soru;
  panel.querySelector(".study-code").textContent = q.kod || "Bu soru için kod örneği gerekmiyor.";
  karistir(q.secenekler.map((_, i) => i)).forEach(orijinal => {
    const button = document.createElement("button");
    button.textContent = q.secenekler[orijinal];
    button.dataset.orijinal = String(orijinal);
    button.addEventListener("click", () => {
      if (studyAnswered) return;
      studyAnswered = true;
      const correct = orijinal === q.dogru;
      panel.querySelectorAll("#studyAnswers button").forEach(item => {
        item.disabled = true;
        const o = Number(item.dataset.orijinal);
        if (o === q.dogru) item.classList.add("correct");
        if (o === orijinal && !correct) item.classList.add("wrong");
      });
      const feedback = document.getElementById("studyFeedback");
      let mesaj = (correct ? "Doğru cevap! " : "Bu cevap doğru değil. ") + q.aciklama;
      if (correct) {
        studyScore++;
        efektCal("dogru");
        if (soruOduluVer(q.anahtar, 5)) mesaj += " +5 XP";
      } else {
        efektCal("yanlis");
      }
      feedback.textContent = mesaj;
      feedback.className = "study-feedback " + (correct ? "good" : "bad");
      const next = document.createElement("button");
      next.className = "primary-button";
      next.textContent = studyIndex === studyPool.length - 1 ? "Sonucu gör →" : "Sonraki soru →";
      next.addEventListener("click", () => { studyIndex++; studySorusuGoster(); });
      panel.appendChild(next);
    });
    document.getElementById("studyAnswers").appendChild(button);
  });
}
function konuTekrariBaslat() {
  calismaArayuzunuKur("review");
}
function konuTekrariIcerikBaslat() {
  const selected = document.getElementById("studySubject").value;
  let topics = [];
  if (selected === "all" || selected === "python") {
    dersler.forEach(d => topics.push({ baslik:d.baslik, aciklama:d.konu, kod:d.ornek }));
  }
  (window.SYNTAX_SCHOOL || []).forEach((course,index) => {
    if (selected === "all" || selected === "school-" + index) {
      course.konular.forEach(topic => topics.push({ baslik:course.baslik + " · " + topic.baslik, aciklama:topic.icerik, kod:topic.kod || "" }));
    }
  });
  const panel = document.getElementById("studySession");
  if (!topics.length) { panel.textContent = "Bu konuda henüz tekrar notu yok."; return; }
  let index = 0;
  function render() {
    index = (index + topics.length) % topics.length;
    const topic = topics[index];
    panel.innerHTML = '<div class="eyebrow">KONU TEKRARI · ' + (index + 1) + ' / ' + topics.length + '</div><h3></h3><p></p><pre class="study-code"></pre><div class="study-answer"><button class="secondary-button" id="reviewPrev">← Önceki</button><button class="primary-button" id="reviewNext">Sonraki konu →</button></div>';
    panel.querySelector("h3").textContent = topic.baslik;
    panel.querySelector("p").textContent = topic.aciklama;
    const kodAlani = panel.querySelector("pre");
    if (topic.kod) kodAlani.textContent = topic.kod; else kodAlani.remove();
    document.getElementById("reviewPrev").addEventListener("click", () => { index--; render(); });
    document.getElementById("reviewNext").addEventListener("click", () => { index++; render(); });
  }
  render();
}
function karisikTestBaslat() {
  calismaArayuzunuKur("quiz");
}
