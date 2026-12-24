# VOLTAJ

TV tarayıcısında çalışan, telefonların kol olduğu silahlı araba yarışı.

## Yayınlama

**GitHub Pages:** `main` dalına her gönderimde `.github/workflows/pages.yml` testleri çalıştırır, derler ve siteyi yayınlar.
**Vercel:** Klasörü bir GitHub deposuna koy, Vercel'de "Import" de. Ayar gerekmez: `npm run build` çalışır, `public` yayınlanır.
**Hazır dosyalar:** `public` klasörü derlenmiş hâldedir; HTTPS veren her statik barındırmaya olduğu gibi yüklenebilir.

Telefonu eğerek sürmek için adres HTTPS olmalı.

## Oynama

1. TV tarayıcısında sitenin adresini aç.
2. Telefonla QR kodu okut, adını yaz, araba seç.
3. İlk katılan oyuncu yarışı kendi telefonundan başlatır.

1 oyuncu tam ekran, 2 oyuncu iki bölme, 3-4 oyuncu dört bölme. 5-10 oyuncuda herkes arabasını kendi telefonunda görür, TV yarışı yayın gibi gösterir.

### Telefonda izleme

Lobide telefondan **Ekranım** (TV 1, TV 2… ya da yalnız telefon) ve **Telefonda da göster** seçilir. Yarış sürerken ⚙ menüsündeki **Görüntü** düğmesi aynı işi yapar. Yalnız telefonu seçen oyuncu TV'de yer kaplamaz.

### Durdurma ve ayrılma

Yarışta telefondaki ❚❚ düğmesi oyunu herkes için durdurur, herkes devam ettirebilir. ⚙ menüsünde **Oyundan ayrıl** (yerini bot sürer, sonra geri dönülebilir) ve ilk oyuncu için **Yarışı bitir** vardır. TV'de Esc ya da geri tuşu aynı işi görür.

TV'de ses için bir kez herhangi bir tuşa basmak gerekir; tarayıcılar sesi ancak o zaman açar.

### Birden çok TV

Aynı yarış en çok 4 TV'den oynanır. Her TV yalnız kendi oyuncularına bölünür. Bağlamanın üç yolu:

1. TV'de **Başka TV ile oyna** düğmesi, sonra ana TV'nin kodu.
2. İlk oyuncunun telefonunda **TV ekle**, sonra diğer TV'nin kodu.
3. Adres: `.../?oda=KOD`.

O TV'deki QR ile katılan oyuncu o TV'de görünür. Yarışı ana TV hesaplar; bir TV kapanırsa oradaki oyuncular telefondan izleyerek sürer, ana TV kapanırsa yarış durur.

Klavye: ok tuşları veya WASD, Boşluk öne ateş, X arkaya, C güç değiştir, Shift nitro, V kamera (5 açı), R arkaya bak, fren + yön drift. Motor ve efekt sesi lobide ya da Esc menüsünde ayrı ayarlanır. Her TV oturumunun oda kodu kendine özgüdür.

## Bağlantı ve güvenlik

Telefon ile TV birbirini bir MQTT aracısı üzerinden bulur, sonra doğrudan (WebRTC) konuşur.

- Oda kodundan bir anahtar türetilir (PBKDF2), aracıdan geçen her mesaj AES-GCM ile şifrelenir. Aracı kodu, isimleri ve komutları göremez.
- Her telefonun gizli bir anahtarı vardır: başka biri onun yerine komut gönderemez, aynı telefon iki kez oyuncu olamaz. Eski mesajların yeniden gönderilmesi reddedilir.
- Kodu bilen herkes odaya girebilir. Puan ve araç kilitleri telefonda saklanır, hileye karşı korunmaz.
- HTTPS şarttır (tarayıcı şifrelemeyi yalnızca orada açar).

**Kendi altyapına geçiş:** Varsayılan aracılar (EMQX, HiveMQ) herkese açık ve garantisizdir. Oyunu geniş kitleye açmadan önce: (1) kendi MQTT aracını kur (ör. EMQX veya Mosquitto, WSS ile), (2) kısıtlı ağlar için TURN sunucusu ekle (ör. coturn), (3) adresleri `public/ayar.js` dosyasına yaz. Başka kod değişmez.

## Kaynaklar ve lisanslar

- Araçlar: "Realistic Cars" by vinish.dev (https://vinish.dev/free-3d-models/realistic-cars/), CC BY 4.0. Sadeleştirildi, yeniden boyandı, hasar alacak şekilde uyarlandı. Bu satır ve oyundaki isim bilgisi kalmalı.
- Patlama ve duman kareleri `uretim/patlama.c` içindeki akışkan benzetimiyle üretildi.
- İstanbul pistleri: yollar ve binalar © OpenStreetMap katkıcıları (ODbL) ve Overture Maps Foundation, sürüm 2026-12-16.0. Yükseklik: Mapzen Terrain Tiles (AWS Open Data; SRTM, GMTED2010, ETOPO1). `public/v/h/p3.bin` ve `src/istanbul.js` bu veriden türetildi ve ODbL ile paylaşılır. Bu satır ve oyundaki isim bilgisi kalmalı.
- Çim ve kaya dokusu: ambientCG, CC0. Çarpma, patlama ve arayüz örnekleri: SFX Kit (Wyzowl), CC0.
- Asfalt, cephe, dükkân, yaprak dokuları ve motor sesleri bu proje için üretildi. Üretim betikleri `uretim/` klasöründe.

## İstanbul pistleri

`istanbul` (19 km: Zincirlikuyu, 15 Temmuz Şehitler Köprüsü, E-5, Göztepe, Caddebostan, Bostancı) ve `kadikoy` (aynı yolun Göztepe'den sonraki 6 km'si) gerçek yolu birebir ölçekte izler. Tur yoktur: yarış tek yöndür, gösterge kalan kilometreyi yazar. Her cihazda hafif motorla çizilir. Bina yerleri gerçektir; yüksekliği haritada olmayan binalara tahmini yükseklik verilir, cepheler oyunun kendi dokularıdır.

Yeniden üretmek için boş bir klasörde: `1_veri.py segment|building|water|land_use`, `2_yukseklik.py`, `3_guzergah.py`, `4_eksen.py`, `5_kur.py` (hepsi `uretim/istanbul/`; numpy, scipy, shapely, pillow, pyarrow, requests gerekir). Yol, apartman, dükkân ve korkuluk dokularını `yenidoku.py` çizer. Karşı şeritteki trafik ve park etmiş arabalar yalnız görüntüdür: ağları `5_kur.py` üretir, `src/hafif.js` çizer. Lobideki resimler: `uretim/onizleme.mjs`.

## Kod

- `src/assets.js` dosya yükleme; araç, doku ve sesler `public/v/` içinde

- `src/track.js` pist verisi: eksen, genişlik, ikinci yol, rampa, engel, güç yerleri. Yeni pist buraya eklenir.
- `src/sim.js` fizik, silahlar, botlar, puan. Çizimden bağımsızdır.
- `src/world.js` çevre, `src/cars.js` araç modelleri ve boya, `src/render.js` görüntü ve kamera, `src/fx.js` ateş, duman, kıvılcım, parça
- `src/garage.js` garaj, `src/audio.js` ses, `src/hud.js` ekran bilgileri
- `src/net.js` bağlantı, `src/tv.js` TV ekranı, `src/kol.js` telefon

`npm test` oyun kurallarını ölçer: drift ödülü, zıplama, güdümden kaçış, kalkan, çarpışma, pist sınırı, bot zorluğu, paket kaybı.

`?gfx=hafif|dusuk|orta|yuksek` grafiği, `?pist=0|1|2` pisti açar. `?kor` 3D çizemeyen TV'yi taklit eder.

### TV olmadan, telefonda

Siteye telefondan girince `kol.html` açılır. "TELEFONDA OYNA" bir oda kurar: tek başına yarışılır ya da linkle, QR ile veya kodla en çok 6 kişi kendi telefonundan katılır. Yarışı odayı kuran telefon hesaplar (`src/oda.js`), o çıkınca oda kapanır. Telefonda TV ekranını açmak için adrese `?tv` ekle.

### Zayıf TV'ler

TV tarayıcılarında oyun kendiliğinden "Hafif (TV)" grafiğine geçer (`src/hafif.js`). Bu motor WebGL 1 ile çalışır ve ışığı, gölgesi, görünürlüğü önceden hesaplanmış pistleri (`public/v/h/`) çizer. Hız düşerse çözünürlüğü ve görüş uzaklığını azaltır, gerekirse 30 kareye sabitler. TV hiç 3D çizemiyorsa sıralamayı ve haritayı gösterir, herkes arabasını telefonunda görür.

Pist, doku ya da araç modeli değişince hazır dosyaları yeniden üret: `node uretim/hafif.mjs` (Playwright gerekir).
