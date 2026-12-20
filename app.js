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

// Seviye sistemi: XP arttıkça yeni bir seviye ve unvan açılır.
const SEVIYELER = [
  { ad: "Meraklı", xp: 0 },
  { ad: "Çaylak", xp: 30 },
  { ad: "Öğrenci", xp: 70 },
  { ad: "Kaşif", xp: 120 },
  { ad: "Kodlayıcı", xp: 180 },
  { ad: "Geliştirici", xp: 250 },
  { ad: "Usta", xp: 330 }
];

// Seri sistemi: 60 günlük (yaklaşık 2 ay) hedefe kadar basamaklar.
const SERI_HEDEFI = 60;
const SERI_SEVIYELERI = [
  { gun: 1, ad: "İlk kıvılcım" },
  { gun: 3, ad: "Isınma" },
  { gun: 7, ad: "Bir hafta" },
  { gun: 14, ad: "İki hafta" },
  { gun: 30, ad: "Bir ay" },
  { gun: 60, ad: "İki ay" }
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
let aktifOkulDersi = 0;
let deferredInstallPrompt = null;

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

// XP'ye göre mevcut seviyeyi ve sonraki seviyeye kalan puanı hesapla.
function seviyeBilgisi() {
  let index = 0;
  SEVIYELER.forEach((seviye, i) => {
    if (durum.xp >= seviye.xp) index = i;
  });
  const mevcut = SEVIYELER[index];
  const sonraki = SEVIYELER[index + 1] || null;
  const kalan = sonraki ? sonraki.xp - durum.xp : 0;
  const ilerleme = sonraki ? Math.min(100, Math.round(((durum.xp - mevcut.xp) / (sonraki.xp - mevcut.xp)) * 100)) : 100;
  return { index: index, ad: mevcut.ad, sonraki: sonraki, kalan: kalan, ilerleme: ilerleme };
}

// Seride ulaşılan son basamağı ve sıradaki hedefi verir.
function seriBilgisi() {
  const seri = gecerliSeri();
  let mevcut = null;
  let sonraki = null;
  SERI_SEVIYELERI.forEach((basamak) => {
    if (seri >= basamak.gun) mevcut = basamak;
    else if (!sonraki) sonraki = basamak;
  });
  const hedef = sonraki || SERI_SEVIYELERI[SERI_SEVIYELERI.length - 1];
  const ilerleme = Math.min(100, Math.round((seri / SERI_HEDEFI) * 100));
  return { seri: seri, mevcut: mevcut, sonraki: sonraki, hedef: hedef, ilerleme: ilerleme };
}

function arayuzuGuncelle() {
  const tamamlanan = durum.tamamlananlar.length;
  const yuzde = ilerlemeYuzdesi();
  const seviye = seviyeBilgisi();
  const seri = seriBilgisi();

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
  const bugunCalisildi = durum.sonAktivite === bugun();
  document.getElementById("goalProgress").style.width = (bugunCalisildi ? 100 : 0) + "%";
  document.getElementById("goalText").textContent = (bugunCalisildi ? 1 : 0) + " / 1";
  const toplamDakika = dersler.reduce((toplam, ders) => toplam + (parseInt(ders.sure, 10) || 0), 0);
  const yolBilgisi = document.getElementById("pathMeta");
  if (yolBilgisi) yolBilgisi.textContent = "Başlangıç · " + dersler.length + " ders · Yaklaşık " + toplamDakika + " dakika";
  document.getElementById("achievementXp").textContent = durum.xp + " XP";
  document.getElementById("todayDate").textContent = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long" }).format(new Date()).toLocaleUpperCase("tr-TR");

  rozetleriGuncelle();
  seviyeleriCiz();
  seriBasamaklariniCiz();
}

// Başarılar sayfasındaki seviye kartlarını çiz.
function seviyeleriCiz() {
  const alan = document.getElementById("levelGrid");
  if (!alan) return;
  const seviye = seviyeBilgisi();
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
    : "Şu an " + seri.seri + " gün · Sıradaki hedef " + seri.hedef.gun + " gün";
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
  secilenCevap = null;
  cevapKontrolEdildi = false;
  yanlisSayisi = 0;

  const ders = dersler[index];
  document.getElementById("lessonCounter").textContent = "DERS " + String(index + 1).padStart(2, "0") + " / " + String(dersler.length).padStart(2, "0");
  document.getElementById("lessonProgressBar").style.width = ((durum.tamamlananlar.length / dersler.length) * 100) + "%";
  document.getElementById("lessonCategory").textContent = "Python temelleri · " + ders.sure;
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

  sayfaAc("lesson", gecmiseYaz);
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
    document.getElementById("lessonProgressBar").style.width = ((durum.tamamlananlar.length / dersler.length) * 100) + "%";
    ogrenmeYolunuCiz();
  }

  document.getElementById("checkAnswer").classList.add("hidden");
  document.getElementById("nextLesson").classList.remove("hidden");
  document.getElementById("nextLesson").textContent = aktifDers === dersler.length - 1 ? "Öğrenme yolunu bitir" : "Sonraki derse geç";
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
  const seri = gecerliSeri();
  const seviye = seviyeBilgisi();
  const rozetler = [
    { ad: "İlk adım", bilgi: "İlk dersini tamamla", kosul: durum.tamamlananlar.length >= 1 },
    { ad: "Kod yolcusu", bilgi: "3 dersi tamamla", kosul: durum.tamamlananlar.length >= 3 },
    { ad: "İstikrarlı", bilgi: "5 dersi tamamla", kosul: durum.tamamlananlar.length >= 5 },
    { ad: "Python temelleri", bilgi: dersler.length + " dersi tamamla", kosul: durum.tamamlananlar.length >= dersler.length },
    { ad: "Deneyim sahibi", bilgi: "100 XP kazan", kosul: durum.xp >= 100 },
    { ad: "Seri başladı", bilgi: "Bir öğrenme serisi başlat", kosul: seri >= 1 },
    { ad: "Isınma", bilgi: "3 günlük seri yap", kosul: seri >= 3 },
    { ad: "Bir hafta", bilgi: "7 günlük seri yap", kosul: seri >= 7 },
    { ad: "İki hafta", bilgi: "14 günlük seri yap", kosul: seri >= 14 },
    { ad: "Bir ay", bilgi: "30 günlük seri yap", kosul: seri >= 30 },
    { ad: "İki ay", bilgi: "60 günlük seri yap", kosul: seri >= SERI_HEDEFI },
    { ad: "Yükselen", bilgi: "Seviye 4'e ulaş", kosul: seviye.index >= 3 }
  ];

  const alan = document.getElementById("badgeGrid");
  alan.innerHTML = "";

  rozetler.forEach((rozet, index) => {
    const kart = document.createElement("div");
    kart.className = "achievement-badge" + (rozet.kosul ? " unlocked" : "");
    kart.innerHTML = `
      <span class="badge-symbol">${String(index + 1).padStart(2, "0")}</span>
      <span><strong>${rozet.ad}</strong><small>${rozet.kosul ? "kazanıldı" : rozet.bilgi}</small></span>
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

function okulDersleriniCiz() {
  const liste = document.getElementById("schoolCourseList");
  if (!liste || !window.SYNTAX_SCHOOL) return;
  liste.innerHTML = "";
  window.SYNTAX_SCHOOL.forEach((ders,i) => {
    const b = document.createElement("button");
    b.className = "school-course-button" + (i===aktifOkulDersi ? " active" : "");
    b.innerHTML = "<strong>"+ders.baslik+"</strong><small>"+ders.ders+" · "+ders.konular.length+" konu</small>";
    b.addEventListener("click",()=>{aktifOkulDersi=i;okulDersleriniCiz();if(window.matchMedia&&window.matchMedia("(max-width: 800px)").matches)document.getElementById("schoolDetail").scrollIntoView({behavior:"smooth",block:"start"});});
    liste.appendChild(b);
  });
  const ders = window.SYNTAX_SCHOOL[aktifOkulDersi];
  const alan = document.getElementById("schoolDetail");
  alan.innerHTML = "<div class='school-kicker'>"+ders.ders+"</div><h2>"+ders.baslik+"</h2><div class='school-meta'>"+ders.seviye+" · "+ders.sure+" · "+ders.konular.length+" konu</div>";
  ders.konular.forEach(k => {
    const section=document.createElement("section");section.className="school-topic";
    const h=document.createElement("h3");h.textContent=k.baslik;
    const p=document.createElement("p");p.textContent=k.icerik;section.append(h,p);
    if(k.kod){const pre=document.createElement("pre");pre.textContent=k.kod;section.appendChild(pre);}
    alan.appendChild(section);
  });
  const kaynak=document.createElement("div");kaynak.className="school-sources";
  kaynak.innerHTML="<strong>Kaynaklar</strong><br>"+ders.kaynaklar.map(k=>"· "+k).join("<br>");
  alan.appendChild(kaynak);
  if(ders.sorular && ders.sorular.length){
    const test=document.createElement("section");test.className="school-quiz";test.innerHTML="<h3>Konu testi</h3>";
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
          feedback.style.color="var(--green)";
          efektCal("dogru");
        }else{
          b.classList.add("wrong");
          b.disabled=true;
          feedback.textContent="Tekrar dene.";
          feedback.style.color="var(--red)";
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
  panel.innerHTML = '<div class="study-picker"><label for="studySubject">Çalışma konusu</label><select id="studySubject">' + options + '</select><p>İstediğin kadar soru çöz. Günlük soru sınırı yok.</p></div><div class="study-session" id="studySession"><h3>Çalışma konunu seç.</h3><p class="muted">Konu tekrarı veya test başlat. İlerlemen bu oturum boyunca takip edilir.</p><button class="primary-button" id="startStudy">Çalışmaya başla</button></div>';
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
    panel.innerHTML = '<h3></h3><p class="muted">İstediğin kadar yeniden başlayabilir veya başka bir konu seçebilirsin.</p><div class="study-answer"><button class="primary-button" id="studyRestart">Yeniden başla</button><button class="secondary-button" id="studyChange">Konu değiştir</button></div>';
    panel.querySelector("h3").textContent = studyScore + " / " + studyPool.length + " doğru";
    document.getElementById("studyRestart").addEventListener("click", () => { karistir(studyPool); studyIndex = 0; studyScore = 0; studySorusuGoster(); });
    document.getElementById("studyChange").addEventListener("click", () => calismaArayuzunuKur("quiz"));
    return;
  }
  const q = studyPool[studyIndex];
  studyAnswered = false;
  panel.innerHTML = '<div class="study-session-top"><span class="study-score">soru ' + (studyIndex + 1) + ' / ' + studyPool.length + '</span><span class="study-score">' + studyScore + ' doğru</span></div><h3></h3><p class="study-question-text"></p><pre class="study-code"></pre><div class="study-answer" id="studyAnswers"></div><div class="study-feedback" id="studyFeedback" aria-live="polite"></div>';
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
      next.textContent = studyIndex === studyPool.length - 1 ? "Sonucu gör" : "Sonraki soru";
      next.addEventListener("click", () => { studyIndex++; studySorusuGoster(); });
      panel.appendChild(next);
    });
    document.getElementById("studyAnswers").appendChild(button);
  });
}
function konuTekrariBaslat() {
  calismaArayuzunuKur("review");
  document.getElementById("studyPanel").scrollIntoView({ behavior: "smooth", block: "start" });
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
    panel.innerHTML = '<div class="study-session-top"><span class="study-score">konu tekrarı · ' + (index + 1) + ' / ' + topics.length + '</span></div><h3></h3><p></p><pre class="study-code"></pre><div class="study-answer"><button class="secondary-button" id="reviewPrev">← Önceki</button><button class="primary-button" id="reviewNext">Sonraki konu →</button></div>';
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
  document.getElementById("studyPanel").scrollIntoView({ behavior: "smooth", block: "start" });
}
