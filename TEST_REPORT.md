# Test raporu

Tarih: 25 Aralık 2026, sürüm 5.6.0. Ortam: Linux, Node 22, ekran kartı yazılımla taklit edilen Chromium.

## Komutlar ve sonuçlar

| Komut | Sonuç |
|---|---|
| `npm ci` | Tamam, 0 açık |
| `npm test` | 42 testten 42'si geçti |
| `npm run build` | Tamam |
| `npm run test:tarayici` | 4 denemeden 4'ü geçti |

`npm test` her yayından önce GitHub'da da çalışır, geçmezse site yayınlanmaz. Tarayıcı denemesi elle çalıştırılır.

## Testler neyi ölçüyor

- **Fizik ve kurallar** (`sim`, `fizik`, 27 test): drift, zıplama, silahlar, çarpışma, pist sınırı, bot zorluğu, 12 arabanın fren ve hava farkı. Sabit tohumla çalışır, her seferinde aynı sonucu verir.
- **Ağ** (`ag`, 8 test): katılma, ayrılma, yeniden bağlanma, 70 cihazın girip çıkması, cihaz sınırı, sahte mesaj, tekrar yollanan mesaj, sahte TV, paket kaybı, dev ve çok sık mesaj. Bellek içi bir aracıyla yapılır.
- **İzin sunucusu** (`jeton`, 3 test): imza, süre, oda sınırı, yabancı site, istek sınırı.
- **Derleme** (`yapi`, 4 test): paket ve kilit uyumu, eksik dosya, sürüm özetleri, sıkıştırılmış kopyalar, sızan şifre.
- **Tarayıcı** (`tarayici`, 4 deneme): telefonda yarış, grafik seçimi, eğim direksiyonu ve izin reddi, TV sayfası, konsol hataları.

## Ayrıca elle yürütülen tarayıcı denemeleri

| Deneme | Sonuç |
|---|---|
| 2 telefon ve 2 TV sayfası, doğrudan bağlantı | Geçti |
| Aynısı, yalnız aracı üzerinden | Geçti |
| Yarışta telefonu yenileme, kapatma, TV'yi yenileme | Geçti |
| 3 telefon, TV'siz, durdurma, sonuç, lobiye dönüş, odanın kapanması | Geçti |
| 5 pistin hepsi | Açıldı |
| TV'de yüksek, orta ve hafif grafikle tam yarış ve sonuç | Geçti |
| Eski tarayıcı: Chromium 53, 56 ve 63'e telefonla bağlanma | Geçti (53'te ilk denemede hata çıktı, düzeltildi) |
| Kendi sunucu kurulumu üzerinden oyun ve izin denemeleri | Geçti |
| 5 telefon ve tablet, 2 TV boyutunda ekran görüntüsü | İncelendi, bulunan taşmalar düzeltildi |
| 7,5 dakika aralıksız oyun, iki yarış | Hata yok, bellek 70-71 MB arasında sabit |

Bu denemelerin betikleri depoda değil.

## Denenemeyenler

- Gerçek iPhone ve Safari. Eğim, ses, titreşim ve tam ekran davranışı orada farklı olabilir.
- Gerçek Android telefon ve gerçek TV'de kare hızı.
- Herkese açık aracılarla internet üzerinden bağlantı. Denemeler yerel aracıyla yapıldı.
- Farklı ağlardaki iki telefon arasında TURN ile taşınan oyun.
