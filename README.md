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

Klavye: ok tuşları veya WASD, Boşluk öne ateş, X arkaya, C güç değiştir, Shift nitro, V kamera (5 açı), R arkaya bak, fren + yön drift. Motor ve efekt sesi lobide ya da Esc menüsünde ayrı ayarlanır. Her TV oturumunun oda kodu kendine özgüdür.

## Bağlantı ve güvenlik

Telefon ile TV birbirini bir MQTT aracısı üzerinden bulur, sonra doğrudan (WebRTC) konuşur.

- Oda kodundan bir anahtar türetilir (PBKDF2), aracıdan geçen her mesaj AES-GCM ile şifrelenir. Aracı kodu, isimleri ve komutları göremez.
- Her telefonun gizli bir anahtarı vardır: başka biri onun yerine komut gönderemez, aynı telefon iki kez oyuncu olamaz. Eski mesajların yeniden gönderilmesi reddedilir.
- Kodu bilen herkes odaya girebilir. Puan ve araç kilitleri telefonda saklanır, hileye karşı korunmaz.
- HTTPS şarttır (tarayıcı şifrelemeyi yalnızca orada açar).

**Kendi altyapına geçiş:** Varsayılan aracılar (EMQX, HiveMQ) herkese açık ve garantisizdir. Oyunu geniş kitleye açmadan önce: (1) kendi MQTT aracını kur (ör. EMQX veya Mosquitto, WSS ile), (2) kısıtlı ağlar için TURN sunucusu ekle (ör. coturn), (3) adresleri `public/ayar.js` dosyasına yaz. Başka kod değişmez.

## Kaynaklar ve lisanslar

- Araç gövdesi: "Car Concept", Eric Chadwick / Darmstadt Graphics Group, CC BY 4.0 (sadeleştirildi, logolar çıkarıldı, her araç için oranları değiştirildi). Bu satır ve oyundaki isim bilgisi kalmalı.
- Çim ve kaya dokusu: ambientCG, CC0. Çarpma, patlama ve arayüz örnekleri: SFX Kit (Wyzowl), CC0.
- Asfalt, cephe, dükkân, yaprak dokuları ve motor sesleri bu proje için üretildi. Üretim betikleri `uretim/` klasöründe.

## Kod

- `src/assets.js` dosya yükleme; araç, doku ve sesler `public/v/` içinde

- `src/track.js` pist verisi: eksen, genişlik, ikinci yol, rampa, engel, güç yerleri. Yeni pist buraya eklenir.
- `src/sim.js` fizik, silahlar, botlar, puan. Çizimden bağımsızdır.
- `src/world.js` çevre, `src/cars.js` araç modelleri ve boya, `src/render.js` görüntü, efekt, kamera
- `src/garage.js` garaj, `src/audio.js` ses ve müzik, `src/hud.js` ekran bilgileri
- `src/net.js` bağlantı, `src/tv.js` TV ekranı, `src/kol.js` telefon

`npm test` oyun kurallarını ölçer: drift ödülü, zıplama, güdümden kaçış, kalkan, çarpışma, pist sınırı, bot zorluğu, paket kaybı.

`?gfx=dusuk` en hafif grafiği, `?pist=0|1|2` pisti açar.
