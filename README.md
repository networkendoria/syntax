# SYNTAX

**Kodlamayı öğrenmenin yeni yolu.**

SYNTAX, yazılım öğrenmeye yeni başlayan kişilerin konuları küçük derslerle öğrenebilmesi ve öğrendiklerini kısa alıştırmalarla pekiştirebilmesi için hazırlanmış responsive bir web projesidir.

## Özellikler

- Mobil, tablet ve masaüstü ekranlarına uyumlu arayüz
- Python temelleri için 8 adımlı başlangıç öğrenme yolu
- Çoktan seçmeli etkileşimli ders soruları
- Ders tamamlama, XP ve günlük seri takibi
- Tarayıcıda saklanan yerel ilerleme (localStorage)
- Başarı rozetleri
- Başlangıç seviyesinde Python çıktı simülatörü
- Türkçe kullanıcı arayüzü
- Açılıp kapatılabilen kısa ses efektleri
- İsteğe bağlı, düşük seviyeli fon müziği ve ses seviyesi kontrolü
- Sorularda soruyla doğrudan ilgili, eksiksiz Python kod örneği

## Projeyi çalıştırma

1. Bu repository'yi bilgisayarına indir veya GitHub üzerinden aç.
2. `index.html` dosyasını tarayıcıda çalıştır.
3. İstersen VS Code veya başka bir editörle dosyaları düzenle.

Proje şu anda HTML, CSS ve JavaScript kullanır. Kurulum veya paket yükleme gerektirmez.

## Dosya yapısı

```text
syntax/
├── index.html
├── styles.css
├── app.js
└── README.md
```

## Ses sistemi\n\nSes efektleri ve fon müziği tarayıcının Web Audio API özelliğiyle üretilir; harici ses dosyası veya ek paket gerekmez. Tarayıcıların otomatik ses başlatma kısıtlamaları nedeniyle ses ve müzik kullanıcı tarafından açılır.\n\n## Önemli teknik not

Pratik alanındaki editör, başlangıç seviyesinde birkaç Python örneğinin çıktısını göstermek için hazırlanmış küçük bir simülatördür. Gerçek bir Python yorumlayıcısı değildir ve girilen kodları sunucuda çalıştırmaz. Gerçek kod çalıştırma özelliği ilerleyen sürümlerde güvenli ve izole bir çalışma ortamıyla eklenebilir.

Kullanıcı ilerlemesi şu an yalnızca kullanılan tarayıcının `localStorage` alanında tutulur. Hesap sistemi ve bulut senkronizasyonu henüz bulunmamaktadır.

## Yol haritası

- [x] İlk responsive arayüz
- [x] Python başlangıç dersleri
- [x] XP ve ders ilerlemesi
- [x] Başarı rozetleri
- [x] Basit pratik alanı
- [x] İsteğe bağlı ses efektleri ve fon müziği
- [x] Kod örneği gösteren daha açık ders soruları
- [ ] Gerçek Python çalışma ortamı
- [ ] Kullanıcı hesabı ve bulut kayıt sistemi
- [ ] Yeni öğrenme yolları (JavaScript, HTML ve CSS)
- [ ] İleri seviye dersler ve mini projeler
- [ ] Mobil uygulama

## Katkı

Fikir, hata bildirimi ve geliştirme önerileri için GitHub Issues kullanılabilir.

---

**SYNTAX** · Merak et. Öğren. Üret.
\n\n## Yeni çalışma alanları\n- Serbest Çalış: Enerji veya bekleme sistemi olmadan konu tekrarı ve karışık test.\n- Okul Derslerim: Kullanıcının yüklediği PDF notlarından konu başlıkları, örnekler, testler ve PDF kaynak listeleri.\n- Gerçek Python Laboratuvarı: Pyodide ile Python kodu tarayıcı içinde WebAssembly üzerinden çalıştırılır. İlk kullanımda CDN'den indirilir ve internet bağlantısı gerekir. Kod tarayıcıda çalışır.\n