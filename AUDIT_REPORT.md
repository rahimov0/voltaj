# Denetim raporu

Tarih: 25 Aralık 2026. Denetlenen sürüm: 5.5.0 (`a808985`). Satır numaraları o sürüme aittir. Yapılan düzeltmeler: [FIXES_REPORT.md](FIXES_REPORT.md).

## Önceki değerlendirmedeki iddialar

| İddia | Sonuç | Dayanak |
|---|---|---|
| A. `net.js` ayrılan cihazları silmiyor | Doğru | `src/net.js:33`. 70 telefon sırayla girip çıkınca 60'ı kabul edildi, kayıt 61'de takılı kaldı. Sonraki kimse giremedi. |
| B. Çok oyunculu güvenlik eksik | Kısmen doğru | Aracıya karşı şifreleme ve sıra numarası vardı. Odadaki herkes aynı anahtarı paylaştığı için bir oyuncu diğerinin kimliğini görüp onun yerine mesaj yollayabiliyordu (`src/net.js:11,34,50`). Denendi, sahte mesaj kabul edildi. |
| C. Herkese açık MQTT aracılarına bağımlı | Doğru | `src/net.js:6`, `public/ayar.js`. Kendi sunucun için yalnız README'de öneri vardı, kurulum yoktu. |
| D. `package.json` ve kilit dosyası uyumsuz | Doğru | `package-lock.json:2` adı `neon`, sürümü `5.1.0`. Bağımlılık sürümleri uyumluydu, derlemeyi bozmuyordu. |
| E. Eğim dinleyicisi üst üste ekleniyor | Yanlış | `src/kol.js:83` aynı işlevi eklediği için tarayıcı tekrarını yok sayar. Asıl sorunlar aşağıda, 5. madde. |
| F. İstanbul pistleri hafif grafiğe zorlanıyor | Doğru, bilinçli | `src/tv.js:20`. Bu pistler yalnız hazır ağ olarak var, ayrıntılı motor onları çizemez. Hafif motorun da tek kalitesi vardı. |
| 19 test var | Yanlış | 23 test vardı. |

## Bulunan sorunlar

### Yüksek

1. **Oda dolunca kilitleniyor.** `src/net.js:33`. Yukarıda A.
2. **Oyuncu, başka oyuncunun yerine geçebiliyor.** `src/net.js:34`. Yukarıda B.
3. **Dosya sürümü elle yazılıyor.** `public/index.html:53` (`?s=17`), `src/assets.js` (`?s=2`). `v/` içindeki öteki dosyaların sürümü hiç yoktu. Değişen bir dosya bazı cihazlarda eski kalabilirdi.

### Orta

4. **Boyut ve hız sınırı zayıf.** `src/net.js:14` yalnız 60 KB üst sınırı vardı. Doğrudan kanalda (WebRTC) mesaj sayısı sınırı yoktu.
5. **Eğimle direksiyon.** `src/kol.js:74,83`. Dinleyici kapatılınca kaldırılmıyor. İzin reddedilirse düğme hiçbir şey söylemeden çalışmıyor. Tutuş açısı ayarlanamıyor. Algılayıcı susarsa araba yönsüz kalıyor.
6. **Telefonda gereksiz indirme.** İlk açılışta seçilen pistin yanında 0 numaralı pist de iniyordu (`src/render.js:70`), garajın ayrıntılı araç dosyası yarışla aynı anda geliyordu, `.bin` dosyaları sıkıştırılmadan geliyordu.
7. **Aracı kopunca sabit aralıkla yeniden deneme**, sessizce ölen bağlantının fark edilmemesi.
8. **Bütün arabalar aynı frenliyor ve havada aynı dönüyor.** `src/sim.js:136,141`. 12 arabada 200 km/s'den duruş 36 metre, havada dönüş saniyede 21 derece.
9. **Ağ kodunun hiç testi yok.** Fizik testleri rastgele sayıya bağlıydı, aynı sonucu garanti etmiyordu.
10. **Derlenmiş dosyalar depoda tutuluyor.** `public/tv.js`, `public/kol.js` kaynakla uyuşmayabilir.

### Düşük

11. Çentikli telefonda yatayken hız göstergesi durdurma düğmesinin altına kayabiliyor (`public/kol.html`, `#hiz` güvenli alanı saymıyordu).
12. 568 piksel genişlikte gösterge ve düğmeler üst üste biniyor. Yatık lobide başlatma düğmesi ekran dışında kalıyor.
13. Koyu renk seçen oyuncunun numarası okunmuyor.
14. `LICENSE` ve üçüncü taraf bildirimi yok. `package.json` lisansı npm'in varsayılanı olan `ISC` idi.

## Sorun bulunmayan yerler

- `npm audit`: 0 açık. Üç bağımlılığın üçü de kullanılıyor.
- `eval` ve dışarıdan gelen metni HTML olarak basma yok.
- Yarış ayarları ve başlatma hakkı yalnız ilk oyuncuda, denetim odayı kuran cihazda yapılıyor. Direksiyon değerleri sınırlanıyor.
- Pist değiştirmede bellek sürekli büyümüyor (15 değişim).

## Mimari ve yeni oyun modları

Fizik (`sim.js`) çizimden ayrı ve tek cihazda hesaplanıyor. Bu, istenen modlar için uygun bir temel. Hiçbiri bu sürümde eklenmedi.

| Mod | Ne gerektirir | Değerlendirme |
|---|---|---|
| Zamana karşı ve hayalet | Tek oyuncu, botsuz yarış, konum kaydı, telefonda saklama | En kolayı. Ağ değişmez. |
| Eleme | Süreyle sonuncuyu eleme kuralı, gösterge | Kolay. Bot ve sonuç ekranı buna göre değişir. |
| Takım | Takım seçimi, ortak puan, dost ateşi kuralı | Orta. Lobi ve sonuç ekranı değişir. |
| Tekrar izleme | Yarış karelerinin kaydı, oynatma ekranı | Orta. Kayıt için gereken paketleme zaten var. |
| Sıralama tablosu | Sunucu, hesap, hile denetimi | Zor. Puan bugün telefonda tutuluyor, sunucusuz bir tablo kolayca kandırılır. |
