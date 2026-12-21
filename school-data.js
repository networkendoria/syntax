// SYNTAX Okul Derslerim — kullanıcının gönderdiği PDF notlarından derlenmiştir.
window.SYNTAX_SCHOOL = [
 {
  "id": "algoritma",
  "ders": "Bilişim / Programlama Temelleri",
  "baslik": "Algoritmik Düşünme ve Tasarım",
  "seviye": "9. sınıf",
  "sure": "15 dk",
  "kaynaklar": [
   "1_ALGORİTMİK DÜŞÜNME VE TASARIM.pdf",
   "1_1 Sözde Kod2.pdf"
  ],
  "konular": [
   {
    "baslik": "Problem analizi",
    "icerik": "Bir problemi çözmek için gerekli girdiler belirlenir, bu veriler üzerinde yapılacak matematiksel veya mantıksal işlemler tanımlanır ve beklenen çıktı netleştirilir. PDF bu süreci problem analizi olarak tanımlar.",
    "kod": "Girdi: iki sayı\nİşlem: sayıları topla\nÇıktı: toplam"
   },
   {
    "baslik": "Problemi bileşenlerine ayırma",
    "icerik": "Büyük ve karmaşık bir problem daha küçük, anlamlı ve yönetilebilir alt problemlere ayrılır. Notta bu yaklaşım Decomposition olarak adlandırılır."
   },
   {
    "baslik": "Girdi–İşlem–Çıktı (GİÇ)",
    "icerik": "Girdi sisteme alınan ham veridir. İşlem bu veriler üzerinde yapılan matematiksel veya mantıksal çalışmadır. Çıktı kullanıcıya sunulan sonuçtur.",
    "kod": "sayi1 = 5\nsayi2 = 7\ntoplam = sayi1 + sayi2\nprint(toplam)"
   },
   {
    "baslik": "Sözde kod ve dry run",
    "icerik": "Sözde kod, algoritmanın günlük dile yakın, net ve komut tabanlı ifadelerle yazılmasıdır. Dry run, algoritmayı bilgisayara aktarmadan önce kâğıt üzerinde adım adım işletip değişken değerlerini izlemektir.",
    "kod": "1. Başla\n2. sayı1 değerini oku\n3. sayı2 değerini oku\n4. toplam = sayı1 + sayı2\n5. toplamı yaz\n6. Bitir"
   },
   {
    "baslik": "Akış şeması",
    "icerik": "Akış şeması, algoritma adımlarının standart geometrik semboller ve oklarla görsel olarak modellenmesidir."
   }
  ],
  "sorular": [
   {
    "soru": "GİÇ modelinde klavyeden yazılan isim hangi bileşendir?",
    "secenekler": [
     "Girdi",
     "İşlem",
     "Çıktı"
    ],
    "dogru": 0,
    "aciklama": "Kullanıcıdan alınan ham veri girdidir."
   },
   {
    "soru": "Dry run ne anlama gelir?",
    "secenekler": [
     "Kodu internete yüklemek",
     "Algoritmayı elle adım adım izlemek",
     "Programı hızlandırmak"
    ],
    "dogru": 1,
    "aciklama": "Dry run, algoritmayı kâğıt üzerinde adım adım izlemektir."
   },
   {
    "soru": "Büyük bir problemin daha küçük alt problemlere ayrılmasına ne denir?",
    "secenekler": [
     "Decomposition",
     "Dry run",
     "Girdi"
    ],
    "dogru": 0,
    "aciklama": "Notta bu yaklaşım Decomposition olarak adlandırılır."
   },
   {
    "soru": "Akış şeması neyi ifade eder?",
    "secenekler": [
     "Algoritma adımlarının geometrik sembollerle ve oklarla görselleştirilmesini",
     "Programın daha hızlı çalışmasını",
     "Verilerin silinmesini"
    ],
    "dogru": 0,
    "aciklama": "Akış şeması, adımları standart geometrik semboller ve oklarla gösterir."
   },
   {
    "soru": "Algoritma nedir?",
    "secenekler": [
     "Bir problemi çözmek için izlenen adım adım yol",
     "Bir programlama dilinin adı",
     "Bilgisayarın bir donanım parçası"
    ],
    "dogru": 0,
    "aciklama": "Algoritma, bir problemin çözümü için sıralı ve net adımlardan oluşur."
   },
   {
    "soru": "Klavyeden girilen iki sayının toplamı ekranda gösteriliyor. Toplam hangi GİÇ bileşenidir?",
    "secenekler": [
     "Girdi",
     "İşlem",
     "Çıktı"
    ],
    "dogru": 2,
    "aciklama": "Ekranda gösterilen sonuç çıktıdır. Toplama ise işlemdir."
   },
   {
    "soru": "Sözde kod (pseudo code) için hangisi doğrudur?",
    "secenekler": [
     "Belirli bir dilin kurallarıyla yazılır",
     "Algoritmayı günlük dile yakın biçimde anlatır",
     "Bilgisayar tarafından doğrudan çalıştırılır"
    ],
    "dogru": 1,
    "aciklama": "Sözde kod, belirli bir dile bağlı olmadan algoritmayı anlaşılır şekilde yazmak içindir."
   },
   {
    "soru": "Akış şemasında karar (koşul) adımı genellikle hangi şekille gösterilir?",
    "secenekler": [
     "Elmas (eşkenar dörtgen)",
     "Dikdörtgen",
     "Daire"
    ],
    "dogru": 0,
    "aciklama": "Evet/Hayır gibi karar adımları elmas şekliyle gösterilir."
   },
   {
    "soru": "Bir problemi çözmeden önce yapılacak ilk iş hangisi olmalıdır?",
    "secenekler": [
     "Hemen kod yazmak",
     "Problemi anlayıp ne istendiğini belirlemek",
     "Çıktıyı tahmin etmek"
    ],
    "dogru": 1,
    "aciklama": "Önce problem analiz edilir: girdi, işlem ve çıktı belirlenir."
   },
   {
    "soru": "Problemi alt parçalara bölmenin temel faydası nedir?",
    "secenekler": [
     "Çözümü daha yönetilebilir ve anlaşılır kılar",
     "Programı daha yavaş yapar",
     "Hataları gizler"
    ],
    "dogru": 0,
    "aciklama": "Küçük parçalar daha kolay çözülür ve test edilir."
   }
  ]
 },
 {
  "id": "veriler",
  "ders": "Bilişim / Programlama Temelleri",
  "baslik": "Değişkenler ve Veri Türleri",
  "seviye": "9. sınıf",
  "sure": "15 dk",
  "kaynaklar": [
   "2_TEMEL PROGRAMLAMA YAPILARI_ogr1.pdf",
   "2_TEMEL PROGRAMLAMA YAPILARI_ogr4.pdf",
   "2_1-VeriTürleri2-ÖDEV.pdf"
  ],
  "konular": [
   {
    "baslik": "Programlama dilleri",
    "icerik": "Programlama dili; bilgisayar, telefon, robot veya akıllı cihazlara görevleri nasıl gerçekleştireceklerini bildirmek için kullanılan yapılandırılmış sistemdir. Her dilin söz dizimi kuralları vardır."
   },
   {
    "baslik": "Dil seviyeleri ve Python",
    "icerik": "PDF'de Assembly düşük seviyeye; Python, Java, C# ve JavaScript yüksek seviyeye örnek verilir. Python yüksek seviyeli, yorumlanabilen, geniş kütüphane desteğine sahip ve nesne yönelimli bir dil olarak tanımlanır. 1991'de Guido van Rossum tarafından geliştirilmiştir."
   },
   {
    "baslik": "Değişken isimlendirme",
    "icerik": "Değişken adları büyük-küçük harfe duyarlıdır. Harf veya alt çizgiyle başlamalıdır; sayı başta kullanılamaz. Boşluk ve özel karakterler kullanılmaz. Ayrılmış kelimeler değişken adı yapılmamalıdır. PDF farklı dillerle uyum için Türkçe karakter kullanmamayı önerir.",
    "kod": "kullanici_adi = \"Ada\"\nyas = 15\n_sayi = 10\n# 1sayi ve kitap ismi uygun değildir."
   },
   {
    "baslik": "Temel veri türleri",
    "icerik": "Ödevdeki temel türler int, float, str ve bool olarak verilmiştir. int tam sayılar; float ondalıklı sayılar; str metinler; bool True/False değerleri için kullanılır.",
    "kod": "yas = 15       # int\nboy = 1.72      # float\nisim = \"Ada\"  # str\naktif = True    # bool"
   }
  ],
  "sorular": [
   {
    "soru": "3.14 değeri için hangi veri türü uygundur?",
    "secenekler": [
     "int",
     "float",
     "bool"
    ],
    "dogru": 1,
    "aciklama": "Ondalıklı sayılar float türüyle tutulur."
   },
   {
    "soru": "True değeri hangi veri türündedir?",
    "secenekler": [
     "str",
     "float",
     "bool"
    ],
    "dogru": 2,
    "aciklama": "True ve False mantıksal bool değerleridir."
   },
   {
    "soru": "Hangi değişken adı kurala uygundur?",
    "secenekler": [
     "1adet",
     "kitap ismi",
     "_telefonNo"
    ],
    "dogru": 2,
    "aciklama": "Alt çizgiyle başlamak mümkündür; boşluk ve sayı ile başlangıç uygun değildir."
   },
   {
    "soru": "\"Ada\" değeri hangi veri türündedir?",
    "secenekler": [
     "int",
     "str",
     "float"
    ],
    "dogru": 1,
    "aciklama": "Tırnak içindeki metinler str türündedir."
   },
   {
    "soru": "Python'da değişken adları için hangisi doğrudur?",
    "secenekler": [
     "Büyük-küçük harfe duyarlıdır",
     "Büyük-küçük harfe duyarlı değildir",
     "Boşluk içerebilir"
    ],
    "dogru": 0,
    "aciklama": "yas ile Yas farklı değişkenlerdir."
   },
   {
    "soru": "Python hangi yıl, kim tarafından geliştirilmiştir?",
    "secenekler": [
     "1991 · Guido van Rossum",
     "1985 · Guido van Rossum",
     "1991 · Bill Gates"
    ],
    "dogru": 0,
    "aciklama": "Notta Python'un 1991'de Guido van Rossum tarafından geliştirildiği yazar."
   },
   {
    "soru": "type(10) ifadesi hangi veri türünü gösterir?",
    "secenekler": [
     "int",
     "float",
     "str"
    ],
    "dogru": 0,
    "aciklama": "10 tam sayıdır, yani int."
   },
   {
    "soru": "Hangi değişken adı geçersizdir?",
    "secenekler": [
     "sayi1",
     "1sayi",
     "_sayi"
    ],
    "dogru": 1,
    "aciklama": "Değişken adı sayıyla başlayamaz."
   },
   {
    "soru": "Python hangi tür bir programlama dilidir?",
    "secenekler": [
     "Yüksek seviyeli",
     "Makine dili",
     "Yalnızca donanım dili"
    ],
    "dogru": 0,
    "aciklama": "Python, insan diline yakın, yüksek seviyeli bir dildir."
   },
   {
    "soru": "Aşağıdakilerden hangisi alçak seviyeli dile örnektir?",
    "secenekler": [
     "Assembly",
     "Python",
     "Scratch"
    ],
    "dogru": 0,
    "aciklama": "Assembly, donanıma yakın alçak seviyeli bir dildir."
   },
   {
    "soru": "Ad ve ad değişkenleri için hangisi doğrudur?",
    "secenekler": [
     "Python'da iki ayrı değişkendir",
     "Aynı değişkendir",
     "Hata verir"
    ],
    "dogru": 0,
    "aciklama": "Python büyük-küçük harfe duyarlıdır."
   },
   {
    "soru": "x = '5' ifadesinde x hangi türdedir?",
    "secenekler": [
     "int",
     "str",
     "float"
    ],
    "dogru": 1,
    "aciklama": "Tırnak içindeki değer metindir (str)."
   }
  ]
 },
 {
  "id": "print",
  "ders": "Bilişim / Programlama Temelleri",
  "baslik": "Print Komutu",
  "seviye": "9. sınıf",
  "sure": "12 dk",
  "kaynaklar": [
   "2_TEMEL PROGRAMLAMA YAPILARI_ogr2.pdf",
   "2_3-PrintKomutu2_ödev.pdf",
   "7-12-26TarihliÖdevinCevapları.pdf"
  ],
  "konular": [
   {
    "baslik": "Ekrana çıktı yazdırma",
    "icerik": "print() komutu ekrana metin, değişken veya işlem sonucu yazdırır. Metinler tırnak içinde yazılır.",
    "kod": "print(\"Merhaba Dünya\")"
   },
   {
    "baslik": "Birden fazla değer",
    "icerik": "print() içinde virgülle ayrılan değerler varsayılan olarak aralarına boşluk konularak yazdırılır.",
    "kod": "ad = \"Ali\"\nsehir = \"Manisa\"\nprint(\"Merhaba\", ad, sehir)"
   },
   {
    "baslik": "Metin birleştirme ve tekrar",
    "icerik": "Metinlerde + birleştirme, * ise metni belirtilen sayıda tekrar etme amacıyla kullanılabilir.",
    "kod": "print(\"A\" * 4)\nprint(\"Kod\" + \"lama\")"
   },
   {
    "baslik": "Satır ve ayraç ayarları",
    "icerik": "PDF çalışma sorularında \\n ile alt satıra geçme; sep parametresiyle ayırıcıyı ve end parametresiyle satır sonu davranışını değiştirme örnekleri bulunur.",
    "kod": "print(\"Mesleki ve\\nTeknik\")\nprint(\"2026\", \"Python\", sep=\":\")"
   }
  ],
  "sorular": [
   {
    "soru": "print(\"A\" * 3) kodunun çıktısı nedir?",
    "kod": "print(\"A\" * 3)",
    "secenekler": [
     "AAA",
     "A3",
     "A A A"
    ],
    "dogru": 0,
    "aciklama": "Metin * 3 ifadesi metni üç kez tekrarlar."
   },
   {
    "soru": "print(\"Kod\" + \"lama\") çıktısı nedir?",
    "kod": "print(\"Kod\" + \"lama\")",
    "secenekler": [
     "Kod lama",
     "Kodlama",
     "Kod + lama"
    ],
    "dogru": 1,
    "aciklama": "+ iki metni doğrudan birleştirir."
   },
   {
    "soru": "print(\"Merhaba\", \"Ali\") çıktısı nedir?",
    "kod": "print(\"Merhaba\", \"Ali\")",
    "secenekler": [
     "Merhaba Ali",
     "MerhabaAli",
     "Merhaba, Ali"
    ],
    "dogru": 0,
    "aciklama": "Virgülle ayrılan değerlerin arasına varsayılan olarak boşluk konur."
   },
   {
    "soru": "Aşağıdaki kodun çıktısı nedir?",
    "kod": "print(\"2026\", \"Python\", sep=\":\")",
    "secenekler": [
     "2026:Python",
     "2026 : Python",
     "2026 Python:"
    ],
    "dogru": 0,
    "aciklama": "sep parametresi değerlerin arasına konacak ayırıcıyı belirler."
   },
   {
    "soru": "Metnin içindeki \\n ne işe yarar?",
    "secenekler": [
     "Alt satıra geçirir",
     "Metni siler",
     "Sadece boşluk bırakır"
    ],
    "dogru": 0,
    "aciklama": "\\n, çıktıda alt satıra geçmek için kullanılır."
   },
   {
    "soru": "print(\"a\", \"b\", sep=\"-\") çıktısı nedir?",
    "secenekler": [
     "a-b",
     "a b",
     "ab-"
    ],
    "dogru": 0,
    "aciklama": "sep, değerler arasına konacak ayracı belirler."
   },
   {
    "soru": "print(\"3\" + \"4\") çıktısı nedir?",
    "secenekler": [
     "7",
     "34",
     "Hata verir"
    ],
    "dogru": 1,
    "aciklama": "Tırnaklı değerler metindir; + onları birleştirir."
   },
   {
    "soru": "print(\"A\", end=\"\")\nprint(\"B\") çıktısı nedir?",
    "secenekler": [
     "A ve B alt alta",
     "AB",
     "A B"
    ],
    "dogru": 1,
    "aciklama": "end=\"\" satır sonunu boş yapar, bir sonraki print aynı satırda devam eder."
   },
   {
    "soru": "Ekrana iki satır yazdırmak için metin içine hangisi konur?",
    "secenekler": [
     "\\n",
     "\\t",
     "\\s"
    ],
    "dogru": 0,
    "aciklama": "\\n yeni satıra geçirir."
   },
   {
    "soru": "print(\"Ha\" * 2 + \"!\") çıktısı nedir?",
    "secenekler": [
     "HaHa!",
     "Ha2!",
     "Ha!Ha!"
    ],
    "dogru": 0,
    "aciklama": "Önce çarpma yapılır: HaHa, sonra + ile ! eklenir."
   },
   {
    "soru": "Metin içinde çift tırnak göstermek için hangi yöntem uygundur?",
    "secenekler": [
     "Metni tek tırnakla yazmak",
     "Tırnak kullanmamak",
     "Metni parantezsiz yazmak"
    ],
    "dogru": 0,
    "aciklama": "Metni tek tırnakla yazarsan içinde çift tırnak kullanabilirsin."
   }
  ]
 },
 {
  "id": "operatorler",
  "ders": "Bilişim / Programlama Temelleri",
  "baslik": "Aritmetik ve Karşılaştırma Operatörleri",
  "seviye": "9. sınıf",
  "sure": "15 dk",
  "kaynaklar": [
   "2_TEMEL PROGRAMLAMA YAPILARI_ogr3.pdf",
   "2_TEMEL PROGRAMLAMA YAPILARI_ogr6.pdf",
   "2_TEMEL PROGRAMLAMA YAPILARI_ogr8.pdf",
   "2_6-Operatörler-Aritmetiksel&Karşılaştırma_ODEV-1.pdf",
   "DOC-20261103-WA0001.pdf"
  ],
  "konular": [
   {
    "baslik": "Aritmetik operatörler",
    "icerik": "Notlarda toplama +, çıkarma -, çarpma *, bölme /, tam bölme //, mod alma % ve üs alma ** işlemleri kullanılır.",
    "kod": "a = 7\nb = 2\nprint(a + b)  # 9\nprint(a // b) # 3\nprint(a % b)  # 1\nprint(a ** b) # 49"
   },
   {
    "baslik": "Karşılaştırma operatörleri",
    "icerik": "Karşılaştırmaların sonucu True veya False olur. Notlarda >, <, >=, <=, == ve != operatörleri kullanılır.",
    "kod": "a = 10\nb = 5\nprint(a > b)  # True\nprint(a == b) # False"
   },
   {
    "baslik": "Mantıksal operatörler",
    "icerik": "Çalışma sorularında and, or ve not kullanılarak birden fazla koşulun mantıksal sonucu incelenir.",
    "kod": "a = 5\nb = 3\nprint(a > 10 and b < 5)\nprint(a == 5 or b > 10)"
   }
  ],
  "sorular": [
   {
    "soru": "17 // 5 işleminin sonucu nedir?",
    "kod": "print(17 // 5)",
    "secenekler": [
     "3",
     "3.4",
     "2"
    ],
    "dogru": 0,
    "aciklama": "// tam bölme sonucunun tam kısmını verir."
   },
   {
    "soru": "10 != 5 ifadesinin sonucu nedir?",
    "kod": "print(10 != 5)",
    "secenekler": [
     "True",
     "False",
     "10"
    ],
    "dogru": 0,
    "aciklama": "!= eşit değildir karşılaştırmasıdır."
   },
   {
    "soru": "17 % 5 işleminin sonucu nedir?",
    "kod": "print(17 % 5)",
    "secenekler": [
     "2",
     "3",
     "3.4"
    ],
    "dogru": 0,
    "aciklama": "% operatörü bölümden kalanı verir: 17 = 3·5 + 2."
   },
   {
    "soru": "2 ** 3 işleminin sonucu nedir?",
    "kod": "print(2 ** 3)",
    "secenekler": [
     "6",
     "8",
     "5"
    ],
    "dogru": 1,
    "aciklama": "** üs alma operatörüdür: 2 üzeri 3 = 8."
   },
   {
    "soru": "İki değerin eşit olup olmadığını kontrol etmek için hangi operatör kullanılır?",
    "secenekler": [
     "=",
     "==",
     "!="
    ],
    "dogru": 1,
    "aciklama": "= değer atar, == ise iki değeri karşılaştırır."
   },
   {
    "soru": "Aşağıdaki kodun çıktısı nedir?",
    "kod": "a = 5\nb = 3\nprint(a > 10 and b < 5)",
    "secenekler": [
     "True",
     "False",
     "Hata verir"
    ],
    "dogru": 1,
    "aciklama": "a > 10 False olduğu için and ifadesinin sonucu False olur."
   },
   {
    "soru": "15 % 4 işleminin sonucu nedir?",
    "secenekler": [
     "3",
     "4",
     "3.75"
    ],
    "dogru": 0,
    "aciklama": "% kalanı verir: 15 = 4*3 + 3."
   },
   {
    "soru": "7 / 2 işleminin sonucu nedir?",
    "secenekler": [
     "3.5",
     "3",
     "4"
    ],
    "dogru": 0,
    "aciklama": "/ bölmesi ondalıklı sonuç verir."
   },
   {
    "soru": "5 >= 5 ifadesinin sonucu nedir?",
    "secenekler": [
     "True",
     "False",
     "Hata verir"
    ],
    "dogru": 0,
    "aciklama": ">= büyük veya eşit demektir; 5, 5'e eşittir."
   },
   {
    "soru": "not True ifadesinin sonucu nedir?",
    "secenekler": [
     "True",
     "False",
     "None"
    ],
    "dogru": 1,
    "aciklama": "not, değeri tersine çevirir."
   },
   {
    "soru": "True and False ifadesinin sonucu nedir?",
    "secenekler": [
     "True",
     "False",
     "Hata verir"
    ],
    "dogru": 1,
    "aciklama": "and, ikisi de True ise True verir."
   },
   {
    "soru": "True or False ifadesinin sonucu nedir?",
    "secenekler": [
     "True",
     "False",
     "Hata verir"
    ],
    "dogru": 0,
    "aciklama": "or, en az biri True ise True verir."
   }
  ]
 },
 {
  "id": "karar",
  "ders": "Bilişim / Programlama Temelleri",
  "baslik": "Karar Yapıları ve Mantıksal Operatörler",
  "seviye": "9. sınıf",
  "sure": "15 dk",
  "kaynaklar": [
   "2_TEMEL PROGRAMLAMA YAPILARI_ogr7.pdf",
   "3_KARAR YAPILARI VE DÖNGÜLER_ogr1.pdf",
   "3_1-if4_AndOrEkranÇıktısı_ogr.pdf",
   "14-12-26TarihliÖdevinCevabı.pdf"
  ],
  "konular": [
   {
    "baslik": "if yapısı",
    "icerik": "if, koşul True olduğunda altındaki girintili kod satırlarını çalıştırır. Koşul False ise bu blok atlanır. if satırının sonunda iki nokta bulunur.",
    "kod": "yas = 17\nif yas >= 18:\n    print(\"Yetişkin\")"
   },
   {
    "baslik": "if–else yapısı",
    "icerik": "Koşul doğruysa if bloğu, yanlışsa else bloğu çalışır. Python'da blokların sınırları girintiyle belirlenir.",
    "kod": "sayi = 8\nif sayi % 2 == 0:\n    print(\"Çift sayı\")\nelse:\n    print(\"Tek sayı\")"
   },
   {
    "baslik": "Girinti",
    "icerik": "if veya else satırından sonra iki nokta kullanılır. Bu yapıların içinde çalışacak komutlar içeri girintilenir. Aynı girinti seviyesindeki satırlar aynı kod bloğuna aittir."
   },
   {
    "baslik": "Koşul ve ekran çıktısı",
    "icerik": "Notlarda değişken değerleri değiştirilerek if/else bloklarının hangi mesajı yazdıracağı ve and/or/not ifadelerinin sonucu çalıştırılmadan önce izlenir.",
    "kod": "a = 30\nif a > 30:\n    print(\"TATİL\")\nelse:\n    print(\"BİTTİ\")"
   }
  ],
  "sorular": [
   {
    "soru": "a = 30 iken aşağıdaki kod ne yazdırır?",
    "kod": "a = 30\nif a > 30:\n    print(\"TATİL\")\nelse:\n    print(\"BİTTİ\")",
    "secenekler": [
     "TATİL",
     "BİTTİ",
     "Çıktı yok"
    ],
    "dogru": 1,
    "aciklama": "30 > 30 koşulu False olduğu için else bloğu çalışır."
   },
   {
    "soru": "Python'da if satırından sonra hangi işaret kullanılır?",
    "secenekler": [
     ":",
     ";",
     ","
    ],
    "dogru": 0,
    "aciklama": "Koşul satırı iki nokta ile biter."
   },
   {
    "soru": "sayi = 8 iken aşağıdaki kod ne yazdırır?",
    "kod": "sayi = 8\nif sayi % 2 == 0:\n    print(\"Çift sayı\")\nelse:\n    print(\"Tek sayı\")",
    "secenekler": [
     "Çift sayı",
     "Tek sayı",
     "Çıktı yok"
    ],
    "dogru": 0,
    "aciklama": "8 % 2 == 0 doğru olduğu için if bloğu çalışır."
   },
   {
    "soru": "Python'da kod bloklarının sınırını ne belirler?",
    "secenekler": [
     "Girinti",
     "Süslü parantez",
     "Noktalı virgül"
    ],
    "dogru": 0,
    "aciklama": "Aynı girinti seviyesindeki satırlar aynı kod bloğuna aittir."
   },
   {
    "soru": "Aşağıdaki kod ne yazdırır?",
    "kod": "x = 3\nif x > 5:\n    print(\"Büyük\")\nelse:\n    print(\"Küçük\")",
    "secenekler": [
     "Büyük",
     "Küçük",
     "Hiçbir şey"
    ],
    "dogru": 1,
    "aciklama": "3, 5'ten büyük değil; else bloğu çalışır."
   },
   {
    "soru": "Koşul False ise if bloğunun içindeki kod ne olur?",
    "secenekler": [
     "Atlanır",
     "Yine de çalışır",
     "Program hata verir"
    ],
    "dogru": 0,
    "aciklama": "if bloğu yalnızca koşul True iken çalışır."
   },
   {
    "soru": "Aşağıdaki kod ne yazdırır?",
    "kod": "yas = 20\nif yas >= 18 and yas < 65:\n    print(\"Çalışabilir\")",
    "secenekler": [
     "Çalışabilir",
     "Hiçbir şey",
     "Hata verir"
    ],
    "dogru": 0,
    "aciklama": "Her iki koşul da True olduğu için yazdırılır."
   },
   {
    "soru": "Bir if bloğunun içindeki satırlar için ne gerekir?",
    "secenekler": [
     "Girinti",
     "Noktalı virgül",
     "Süslü parantez"
    ],
    "dogru": 0,
    "aciklama": "Python'da blokları girinti belirler."
   },
   {
    "soru": "Aşağıdaki kod ne yazdırır?",
    "kod": "n = 4\nif n % 2 == 0:\n    print(\"Çift\")\nelse:\n    print(\"Tek\")",
    "secenekler": [
     "Çift",
     "Tek",
     "Hata verir"
    ],
    "dogru": 0,
    "aciklama": "4 % 2 = 0 olduğu için sayı çifttir."
   },
   {
    "soru": "Python'da \"eşit mi?\" sorusu için hangi işaret kullanılır?",
    "secenekler": [
     "==",
     "=",
     "=>"
    ],
    "dogru": 0,
    "aciklama": "== karşılaştırır, = ise değer atar."
   }
  ]
 }
];
