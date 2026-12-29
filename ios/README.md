# VOLTAJ iPhone uygulaması

Oyunun derlenmiş sayfaları (`../dist`) Capacitor ile uygulamanın içine konur. Oyun kodu burada tutulmaz.

- `hazirla.mjs`: `dist` klasöründen `www` hazırlar (TV sayfası ve büyük kopyalar girmez).
- `kabuk.js`: titreşim, davet linkinin site adresi, TV düğmesinin gizlenmesi.
- `uyg/`: uygulamanın kendi arayüzü (giriş, ana ekran, harita seçimi, garaj, arkadaşlar, ayarlar). Sitedeki çalışan düğmeleri kimlikleriyle alıp yeni ekranlara yerleştirir, oyun koduna dokunmaz. Sitede bir kimlik değişirse burası da değişmeli.
- `dokunus/`: sanal iPhone'da parmakla basar gibi yapılan deneme (GitHub'daki "iPhone denemesi").
- `xcode/`: Xcode projesi. Paket kimliği `tr.rahimov.voltaj`, sürüm 1.0, yalnız iPhone.

**TestFlight'a göndermek:** GitHub > Actions > "iPhone TestFlight" > Run workflow. Dört gizli değer ister, adları iş akışı dosyasının başında yazar. Derleme numarası kendiliğinden artar. Yeni App Store sürümünde Xcode projesindeki `MARKETING_VERSION` elle artırılır.

**Mac'te açmak:** kökte `npm ci && npm run build`, sonra burada `npm ci && npm run hazirla && npx cap open ios`.
