// SYNTAX — ilerleme: XP, seviyeler, günlük seri, günlük hedef ve rozetler.
// Arayüz çizimi app.js'te; burada yalnızca durum ve kurallar vardır.

const SORU_XP = 5;
const DERS_BONUS_XP = 10;
const GUNLUK_HEDEF = 5; // günde doğru cevaplanması gereken soru sayısı

const SEVIYELER = [
  { ad: "Meraklı", xp: 0 },
  { ad: "Çaylak", xp: 30 },
  { ad: "Öğrenci", xp: 70 },
  { ad: "Kaşif", xp: 120 },
  { ad: "Kodlayıcı", xp: 180 },
  { ad: "Geliştirici", xp: 250 },
  { ad: "Usta", xp: 330 },
  { ad: "Mimar", xp: 420 },
  { ad: "Uzman", xp: 520 },
  { ad: "Efsane", xp: 640 }
];

const SERI_HEDEFI = 60;
const SERI_SEVIYELERI = [
  { gun: 1, ad: "İlk kıvılcım" },
  { gun: 3, ad: "Isınma" },
  { gun: 7, ad: "Bir hafta" },
  { gun: 14, ad: "İki hafta" },
  { gun: 30, ad: "Bir ay" },
  { gun: 60, ad: "İki ay" }
];

// Rozet: "alan" istatistikler() içindeki bir sayaçtır, "hedef" ona ulaşılması gereken değerdir.
const ROZETLER = [
  { ad: "İlk adım", bilgi: "İlk dersini tamamla", alan: "ders", hedef: 1 },
  { ad: "Kod yolcusu", bilgi: "3 dersi tamamla", alan: "ders", hedef: 3 },
  { ad: "İstikrarlı", bilgi: "5 dersi tamamla", alan: "ders", hedef: 5 },
  { ad: "Python temelleri", bilgi: dersler.length + " dersi tamamla", alan: "ders", hedef: dersler.length },
  { ad: "Kusursuz", bilgi: "Bir dersi hiç yanlış yapmadan bitir", alan: "mukemmel", hedef: 1 },
  { ad: "Hatasız usta", bilgi: "5 dersi hiç yanlış yapmadan bitir", alan: "mukemmel", hedef: 5 },
  { ad: "Merak", bilgi: "10 farklı soru çöz", alan: "soru", hedef: 10 },
  { ad: "Soru avcısı", bilgi: "50 farklı soru çöz", alan: "soru", hedef: 50 },
  { ad: "Soru makinesi", bilgi: "100 farklı soru çöz", alan: "soru", hedef: 100 },
  { ad: "Okul çalışkanı", bilgi: "10 okul sorusu çöz", alan: "okul", hedef: 10 },
  { ad: "Not ustası", bilgi: "30 okul sorusu çöz", alan: "okul", hedef: 30 },
  { ad: "İlk çalıştırma", bilgi: "Kod alanında bir program çalıştır", alan: "calistirma", hedef: 1 },
  { ad: "Kod çalıştırıcı", bilgi: "Kod alanında 10 program çalıştır", alan: "calistirma", hedef: 10 },
  { ad: "Deneyim sahibi", bilgi: "100 XP kazan", alan: "xp", hedef: 100 },
  { ad: "Enerji dolu", bilgi: "300 XP kazan", alan: "xp", hedef: 300 },
  { ad: "XP canavarı", bilgi: "500 XP kazan", alan: "xp", hedef: 500 },
  { ad: "Seri başladı", bilgi: "1 günlük seri yap", alan: "seri", hedef: 1 },
  { ad: "Isınma", bilgi: "3 günlük seri yap", alan: "seri", hedef: 3 },
  { ad: "Bir hafta", bilgi: "7 günlük seri yap", alan: "seri", hedef: 7 },
  { ad: "İki hafta", bilgi: "14 günlük seri yap", alan: "seri", hedef: 14 },
  { ad: "Bir ay", bilgi: "30 günlük seri yap", alan: "seri", hedef: 30 },
  { ad: "İki ay", bilgi: "60 günlük seri yap", alan: "seri", hedef: SERI_HEDEFI },
  { ad: "Hedef tamam", bilgi: "Günlük hedefi bir kez tamamla", alan: "hedef", hedef: 1 },
  { ad: "Hedef avcısı", bilgi: "Günlük hedefi 7 gün tamamla", alan: "hedef", hedef: 7 },
  { ad: "Yükselen", bilgi: "4. seviyeye ulaş", alan: "seviye", hedef: 4 },
  { ad: "Zirveye yakın", bilgi: "7. seviyeye ulaş", alan: "seviye", hedef: 7 }
];

const DIZI_ALANLARI = ["tamamlananlar", "cozulenSorular", "aktifGunler", "hedefGunleri", "mukemmelDersler", "rozetler"];
const SAYI_ALANLARI = ["xp", "seri", "enUzunSeri", "calistirma"];

function varsayilanDurumOlustur() {
  return {
    xp: 0,
    tamamlananlar: [],
    cozulenSorular: [],
    sonAktivite: "",
    seri: 0,
    enUzunSeri: 0,
    aktifGunler: [],
    gunlukDogru: {},
    hedefGunleri: [],
    mukemmelDersler: [],
    calistirma: 0,
    rozetler: []
  };
}

let durum = yukleDurum();
let sonSeviye = null; // ilk çizimden sonra dolar; seviye atlamayı fark etmek için
let bekleyenBildirimler = [];

function yukleDurum() {
  const temiz = varsayilanDurumOlustur();
  try {
    const kayit = JSON.parse(localStorage.getItem("syntax-progress"));
    if (kayit && typeof kayit === "object") Object.assign(temiz, kayit);
  } catch (hata) {
    // Kayıt okunamazsa sıfırdan başla.
  }
  DIZI_ALANLARI.forEach((alan) => {
    if (!Array.isArray(temiz[alan])) temiz[alan] = [];
  });
  SAYI_ALANLARI.forEach((alan) => {
    temiz[alan] = Number(temiz[alan]) || 0;
  });
  if (typeof temiz.sonAktivite !== "string") temiz.sonAktivite = "";
  if (!temiz.gunlukDogru || typeof temiz.gunlukDogru !== "object" || Array.isArray(temiz.gunlukDogru)) temiz.gunlukDogru = {};
  // Eski sürümün tek soruluk anahtarlarını at; sorular artık "python-ders-soru" biçiminde.
  temiz.cozulenSorular = temiz.cozulenSorular.filter((anahtar) => !/^python-\d+$/.test(anahtar));
  temiz.enUzunSeri = Math.max(temiz.enUzunSeri, temiz.seri);
  if (temiz.sonAktivite && !temiz.aktifGunler.includes(temiz.sonAktivite)) temiz.aktifGunler.push(temiz.sonAktivite);
  return temiz;
}

function kaydetDurum() {
  try {
    localStorage.setItem("syntax-progress", JSON.stringify(durum));
  } catch (hata) {
    // Gizli sekme veya dolu depolama: uygulama kayıt olmadan çalışmaya devam eder.
  }
}

// ---- Tarih yardımcıları ----

function tarihYaz(tarih) {
  const ay = String(tarih.getMonth() + 1).padStart(2, "0");
  const gun = String(tarih.getDate()).padStart(2, "0");
  return tarih.getFullYear() + "-" + ay + "-" + gun;
}

function bugun() {
  return tarihYaz(new Date());
}

function gunuOnce(kacGunOnce) {
  const tarih = new Date();
  tarih.setDate(tarih.getDate() - kacGunOnce);
  return tarihYaz(tarih);
}

function gunFarki(eskiTarih, yeniTarih) {
  const ilk = new Date(eskiTarih + "T00:00:00");
  const ikinci = new Date(yeniTarih + "T00:00:00");
  return Math.round((ikinci - ilk) / 86400000);
}

// ---- Seri ve günlük hedef ----

// Dün de çalışıldıysa seri uzar, ara verildiyse 1'den başlar.
function aktiviteyiKaydet() {
  const bugunTarih = bugun();
  if (durum.sonAktivite === bugunTarih) return;
  const dunCalisildi = durum.sonAktivite && gunFarki(durum.sonAktivite, bugunTarih) === 1;
  durum.seri = dunCalisildi ? durum.seri + 1 : 1;
  durum.sonAktivite = bugunTarih;
  durum.enUzunSeri = Math.max(durum.enUzunSeri, durum.seri);
  durum.aktifGunler.push(bugunTarih);
  durum.aktifGunler = durum.aktifGunler.slice(-120);
}

// Dün veya bugün çalışıldıysa seri geçerlidir; daha eskiyse sıfırlanmış görünür.
function gecerliSeri() {
  if (!durum.sonAktivite) return 0;
  return gunFarki(durum.sonAktivite, bugun()) <= 1 ? durum.seri : 0;
}

function gunlukHedef() {
  const dogru = Math.min(durum.gunlukDogru[bugun()] || 0, GUNLUK_HEDEF);
  return { dogru: dogru, tamam: dogru >= GUNLUK_HEDEF, yuzde: Math.round((dogru / GUNLUK_HEDEF) * 100) };
}

function bildirimEkle(mesaj) {
  bekleyenBildirimler.push(mesaj);
}

function bildirimleriGoster() {
  if (!bekleyenBildirimler.length) return;
  toastGoster(bekleyenBildirimler.join(" · "));
  bekleyenBildirimler = [];
}

// ---- Cevap ve ders ödülleri ----

function soruAnahtari(dersIndex, soruIndex) {
  return "python-" + dersIndex + "-" + soruIndex;
}

// Her doğru cevap seriyi ve günlük hedefi ilerletir. XP ise her soru için yalnızca bir kez verilir.
function dogruCevapIsle(anahtar, xp) {
  aktiviteyiKaydet();
  const gun = bugun();
  const sayi = (durum.gunlukDogru[gun] || 0) + 1;
  durum.gunlukDogru[gun] = sayi;
  Object.keys(durum.gunlukDogru).sort().slice(0, -30).forEach((eski) => delete durum.gunlukDogru[eski]);
  if (sayi === GUNLUK_HEDEF && !durum.hedefGunleri.includes(gun)) {
    durum.hedefGunleri.push(gun);
    bildirimEkle("Günlük hedef tamam");
  }

  const yeni = !durum.cozulenSorular.includes(anahtar);
  if (yeni) {
    durum.cozulenSorular.push(anahtar);
    durum.xp += xp;
  }
  return yeni;
}

// Dersin son sorusu çözülünce çağrılır. İlk tamamlanışta true döner.
function dersiTamamla(index, hatasiz) {
  const ilkKez = !durum.tamamlananlar.includes(index);
  if (ilkKez) {
    durum.tamamlananlar.push(index);
    durum.xp += DERS_BONUS_XP;
  }
  if (hatasiz && !durum.mukemmelDersler.includes(index)) durum.mukemmelDersler.push(index);
  return ilkKez;
}

function tamamlandiMi(index) {
  return durum.tamamlananlar.includes(index);
}

function ilerlemeYuzdesi() {
  return Math.round((durum.tamamlananlar.length / dersler.length) * 100);
}

// ---- Seviye ve seri bilgisi ----

function seviyeBilgisi() {
  let index = 0;
  SEVIYELER.forEach((seviye, i) => {
    if (durum.xp >= seviye.xp) index = i;
  });
  const mevcut = SEVIYELER[index];
  const sonraki = SEVIYELER[index + 1] || null;
  const ilerleme = sonraki ? Math.min(100, Math.round(((durum.xp - mevcut.xp) / (sonraki.xp - mevcut.xp)) * 100)) : 100;
  return { index: index, ad: mevcut.ad, sonraki: sonraki, kalan: sonraki ? sonraki.xp - durum.xp : 0, ilerleme: ilerleme };
}

// Seride ulaşılan son basamağı ve sıradaki hedefi verir.
function seriBilgisi() {
  const seri = gecerliSeri();
  const mevcut = SERI_SEVIYELERI.filter((basamak) => seri >= basamak.gun).pop() || null;
  const sonraki = SERI_SEVIYELERI.find((basamak) => seri < basamak.gun) || null;
  return {
    seri: seri,
    mevcut: mevcut,
    sonraki: sonraki,
    hedef: sonraki || SERI_SEVIYELERI[SERI_SEVIYELERI.length - 1],
    ilerleme: Math.min(100, Math.round((seri / SERI_HEDEFI) * 100))
  };
}

// ---- Rozetler ----

function istatistikler() {
  return {
    ders: durum.tamamlananlar.length,
    mukemmel: durum.mukemmelDersler.length,
    soru: durum.cozulenSorular.length,
    okul: durum.cozulenSorular.filter((anahtar) => anahtar.startsWith("school-")).length,
    calistirma: durum.calistirma,
    xp: durum.xp,
    seri: durum.enUzunSeri,
    hedef: durum.hedefGunleri.length,
    seviye: seviyeBilgisi().index + 1
  };
}

function rozetDegeri(rozet) {
  return Math.min(istatistikler()[rozet.alan] || 0, rozet.hedef);
}

// Yeni kazanılan rozetleri kaydeder; bildir true ise kullanıcıya haber verir.
function rozetleriKontrolEt(bildir) {
  ROZETLER.forEach((rozet) => {
    if (durum.rozetler.includes(rozet.ad) || rozetDegeri(rozet) < rozet.hedef) return;
    durum.rozetler.push(rozet.ad);
    if (bildir) bildirimEkle("Yeni rozet: " + rozet.ad);
  });
}
