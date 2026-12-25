# VOLTAJ'ı kendi sunucunda çalıştırmak

Oyun kurulumsuz da çalışır: telefonlar birbirini herkese açık iki MQTT aracısı üzerinden bulur. Bu klasör, o aracıların yerine kendi sunucunu koymak isteyenler içindir. Kazandırdıkları:

- Aracıya yalnız senin sitenin verdiği kısa ömürlü izinle girilir. Her izin tek bir odanın konularına yazıp okuyabilir.
- TURN sayesinde, birbirini doğrudan göremeyen ağlardaki telefonlar da düşük gecikmeyle bağlanabilir.
- Başkasının ücretsiz hizmetinin kapanması ya da yavaşlaması oyunu etkilemez.

## Parçalar

| Parça | Görevi |
|---|---|
| `mqtt` (EMQX 5.8.9) | Tanışma ve yedek kanal. Dışarı açılmaz, önünde Caddy vardır. |
| `jeton` (`jeton.mjs`) | Odaya özel MQTT izni ve TURN şifresi verir. Bağımlılığı yoktur. |
| `https` (Caddy 2) | TLS sertifikasını kendisi alır ve yeniler, `/mqtt` ve `/jeton` yollarını dağıtır. |
| `turn` (coturn 4.7) | STUN ve TURN. Süreli şifreyle çalışır, iç ağ adreslerine erişim kapalıdır. |

## Kurulum

1. Docker kurulu, açık IP adresi olan bir Linux sunucu ve o IP'ye yönlenen bir alan adı gerekir.
2. Güvenlik duvarında şunları aç: TCP 80, TCP 443, TCP ve UDP 3478, UDP 49160-49400.
3. Ayar dosyasını hazırla: `cp ornek.env .env`. İki gizli değerin her birini ayrı ayrı `openssl rand -hex 32` ile üret. `.env` depoya eklenmez.
4. `SITELER` satırına oyunun açıldığı adresi yaz. Birden fazlaysa virgülle ayır, sonuna `/` koyma.
5. Başlat: `docker compose up -d`
6. Dene: `curl -i https://ALAN/jeton` 403 vermelidir. Bu, sunucunun ayakta olduğunu ve yabancı isteği geri çevirdiğini gösterir.
7. `public/ayar.js` içini şöyle değiştir ve oyunu yayınla:

```js
window.VOLTAJ_AYAR = {
  mqtt: ['wss://ALAN/mqtt'],
  jeton: 'https://ALAN/jeton',
  ice: []
};
```

Bu dosyaya şifre yazılmaz. Tarayıcı izinleri `jeton` adresinden alır, izinler 6 saat geçerlidir.

## Bilinen sınırlar

- `SITELER` denetimi tarayıcıların gönderdiği `Origin` başlığına bakar. Kendi programını yazan biri bu başlığı taklit edip izin alabilir. Aldığı izin yine tek odayla sınırlıdır, oda içindeki oyun mesajları da ayrıca uçtan uca şifrelidir.
- Bir IP adresi dakikada en çok 120 izin isteyebilir (`SINIR` ile değişir).
- TURN trafiği sunucunun bant genişliğini kullanır.
- Eski TV'lerde bağlantı TLS sertifikasını tanımazsa oyun açılmaz. Caddy'nin aldığı sertifikaları gerçek eski TV'lerde deneyemedim.

## Neler denendi

Kurulum 25 Aralık 2026'da tek bir makinede, yerel sertifikayla çalıştırıldı:

- İki telefon ve iki TV sayfası (Chromium) bu sunucudan bağlanıp yarıştı.
- İzinsiz giriş, bozuk imza, başka kullanıcı adı, başka odayı ya da oyuncuyu dinleme ve `#` ile hepsini dinleme engellendi.
- TURN doğru şifreyle adres verdi, yanlış şifreyi 401 ile reddetti.

Denenmeyenler: gerçek alan adı ve sertifika, internet üzerinden TURN ile taşınan oyun trafiği, yüksek oyuncu sayısı.
