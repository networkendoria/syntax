// SYNTAX - küçük adımlarla yazılım öğrenme platformu
// Veri: lessons.js, school-data.js · Kurallar: progress.js · Ses: audio.js · Okul ve çalışma: school.js

const OTURUM_SORU_SAYISI = 4; // bir ders açılışında sorulan soru sayısı
const GUN_ADLARI = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];

let aktifDers = 0;
let oturum = { sorular: [], index: 0, yanlis: 0 };
let aktifSoru = null;
let secilenCevap = null;
let cevapKontrolEdildi = false;
let yanlisSayisi = 0;
let toastZamanlayici;
let deferredInstallPrompt = null;

function toastGoster(mesaj) {
  const toast = document.getElementById("toast");
  toast.textContent = mesaj;
  toast.classList.add("show");
  clearTimeout(toastZamanlayici);
  toastZamanlayici = setTimeout(() => toast.classList.remove("show"), 2400);
}

function uygulamayiHazirla() {
  const installButton = document.getElementById("installApp");
  if (installButton) {
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      installButton.hidden = false;
    });
    installButton.addEventListener("click", async () => {
      if (!deferredInstallPrompt) {
        toastGoster("Tarayıcı menüsünden ‘Ana ekrana ekle’ seçeneğini kullanabilirsin.");
        return;
      }
      const promptEvent = deferredInstallPrompt;
      deferredInstallPrompt = null;
      try {
        await promptEvent.prompt();
        const result = await promptEvent.userChoice;
        if (result && result.outcome === "accepted") toastGoster("SYNTAX yükleme işlemi başlatıldı.");
      } catch (error) {
        toastGoster("Yükleme penceresi açılamadı. Tarayıcı menüsünü kullan.");
      }
      installButton.hidden = true;
    });
    window.addEventListener("appinstalled", () => {
      installButton.hidden = true;
      toastGoster("SYNTAX uygulama olarak yüklendi.");
    });
    if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) installButton.hidden = true;
  }
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

function sayfaAc(sayfa, gecmiseYaz = true) {
  const hedef = document.getElementById(sayfa + "Page");
  if (!hedef) return;
  document.querySelectorAll(".page").forEach((alan) => alan.classList.remove("active"));
  hedef.classList.add("active");
  document.querySelectorAll(".nav-link").forEach((buton) => {
    buton.classList.toggle("active", buton.dataset.page === sayfa);
  });
  const isimler = {
    home: "Genel bakış", learn: "Öğrenme yolu", lesson: "Ders",
    practice: "Kod alanı", study: "Serbest çalışma",
    school: "Okul derslerim", achievements: "Başarılar"
  };
  document.getElementById("pageName").textContent = isimler[sayfa] || "SYNTAX";
  document.title = (isimler[sayfa] || "SYNTAX") + " · SYNTAX";
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("menuButton").setAttribute("aria-expanded", "false");
  const hedefHash = sayfa === "lesson" ? "#lesson-" + aktifDers : "#" + sayfa;
  if (gecmiseYaz && window.location.hash !== hedefHash) {
    window.history.pushState({ syntaxPage: sayfa, lessonIndex: sayfa === "lesson" ? aktifDers : null }, "", hedefHash);
  }
  if (sayfa === "school") okulDersleriniCiz();
  if (sayfa === "practice" && window.pythonEditoriniKur) window.pythonEditoriniKur();
  if (sayfa === "study" && !document.getElementById("studySubject")) calismaArayuzunuKur();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function arayuzuGuncelle() {
  const tamamlanan = durum.tamamlananlar.length;
  const yuzde = ilerlemeYuzdesi();
  const seviye = seviyeBilgisi();
  const seri = seriBilgisi();

  if (sonSeviye !== null && seviye.index > sonSeviye) bildirimEkle("Seviye atladın: " + seviye.ad);
  rozetleriKontrolEt(sonSeviye !== null);
  sonSeviye = seviye.index;

  document.getElementById("xpCount").textContent = durum.xp + " XP";
  document.getElementById("streakCount").textContent = seri.seri;
  document.getElementById("statXp").innerHTML = durum.xp + " <small>XP</small>";
  document.getElementById("statLessons").innerHTML = tamamlanan + " <small>/ " + dersler.length + "</small>";
  document.getElementById("statStreak").innerHTML = seri.seri + " <small>gün</small>";
  document.getElementById("profileLevel").textContent = "Seviye " + (seviye.index + 1) + " · " + seviye.ad;
  document.getElementById("statXpNote").textContent = seviye.sonraki
    ? seviye.ad + " · " + seviye.sonraki.ad + " seviyesine " + seviye.kalan + " XP"
    : seviye.ad + " · En yüksek seviye";
  document.getElementById("statStreakNote").textContent = seri.seri >= SERI_HEDEFI
    ? "60 günlük hedef tamamlandı"
    : "60 günlük hedef · %" + seri.ilerleme;
  document.getElementById("streakPill").title = seri.sonraki
    ? "Sıradaki seri hedefi: " + seri.sonraki.gun + " gün"
    : "60 günlük seri hedefi tamamlandı";
  document.getElementById("courseProgress").style.width = yuzde + "%";
  document.getElementById("courseProgressText").textContent = tamamlanan + " / " + dersler.length + " ders tamamlandı";
  const hedef = gunlukHedef();
  document.getElementById("goalProgress").style.width = hedef.yuzde + "%";
  document.getElementById("goalText").textContent = hedef.dogru + " / " + GUNLUK_HEDEF;
  document.getElementById("goalIcon").textContent = hedef.dogru + "/" + GUNLUK_HEDEF;
  document.getElementById("goalHint").textContent = hedef.tamam
    ? "Bugünün hedefi tamam. Serin korundu."
    : "Bugün " + GUNLUK_HEDEF + " soruyu doğru cevapla. Her doğru cevap seriyi korur.";
  gunSeridiCiz("weekStrip", 7);
  gunSeridiCiz("streakCalendar", 14);
  const toplamDakika = dersler.reduce((toplam, ders) => toplam + (parseInt(ders.sure, 10) || 0), 0);
  const yolBilgisi = document.getElementById("pathMeta");
  if (yolBilgisi) yolBilgisi.textContent = "Başlangıç · " + dersler.length + " ders · Yaklaşık " + toplamDakika + " dakika";
  document.getElementById("achievementXp").textContent = durum.xp + " XP";
  document.getElementById("todayDate").textContent = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long" }).format(new Date()).toLocaleUpperCase("tr-TR");

  rozetleriCiz();
  seviyeleriCiz();
  seriBasamaklariniCiz();
  bildirimleriGoster();
}

// Son günlerin çalışma durumunu küçük kutularla göster.
function gunSeridiCiz(alanId, adet) {
  const alan = document.getElementById(alanId);
  if (!alan) return;
  alan.innerHTML = "";
  const bugunTarih = bugun();
  for (let i = adet - 1; i >= 0; i--) {
    const tarih = gunuOnce(i);
    const kutu = document.createElement("span");
    kutu.className = "day-dot" + (durum.aktifGunler.includes(tarih) ? " active" : "") + (tarih === bugunTarih ? " today" : "");
    kutu.title = tarih;
    kutu.innerHTML = "<small>" + GUN_ADLARI[new Date(tarih + "T00:00:00").getDay()] + "</small><b>" + Number(tarih.slice(8)) + "</b>";
    alan.appendChild(kutu);
  }
}

// Başarılar sayfasındaki seviye kartlarını çiz.
function seviyeleriCiz() {
  const alan = document.getElementById("levelGrid");
  if (!alan) return;
  const seviye = seviyeBilgisi();
  document.getElementById("levelNote").textContent = SEVIYELER.length + " seviye var. Sıradakinin eşiği kartın üstünde yazar.";
  alan.innerHTML = "";
  SEVIYELER.forEach((bilgi, index) => {
    const kart = document.createElement("div");
    kart.className = "level-card" + (index < seviye.index ? " done" : "") + (index === seviye.index ? " current" : "");
    kart.innerHTML = `
      <span class="level-no">${index === seviye.index ? "şu an buradasın" : "seviye " + String(index + 1).padStart(2, "0")}</span>
      <strong>${bilgi.ad}</strong>
      <small>${index === seviye.index ? durum.xp + " / " + (seviye.sonraki ? seviye.sonraki.xp : bilgi.xp) + " XP" : bilgi.xp + " XP'de açılır"}</small>
    `;
    alan.appendChild(kart);
  });
}

// Başarılar sayfasındaki 60 günlük seri basamaklarını çiz.
function seriBasamaklariniCiz() {
  const alan = document.getElementById("streakGrid");
  if (!alan) return;
  const seri = seriBilgisi();
  alan.innerHTML = "";
  SERI_SEVIYELERI.forEach((basamak, index) => {
    const acik = seri.seri >= basamak.gun;
    const kart = document.createElement("div");
    kart.className = "streak-card" + (acik ? " unlocked" : "");
    kart.innerHTML = `
      <span class="streak-symbol">${String(index + 1).padStart(2, "0")}</span>
      <strong>${basamak.gun} gün</strong>
      <small>${acik ? basamak.ad : "henüz açılmadı"}</small>
    `;
    alan.appendChild(kart);
  });
  document.getElementById("streakGoalText").textContent = seri.seri >= SERI_HEDEFI
    ? "60 günlük hedefi tamamladın. Seriyi sürdürmeye devam et."
    : "Şu an " + seri.seri + " gün · Sıradaki hedef " + seri.hedef.gun + " gün · En uzun seri " + durum.enUzunSeri + " gün";
  document.getElementById("streakGoalPercent").textContent = "%" + seri.ilerleme;
  document.getElementById("streakGoalBar").style.width = seri.ilerleme + "%";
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
      <span class="lesson-number">${String(index + 1).padStart(2, "0")}</span>
      <span class="path-lesson-copy">
        <strong>${ders.baslik}</strong>
        <small>Python temelleri · ${ders.sure}</small>
      </span>
      <span class="path-status">${tamam ? "Tamamlandı" : kilitli ? "Kilitli" : "Başla"}</span>
    `;

    buton.addEventListener("click", () => dersAc(index));
    alan.appendChild(buton);
  });
}

// ---- Ders akışı ----

// Her ders açılışında havuzdan farklı sorular gelir; çözülmemişler öncelikli.
function dersSorulariniSec(dersIndex) {
  const hepsi = dersler[dersIndex].sorular.map((_, i) => i);
  const cozulmus = (i) => durum.cozulenSorular.includes(soruAnahtari(dersIndex, i));
  const secilen = karistir(hepsi.filter((i) => !cozulmus(i))).concat(karistir(hepsi.filter(cozulmus)));
  return secilen.slice(0, OTURUM_SORU_SAYISI);
}

function dersCubuguGuncelle() {
  const baska = durum.tamamlananlar.filter((i) => i !== aktifDers).length;
  const cevaplanan = oturum.index + (cevapKontrolEdildi ? 1 : 0);
  const oran = (baska + cevaplanan / oturum.sorular.length) / dersler.length;
  document.getElementById("lessonProgressBar").style.width = Math.round(oran * 100) + "%";
}

function dersAc(index, gecmiseYaz = true) {
  if (!Number.isInteger(index) || index < 0 || index >= dersler.length) {
    toastGoster("Bu ders bağlantısı geçerli değil.");
    sayfaAc("learn", false);
    return;
  }
  if (index > 0 && !tamamlandiMi(index - 1)) {
    toastGoster("Önce önceki dersi tamamla.");
    sayfaAc("learn", false);
    return;
  }

  aktifDers = index;
  oturum = { sorular: dersSorulariniSec(index), index: 0, yanlis: 0 };

  const ders = dersler[index];
  document.getElementById("lessonCounter").textContent = "DERS " + String(index + 1).padStart(2, "0") + " / " + String(dersler.length).padStart(2, "0");
  document.getElementById("lessonCategory").textContent = "Python temelleri · " + ders.sure;
  document.getElementById("lessonTitle").textContent = ders.baslik;
  document.getElementById("lessonDescription").textContent = ders.aciklama;

  const aciklama = document.getElementById("lessonExplanation");
  aciklama.textContent = ders.konu;
  const kod = document.createElement("pre");
  kod.textContent = ders.ornek;
  aciklama.appendChild(kod);

  soruyuGoster();
  sayfaAc("lesson", gecmiseYaz);
}

function soruyuGoster() {
  const soruNo = oturum.sorular[oturum.index];
  const soru = dersler[aktifDers].sorular[soruNo];
  const sira = karistir(soru.secenekler.map((_, i) => i));
  aktifSoru = { soru: soru, anahtar: soruAnahtari(aktifDers, soruNo), sira: sira, dogru: sira.indexOf(soru.dogru) };
  secilenCevap = null;
  cevapKontrolEdildi = false;
  yanlisSayisi = 0;

  const yeni = !durum.cozulenSorular.includes(aktifSoru.anahtar);
  document.getElementById("questionLabel").textContent = SORU_TURLERI[soru.tur] || "Bilgini dene";
  document.getElementById("questionPoints").textContent = "Soru " + (oturum.index + 1) + " / " + oturum.sorular.length + " · " + (yeni ? "+" + SORU_XP + " XP" : "tekrar");
  document.getElementById("questionText").textContent = soru.soru;
  const kodAlani = document.getElementById("questionCode");
  kodAlani.textContent = soru.kod || "";
  kodAlani.classList.toggle("hidden", !soru.kod);

  const geriBildirim = document.getElementById("answerFeedback");
  geriBildirim.textContent = "";
  geriBildirim.className = "answer-feedback";
  document.getElementById("checkAnswer").classList.remove("hidden");
  document.getElementById("nextLesson").classList.add("hidden");

  const secenekAlan = document.getElementById("questionOptions");
  secenekAlan.innerHTML = "";
  sira.forEach((orijinal, gorunenIndex) => {
    const buton = document.createElement("button");
    buton.className = "answer-option";
    buton.textContent = String.fromCharCode(65 + gorunenIndex) + "   " + soru.secenekler[orijinal];
    buton.addEventListener("click", () => {
      if (cevapKontrolEdildi || buton.classList.contains("wrong")) return;
      secilenCevap = gorunenIndex;
      efektCal("secim");
      secenekAlan.querySelectorAll("button").forEach((b) => b.classList.remove("selected"));
      buton.classList.add("selected");
    });
    secenekAlan.appendChild(buton);
  });
  dersCubuguGuncelle();
}

function cevabiKontrolEt() {
  if (cevapKontrolEdildi) return;
  if (secilenCevap === null) {
    toastGoster("Önce bir cevap seç.");
    return;
  }

  const soru = aktifSoru.soru;
  const secenekler = document.querySelectorAll("#questionOptions .answer-option");
  const geriBildirim = document.getElementById("answerFeedback");
  const dogruMu = secilenCevap === aktifSoru.dogru;
  efektCal(dogruMu ? "dogru" : "yanlis");

  if (!dogruMu) {
    // Yanlış cevapta doğru seçeneği gösterme: kullanıcı tekrar denesin.
    yanlisSayisi += 1;
    oturum.yanlis += 1;
    secenekler[secilenCevap].classList.remove("selected");
    secenekler[secilenCevap].classList.add("wrong");
    secilenCevap = null;
    geriBildirim.textContent = yanlisSayisi >= 2
      ? "Bu cevap doğru değil. İpucu: " + soru.aciklama
      : "Bu cevap doğru değil. Tekrar dene.";
    geriBildirim.className = "answer-feedback bad";
    return;
  }

  cevapKontrolEdildi = true;
  secenekler[aktifSoru.dogru].classList.remove("selected");
  secenekler[aktifSoru.dogru].classList.add("correct");
  const odul = dogruCevapIsle(aktifSoru.anahtar, SORU_XP);
  geriBildirim.textContent = "Harika! " + soru.aciklama + (odul ? " +" + SORU_XP + " XP" : "");
  geriBildirim.className = "answer-feedback good";

  const sonSoru = oturum.index === oturum.sorular.length - 1;
  if (sonSoru && dersiTamamla(aktifDers, oturum.yanlis === 0)) {
    efektCal("tamam");
    geriBildirim.textContent += " Ders tamamlandı: +" + DERS_BONUS_XP + " XP bonus.";
    ogrenmeYolunuCiz();
  }
  ilerlemeyiKaydet();
  dersCubuguGuncelle();

  const ileri = document.getElementById("nextLesson");
  document.getElementById("checkAnswer").classList.add("hidden");
  ileri.classList.remove("hidden");
  if (!sonSoru) ileri.textContent = "Sonraki soru";
  else ileri.textContent = aktifDers === dersler.length - 1 ? "Öğrenme yolunu bitir" : "Sonraki derse geç";
}

function sonrakiDerseGit() {
  if (!cevapKontrolEdildi) {
    toastGoster("Devam etmek için doğru cevabı bul.");
    return;
  }
  if (oturum.index < oturum.sorular.length - 1) {
    oturum.index += 1;
    soruyuGoster();
    return;
  }
  if (aktifDers < dersler.length - 1) {
    dersAc(aktifDers + 1);
  } else {
    sayfaAc("achievements");
    toastGoster("Python başlangıç bölümünü tamamladın!");
  }
}

// Kaydet ve ekranı yenile (yeni rozet ve seviye bildirimleri burada çıkar).
function ilerlemeyiKaydet() {
  arayuzuGuncelle();
  kaydetDurum();
}

// Kod alanında program başarıyla çalışınca workspace.js bu olayı yollar.
window.addEventListener("syntax:calistirildi", () => {
  aktiviteyiKaydet();
  durum.calistirma += 1;
  ilerlemeyiKaydet();
});

// Başarılar sayfasındaki rozet kartları: kilitli olanlarda ilerleme çubuğu görünür.
function rozetleriCiz() {
  const alan = document.getElementById("badgeGrid");
  alan.innerHTML = "";
  document.getElementById("badgeNote").textContent = ROZETLER.length + " rozet · " + durum.rozetler.length + " kazanıldı. Kilitli olanların altında koşul ve ilerleme yazar.";

  ROZETLER.forEach((rozet, index) => {
    const acik = durum.rozetler.includes(rozet.ad);
    const deger = rozetDegeri(rozet);
    const kart = document.createElement("div");
    kart.className = "achievement-badge" + (acik ? " unlocked" : "");
    kart.innerHTML = `
      <span class="badge-symbol">${String(index + 1).padStart(2, "0")}</span>
      <span>
        <strong>${rozet.ad}</strong>
        <small>${acik ? "kazanıldı" : rozet.bilgi + " · " + deger + " / " + rozet.hedef}</small>
        ${acik ? "" : `<i class="badge-bar"><b style="width:${Math.round((deger / rozet.hedef) * 100)}%"></b></i>`}
      </span>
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
  const sidebar = document.getElementById("sidebar");
  const acik = sidebar.classList.toggle("open");
  document.getElementById("menuButton").setAttribute("aria-expanded", String(acik));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("menuButton").setAttribute("aria-expanded", "false");
  }
});

document.getElementById("profileButton").addEventListener("click", () => {
  toastGoster("İlerleme bilgilerin bu tarayıcıda saklanır.");
});

document.getElementById("checkAnswer").addEventListener("click", cevabiKontrolEt);
document.getElementById("nextLesson").addEventListener("click", sonrakiDerseGit);

document.getElementById("studyReview").addEventListener("click", konuTekrariBaslat);
document.getElementById("studyQuiz").addEventListener("click", karisikTestBaslat);

// İlk açılışta sayfayı ve kayıtlı ilerlemeyi hazırla.
sesKontrolleriniKur();
calismaArayuzunuKur();
arayuzuGuncelle();
ogrenmeYolunuCiz();
uygulamayiHazirla();
const izinliSayfalar = ["home", "learn", "practice", "study", "school", "achievements"];
const ilkSayfa = (window.location.hash || "").slice(1);
const ilkDers = ilkSayfa.match(/^lesson-(\d+)$/);
if (ilkDers) dersAc(Number(ilkDers[1]), false);
else if (izinliSayfalar.includes(ilkSayfa)) sayfaAc(ilkSayfa, false);
window.addEventListener("popstate", () => {
  const sayfa = (window.location.hash || "#home").slice(1);
  const dersRotasi = sayfa.match(/^lesson-(\d+)$/);
  if (dersRotasi) {
    dersAc(Number(dersRotasi[1]), false);
    return;
  }
  sayfaAc(izinliSayfalar.includes(sayfa) ? sayfa : "home", false);
});
