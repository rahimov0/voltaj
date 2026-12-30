# VOLTAJ

TV tarayıcısında çalışan, telefonların kol olduğu silahlı araba yarışı.

## Yayınlama

**GitHub Pages:** `main` dalına her gönderimde `.github/workflows/pages.yml` testleri çalıştırır, derler ve siteyi yayınlar.
**Vercel:** Klasörü bir GitHub deposuna koy, Vercel'de "Import" de. Ayar gerekmez: `npm run build` çalışır, `dist` yayınlanır.
**Başka barındırma:** `npm ci && npm run build` sonrası oluşan `dist` klasörünü HTTPS veren herhangi bir yere yükle. `dist` depoda tutulmaz.

Telefonu eğerek sürmek için adres HTTPS olmalı.

## Oynama

1. TV tarayıcısında sitenin adresini aç.
2. Telefonla QR kodu okut, adını yaz, araba seç.
3. İlk katılan oyuncu yarışı kendi telefonundan başlatır.

1 oyuncu tam ekran, 2 oyuncu iki bölme, 3-4 oyuncu dört bölme. 5-10 oyuncuda herkes arabasını kendi telefonunda görür, TV yarışı yayın gibi gösterir.

### Telefon, TV ve arkadaş arasında geçiş

Telefonda **Bağlan** sayfası nerede oynandığını gösterir ve değiştirir: **Telefonda** (kendi oyunun), **Televizyonda** (TV'nin kodu), **Arkadaşımda** (arkadaşının kodu). Linki yeniden açmak gerekmez.

- Yeni oda yanıt verene kadar eldeki oyun sürer. Kod yanlışsa hiçbir şey bozulmaz.
- Oyunu kuran telefon TV'ye geçerse arkadaşları da onunla geçer. Kuran çıkarsa arkadaşları kendi oyunlarına döner.
- Sayfa yenilenir, telefon uyur ya da TV kapanıp açılırsa aynı oda sürer ve telefonlar kendiliğinden döner. Oda kodu 12 saat saklanır (`src/evoda.js`), aynı anda açılan ikinci sekme yeni kod alır.
- Telefon TV ekranı olarak açıldıysa üstteki **Telefon moduna dön** geri götürür.

### Yarışta yazılar, ipuçları, rekor

- Olay sözleri tek yerdedir: `src/hud.js` `olayYaz`. TV, telefon ve bilgisayar aynı sözleri kullanır.
- İlk yarışta ipuçları yalnız gereken anda bir kez çıkar (`src/kol.js` `ipucu`), sözleri klavye, dokunma ve eğime göre değişir. Hiç puanı olmayan oyuncu Acemi zorlukta, C sınıfında başlar.
- Durdurunca "Yeniden başla" vardır, devam edince üçten geri sayılır. Geri tuşu yarışı bitirmez, durdurma ekranını açar.
- En iyi süre pist, sınıf ve tur sayısına göre bu cihazda saklanır.
- Birinci bitirdikten sonra ötekilere 90 saniye kalır (`SON`), son 45 saniye üstte yazar.
- Botların zorluğu `src/sim.js` `DIFF`: `ya` en zayıf botun becerisi, `es` insanı çok geçen botun ne kadar yavaşlayacağı (Zor'da yok). Çok geride kalan bot en çok %5 daha iyi sürer, bu yardım yarışın son beşte birinde biter. Sıra ve adlar `ZORLUK` listesindedir: Acemi (`kolay`), Kolay (`ara`), Orta, Zor.
- Güç kutusu 0,8 saniyede yeniden açılır; türü, alan aracın arkasındakine göre seçilir (`pickType`): lidere daha çok savunma, geridekilere yetişme gücü.
- Güdümlü füze 30 metreye (`KIR`, `src/hud.js`) girince ekranda "ŞİMDİ KIR!" yazar; o an sertçe kıran kaçar.
- Puan `Sim.puan`: derece (uzunluk ve rakip sayısına göre) ile yarış içi hareketler, zorluğun katıyla. Harita madalyası, zorluk ve sınıf önerisi `src/kol.js` `sonra`. Bu kuralların denemesi `test/denge.test.mjs`.
- Duvara sürekli yaslanan oyuncu yavaşlar; direksiyonsuz gitmek kazandırmaz.

### Telefonda izleme

Lobide telefondan **Ekranım** (TV 1, TV 2… ya da yalnız telefon) ve **Telefonda da göster** seçilir. Yarış ❚❚ ile durdurulunca açılan ayarlardaki **Görüntü** düğmesi aynı işi yapar. Yalnız telefonu seçen oyuncu TV'de yer kaplamaz.

Telefonda yarış dik ve yatay oynanır; yatayda yol daha geniş görünür. Lobi iki tutuşa göre ayrı düzenlenir (`public/kol.html` sonundaki "telefon düzeni" bölümü). Tarayıcı denemesi altı ekran boyunda taşma ve örtülen tuş arar.

### Durdurma ve ayrılma

Yarışta telefondaki ❚❚ düğmesi oyunu herkes için durdurur, herkes devam ettirebilir. Ayarlar yarış sürerken açılmaz, yalnız durdurulunca ya da lobideki ayar düğmesiyle açılır. Aynı ekranda **Oyundan ayrıl** (yerini bot sürer, sonra geri dönülebilir) ve ilk oyuncu için **Lobiye dön** vardır; kendi oyununu kuran oyuncu yalnız **Oyundan çık** düğmesini görür, o da lobiye döner. TV'de Esc ya da geri tuşu aynı işi görür.

TV'de ses için bir kez herhangi bir tuşa basmak gerekir; tarayıcılar sesi ancak o zaman açar.

### Birden çok TV

Aynı yarış en çok 4 TV'den oynanır. Her TV yalnız kendi oyuncularına bölünür. Bağlamanın üç yolu:

1. TV'de **Başka TV ile oyna** düğmesi, sonra ana TV'nin kodu.
2. İlk oyuncunun telefonunda **TV ekle**, sonra diğer TV'nin kodu.
3. Adres: `.../?oda=KOD`.

O TV'deki QR ile katılan oyuncu o TV'de görünür. Yarışı ana TV hesaplar; bir TV kapanırsa oradaki oyuncular telefondan izleyerek sürer, ana TV kapanırsa yarış durur.

Bilgisayarda site açılınca telefonla aynı oyun (`kol.html`) geniş ekran düzeniyle gelir: `body.pc`, bütün arayüz pencereye göre `--z` katı büyür. Oyun kolu da çalışır (sol çubuk direksiyon, RT gaz, LT fren, A nitro, X ateş, B arkaya, Y güç, RB el freni, yön tuşu yukarı kamera, LB arkaya bak, Start durdur). F tam ekran yapar; lobide oklar pisti değiştirir, Enter başlatır. Ortak ekran ve telefonla kontrol için `index.html?tv`.

Klavye: ok tuşları veya WASD, ↓ ya da S fren ve geri, Boşluk el freni (yön tuşuyla drift, basılı tutunca spin, dururken gazla lastik yakma), Enter öne ateş, X arkaya (mayın her iki tuşla da arkaya bırakılır), C güç değiştir, Shift nitro, V kamera (5 açı), R arkaya bak. Motor ve efekt sesi lobide ya da Esc menüsünde ayrı ayarlanır. Her TV'nin oda kodu kendine özgüdür ve 12 saat aynı kalır.

## Bağlantı ve güvenlik

Telefon ile TV birbirini bir MQTT aracısı üzerinden bulur, sonra doğrudan (WebRTC) konuşur. Doğrudan bağlantı kurulamazsa aynı şifreli mesajlar aracıdan geçer.

- Her cihazın kendi anahtarı ve odayı kuran cihazla ayrı şifreli oturumu vardır. Bir oyuncu başkasının yerine komut gönderemez, onun mesajlarını okuyamaz.
- QR kod TV'nin kimliğini taşır. Kodu elle yazan telefon ilk gördüğü TV'ye güvenir.
- Kodu bilen herkes odaya girebilir. Puan ve araç kilitleri telefonda saklanır, hileye karşı korunmaz.
- HTTPS şarttır (tarayıcı şifrelemeyi yalnızca orada açar).

Ayrıntılar ve bilinen sınırlar: [SECURITY_REPORT.md](SECURITY_REPORT.md).

**Kendi sunucun:** Varsayılan aracılar (EMQX, HiveMQ) herkese açık ve garantisizdir. Kendi MQTT, TURN ve HTTPS sunucunun kurulumu [sunucu/README.md](sunucu/README.md) içinde. Kurduktan sonra yalnız `public/ayar.js` değişir.

## Kaynaklar ve lisanslar

Kod ve özgün içerik: [LICENSE](LICENSE). Bütün üçüncü taraf parçalar: [THIRD_PARTY_NOTICES](THIRD_PARTY_NOTICES).

- Araçlar: "Realistic Cars" by vinish.dev (https://vinish.dev/free-3d-models/realistic-cars/), CC BY 4.0. Sadeleştirildi, yeniden boyandı, hasar alacak şekilde uyarlandı. Dev Adım, Dağcı, Yayla ve Çekirge bu gövdelerden türetildi: `uretim/arazi.mjs` koca tekerlek, süspansiyon ve gövde parçaları ekler. Xəzər V12, Alov RS ve Qartal 12 de bu gövdelerden türetildi (`uretim/yeni.mjs`). Bu satır ve oyundaki isim bilgisi kalmalı.
- Patlama ve duman kareleri `uretim/patlama.c` içindeki akışkan benzetimiyle üretildi.
- İstanbul pisti: yollar ve binalar © OpenStreetMap katkıcıları (ODbL) ve Overture Maps Foundation, sürüm 2026-12-16.0. Yükseklik: Mapzen Terrain Tiles (AWS Open Data; SRTM, GMTED2010, ETOPO1). `public/v/h/p3.bin` ve `src/istanbul.js` bu veriden türetildi ve ODbL ile paylaşılır. Bu satır ve oyundaki isim bilgisi kalmalı.
- Bakü pisti: yollar, binalar, su ve parklar © OpenStreetMap katkıcıları (ODbL) ve Overture Maps Foundation, sürüm 2026-12-16.0. Yükseklik: Mapzen Terrain Tiles. `public/v/h/p5.bin` ve `src/baku.js` bu veriden türetildi ve ODbL ile paylaşılır.
- Erzurum pisti: yol, binalar, teleferikler ve elektrik hattı © OpenStreetMap katkıcıları (ODbL) ve Overture Maps Foundation, sürüm 2026-12-16.0. Yükseklik: Mapzen Terrain Tiles. `public/v/h/p6.bin` ve `src/erzurum.js` bu veriden türetildi ve ODbL ile paylaşılır.
- Şuşa pisti: yollar, binalar, su, kale duvarları ve elektrik hattı © OpenStreetMap katkıcıları (ODbL) ve Overture Maps Foundation, sürüm 2026-12-16.0. Yükseklik: Mapzen Terrain Tiles. `public/v/h/p7.bin` ve `src/susa.js` bu veriden türetildi ve ODbL ile paylaşılır.
- Kapadokya pisti: yollar, binalar, kayalıklar ve bağlar © OpenStreetMap katkıcıları (ODbL) ve Overture Maps Foundation, sürüm 2026-12-16.0. Yükseklik: Mapzen Terrain Tiles. `public/v/h/p8.bin` ve `src/kapadokya.js` bu veriden türetildi ve ODbL ile paylaşılır.
- Dubai pisti: yollar, binalar, metro hattı ve su © OpenStreetMap katkıcıları (ODbL) ve Overture Maps Foundation, sürüm 2026-12-16.0. Yükseklik: Mapzen Terrain Tiles. `public/v/h/p9.bin` ve `src/dubai.js` bu veriden türetildi ve ODbL ile paylaşılır.
- Mısır pisti: yollar, binalar, Nil ve yeşil alanlar © OpenStreetMap katkıcıları (ODbL) ve Overture Maps Foundation, sürüm 2026-12-16.0. Yükseklik: Mapzen Terrain Tiles. `public/v/h/p10.bin` ve `src/misir.js` bu veriden türetildi ve ODbL ile paylaşılır.
- Çim ve kaya dokusu: ambientCG, CC0.
- Motor sesleri (`public/v/m/`): `g` ile başlayan altı takım gerçek araç kaydıdır (Freesound, hepsi CC0): editboy23 (496171), TheLittleCrow (669623), myeclecticself (585215), timothyd4y (472610), Alex_hears_things (379914, dizel). V12 takımı (`g12`) aynı Supra kaydından kurulur. V8'in gazsız sesi marcelweiss (505321, CC0) kaydındandır. Elektrik takımı ElevenLabs ses üretimiyle bu oyun için hazırlandı; oyundan ayrı ses kitaplığı olarak dağıtılmaz.
- Efektler (`public/v/ses.bin`): çarpma ve vites seslerinin bir bölümü Stunt Rally 3 (CryHam, Halleck kayıtlarından, CC BY 4.0), lastik sesi Tom "audible-edge" Haigh ve Iwan "qubodup" Gabovitch (CC BY 3.0), nitro alevi Nic3_one (CC0), tuş sesleri Kenney (CC0). Silah, patlama ve ortam kayıtları ElevenLabs ses efekti modeliyle bu oyun için üretildi; oyunun parçası olarak kullanılır, tek başına ses paketi olarak dağıtılmaz. Geri sayım, tur ve tuş sesleri gerçek vuruş kayıtlarından kurulur, hesapla üretilen ses yoktur.
- Asfalt, cephe, dükkân ve yaprak dokuları bu proje için üretildi. Üretim betikleri `uretim/` klasöründe.

## İstanbul pisti

`istanbul` (19 km: Zincirlikuyu, 15 Temmuz Şehitler Köprüsü, E-5, Göztepe, Caddebostan, Bostancı) gerçek yolu birebir ölçekte izler. Tur yoktur: yarış tek yöndür, gösterge kalan kilometreyi yazar. Her cihazda hafif motorla, Düşük, Orta ya da Yüksek seviyede çizilir. Bina yerleri gerçektir; yüksekliği haritada olmayan binalara tahmini yükseklik verilir, cepheler oyunun kendi dokularıdır.

Yol boyunca tanınan yerler `5_kur.py` içinde elle yerleştirilir: Zincirlikuyu Mezarlığı duvarı ve kapısı, Çiftçi Towers, metrobüs durakları (Zincirlikuyu, Altunizade, Acıbadem, Uzunçayır, Göztepe Köprüsü), Beylerbeyi Sarayı, 15 Temmuz Şehitler Makamı, Marmaray treni, Medeniyet Üniversitesi, M4 Göztepe Metro, Caddebostan Plajı, Bostancı İskelesi ve vapurlar. Yolun iki yanındaki 138 cami gerçek yerinde ve büyüklüğünde, sade kubbe ve minareyle kurulur. Köprüden bakınca Ortaköy Camii, Dolmabahçe, Çırağan, Kız Kulesi, Galata Kulesi, Ayasofya, Sultanahmet ve Süleymaniye gerçek yerlerinde görünür; karşı kıyıdaki küçük bina kütleleri ise temsilîdir. Biçimleri sadeleştirilmiştir, plajın sınırı yaklaşıktır. Yol gerçektekinden geniş, virajları yumuşaktır.

`test/istanbul.test.mjs` haritadaki üçgenleri tarar; yola bina, köprü ayağı ya da duvar girerse düşer.

Yeniden üretmek için boş bir klasörde: `1_veri.py segment|building|water|land_use`, `2_yukseklik.py`, `3_guzergah.py`, `4_eksen.py`, `5_kur.py` (hepsi `uretim/istanbul/`; numpy, scipy, shapely, pillow, pyarrow, requests gerekir). Yol, apartman, dükkân ve korkuluk dokularını `yenidoku.py` çizer. Karşı şeritteki trafik ve park etmiş arabalar yalnız görüntüdür: ağları `5_kur.py` üretir, `src/hafif.js` çizer. Lobideki resimler: `uretim/onizleme.mjs`.

## Bakü şehir pisti

`baku` gerçek Formula 1 güzergâhını birebir ölçekte izler: Azadlıq Meydanı, Puşkin, Xaqani, Bülbül, Zərifə Əliyeva, İçerişehir surlarının dibi, İstiqlaliyyət, Niyazi, Azneft Meydanı ve Neftçilər düzlüğü. Tur 5,97 km'dir (gerçeği 6,003 km). Yarış akıcı kalsın diye yol gerçeğinden geniştir: en dar yer 10,4 m (gerçeği 7,6 m), en keskin virajın yarıçapı 15 m. Gerçeğinde olmadığı için rampa yoktur.

Bina yerleri gerçektir; yüksekliği haritada olmayan binalara tahmini yükseklik verilir. Kız Kulesi, surlar, Hükümet Evi, Alev Kuleleri, Hilal Otel, Halı Müzesi ve televizyon kulesi `kur.py` içinde elle kurulur. İsmailiyyə sarayı (Bilimler Akademisi), kırmızı tuğlalı Şehir Duması, Filarmoni, Nizami Edebiyat Müzesi, Müze Merkezi, Kukla Tiyatrosu ve adı bilinen öteki binalar gerçek yerlerinde kendi cepheleriyle durur (`OZEL`, `susle`); biçimleri sadeleştirilmiştir, yükseklikleri kat sayısından hesaplanır. Adı bilinmeyen binalar dönem cephelerinden birini alır. Surların batı kısmının yeri yaklaşıktır. Tribünler, pit binasının cephesi ve reklam panoları uydurmadır.

Yeniden üretmek için boş bir klasörde sırayla: `1_veri.py segment|building|water|land_use|infrastructure`, `2_yukseklik.py`, `hat.py` (yol çizgisi ve `src/baku.js`), `kur.py` (`public/v/h/p5.bin`). Hepsi `uretim/baku/` içindedir, dokuları `doku.py` çizer. `test/istanbul.test.mjs` bu pisti de tarar.

## Erzurum kar pisti

`erzurum` gerçek Doğu Anadolu Gözlemevi Yolu'nu izler: Karakaya tepesindeki gözlemevinden (yaklaşık 3100 m) Konaklı Kayak Merkezi'ne 9,6 km iniş, 54 viraj. Yarış tek yöndür. Yolun yeri, dağın yüksekliği, binaların, teleferiklerin ve elektrik hattının yeri gerçektir. Yol gerçeğinden geniştir, en keskin virajın yarıçapı 25 m'ye açılmıştır; bina yükseklikleri tahminidir. Rampalar, buzlu yerler, tümsekler ve ağaçların yeri oyun için eklendi.

Yol baştan başa karla kaplıdır; ortada ezilmiş kar ve teker olukları, iki yanda teker girmemiş derin kar vardır. Kar kuralı `src/sim.js` içindeki `KAR` tablosudur, hepsi kuru yola göre paydır:

- Tutuş ezilmiş karda 0,35, buzda 0,07, kenardaki yumuşak karda 0,27. Hızlanma, fren ve dönüş aynı tutuşu paylaşır; fazla gaz arka tekeri boşa döndürür ve arkayı savurur (`arka`, `gaz`), yokuş aşağı yer çekimi aracı iter. Direksiyon yardımı kuru yoldakinden azdır (`yardim`).
- Yolun iki kenarındaki 3 metrede derin kar aracı tutar (`derinKar`, `derin`). Kar yığınına dik ve hızlı dalan araç hızını kaybeder ve en çok 2,4 saniye saplanır (`duvar`, `gom`, `sapla` olayı): yalnız gaza basıp yığından yığına sekerek yarış kazanılmaz.
- Buz (`buz`, `hat.py`): sert virajda yolun yarısını kaplar ve öteki yarısından geçilir, açık yerde bütün yolu kaplayabilir. Yarıçapı 46 metrenin altındaki dönüşlerde buz yoktur.
- Yarışa yalnız kara uygun araçlar girer (`karci`: arazi araçları ve dört çeker Kale 4x4). Serbest araç seçiminde de spor araçlar bu haritada gösterilmez (`karaUygun`).
- Botlar aynı kurala uyar (`karHizi`, zorluk payı `DIFF.*.kar`). Yapay sürücüyle ölçüldü (A sınıfı): fren yapan iyi sürücü yaklaşık 280, hiç fren yapmayan yaklaşık 330 saniyede iner.

Yeniden üretmek için boş bir klasörde sırayla: `KUTU=batı,güney,doğu,kuzey` ile `uretim/baku/1_veri.py segment|building|infrastructure` ve `uretim/baku/2_yukseklik.py`, sonra `uretim/erzurum/hat.py` (`src/erzurum.js`), `node uretim/erzurum/veri.mjs > /tmp/erzurum.json`, `kur.py` (`public/v/h/p6.bin`), `node uretim/gorus.mjs 6`, `node uretim/yasam.mjs 6`. Dokuları `doku.py` çizer.

## Metropol gecesi

Metropol gece pistidir (`THEMES.neon`, `night:1`). Neonları `src/world.js` içindeki `neonla()` kurar: bariyer boyunca iki renkli çizgi (solda mavi, sağda pembe), dükkân üstü şeritler, köşe çizgileri, dikey tabelalar, caddeyi aşan ışıklı halkalar ve tünel kuşakları. `uretim/hafif-pisir.js` sokak lambalarının, vitrinlerin ve neonların çevreye düşen ışığını köşelere pişirir, pencerelerin bir bölümünü yakar. Telefon ve bilgisayar motoru bu yüzden gece için fazladan iş yapmaz. Değişince: `node uretim/hafif.mjs p0 && node uretim/yasam.mjs 0`, sonra lobi resmi.

## Şuşa dağ pisti

`susa` gerçek yolu izler: kale duvarının dışından Gəncə qapısının yanından şehre girer, taş sokaklardan Yuxarı Gövhər Ağa camisinin ve Karvansarayın önünden geçer, Vaqif türbəsinin yanından Cıdır düzünün uçurum kıyısına çıkar, şehrin batısından ana yola iner ve dolambaçlı dağ yoluyla Daşaltı'da biter. 9,5 km, 43 viraj, 17 bariyersiz uçurum, tek yön. Yolun yeri, dağın yüksekliği, 1300'den fazla binanın yeri, kale duvarları, camiler ve elektrik hattı gerçek haritadan gelir. Gəncə qapısının ak ve kara taş örgüsü, kemeri ve üç kademeli burcu [yazılı tarife](https://en.wikipedia.org/wiki/Shusha_fortress) göre çizildi, ölçüleri tahminidir.

Levhalardaki yer adları OpenStreetMap/Overture konumlarıyla karşılaştırıldı (29 Aralık 2026): hepsi Şuşa'dadır. Yol kıyısında olmayan iki yer (Bülbülün ev-muzeyi, Xan sarayı) levhada ok ve uzaklıkla gösterilir. Cıdır düzü'nün gerçek yeri 1860-2110. metrelerin yanıdır; ilerideki çadırlı çayır oyun için kuruldu.

Bilinen sınırlar: yol gerçeğinden geniştir ve en sert yokuşları yumuşatılmıştır. Yükseklik verisi 30 metrelik olduğu için kayalıkların dik yüzü `kur.py` içinde ayrıca biçimlenir. Yola yakın 1344 binanın 245 tanesinin kat sayısı haritadan, 252 tanesininki çevresindeki benzer evlerden gelir; kalanının katı ve bütün cepheler tahminidir (`katlar()`, kur.py). Aşağı Gövhər Ağa camisi geniş yola sığsın diye birkaç metre geri çekildi. Cıdır düzündeki 1,4 kilometre çayır yolu olarak kuruldu. Camilerin tuğla desenleri yazılı kaynaktaki tarife göre çizildi, biçimleri sadeleştirildi. Rampalar, uçurum aralıkları, insanlar, atlar ve çadırlar oyun için eklendi.

Yeniden üretmek için boş bir klasörde sırayla: `KUTU=46.70,39.70,46.81,39.80` ile `uretim/baku/1_veri.py segment|building|water|land_use|infrastructure` ve `uretim/baku/2_yukseklik.py`, sonra `uretim/susa/hat.py` (`src/susa.js`), `node uretim/susa/veri.mjs > /tmp/susa.json`, `kur.py` (`public/v/h/p7.bin`) sonra yan sokaklar (`yan.py 7`, `yan.mjs 7`, aşağıda "Yan sokaklar") ve en son `node uretim/gorus.mjs 7`.

## Kapadokya pisti

`kapadokya` gerçek yolu izler: Paşabağ peribacalarından Çavuşin'e, Gül Vadisi'nin toprak yolundan Göreme sokaklarına, oradan Uçhisar Kalesi'nin altına. 11,6 km, tek yön. Yolun yeri, arazinin yüksekliği, 2200'den fazla binanın yeri, haritadaki kayalıklar ve bağlar gerçektir. Sabah ışığında 74 balon vardır; yerdekiler şişirilir, havadakiler `src/hafif.js` içinde tek çizimle yavaşça süzülür.

Bilinen sınırlar: yol gerçeğinden geniştir. Peribacalarının çoğunun haritada tek tek yeri yoktur, tarif edilen kümelere göre yerleştirilir ve biçimleri `kur.py` içindeki profillerden üretilir. Bina yükseklikleri ve cepheleri tahminidir. Rampalar, insanlar, develer, atlar, tezgâhlar ve balonların yeri oyun için eklendi.

Yeniden üretmek için boş bir klasörde sırayla: ilgili kutuyla `uretim/baku/1_veri.py` (`segment|building|water|land_use|land|infrastructure`) ve `uretim/baku/2_yukseklik.py`, sonra `uretim/kapadokya/hat.py` (`src/kapadokya.js`), `node uretim/kapadokya/veri.mjs > /tmp/kapadokya.json`, `kur.py` (`public/v/h/p8.bin`) sonra yan sokaklar (`yan.py 8`, `yan.mjs 8`) ve en son `node uretim/gorus.mjs 8`.

## Dubai pisti

`dubai` tek yön ve 17,1 km'dir: Dünya Ticaret Merkezi'nden altı şeritli Şeyh Zayed Yolu, Gelecek Müzesi ve Emirates Kuleleri, sonra Burj Khalifa'nın çevresini dönen bulvar, Al Khail (E44) ve Al Ain (E66) otoyolları, en sonda Lahbab'ın kızıl kum tepeleri ve çöl kampı. Yolların, 3000'den fazla binanın ve kırmızı metro hattının yeri gerçektir. Tek yön olduğu için `TRACKS` kaydında `tekyon:1` vardır; karşı yönün trafiği refüjün öbür yanında akar (`H.trafik.oto` birden çok aralık alır).

Bilinen sınırlar: şehir ile Lahbab gerçekte yaklaşık 45 km uzaktadır, iki gerçek yol parçası 11,5. kilometrede birleştirildi (Al Ain otoyolunun boş 1,3 kilometresi atlandı). Yol gerçeğinden geniştir. Yüksekliği haritada olmayan binaların boyu ve bütün cepheler tahminidir. Simge yapılar bilinen ölçülerine göre, fotoğrafa bakılmadan modellendi. Kum sırtları gerçek yüksekliğin üstüne eklendi. Rampalar, insanlar, develer, çadırlar, palmiyeler, reklam panoları (`pano`) ve kulelerdeki ekranlar (`ekran`) oyun için yerleştirildi.

Yeniden üretmek için `sehir/` ve `col/` adlı iki veri klasörü olan bir klasörde sırayla: `uretim/dubai/hat.py` (`src/dubai.js`), `node uretim/dubai/veri.mjs > /tmp/dubai.json`, `kur.py` (`public/v/h/p9.bin`) ve en son `node uretim/gorus.mjs 9`. Kutular ve kaynaklar `hat.py` başındadır.

## Mısır pisti

`misir` tek yön ve 13,8 km'dir: Mısır Müzesi'nin önünden Tahrir, aslanlı Kasr el-Nil köprüsü, Gezira, Nil'in batı kıyısı, Giza köprülü yolu, Piramitler Caddesi (Al Haram), Mena House, Keops ile Kefren'in arasından plato yolu, panorama, çöl izi ve bitişte Büyük Sfenks. Bitişe köyün içinden, doğudan gelinir: Sfenks ve üç piramit yolun karşısında görünür (`hat.py`, `COL`'un son noktaları). `veri.mjs`'in çıktısı `/tmp/misir.json`'a yazılmadan `kur.py` çalıştırılırsa eski yola göre kurar. `tekyon:1` kayıtlıdır, Piramitler Caddesi'nde karşı yönün trafiği refüjün öbür yanından akar.

Gerçek olanlar: yolların ve haritadaki binaların yeri, Nil, piramitlerin yeri ve ölçüsü (Keops 230 m taban, 138,8 m), Kahire Kulesi (187 m). Oyun için değişenler: caddenin 5,5 km'lik düz ortası atlandı; panorama ile Sfenks arasındaki kum yolu çizildi; yol gerçeğinden geniş; bina yüksekliklerinin çoğu tahmin; caddenin haritada boş kalan cephelerine 132 apartman eklendi (`dolgu`). Reklam panoları, yaya köprüleri, bayrak dizileri ve meyve tezgâhları oyun için yerleştirildi. Sfenks ile piramitler Wikimedia Commons fotoğraflarına bakılarak yapıldı (fotoğraflar oyunda kullanılmaz); öteki simge yapılar bilinen ölçülerle modellendi.

- `piramit()` her piramidi tepeye kadar sıra sıra taştan kurar: girinti çıkıntı, aşınmış köşe, düşmüş taş, Kefren'in kaplama tepesi (`kap`), yıkık kraliçe piramitleri (`basamak`), Mikerinos'un oyuğu (`yarik`) ve granit eteği.
- Büyük Sfenks `sfenks.py` içinde uzaklık alanıyla yontulur; gölgesi köşelere işlenmiş ağ `sfenks.npz` olarak saklanır. Biçimi değiştirmek için `python3 uretim/misir/sfenks.py` (scikit-image ve fast-simplification ister), sonra `kur.py`.
- Nil oyunun dalgalı su düzlemidir (`deniz:SUY`); arazi `suic()` ile su çokgeninin içinde aşağı iner.
- Yol, köprü, zemin ve bitki parçalarının çoğu `al_()` ile Şuşa ve Dubai kurucularından alınır: orada yapılan değişiklik burayı da etkiler.

Yeniden üretmek için veri klasöründe sırayla: `uretim/misir/hat.py` (`src/misir.js`), `node uretim/misir/veri.mjs > /tmp/misir.json`, `kur.py` (`public/v/h/p10.bin`, yaklaşık iki buçuk dakika) ve en son `node uretim/gorus.mjs 10`. Veri kutusu `hat.py` başındadır.

## Trafikte yarış

Lobide üçüncü seçenek (`data-tur="2"`, `cfg.trf`). Yarış aynıdır, yolda ayrıca en çok on trafik aracı vardır: otomobiller, otobüs ve kamyon (`c.ag`, modeller `src/agir.js`). İstanbul'da hepsi aynı yöne gider, öteki haritalarda bir bölümü karşıdan gelir.

- Trafik sıraya, tura ve sonuca karışmaz: `S.cars` içinde yarışçılardan sonra gelir, yarışçı sayısı `S.ny`.
- Füze, atış, mayın, dalga ve şimşek trafiği de vurur. Parçalanan araç ödül verir ama rakip sayılmaz, sonra ileride yeniden yola çıkar. Karşıdan gelenin yanından sıyırmak iki kat puan ve daha çok nitro verir.
- Sürücü (`surucu`): şerit tutar (`serit`), yavaş kalanı boş şeritten sinyal vererek geçer (`bosMu`), arkadan hızlı gelene yol verir, üstüne gelenden kaçar ve korna çalar, yakındaki patlamada fren yapar, vurulunca kenara çekip dörtlüleri yakar. Aynı sürücü serbest gezintide de çalışır.
- Uzun araçta çarpışma ve silah gövdenin en yakın noktasına bakar (`uz`, `en`, `uzak`).
- Denemeler: `test/trafik.test.mjs`.

## Serbest gezinti

Lobide "Serbest gezinti" seçilince seçili haritada yarışsız dolaşılır: rakip, süre, hasar, güç ve bitiş yoktur. Yolun iki yönünde de gidilir, gaz elle verilir, boş yere sürükleyince etrafa bakılır, "Geri dön" aracı ters yöne çevirir, "Korna" çalar. Oyun durunca haritada dokunulan yere gidilir. Arkadaşlar aynı odaya katılırsa birlikte dolaşılır. Kurallar `src/sim.js` içinde `gez` ile ayrılır (`koy`, `don`, `uclar`). Yol hiçbir yerde kapanmaz: açık uçlu haritada uca varan araç, ekran bir an kararırken öbür uca geçer (`uclar`, `gec`); çıkmaz sokağın ucundan ana yola çıkılır; ters yönden gelinen rampanın yanından kayılarak geçilir. Tezahürat sesi yoktur. TV odasında henüz yoktur.

Bilgisayarda klavye: Shift nitro, Boşluk el freni, Enter ya da H korna, T ters yöne dön, Esc harita ve ayarlar; fareyle sürükleyince etrafa bakılır.

Keşif: tanınan yerlerin adları `src/yerad.js` dosyasındadır; yanından geçince adı görünür, ilk gelişte 50 puan, hepsi bitince 300 puan verir. Girilen sokaklar durdurma ekranındaki haritada boyanır. Kornaya insanlar el sallar. "Fotoğraf" oyunu durdurulmuş hâlde çevresine baktırır ve kareyi paylaşır ya da indirir.

Yan sokaklar: Şuşa'da 16 km, Kapadokya'da 36 km gerçek sokağa ana yoldan girilir, içinde dolaşılır, "Geri dön" ile dönülür, ucunda ekran bir an kararır ve araç aynı sokakta geri döner. Yarışta kapalıdır. Öteki haritaların yan sokağı yoktur: çoğunda yolun iki yanı bariyerdir. Sokağın yeri haritadan, yüksekliği ve boş genişliği çizilmiş üçgenlerden okunur; duvarın ya da evin kapattığı yer kesilir. Üretim, harita yeniden kurulduktan sonra veri klasöründe `python3 uretim/yan.py 7 > /tmp/yan7.json`, sonra `node uretim/yan.mjs 7` ve `node uretim/gorus.mjs 7`. Oyundaki karşılığı `src/yan.js` ve `yanYol()` (`src/sim.js`), testi `test/yan.test.mjs`.

Yan sokaklarda da hayat vardır (yalnız serbest gezintide): sokağın kenarında yürüyen insanlar (`H.yin`) ve yarısı kaldırımda park etmiş araçlar (`H.ypark`). İkisini de `uretim/yan.mjs` yerleştirir; park eden araç sürülen şeridi daraltır ama kapatmaz. Şuşa'nın sokaklarını `uretim/sokak.py` serer: ağızlar ana yolun kenarına kadar iner, %27'den dik, havada kalan, üst üste binen ya da hiçbir yere bağlanmayan parçalar çizilmez.

## Yaşayan sokak

Şuşa ve Kapadokya'daki insanlar ve park etmiş araçlar haritaya pişirilmez. Harita kurucusu (`insan()`, `araba()`, `yasam()`; `uretim/susa/kur.py`) yalnız yerlerini yazar: `H.insan` her kişinin yürüyebileceği boş kaldırımı, `H.park` aracın yerini tutar.

- Öteki haritalarda insanların yerini `uretim/yasam.mjs` pist dosyasındaki üçgenlerden bulur: `node uretim/yasam.mjs 0 1 2 3 4 5 6`. Çiftlik ve Erzurum kurucularının koyduğu seyirciler (`H.tohum`) de buradan geçer.
- `src/canli.js`: insanlar. Yürür, bekler, telefona bakar, el sallar, alkışlar, üstüne gelen araçtan ve kornadan kaçar. Yalnız görüntüdür, her telefon kendininkini hesaplar, yarışa karışmaz, kimseye çarpılmaz. Kemikler köşe gölgelendiricisinde oynar, on altı kişi tek çizimdir.
- `src/park.js`: park etmiş araçlar oyunun kendi modelleriyle, haritanın gündelik araçlarından (`gunluk()`, `src/sim.js`) seçilerek çizilir. Harita açılırken `oturt()` her aracın dört tekerinin altındaki zemini haritanın üçgenlerinden okur, araç yokuşa göre yatar; haritaya araç eklerken eğim yazmak gerekmez.
- Serbest gezintide trafik: `src/sim.js` içindeki `surucu()` ve `akisaKoy()`. Sekiz araç kendi şeridinde gider, virajda yavaşlar, öndekine çarpmadan durur, yolu tıkayana korna çalar. Oyuncudan uzaklaşan araç görünmeyecek kadar uzağa yeniden konur. Gerçekte tek yönlü olan İstanbul ve Kadıköy yollarında karşıdan gelen olmaz.
- Test: `node --test test/canli.test.mjs`.

## Görünmeyeni çizmemek

`uretim/gorus.mjs` yolun her 8 metresinden her yöne bakar, hangi parçaların göründüğünü yazar ve bu tabloyu pist dosyasının sonuna ekler. Oyun dağın ya da binanın arkasında kalanı hiç çizmez; Şuşa'da çizilen üçgen yaklaşık yarıya iner. Pist dosyası her yeniden kurulduğunda tekrar çalıştırılmalıdır (tek işlemcide yaklaşık 8 dakika). Yan sokakların satırları ana yolunkilerin arkasına eklenir. Tablo olmayan pist eskisi gibi çalışır.

## Uçurumlar

Bariyeri olmayan yerde araç Blur'daki gibi uçar: hızını koruyup savrularak düşer, kamera kenardan izler, 1,35 saniye sonra yolda hızının dörtte üçüyle ve 2 saniye hayalet olarak sürer. Son 1,6 saniyede ona değen rakip 200 puan alır.

- Yerler `src/track.js` içinde pistin `ucurum:[[baş,son,yan,diklik]]` alanındadır (yan -1 sol, 1 sağ). Bu aralıkta korkuluk çizilmez, `acik()` yolun kenarını 2 metre genişletir ve onu geçen düşer.
- Şu an Sahil Yolu'nda 2, Erzurum'da 6, Şuşa'da 19 açık yer var. Şehir pistlerinin iki yanında da bariyer olduğu için oralarda açık yer yok.
- Düşme hesabı `src/sim.js` içindeki `uc()` ve `dus()`.

## Telefonda son geçiş

WebGL 2 olan telefon ve bilgisayarda yarış önce 4 örnekli bir hedefe çizilir, sonra `son2` gölgelendiricisi ışık taşmasını, hızda kenarların akmasını ve renk düzenini ekler (`src/hafif.js`). WebGL 2 yoksa ve TV'de eski yol aynen çalışır. Grafik "otomatik" iken WebGL 2 olan cihaz yüksek basamaktan başlar, kare süresi uzarsa kendiliğinden iner. Aynı gölgelendiriciler iki sürüm için de kullanılır, `es3()` yazımı çevirir.

Yazı tipi Barlow Condensed (SIL OFL 1.1) `public/yazi/` içindedir, internetten istenmez.

## Çiftlik Yolu ve arazi araçları

`ciftlik` 3,7 km'lik toprak bir tur: yokuş, iniş, viraj, beş rampa, içinden geçilen ahır. Yol toprak olduğu için kurallar biraz değişir:

- Saman balyası çarpınca dağılır, can yakmaz ama hız keser; 12 saniye sonra yerine gelir.
- Çamur yol araçlarını yavaşlatır ve kaydırır. Arazi araçları neredeyse etkilenmez, toprakta da daha iyi tutunur.
- Yolda tümsekler, iki dere geçişi, su birikintileri, taşlar ve bozuk parçalar vardır (`src/track.js` içinde `kabart`, `engebe`, `hazards`, `solids`). Suda direnç hızın karesiyle artar ve lastik suyun üstünde kayar; sudan çıkan lastik kısa süre ıslak kalır. Bozuk yolda her tekerin altındaki yükseklik gövdeyi ayrı ayrı sarsar. Taş araca küçük hasar verir ve savrulur. Büyük teker hepsinden daha az etkilenir.
- Botlar bu pistte çoğunlukla arazi aracı seçer.

Garajdaki beş arazi aracı (Dağcı, Harman 90, Çekirge, Yayla, Dev Adım) `src/sim.js` içindeki `arazi:1` işaretiyle ayrılır. Dağcı ve Harman 90 baştan açıktır.

Pisti yeniden üretmek: `node uretim/ciftlik/hat.mjs > /tmp/ciftlik.json && python3 uretim/ciftlik/kur.py` (numpy, scipy, shapely, pillow gerekir; çıktı `public/v/h/p4.bin`). Bütün dokular ve ağlar bu betiklerle çizilir, dışarıdan dosya kullanılmaz. Araçları yeniden üretmek: `npm i --no-save meshoptimizer && node uretim/arazi.mjs && node uretim/yeni.mjs && node uretim/detay.mjs && node uretim/ayrinti.mjs && node uretim/hafif.mjs uzak yk oz && node uretim/kucuk.mjs` (sonuncusu garaj ve lobi resimlerini çizer, önce `npm run build` gerekir). `uretim/guzel.mjs` arka görünümü (plaka, lamba, egzoz) ve uzak modelin ayrıntısını düzeltir; dosyada işareti varsa yeniden çalışmaz, o yüzden asıl araç dosyalarında bir kez, `arazi.mjs` öncesinde çalıştırılır. `h/oz/` oyuncunun kendi aracının ayrıntılı halidir ve yalnız gerektiğinde iner.

## Hız sınıfları

Lobide **Hız sınıfı** seçilir: D (yavaş), C (orta), B (hızlı), A (en hızlı, varsayılan). Sınıf yarıştaki herkesin en yüksek hızını, ivmesini, frenini ve tutuşunu birlikte ölçekler (`src/sim.js` içinde `SINIF` ve `sinifla`). Her aracın garajda görünen kendi sınıf harfi vardır.

## Haritaya göre araçlar

Araçlar pistle ve hız sınıfıyla birlikte değişir (`src/sim.js` içinde `FILO`, `filo`, `uygun`). Bakü'de D sınıfında yalnız eski Sovyet araçları (Altılı, Yeddi, Barja 24, Kozlik 469, Marşrut 65) vardır, C'de çoğu onlardandır; B'de hızlı spor araçlar, A'da süper araçlar gelir. İstanbul'da düşük sınıfta Kanat 131 ve minibüs, çiftlikte arazi araçları vardır. Garaj yalnız o yarışın filosunu gösterir ve telefon her harita için son seçimi hatırlar. Lobideki **Araçlar** ayarı **Serbest** yapılırsa bütün garaj açılır. Oyun gerçek marka adı ve logosu kullanmaz.

Eski Sovyet araçlarının oranları ve yüz ayrıntıları (`uretim/yeni.mjs`) Wikimedia Commons'taki fotoğraflara bakılarak çizildi; fotoğraflar yalnız başvuru içindi, oyunda kullanılmadı. Marka ve logo yoktur.

`uretim/detay.mjs` en son çalışır ve bütün araçları ayrıntılandırır: on iki yol aracına ince LED stop çizgileri, iki renkli arka tampon, içi koyu yuvarlak egzoz, hava kanalı ve ön ızgara; türetilmiş beş araca kendi plakası; yirmi altı aracın tamamına köşe başına gövde gölgesi (56 yönden ışın, boyada gölgenin karesi saklanır). İşlenmiş dosyanın üstüne ikinci kez çalışmaz. Depodaki `public/v/araclar.bin` ve `araclar0.bin` işlenmiş hâldir; aracı değiştirmeden önce sade hâllerini geri al: `git show 2bafbb8:public/v/araclar.bin > public/v/araclar.bin` ve aynısı `araclar0.bin` için, sonra `yeni.mjs`, `detay.mjs`, `hafif.mjs uzak yk oz`, `npm run build`, `kucuk.mjs`.

Telefondaki yarış motoru (`src/hafif.js`) camı, farın camını ve stop camını gökyüzünden sonra ayrı ve saydam bir geçişte çizer; içerisi ve lambanın içi bu yüzden görünür.

### Boya ve yansıma

Yarıştaki boya `src/hafif.js` içindeki `arac2` gölgelendiricisidir (orta ve yüksek basamak): altta renkli metal kat (yansıma dokusunun bulanık basamağı, geniş ve boyanın renginde parlama, yakında ince pul), üstte keskin yansımalı vernik. Yansıma dokusu `H.envA`, `yansi()` ile gökten bir kez kurulur; öteki yüzeyler eski küçük `H.env` dokusunu kullanır. Yol kenarının siluetleri, gece sokak lambaları ve neon çizgisi aracın yerinden hesaplanır, bu yüzden araç ilerledikçe gövdenin üstünden akar. Çizik, kir ve cam çatlağı yalnız hasarlı araçta hesaplanır. `vZ` ezilmenin, `vM` yansımanın gücüdür. Düşük basamak (`arac`) sade kalır.

Güçlü büyük ekranların motorunda aynı gece ışıkları `src/cars.js` içindeki `GECE` parçasındadır; birini değiştirince ötekine de bak. Garajın ışığı `studyo()` (`src/world.js`): ışık kutuları boyada şerit olarak yansır, zemindeki yansı aracın orta ayrıntılı modelidir. Işık ya da boya değişince küçük resimleri yenile: `node uretim/kucuk.mjs`. Garaj yalnız görüntü değişince çizer, gölgeyi araç değişince bir kez hesaplar ve eski aracın malzemesiyle geometrisini yenisi çizildikten sonra bırakır (`Showroom.birak`): önce bırakılırsa bütün shader'lar yeniden derlenir. Işık ya da arka plan kodla değiştirilirse `son=''` yapılmalıdır.

`uretim/arac.mjs` kaynak GLB dosyalarındaki dokuyu tek ortalama renge indirir, UV saklamaz. Kaynak dosyalar depoda yoktur; dikiş, kumaş, disk ve lastik yanağı gibi doku ayrıntısı için onlar gerekir (vinish.dev).

### Tekerlek, lamba ve iç mekân ayrıntısı

`uretim/ayrinti.mjs` `detay.mjs`'ten sonra çalışır (`node uretim/ayrinti.mjs 0,7` yalnız o araçlar). Her araca ne yapılacağı `uretim/ayrinti-araclar.mjs` içindedir: jant biçimi, kaliper rengi, far, stop, ekranlar. Tekerleği `uretim/tekerlek.mjs`, lambaları ve iç mekânı `uretim/lamba.mjs` kurar. Hepsi geometri ve köşe rengidir, doku yoktur. İşlenen araç `ayr:1` taşır ve ikinci kez işlenmez. Baştan üretmek için önceki hâli geri al: `git show cd3c025:public/v/araclar.bin > public/v/araclar.bin`, aynısı `araclar0.bin`; sonra `ayrinti.mjs`, `hafif.mjs uzak yk oz`, `npm run build`, `kucuk.mjs`.

Kaliper (`kl` grubu) yalnız en ayrıntılı seviyededir, tekerle dönmez ama direksiyonla döner (`KAL` açısı, `src/cars.js`). Büyük ekran motorunda ayrı ağdır: orta ve yüksek kalitede, yakındaki her araç modeli için bir çizim çağrısı ekler. Telefon motorunda oyuncunun aracının ağına 5-8. kemik olarak gömülüdür, çizim çağrısı eklemez. Düşük kalitede yoktur. Aynı betik tekerin içinden geçen eşik, döşeme ve davlumbaz parçalarını da keser.

Eski araçlar, minibüs ve üç süper araç `uretim/yeni.mjs` ile kurulur: köşeli gövdeler ölçülerden çizilir, süper araçlar var olan gövdelerden türetilir. `yay` değeri süspansiyonun yumuşaklığıdır: eski araç virajda ve frende daha çok yatar (`yaylan`).

Garajda araç ilk dokunuşa kadar yavaşça döner. Sürükleyince elle döner, bırakınca durur; iki parmak ya da fare tekerleği yakınlaştırır (`src/garage.js` içinde `tut`, kamera `src/render.js` içinde `Showroom`).

### Asıl modelin dokuları (12 asıl modelli araç, yalnız garaj)

Garajda, grafik orta ya da yüksekken, `public/v/d` içindeki dokulu parçalar iner: ızgara ağı ve gösterge ekranları. Bunların yerini tuttuğu düz levhalar çizilmez (`src/cars.js` içindeki `dokuGrup`). Yarış motorları bu dosyaları kullanmaz. Lastik ve deri kabartması denendi, garajda zor fark edildiği için konmadı. Kaynak: vinish.dev, CC BY 4.0, değiştirildi.

Üretim: `python3 -I uretim/doku.py <asıl GLB klasörü> public/v/d`, sonra `node uretim/doku.mjs`. `araclar0.bin` değişirse ikisi yeniden çalıştırılır, yoksa garaj dokusuz çizer (`test/doku.test.mjs` bunu yakalar).

## Plakalar

Plaka yazısı modeldeki küçük harflerle değil, küçültülmüş kopyaları olan bir resimle çizilir (`src/plaka.js`), bu yüzden uzaktan da okunur. Modeldeki eski harfler yüklenirken silinir. Levhaların yeri `src/plakayer.js` içindedir ve `node uretim/plaka.mjs` ile modellerden ölçülür; araç modeli değişince yeniden çalıştırılmalıdır (`test/plaka.test.mjs` hatırlatır). Aracın kendi plakası `PYAZI` listesindedir, yeni araca oradan yazı verilir.

Oyuncu kendi plakasını garajda "Boya ve jant" sayfasında yazar: en çok 10 harf, rakam, boşluk ve tire. Boş bırakırsa aracın kendi plakası kalır. Yazı `voltaj.gorunum` içinde (`plk`) saklanır, bütün araçlarda aynıdır ve arkadaşlara gider.

## Araca özel görünüm

Renk, kaplama, jant, neon ve nitro her araç için ayrı saklanır (`src/gorunum.js`, `voltaj.araclar`, araç kimliğiyle). Hiç değiştirilmemiş araç, listedeki küçük resminin rengindedir (`RENK`). Eski sürümün tek görünümü, güncellemede yalnız o an seçili olan araca kalır. Odada renk doluysa oda başka renk verir, saklanan renk değişmez.

Kendi oyununu kuran oyuncuda yarış sonunda ve durdurma ekranında tek çıkış düğmesi vardır: "Oyundan çık" lobiye döner. Oyunu tamamen bırakmak lobideki Bağlan sayfasındadır. Arkadaşının ya da TV'nin oyunundaki telefonda "Oyundan ayrıl" durur, çünkü orada yalnız o oyuncu çıkar.

## Araç içi ve sürücü

"İçeriden" kamerasında ön panel, göstergeler, direksiyon ve eller `src/kokpit.js` içinde kodla kurulur, indirilen dosyası yoktur. Her aracın ölçüsü `OLCU`, biçimi `BICIM` çizelgesindedir (spor, yarış, geniş, elektrikli, Sovyet, ince direksiyon; altı tür gösterge). Yeni araca iki çizelgede de satır eklenir, `test/kokpit.test.mjs` eksik olanı yakalar.

- Aracın kendi ağındaki eski ön panel çizilmez: `arac3` gölgelendiricisi o bölgeyi keser, düşük kalitede `panelsiz()` üçgenleri atlar.
- Gösterge saniyede en çok 20, orta ekrandaki harita 5 kez yeniden çizilir. Vites ve devir, motor sesiyle aynı kurala göre hesaplanır. Hız gerçek hızdır; yakıt göstergesi süstür.
- Direksiyon ön tekerlerin açısından döner, kollar elleri izler.
- Sürücü tek bir ortak ağdır, bütün araçlarda camın ardında çizilir (orta ve yüksek kalite, rakipler 18-34 m'ye kadar). Yarışta kasklı, serbest gezintide kasksızdır.
- Bunlar hafif motordadır (telefon, bilgisayar tarayıcısı, zayıf TV). Güçlü TV'lerin tam motoru araç ağının kendi içini kullanır, orada sürücü yoktur.

## Efekt ve ortam sesleri

`uretim/ses.py` kayıtları keser, katmanlar, döngüleri kesintisiz bağlar ve `public/v/ses.bin` içine yazar. Ham kayıtlar depoda durmaz; betiğin başında hangi klasörleri istediği yazar.

- Tiz bilerek açılmaz: tiz sesler robotik duruyordu. Efektlerin gücü telefonun verebildiği 220 Hz üstünde eşitlenir. Test, tek seslik hiçbir sesin telefonda 7 dB'den çok kaybetmediğini ve sesin tize kaçmadığını denetler.
- `carp.1`, `carp.2` gibi adlar aynı olayın çeşitleridir. Oyun üst üste iki kez aynısını çalmaz.
- `src/audio.js` içinde motor, efekt ve ortam ayrı kollardır. Kendi çarpman ve yakın patlamada motor kısa süre geri çekilir (`cekil`). Sonda bir sıkıştırıcı ve bir taşma sınırlayıcı vardır. Hedef: yarış genelinde yaklaşık -16 LUFS, tepe -1,5 dBFS altında.
- Ortam sesi haritaya göre değişir (`ORT`). Sesler kulakla değil ölçümle ayarlandı.

## Harita denetimi

`test/levha.test.mjs` viraj oklarının yolun döndüğü yanı gösterdiğine, `test/istanbul.test.mjs` yolun içinde bina ya da duvar olmadığına bakar. Yoldaki bir engelin (`solids`) görüntüsü pist dosyasına gömülüdür: yeri değişince pist dosyası da yeniden üretilir, yoksa görünen engel ile çarpılan engel ayrılır. Metropol için `node uretim/hafif.mjs p0 && node uretim/yasam.mjs 0`. Erzurum'da rakiplerin viraja giriş hızını zorluk basamağının `kar` sayısı belirler (`DIFF`, `src/sim.js`).

## Asfalt, yol işareti ve yüzey ayrıntısı

Pist dosyalarındaki (`public/v/h`) yol, bordür, beton blok ve beton resimleri çizimden önce `public/v/y` içindeki yenileriyle değiştirilir. Pist dosyasına dokunulmaz: köşeler, genişlik, güzergâh ve çarpışma aynı kalır. Yeni resim inmezse içteki eskisi kullanılır.

- `uretim/yol.py`: bütün resimleri hesaplayarak üretir (`python3 uretim/yol.py`; numpy, scipy, pillow). Çizgilerin yeri ve ortalama parlaklık eski resimle aynı tutulmalıdır, çünkü ışık eski ortalamaya göre pişmiştir.
- `src/kaplama.js`: hangi pistte hangi resim, ıslaklık, çatlak ve pürüz (`YOL`), öteki yüzeylerin ayrıntısı (`YUZ`) ve gölgelendiriciler. Yüksek kalitede `yol2` ve `yuz2`, ortada `yol1`, düşükte yalnız yeni resim. `puruz` (çakıl) ve `leke` (çatlak, ton, su yeri) dünyaya göre serilir, bu yüzden yol resmi tekrar etse de üstündeki leke etmez.
- Islak yol yalnız Metropol ve Sanayi'dedir. Gökyüzü bulanık yansır; Metropol'de bariyer neonu, sokak lambası ve vitrin ışıkları yere uzar. Oyunda yağmur yoktur.
- `src/yer.js`: yol okları, lastik izleri, rögar kapakları, ızgaralar; ilk üç pistte bariyer derzi ve kedigözü. Tek çizimdedir, yalnız görüntüdür. Rampa, kasis, su ve bozuk yolun üstüne konmaz. Pist verisinden her cihazda aynı kurulur.
- Sınama: `test/kaplama.test.mjs`.

## Otomatik kalite

Grafik "Otomatik" iken `cozunurluk()` (`src/kol.js`) iki saniyede bir ortanca kare süresine bakar. Art arda iki yavaş ölçümde önce çözünürlüğü, işe yaramıyorsa ayrıntı basamağını indirir. Telefonun kendi 30 kare sınırı (düşük güç modu, ısınma) yavaşlık sayılmaz: sınır lobide ölçülür, yarışta başlarsa kodun bir karedeki süresinden anlaşılır ve kalite geri verilir. En alta inmek hızlandırmıyorsa bütün kalite geri gelir, görüntü boşuna kötü kalmaz. Telefon rahatlayınca önce çözünürlük, sonra ayrıntı geri çıkar; kasan bir değer o yarışta yeniden denenmez, her yarışın başında bu yasaklar silinir. Tuvalin boyu yalnız çizimden hemen önce değişir (`boyla()`, `src/hafif.js`), yoksa ekrana siyah kare çıkar. Testi `test/kalite.test.mjs`.

Yarış başlamadan, yükleme ekranının arkasında `isit()` (`src/hafif.js`) yolun birkaç yerini, dumanı ve alt kalite basamaklarını birer kez çizer: ekran kartı bunları ilk çizdiği anda hazırlar, yapılmazsa ilk karelerde ve kalite değişirken oyun takılır.

## Motor sesleri

26 araç 7 kayıt takımını paylaşır. 25 aracın sesi gerçek araç kaydından gelir: sıra 6 (`gs6`), sıra 4 (`gt4`), V8 (`gv8`), eski yarış arabası (`gyr`), dizel (`gdz`) ve V12 (`g12`). V12'nin temiz bir gerçek kaydı bulunamadı; V12 iki sıra altılıdır, bu yüzden Supra kaydının iki katmanından kurulur. Dizel takımı Toyota Hilux kaydındandır: motor kayıtta en çok 1450 devire çıktığı için kayıt hızlandırılmaz, tek tek yanma vuruşları kesilip istenen devirde dizilir (`uretim/motor/dizel.py`). Elektrikli aracın sesi üretilmiş kayıttır; perde (`f`) ve gövde rengi (`ton`) her aracı ötekinden ayırır. Kayıtlar gaza basılı, tek vitesli çekişlerdir: pürüz ve egzoz soluğu kayıttan gelir. Motorun gövdesi 100-400 Hz arasında tutulur, telefon için tiz açılmaz.

- `src/motor.js`: motorun garajda görünen adı, rölantisi, devir sınırı, kayıt takımı, turbo soluğu ve egzoz patırtısı.
- `public/v/m/<takım>.bin`: her döngünün adı ateşleme perdesidir (`G68`, `G105`… Hz). Devir kesicide en üst döngünün perdesi `f` katı çalınır, aşağı devirler `(devir/kesici)^0,8` ile iner. Yalnız dinlenen araçların takımı indirilir.
- Seste her benzinli ve dizel araç 5 viteslidir (`VITES`). Vites büyüyünce devir sınırın yaklaşık %60'ına iner, aynı viteste en az 0,7 saniye kalınır. Bu yalnız sestir, fiziğe dokunmaz.
- Gaz kesilince çekiş döngüleri (`G`) susar, gerçek araçların gazsız yavaşlarken alınmış kayıtları (`K112`, `K132`…) çalar; devir bir iki saniyede yaklaşık dörtte bir düşer. Dizelde gazsız döngüler rölanti vuruşlarından kurulur. Elektriklide bu kayıt yoktur, aynı döngü boğuklaşır. Perde ve güç düzensiz titrer: eşit aralıklı titreşim ve asılı kalan tek perde robotik duyuluyordu.
- Egzoz patlaması: kararı `patla()` (`src/motor.js`) verir. En az yarım saniye gaza basılmış ve devir yüksekse gaz kesilince kısa bir dizi, sert vites büyütmede tek patlama. Aynı liste hem sesi (`patir`, `src/audio.js`) hem egzoz ucundaki 0,07-0,11 saniyelik ateşi (`egzAt`, `src/render.js`) sürer, ikisi hep aynı anda olur. Frende en çok iki patlama olur ve 3 saniye yinelenmez. Dört ayrı kayıt (`pat.1`-`pat.4`) sırayla değişir. Araçların gürlüğü eşittir: aynı gaz ve hızda ölçülen fark `src/motor.js` içindeki `KZ` tablosuyla (dB) kapatılır, yeni araç ya da takım eklenince ölçüp satırını yaz. Rakip motorları görüntü kademesine bağlı değildir. Yarış, efektler ve kendi aracının kaydı inene kadar (en çok 6 saniye) "hazır" sayılmaz. Vites düşerken tıkırtı çalınmaz. Testi `test/patla.test.mjs`.
- En yakın üç rakibin motoru da duyulur; yönü ve yaklaşırken incelen sesi hesaba katılır. Garajda araç seçilince motoru iki kez gazlanır.
- Üretim: `python uretim/motor/cekis.py <çekiş kayıtları klasörü> [çıktı klasörü] [takım,takım]`; gerçek kayıtlar o klasörün yanındaki `gercek-motor/` içinde durur. Listede kullanılmayan takımlar da var, yalnız `src/motor.js` içinde geçenler yayımlanır. Betik ateşleme perdesini izler, kaydı sabit devre getirir ve rastgele dilimlerle tekrarı duyulmayan döngü kurar. Yeni araç eklerken `src/motor.js` listesine satır ekleyin; test eksik olanı ve başka araçla aynı ses vereni yakalar.
- `coz.py`, lisansı uygun gerçek bir motor kaydından sabit devirli döngü kesmek için durur.

## Sürüş

`src/sim.js` arcade bir modeldir, ama kuralları gerçek araçtan alınır.

- FREN basılı kalırken direksiyon öteki yana kırılıp 0,12 saniye tutulursa drift o yana geçer; kısa ya da hafif karşı direksiyon yalnız açıyı daraltır (`move`, `c.dz`).
- Direksiyon: araç yolun yönünü kısmen kendiliğinden izler, virajı almak sürücünün işidir. Eller bırakılırsa araç virajda dışa açılır.
- Viraj hız yer: tutunma sınırına yaklaştıkça hız düşer. Fren kademeli dolar.
- Drift: tuş bırakılınca burun hızın yönüne yumuşak döner, hız zıplamaz.
- El freni (`kay`, yalnız oyuncu): arka teker kilitlenir, araç gittiği yöne kayarken burnu direksiyonla ayrıca döner. Kısa çekiş yan verir, basılı tutmak tam tur attırır, bırakınca burun hızın yönüne toplar; gaz ve direksiyon sürerse kayış kısa süre gazla uzar.
- Lastik yakma (`yakar`): dururken gaz ile FREN ya da EL FRENİ birlikte. Direksiyon kırılırsa kıç ön tekerin çevresinde döner. Otomatik gazda FREN geri götürür, lastiği yalnız EL FRENİ yakar.
- Geri gidiş: direksiyon öne giderkenki izi geri sürer (`move` içinde `c.v<0`).
- Kumanda iletisi `v=[direksiyon, gaz, fren, nitro, sıra, ek]`; `ek` 1 el freni, 2 gaz elle veriliyor (yoksa otomatik gaz sayılır).
- Duvar: yalnız duvara dik giden hız kaybolur, araç duvar boyunca kayarak devam eder.
- Rampadan kalkış kare hızından bağımsızdır, yavaş telefonda da aynı uzaklığa uçulur.
- Ön tekerler gerçekten izlenen yaya göre döner, gövde drift sırasında burnunu içeri verir (`src/render.js`).
- `test/surus.test.mjs` duvar, drift ve kalkışı; `test/fizik.test.mjs` hız, fren, viraj ve araçlar arası dengeyi denetler.

### Direksiyon biçimleri ve hassasiyet

Ayarlarda üç biçim vardır: parmakla kaydırma, yeri sabit sağ sol tuşları, telefonu eğme (`src/kol.js` `yonSec`, kayıt `voltaj.yon`). Eğriler `src/direksiyon.js` içindedir. Her hassasiyette direksiyon sonuna kadar döner: kaydırmada 100, 82, 62 piksel, eğimde yaklaşık 40, 28, 20 derece. Denemesi `test/direksiyon.test.mjs`.

## Yol fiziği ve çarpışma

- Her pistte su birikintisi ve bozuk yol, asfalt pistlerde ayrıca kum, kasis, köprü derzi ve trafik konisi vardır (`src/track.js`: `hazards`, `engebe`, `kasis`, `solids`; İstanbul pistinde `ISTZ`). Hepsi bütün araçlara etki eder, arazi araçlarına daha az.
- Asfalt pistlerde bunların görüntüsü `src/yer.js` ile çalışırken kurulur, iki grafik motoru da aynı köşeleri çizer. Çiftlikte zemin `p4.bin` içindedir.
- Araçlar birbirine dönük kutu olarak çarpar (`degme`), itme birkaç kareye yayılır ve dönme sınırlıdır (`it`). Yeni araç ya da ölçü eklenirse `test/sim.test.mjs` içindeki çarpışma testi bunu bütün yönlerden dener.
- Araç, altındaki zemine yatar: önü `c.pitch`, yanı `c.yat` (yol eğimi, rampa ve yan sokağın yana eğimi birlikte). Rampanın yanı ve arkası `rampa()` içinde duvardır; rampa ile yol kenarı arasına araç sığmıyorsa araç rampaya yönlenir, ucunda ya da yanında tekeri boşta kalan yavaş araç kayıp iner. Denemesi `test/rampa.test.mjs`.

## Kod

- `src/assets.js` dosya yükleme; araç, doku ve sesler `public/v/` içinde

- `src/track.js` pist verisi: eksen, genişlik, ikinci yol, rampa, engel, güç yerleri. Yeni pist buraya eklenir.
- `src/sim.js` fizik, silahlar, botlar, puan. Çizimden bağımsızdır.
- `src/agir.js` otobüs, metrobüs, kamyon (dosyası yok, açılışta kurulur); nitro alevinin çıktığı egzoz uçları `src/cars.js` içindeki `EGZ` tablosunda
- `src/world.js` çevre, `src/cars.js` araç modelleri ve boya, `src/render.js` görüntü ve kamera, `src/fx.js` ateş, duman, kıvılcım, parça
- `src/garage.js` garaj, `src/audio.js` ses, `src/hud.js` ekran bilgileri
- `src/net.js` bağlantı, `src/kimlik.js` şifreleme ve cihaz kimliği, `src/tv.js` TV ekranı, `src/kol.js` telefon
- `yap.mjs` derleme: `public/` ve `src/` → `dist/`. Dosya sürümlerini kendisi yazar.
- `sunucu/` isteğe bağlı kendi sunucun

```
npm ci
npm test                 # fizik, oyun kuralları, ağ, izin sunucusu, derleme
npm run build            # dist/ klasörünü üretir
npm run test:tarayici    # gerçek tarayıcı denemesi, Playwright gerekir
```

`?gfx=hafif|dusuk|orta|yuksek` grafiği, `?pist=0|1|2|3|4|5|6|7|8|9|10` pisti açar (3: İstanbul, 4: Çiftlik Yolu, 5: Bakü, 6: Erzurum, 7: Şuşa, 8: Kapadokya, 9: Dubai, 10: Mısır). `?kor` 3D çizemeyen TV'yi taklit eder.

### TV olmadan, telefonda

Siteye telefondan girince `kol.html` açılır. "OYNA" bir oda kurar: tek başına yarışılır ya da linkle, QR ile veya kodla en çok 6 kişi kendi telefonundan katılır. Yarışı odayı kuran telefon hesaplar (`src/oda.js`), o çıkınca oda kapanır ve arkadaşları kendi oyunlarına döner. Telefonda grafik ayarlardan seçilir: otomatik, yüksek, orta, düşük. Telefonda TV ekranını açmak için giriş sayfasındaki **Bu ekranı TV olarak kullan** bağlantısına dokun ya da adrese `?tv` ekle.

### Zayıf TV'ler

TV tarayıcılarında oyun kendiliğinden "Hafif (TV)" grafiğine geçer (`src/hafif.js`). Bu motor WebGL 1 ile çalışır ve ışığı, gölgesi, görünürlüğü önceden hesaplanmış pistleri (`public/v/h/`) çizer. Hız düşerse çözünürlüğü ve görüş uzaklığını azaltır, gerekirse 30 kareye sabitler. TV hiç 3D çizemiyorsa sıralamayı ve haritayı gösterir, herkes arabasını telefonunda görür.

Pist, doku ya da araç modeli değişince hazır dosyaları yeniden üret: `node uretim/hafif.mjs` (Playwright gerekir).

## Raporlar

[Denetim](AUDIT_REPORT.md) · [Düzeltmeler](FIXES_REPORT.md) · [Performans](PERFORMANCE_REPORT.md) · [Güvenlik](SECURITY_REPORT.md) · [Testler](TEST_REPORT.md)

## Dosyaların telefona inişi

- `src/indir.js`: bağlantı 8 saniye donarsa iniş bırakılır ve kaldığı yerden sürer. İnen büyük dosya tarayıcının deposunda (`caches`, `voltaj-1`) saklanır, içeriğin özeti her seferinde denetlenir. Sayfa açıkken yeni sürüm yayınlanırsa sayfa bir kez kendini yeniler.
- `yap.mjs` pistleri `uretim/paket.mjs` ile paketler (köşe ve üçgen listeleri meshopt ile küçülür), telefon `src/paket.js` ile açar. `public/v/h` içindeki dosyalar değişmez. Araç dosyası da araç araç ayrılır (`v/a`, `v/a0`): garajda yalnız bakılan araç iner.
- Başka harita seçilince süren iniş durur. Sesler haritadan sonra iner.
