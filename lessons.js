// SYNTAX — Python dersleri ve soru havuzları.
// Her dersin bir soru havuzu vardır; ders her açıldığında havuzdan farklı sorular seçilir.
// Soru türleri: bilgi, cikti (çıktıyı tahmin et), bosluk (boşluğu doldur), hata (hatayı bul).

const SORU_TURLERI = {
  bilgi: "Bilgi sorusu",
  cikti: "Çıktıyı tahmin et",
  bosluk: "Boşluğu doldur",
  hata: "Hatayı bul"
};

// soru(tür, soru metni, kod, seçenekler, doğru seçeneğin indeksi, açıklama)
function soru(tur, metin, kod, secenekler, dogru, aciklama) {
  return { tur, soru: metin, kod, secenekler, dogru, aciklama };
}

const dersler = [
  {
    baslik: "Python ile tanış",
    sure: "3 dakika",
    aciklama: "Python, okunması kolay ve birçok alanda kullanılan bir programlama dilidir.",
    konu: "Python kodları yukarıdan aşağıya, sırayla çalışır. Bir programı çalıştırdığında bilgisayar yazdığın komutları sırayla yerine getirir. Komut adları küçük harfle yazılır.",
    ornek: 'print("Merhaba Dünya")',
    sorular: [
      soru("bilgi", "Python'da ekrana yazı yazdırmak için hangi komut kullanılır?", 'print("Merhaba Dünya")',
        ["show('Merhaba')", 'print("Merhaba")', "write('Merhaba')"], 1, "print() komutu, verdiğin değeri ekrana yazdırır."),
      soru("bilgi", "Python hakkında hangisi doğrudur?", "",
        ["Yalnızca oyun yapmak için kullanılır", "Okunması kolay bir programlama dilidir", "Bilgisayar donanımını tamir eder"], 1,
        "Python, okunması kolay olduğu için yeni başlayanlara önerilen bir dildir."),
      soru("cikti", "Bu kod ekrana ne yazdırır?", 'print("Merhaba Dünya")',
        ["print Merhaba Dünya", "Merhaba Dünya", '"Merhaba Dünya" (tırnaklarıyla)'], 1,
        "Tırnaklar metnin sınırını belirler, ekranda görünmez."),
      soru("bosluk", "Boşluğa ne gelmeli ki kod ekrana Selam yazsın?", '____("Selam")',
        ["show", "print", "say"], 1, "Ekrana yazdıran komutun adı print'tir."),
      soru("hata", "Bu kodda hata nerede?", 'Print("Selam")',
        ["print küçük harfle yazılmalı", "Tırnaklar eksik", "Parantez fazla"], 0,
        "Python büyük-küçük harfe duyarlıdır. Doğrusu print(...) şeklindedir."),
      soru("bilgi", "Python kodları genellikle hangi sırayla çalışır?", "",
        ["Rastgele sırayla", "Yukarıdan aşağıya, sırayla", "Aşağıdan yukarıya"], 1,
        "Python komutları yukarıdan aşağıya doğru sırayla yerine getirir."),
      soru("cikti", "Bu kod ekrana ne yazdırır?", 'print("Bir")\nprint("İki")',
        ["Sadece İki", "Bir ve İki alt alta", "Sadece Bir"], 1, "Her print() komutu çalışır ve çıktıyı yeni satıra yazar."),
      soru("hata", "Bu kodda hata nerede?", 'print("Merhaba)',
        ["print yanlış yazılmış", "Kapanış tırnağı eksik", "Parantez fazla"], 1, "Metin açılan tırnakla başlar, aynı tırnakla bitmelidir.")
    ]
  },
  {
    baslik: "Print komutu",
    sure: "4 dakika",
    aciklama: "print() komutuyla metinleri ve değerleri ekrana yazdırabilirsin.",
    konu: 'Metin yazdırırken tırnak işareti kullanılır. Örneğin print("Selam") komutu ekrana Selam yazar. Parantezler de komutun bir parçasıdır. Her print() çıktıyı yeni bir satıra yazar. Virgülle ayırdığın değerlerin arasına boşluk konur.',
    ornek: 'print("Bugün kod yazıyorum!")\nprint("Merhaba", "Dünya")',
    sorular: [
      soru("cikti", "Bu kod ekrana ne yazdırır?", 'print("Python")',
        ["JavaScript", "Python", "Ekrana hiçbir şey yazmaz"], 1, "print() parantezinin içindeki metin ekrana yazdırılır."),
      soru("bilgi", "Python'da metin yazdırırken metnin etrafında ne kullanılır?", "",
        ["Tırnak işareti", "Köşeli parantez", "Ünlem işareti"], 0, "Metinler tırnak içine yazılır."),
      soru("cikti", "Bu kod ekrana ne yazdırır?", 'print("Ada")\nprint("Ece")',
        ["AdaEce", "Ada ve Ece alt alta", "Sadece Ece"], 1, "İki ayrı print() komutu iki ayrı satır yazar."),
      soru("bosluk", "Ekrana 5 yazdırmak için boşluğa ne gelmeli?", "print(2 + ____)",
        ["2", "3", "4"], 1, "2 + 3 = 5 olur."),
      soru("hata", "Bu kodda hata nerede?", 'print "Selam"',
        ["Parantez eksik", "Tırnak fazla", "Yazım doğru, hata yok"], 0, "Python 3'te print bir komuttur: print(\"Selam\") şeklinde parantez gerekir."),
      soru("cikti", "Bu kod ekrana ne yazdırır?", 'print("Merhaba", "Dünya")',
        ["MerhabaDünya", "Merhaba Dünya", "Merhaba, Dünya"], 1, "Virgülle ayrılan değerlerin arasına boşluk konur."),
      soru("bilgi", "Her print() komutu çıktıyı nereye yazar?", "",
        ["Aynı satırın sonuna", "Yeni bir satıra", "Bir dosyaya"], 1, "Varsayılan olarak her print() yeni satıra yazar."),
      soru("hata", "Bu kodda hata nerede?", 'print("Selam"',
        ["Kapanış parantezi eksik", "Tırnak fazla", "print yanlış yazılmış"], 0, "Açılan her parantez kapatılmalıdır.")
    ]
  },
  {
    baslik: "Değişkenler",
    sure: "5 dakika",
    aciklama: "Değişkenler, bilgileri daha sonra kullanabilmek için saklamanı sağlar.",
    konu: 'Bir değişkene isim verip değer atayabilirsin. Örneğin isim = "Ada" yazarsan isim değişkeninde Ada metni saklanır. Yeni değer atarsan eskisinin yerine geçer. Değişken adı sayıyla başlayamaz ve boşluk içeremez. Büyük ve küçük harf farklıdır: ad ile Ad iki ayrı değişkendir. Tırnak içindeki yazı olduğu gibi yazdırılır: print("isim") ekrana isim yazar, print(isim) ise değişkenin değerini yazar.',
    ornek: 'isim = "Ada"\nprint(isim)',
    sorular: [
      soru("cikti", "Bu kod ekrana ne yazdırır?", 'isim = "Ece"\nprint(isim)',
        ["isim", "Ece", "print(isim)"], 1, "isim değişkeninin içinde Ece metni saklanır. print(isim) bu değeri gösterir."),
      soru("bilgi", "Değişken ne işe yarar?", "",
        ["Bilgiyi saklayıp sonra kullanmamızı sağlar", "Programı hızlandırır", "Ekranın rengini değiştirir"], 0, "Değişkenler değerlere isim verir ve onları saklar."),
      soru("bosluk", "Boşluğa ne gelmeli ki kod Ada yazdırsın?", '____ = "Ada"\nprint(isim)',
        ["isim", "print", '"Ada"'], 0, "print(isim) çalışması için değişkenin adı isim olmalı."),
      soru("cikti", "Bu kod ekrana ne yazdırır?", "x = 5\nx = 9\nprint(x)",
        ["5", "9", "14"], 1, "Yeni değer atanınca eski değerin yerine geçer."),
      soru("hata", "Bu kodda hata nerede?", "1sayi = 10",
        ["Değişken adı sayıyla başlayamaz", "10 yazılamaz", "= işareti yanlış"], 0, "Değişken adı harf veya alt çizgiyle başlamalıdır."),
      soru("cikti", "Bu kod ekrana ne yazdırır?", 'sehir = "Manisa"\nprint("sehir")',
        ["Manisa", "sehir", "Hata verir"], 1, "Tırnak içindeki yazı olduğu gibi yazdırılır. Değeri görmek için tırnaksız print(sehir) yazılır."),
      soru("bilgi", "Hangi değişken adı geçerlidir?", "",
        ["yas sayisi", "2yas", "yas_sayisi"], 2, "Boşluk kullanılamaz, sayıyla başlanamaz. Alt çizgi kullanılabilir."),
      soru("hata", "Bu kod neden hata verir?", 'ad = "Ali"\nprint(Ad)',
        ["Ad ve ad farklıdır, büyük-küçük harf önemlidir", "print kullanılamaz", "Ali tırnaksız yazılmalı"], 0, "Python büyük-küçük harfe duyarlıdır; Ad tanımlanmamıştır.")
    ]
  },
  {
    baslik: "Sayılar ve işlemler",
    sure: "4 dakika",
    aciklama: "Python ile sayılar üzerinde matematiksel işlemler yapabilirsin.",
    konu: "Toplama için +, çıkarma için -, çarpma için * ve bölme için / kullanılır. Çarpma ve bölme, toplama ve çıkarmadan önce yapılır; parantez bu sırayı değiştirir. Bölme sonucu ondalıklı olabilir. İşlem sonucunu bir değişkende de saklayabilirsin.",
    ornek: "toplam = 8 + 4\nprint(toplam)\nprint(10 / 4)",
    sorular: [
      soru("cikti", "Bu kod hangi sonucu verir?", "print(6 + 3)", ["63", "9", "18"], 1, "6 ile 3 toplanır ve sonuç 9 olur."),
      soru("cikti", "Bu kod hangi sonucu verir?", "print(10 - 4)", ["14", "6", "104"], 1, "10 eksi 4, 6 eder."),
      soru("cikti", "Bu kod hangi sonucu verir?", "print(2 * 5)", ["7", "25", "10"], 2, "Çarpma için * kullanılır: 2 çarpı 5 = 10."),
      soru("cikti", "Bu kod hangi sonucu verir?", "print(10 / 4)", ["2", "2.5", "3"], 1, "Bölme sonucu ondalıklı olabilir: 10 bölü 4 = 2.5."),
      soru("cikti", "Bu kod hangi sonucu verir?", "print(2 + 3 * 4)", ["20", "14", "24"], 1, "Önce çarpma yapılır: 3 * 4 = 12, sonra 2 + 12 = 14."),
      soru("bosluk", "Sonucun 12 olması için boşluğa ne gelmeli?", "toplam = 8 ____ 4\nprint(toplam)",
        ["+", "-", "*"], 0, "8 + 4 = 12."),
      soru("cikti", "Bu kod ekrana ne yazdırır?", "a = 5\nb = 3\nprint(a * b)", ["8", "15", "53"], 1, "5 ile 3 çarpılır: 15."),
      soru("hata", "Bu kodda hata nerede?", "print(4 x 3)",
        ["Çarpma için x değil * kullanılır", "Parantez eksik", "4 yazılamaz"], 0, "Python'da çarpma işareti * karakteridir.")
    ]
  },
  {
    baslik: "Metinleri birleştirme",
    sure: "4 dakika",
    aciklama: "Metinleri + işaretiyle birleştirerek yeni bir metin oluşturabilirsin.",
    konu: 'İki metni birleştirmek için + kullanılır. Boşluk da bir karakterdir. "Merhaba " metninin sonunda boşluk olduğu için sonraki kelime bitişik görünmez. Bir metni birkaç kez tekrarlamak için * kullanılır. Metinle sayı + ile birleşmez; sayıyı önce str() ile metne çevirmelisin.',
    ornek: 'ad = "Ada"\nprint("Merhaba " + ad)\nprint("Ha" * 3)',
    sorular: [
      soru("cikti", "Bu ifadenin sonucu nedir?", 'print("Kod" + "lama")', ["Kod lama", "Kodlama", "Kod + lama"], 1,
        'İki metin araya boşluk eklenmeden birleştirilir: "Kodlama".'),
      soru("cikti", "Bu kod ekrana ne yazdırır?", 'print("Merhaba " + "Ada")', ["MerhabaAda", "Merhaba Ada", "Merhaba + Ada"], 1,
        "Merhaba metninin sonundaki boşluk korunur."),
      soru("cikti", "Bu kod ekrana ne yazdırır?", 'print("Ha" * 3)', ["Ha 3", "HaHaHa", "Ha Ha Ha"], 1, "* metni belirtilen sayıda tekrar eder."),
      soru("cikti", "Bu kod ekrana ne yazdırır?", 'print("a" + "b" + "c")', ["abc", "a b c", "a+b+c"], 0, "Üç metin yan yana birleştirilir."),
      soru("bilgi", "Metinleri birleştirmek için hangi işaret kullanılır?", "", ["+", "&", "#"], 0, "Python'da metin birleştirme operatörü + işaretidir."),
      soru("bosluk", "Boşluğa ne gelmeli ki Merhaba Ece yazsın?", 'ad = "Ece"\nprint("Merhaba " ____ ad)', ["+", "-", "/"], 0,
        "+ metni değişkenle birleştirir."),
      soru("cikti", "Bu kod ekrana ne yazdırır?", 'print("5" + "5")', ["10", "55", "Hata verir"], 1, "Tırnak içindeki 5 sayı değil metindir; metinler yan yana birleşir."),
      soru("hata", "Bu kod neden hata verir?", 'print("Yaş: " + 15)',
        ["Metinle sayı + ile birleşmez, sayı str() ile çevrilmeli", "print yanlış yazılmış", "Tırnak fazla"], 0, 'Doğrusu: print("Yaş: " + str(15)).')
    ]
  },
  {
    baslik: "Kullanıcıdan bilgi alma",
    sure: "5 dakika",
    aciklama: "input() komutu, program çalışırken kullanıcıdan bilgi almanı sağlar.",
    konu: "input() komutu ekranda bir soru gösterebilir ve kullanıcının yazdığı metni alır. Gelen cevabı bir değişkende saklayabilirsin. input() her zaman metin (str) verir; girilen sayıyla işlem yapmak için int() ile çevirmen gerekir.",
    ornek: 'isim = input("Adın ne? ")\nprint("Selam " + isim)',
    sorular: [
      soru("bilgi", "Kullanıcıdan klavyeyle bilgi almak için hangi komut kullanılır?", "", ["input()", "print()", "answer()"], 0,
        "input() kullanıcıdan bir giriş alır ve bu değeri geri döndürür."),
      soru("cikti", "Kullanıcı Ali yazarsa ekrana ne gelir?", 'isim = input("Adın? ")\nprint("Selam " + isim)',
        ["Selam isim", "Selam Ali", "Selam"], 1, "Girilen değer isim değişkeninde saklanır ve metne eklenir."),
      soru("bilgi", "input() komutu hangi türde değer verir?", "", ["Her zaman metin (str)", "Her zaman sayı", "Her zaman True/False"], 0,
        "Kullanıcı 5 yazsa bile input() bunu metin olarak verir."),
      soru("bosluk", "Boşluğa ne gelmeli?", 'isim = ____("Adın ne? ")', ["print", "input", "ask"], 1, "Bilgi almak için input() kullanılır."),
      soru("hata", "Kullanıcı 7 girince bu kod neden hata verir?", 'yas = input("Yaş: ")\nprint(yas + 1)',
        ["input() metin verir, sayıya int() ile çevrilmeli", "print kullanılamaz", "1 yazılamaz"], 0,
        'yas bir metindir; metne sayı eklenemez. Doğrusu: int(input("Yaş: ")) + 1.'),
      soru("bosluk", "Girilen metni tam sayıya çevirmek için boşluğa ne gelmeli?", 'sayi = ____(input("Sayı: "))',
        ["int", "print", "text"], 0, "int() metni tam sayıya çevirir."),
      soru("cikti", "Kullanıcı 4 girerse ekrana ne yazılır?", 's = int(input("Sayı: "))\nprint(s * 2)', ["44", "8", "Hata verir"], 1,
        "4 sayıya çevrilir ve ikiyle çarpılır: 8."),
      soru("bilgi", 'input("Adın ne? ") içindeki yazı ne işe yarar?', "",
        ["Kullanıcıya gösterilen soru metnidir", "Değişkenin adıdır", "Programı durdurur"], 0, "Parantez içindeki metin, kullanıcıya soru olarak gösterilir.")
    ]
  },
  {
    baslik: "Koşullar",
    sure: "5 dakika",
    aciklama: "if ve else komutları, bir koşula göre farklı kodlar çalıştırmanı sağlar.",
    konu: "if bir koşulu kontrol eder. Koşul doğruysa altındaki girintili kod çalışır. İstersen koşul doğru değilken çalışacak kodu else ile yazabilirsin. Birden fazla durum için elif kullanılır. Karşılaştırmada ==, !=, >, <, >=, <= yazılır. Eşit mi diye sorarken == kullanılır; tek = değer atamak içindir. if satırının sonuna iki nokta konur.",
    ornek: 'yas = 18\nif yas >= 18:\n    print("Yetişkin")\nelse:\n    print("Genç")',
    sorular: [
      soru("bilgi", "Python'da koşul kontrolü için hangi kelime kullanılır?", "", ["when", "if", "check"], 1, "if, verilen koşulun doğru olup olmadığını kontrol eder."),
      soru("cikti", "Bu kod ekrana ne yazdırır?", 'yas = 16\nif yas >= 18:\n    print("Yetişkin")\nelse:\n    print("Genç")',
        ["Yetişkin", "Genç", "Hiçbir şey"], 1, "16, 18'den küçük olduğu için else bloğu çalışır."),
      soru("cikti", "Bu kod ekrana ne yazdırır?", 'x = 4\nif x > 5:\n    print("Büyük")\nelse:\n    print("Küçük")',
        ["Büyük", "Küçük", "Hiçbir şey"], 1, "4, 5'ten büyük değildir; else çalışır."),
      soru("bosluk", "20 yaşında biri için Yetişkin yazması istiyoruz. Boşluğa ne gelmeli?", 'yas = 20\nif yas ____ 18:\n    print("Yetişkin")',
        [">=", "<", "=="], 0, "20 >= 18 doğrudur; > ve >= burada işe yarar, < ve == yaramaz."),
      soru("hata", "Bu kodda hata nerede?", 'if yas = 18:\n    print("Tamam")',
        ["Karşılaştırma için == kullanılmalı", "print yanlış", "İki nokta fazla"], 0, "Tek = değer atar. Eşitliği sormak için == yazılır."),
      soru("hata", "Bu kodda hata nerede?", 'if yas >= 18\n    print("Tamam")',
        ["if satırının sonunda iki nokta eksik", "Girinti fazla", "print küçük yazılmalı"], 0, "if satırının sonuna : konmalıdır."),
      soru("cikti", "Bu kod ekrana ne yazdırır?", 'a = 3\nif a > 5:\n    print("X")\nprint("Y")', ["X", "Y", "X ve Y"], 1,
        'print("Y") girintisiz olduğu için if bloğunun dışındadır ve her zaman çalışır.'),
      soru("cikti", "Bu kod ekrana ne yazdırır?", 'puan = 55\nif puan >= 70:\n    print("A")\nelif puan >= 50:\n    print("B")\nelse:\n    print("C")',
        ["A", "B", "C"], 1, "55, 70'ten küçük ama 50'den büyük. İlk doğru koşul elif olur.")
    ]
  },
  {
    baslik: "İlk mini projen",
    sure: "5 dakika",
    aciklama: "Şimdi öğrendiklerini bir araya getirerek küçük bir programı tamamlayalım.",
    konu: "Bir programda değişkenleri, print() komutunu ve metinleri birlikte kullanabilirsin. Küçük programlar genelde girdi alır, bir işlem yapar ve sonucu yazdırır. Önce adımları düşün, sonra kodla; kodunu küçük parçalara ayırmak hata bulmayı kolaylaştırır.",
    ornek: 'oyun = "SYNTAX"\nmesaj = "Hoş geldin " + oyun\nprint(mesaj)',
    sorular: [
      soru("bilgi", "Bir değişkenin içindeki mesajı ekrana yazdırmak için hangisi doğrudur?", "",
        ["print(mesaj)", "show mesaj", "mesaj = print"], 0, "print(mesaj), mesaj değişkeninde saklanan değeri ekrana yazdırır."),
      soru("cikti", "Bu kod ekrana ne yazdırır?", 'oyun = "SYNTAX"\nmesaj = "Hoş geldin " + oyun\nprint(mesaj)',
        ["Hoş geldin oyun", "Hoş geldin SYNTAX", "mesaj"], 1, "Metin ile değişkenin değeri birleştirilir."),
      soru("cikti", "Bu kod ekrana ne yazdırır?", 'ad = "Ada"\nyas = 15\nprint(ad, yas)', ["Ada15", "Ada 15", "ad yas"], 1,
        "Virgülle ayrılan değerlerin arasına boşluk konur."),
      soru("bosluk", "Boşluğa ne gelmeli?", 'isim = input("Adın: ")\nprint("Merhaba, " ____ isim)', ["+", "-", "*"], 0, "Metinler + ile birleştirilir."),
      soru("cikti", "Bu kod ekrana ne yazdırır?", 'puan = 80\nif puan >= 50:\n    print("Geçtin")\nelse:\n    print("Kaldın")',
        ["Geçtin", "Kaldın", "Hiçbir şey"], 0, "80, 50'den büyük olduğu için if bloğu çalışır."),
      soru("bilgi", "Küçük bir programın tipik akışı hangisidir?", "",
        ["Girdi al, işle, sonucu yazdır", "Sonucu yaz, sonra girdi al", "Yalnızca değişken oluştur"], 0, "Girdi, işlem ve çıktı: programların temel akışı budur."),
      soru("hata", "Bu kod neden hata verir?", 'mesaj = "Selam"\nprint(mesaj)\nprint(mesj)',
        ["mesj adında bir değişken yok (yazım hatası)", "print iki kez kullanılamaz", "Selam tırnaksız yazılmalı"], 0,
        "Değişken adı tam aynı yazılmalıdır. mesj tanımlanmamıştır."),
      soru("cikti", "Bu kod ekrana ne yazdırır?", 'a = 4\nb = 6\ntoplam = a + b\nprint("Toplam:", toplam)',
        ["Toplam: 10", "Toplam: a + b", "Toplam:10"], 0, "a + b = 10; virgül araya boşluk koyar.")
    ]
  }
];
