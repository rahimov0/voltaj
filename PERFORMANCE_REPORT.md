# Performans raporu

Ölçümler Chromium'da, telefon boyutunda, 20 Mbit/sn ve 40 ms gecikme taklidiyle yapıldı. Ekran kartı yazılımla taklit edildiği için **kare hızı ölçülmedi**: buradaki kare hızı gerçek telefon ya da TV hakkında bir şey söylemez.

## İlk açılıştan yarışa hazır olana kadar

| | 5.5.0 | 5.6.0 |
|---|---|---|
| Metropol, süre | 9,9 sn | 5,0 sn |
| Metropol, inen veri | 19,4 MB | 8,3 MB |
| İstanbul, süre | 15,6 sn | 8,1 sn |
| İstanbul, inen veri | 31,8 MB | 13,8 MB |

Kazanç üç şeyden geldi: yalnız seçilen pistin inmesi, `.bin` dosyalarının sıkıştırılmış kopyası, garajdaki ayrıntılı araç dosyasının ertelenmesi.

## Bellek

- 15 pist değişiminden sonra ağ verisi 38,7 MB yerine 30-33 MB. Sürekli büyüme iki sürümde de görülmedi.
- 7,5 dakikalık oyunda (iki yarış, 8 bot, İstanbul) bellek 30. saniyede 70 MB, sonda 71 MB. Büyüme yok.

## Kod boyutu

`tv.js` 929 KB, `kol.js` 915 KB. Sunucu sıkıştırınca telefonun indirdiği kod yaklaşık 270 KB. Three.js'i telefon kodundan ayırmak denenmedi, çünkü hafif motor da ortak dünya sınıfını oradan alıyor.

## Grafik seviyeleri

Aynı karede çizilen üçgen sayısı, iki İstanbul görüntüsünde:

| | Düşük | Yüksek |
|---|---|---|
| Görüntü 1 | 70 bin | 86 bin |
| Görüntü 2 | 93 bin | 130 bin |

Düşük, 5.5.0 ile aynı işi yapar. Orta görüş uzaklığını artırır. Yüksek, daha uzak görüş, asfaltta güneş parlaması, camlarda yansıma ve yumuşak ağaç kenarları ekler. Fark görünür ama büyük değildir.

## Sıkıştırma seçimi

GitHub Pages `.bin` dosyalarını sıkıştırmıyor ve Brotli başlığı ayarlatmıyor. Bu yüzden gzip kopyaları derlemede üretilip tarayıcıda açılıyor. Tarayıcı açamıyorsa sıkıştırılmamış dosya iner. Kendi barındırmanda Brotli birkaç yüzde daha kazandırabilir, ölçülmedi.

## Ölçülemeyenler

Gerçek iPhone, Android ve TV'de kare hızı, ısınma ve pil. Bunlar için gerçek cihaz gerekir.
