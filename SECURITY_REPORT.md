# Güvenlik raporu

## Şimdi nasıl çalışıyor

1. **Oda zarfı.** Oda kodundan PBKDF2 ile anahtar türetilir. Tanışma mesajları bununla şifrelenir. Aracı konu adı olarak yalnız bir özet görür.
2. **Cihaz kimliği.** Her cihaz bir P-256 anahtar çifti üretir. Oyuncu numarası, açık anahtarın özetidir, bu yüzden başka anahtarla aynı numara alınamaz.
3. **Oturum.** Telefon ile odayı kuran cihaz ECDH ve HKDF ile yalnız ikisinin bildiği anahtarlar üretir. Her yön için ayrı anahtar vardır, mesajlar AES-GCM ile şifrelenir.
4. **Tekrar koruması.** Her mesajda artan sayaç var. Kaydedilen mesaj yeniden yollanınca işlenmez. Her oturum yeni rastgele sayılarla kurulur, eski tanışma da işe yaramaz.
5. **TV'yi tanıma.** QR kod TV'nin kimliğini de taşır. QR ile gelen telefon, kodu bilen sahte bir TV'yi reddeder.
6. **Sınırlar.** Tek mesaj 20 KB, tek ağ paketi 70 KB, 24 bağlı cihaz, 16 bekleyen cihaz. Çok sık yollayanın fazlası atılır.
7. **Haklar.** Pist, bot, zorluk ve başlatma yalnız ilk oyuncuda. Karar odayı kuran cihazda verilir.

## Önce ve sonra

| Deneme | 5.5.0 | 5.6.0 |
|---|---|---|
| Odadaki oyuncu başkasının yerine mesaj yollar | Kabul edildi | Reddedilir |
| Odadaki oyuncu başkasının mesajını okur | Okuyabiliyordu | Okuyamaz |
| 70 cihaz girip çıkar | 61'de kilitlenir | Kilitlenmez |
| Kaydedilen mesaj, TV yenilendikten sonra yollanır | Denenmedi | Reddedilir |

"5.6.0" sütunu `test/ag.test.mjs` ile her yayında yeniden denenir.

## Kendi sunucun

`sunucu/` klasöründeki kurulumda aracıya yalnız süreli izinle girilir ve her izin tek odayla sınırlıdır. Neyin denendiği `sunucu/README.md` içinde. Şifreler `.env` dosyasında kalır, depoya ve tarayıcıya yazılmaz. Oyun şu an bu sunucuyu kullanmıyor, bir sunucu ve alan adı gerekiyor.

## Bilinen sınırlar

- **Kodu elle yazan** telefon, gördüğü ilk TV'ye güvenir ve onu hatırlar. Kodu bilen biri o ilk anda araya girebilir. QR bunu önler.
- **Oda kodu 6 karakter.** Tanışma mesajlarını kaydeden bir aracı kodu deneyerek bulabilir. O zaman odaya girebilir ya da isimleri öğrenebilir, var olan oturumların mesajlarını okuyamaz.
- **Kodu bilen herkes odaya girebilir.** Oyuncu atma özelliği yok.
- **Puan ve araç kilitleri telefonda saklanır**, isteyen değiştirebilir. Yarışı hesaplayan cihazın sahibi de sonucu değiştirebilir.
- **Herkese açık aracılar** kapanabilir ya da yavaşlayabilir. İki tanesi aynı anda kullanıldığı için biri giderse oyun sürer.
- **Doğrudan bağlantı**, oyuncuların IP adreslerini birbirine gösterir. WebRTC böyle çalışır.
- **Oda kodu ve odayı kuran cihazın anahtarı 12 saat saklanır** (7.5.0), sayfa kapanıp açılınca aynı oda sürsün diye. Bu sürede eski kodu bilen biri odaya yeniden girebilir.
- Cihaz kimliği tarayıcı deposunda durur. Aynı `github.io` adresindeki başka sayfalar bu depoyu okuyabilir. Kendi alan adın bunu önler.
- Yazı tipi Google Fonts'tan, bağlantı adresi bilgisi Google'ın STUN sunucusundan alınır.

Bu çalışma bir kod incelemesi ve otomatik denemedir, bağımsız bir güvenlik denetimi değildir.
