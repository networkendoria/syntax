# SYNTAX

**Kodlamayı öğrenmenin yeni yolu.**

SYNTAX; yazılım öğrenme dersleri, sınırsız pratik, okul notları ve tarayıcı içinde Python çalışma alanı sunan mobil uyumlu bir eğitim projesidir.

## Özellikler

- Telefon, tablet ve masaüstü uyumlu arayüz
- Python başlangıç öğrenme yolu ve XP ilerlemesi
- Serbest Çalış: konu tekrarı ve seçilebilir testler, enerji sınırı olmadan
- Okul Derslerim: yüklenen PDF notlarından hazırlanmış konu alanları ve testler (her doğru cevap bir kez 5 XP)
- CodeMirror tabanlı Python editörü: sözdizimi renklendirme, satır numaraları, otomatik parantez ve girinti
- Pyodide ile tarayıcı içinde gerçek Python kodu çalıştırma
- Ayrı konsol alanı, hata/çıktı görünümü ve `input()` için konsol giriş satırı
- Web Audio API ile açılıp kapatılabilen ses efektleri ve fon müziği
- Tarayıcıda yerel ilerleme kaydı

## Çalıştırma

1. Depoyu GitHub Pages ile yayınla veya `index.html` dosyasını bir web sunucusunda aç.
2. İlk Python çalıştırmasında Pyodide indirilir. CodeMirror ve Pyodide CDN kaynakları nedeniyle internet bağlantısı gerekir.
3. Python sayfasında kodu yazıp **Çalıştır** düğmesine bas. Masaüstünde Ctrl+Enter kısayolu da kullanılabilir.
4. `input("Adın: ")` gibi girişler için konsolun altındaki kutuya yanıt yazıp Gönder'e bas.

## Python çalışma ortamı hakkında

Kodlar Pyodide kullanılarak tarayıcı içinde WebAssembly üzerinden çalıştırılır; SYNTAX sunucusuna gönderilmez. Bu, standart Python yorumlayıcısına yakın gerçek bir Python çalışma ortamıdır, ancak masaüstü PyCharm'ın tamamı değildir. İşletim sistemi erişimi, yerel dosya sistemi ve bazı yerel paketler farklı veya kısıtlı olabilir. İlk yükleme cihaz ve bağlantı hızına göre zaman alabilir.

## Dosyalar

- `index.html`: sayfa yapısı
- `styles.css`: responsive tasarım
- `app.js`: etkileşimler, ses, Python çalıştırma ve pratik
- `school-data.js`: PDF tabanlı ders içerikleri

## Ses

Ses efektleri ve fon müziği Web Audio API ile üretilir. Tarayıcıların otomatik ses kısıtlamaları nedeniyle ses ve müzik düğmelerine kullanıcı dokunmalıdır. Ses seviyesi müzik kaydırıcısından ayarlanır.

## Bilinen sınırlar

- Pyodide, masaüstü PyCharm'ın debugger, proje yönetimi ve tüm yerel Python paketleri özelliklerini sağlamaz.
- İlk açılışta CodeMirror ve Pyodide için internet gerekir.
- Kullanıcı ilerlemesi şu anda yalnızca aynı tarayıcıdaki localStorage alanında tutulur; hesap ve bulut eşitleme yoktur.
- Python kodu ana tarayıcı iş parçacığında çalışır; sonsuz döngü (`while True:`) sayfayı dondurur, sayfayı yenilemek gerekir.
- `input()` üst düzeyde konsol kutusunu kullanır; fonksiyon içindeki `input()` tarayıcı penceresiyle (prompt) sorulur.
- Bazı Android tarayıcıları arka plana alındığında ses oynatımını duraklatabilir.

## Sonraki geliştirmeler

- Dosya sekmeleri ve birden fazla Python dosyası
- Hata satırına gitme ve daha ayrıntılı çalışma geçmişi
- Dersler için daha fazla soru ve konu bazlı ilerleme
- Kullanıcı hesabı ve bulut senkronizasyonu
- JavaScript, HTML ve CSS öğrenme yolları

---

**SYNTAX** · Merak et. Öğren. Üret.
