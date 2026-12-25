# Düzeltmeler (5.5.0 → 5.6.0)

Numaralar [AUDIT_REPORT.md](AUDIT_REPORT.md) içindeki sorunlardır.

| No | Ne yapıldı | Nerede | Nasıl doğrulandı |
|---|---|---|---|
| 1 | Ayrılan cihaz 90 saniye sonra unutulur. Bağlı cihaz sınırı 24, tanışma bekleyen 16. | `src/net.js` | `test/ag.test.mjs` 2 ve 3 |
| 2, 4 | Her cihazın kendi anahtarı ve odayı kuran cihazla ayrı oturumu var. Boyut ve hız sınırı eklendi. Ayrıntı: [SECURITY_REPORT.md](SECURITY_REPORT.md). | `src/kimlik.js`, `src/net.js` | `test/ag.test.mjs` 1, 4, 5, 6, 8 |
| 3, 10 | Her dosyanın adresine içeriğinin özeti derlemede kendiliğinden yazılır. Derlenen site `dist/` içinde, depoda tutulmaz. | `yap.mjs`, `src/assets.js` | `test/yapi.test.mjs` |
| 5 | Dinleyici kapanınca kalkar. İzin yoksa ya da algılayıcı 1,5 saniye susarsa dokunmatiğe dönülür ve nedeni yazılır. "Bu tutuşu düz say" düğmesi eklendi. | `src/kol.js`, `public/kol.html` | `test/tarayici.mjs` |
| 6 | Yalnız seçilen pist iner, ayrıntılı araç dosyası yarışla çakışmaz, sıkıştırılmış kopyalar kullanılır, bellekte en çok iki pist tutulur. | `src/kol.js`, `src/assets.js`, `src/garage.js` | [PERFORMANCE_REPORT.md](PERFORMANCE_REPORT.md) |
| 7 | Yeniden deneme 1,5 saniyeden 30 saniyeye seyrekleşir. Susan bağlantı kapatılıp yenilenir. | `src/net.js` | `test/ag.test.mjs` 7 |
| 8 | Fren ve havada dönüş, arabanın var olan yol tutuş, ağırlık ve dönüş değerlerinden hesaplanır. | `src/sim.js` | `test/fizik.test.mjs` |
| 9 | Ağ, fizik, derleme, izin sunucusu ve tarayıcı testleri eklendi. Fizik testleri sabit tohumla çalışır. | `test/` | [TEST_REPORT.md](TEST_REPORT.md) |
| 11-13 | Gösterge yerleşimi, yatık lobi, garaj çubukları ve numara rengi düzeltildi. | `public/kol.html`, `src/kol.js` | 5 telefon ve tablet, 2 TV boyutunda ekran görüntüsü |
| 14 | `LICENSE` ve `THIRD_PARTY_NOTICES` eklendi. | | |

## Eklenenler

- **Üç grafik seviyesi** İstanbul pistleri ve telefon için de çalışıyor: Düşük, Orta, Yüksek. Otomatik seçim hız düşünce kendisi iner. Telefonda ⚙ menüsünden seçilir.
- **Kendi sunucun**: `sunucu/` klasöründe MQTT, TURN, HTTPS ve izin dağıtıcısı. Oyun şu an hâlâ herkese açık aracıları kullanıyor.

## Bu çalışma sırasında bulunup düzeltilen hata

Yeni kimlik sistemi ilk hâliyle Chromium 53'te çalışmıyordu, o yaştaki TV'lere telefon bağlanamazdı. Eski tarayıcı anahtarı yalnız JWK biçiminde alıp veriyor. `src/kimlik.js` buna göre değişti, Chromium 53, 56 ve 63'te telefonla bağlanarak doğrulandı.

## Araçlarda ölçülen fark

| | 5.5.0 | 5.6.0 |
|---|---|---|
| 200 km/s'den duruş | hepsi 36 m | 31-43 m |
| Havada dönüş | hepsi 21°/s | 14-28°/s |

Tur süreleri birbirine yakın kaldı. En yüksek hız, ivme, zırh ve silahlar değişmedi.

## Yapılmayanlar

- Yeni oyun modları eklenmedi. Değerlendirmesi denetim raporunda.
- KTX2 doku biçimi eklenmedi: çözücü dosyası ve her doku için ayrı üretim ister, zayıf TV'lerdeki kazancı ölçülmedi.
- Kod dosyaları yeniden adlandırılmadı, mimari değiştirilmedi.
