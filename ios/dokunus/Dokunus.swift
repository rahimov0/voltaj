import XCTest

final class Dokunus: XCTestCase {
    let app = XCUIApplication(bundleIdentifier: "tr.rahimov.voltaj")
    let klasor = ProcessInfo.processInfo.environment["RESIM"] ?? "/tmp/resim"

    func resim(_ ad: String) {
        try? FileManager.default.createDirectory(atPath: klasor, withIntermediateDirectories: true)
        try? XCUIScreen.main.screenshot().pngRepresentation.write(to: URL(fileURLWithPath: "\(klasor)/\(ad).png"))
    }
    /// tik.js sayfanın köşesine basılan düğmelerin adını yazar
    func tik() -> String {
        app.staticTexts.matching(NSPredicate(format: "label BEGINSWITH 'TIK'")).firstMatch.label
    }
    func bas(_ ad: String, _ kimlik: String) {
        let d = app.descendants(matching: .any).matching(NSPredicate(format: "label == %@ OR label ENDSWITH %@", ad, ad)).firstMatch
        guard d.waitForExistence(timeout: 20) else { print("[DOKUNUS] YOK \(ad)"); resim("yok-\(kimlik)"); XCTFail("\(ad) düğmesi yok"); return }
        d.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).tap()
        sleep(2)
        var t = tik()
        if !t.hasSuffix(kimlik) { print("[DOKUNUS] yeniden \(ad) | \(t)"); d.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).tap(); sleep(2); t = tik() }
        let oldu = t.contains(kimlik)
        print("[DOKUNUS] \(oldu ? "tamam" : "BASILMADI") \(ad) \(d.exists ? "\(d.frame)" : "") | \(t)")
        resim(kimlik)
        XCTAssertTrue(oldu, "\(ad) basılmadı")
    }
    func testIsimYazipBas() {
        continueAfterFailure = true
        app.launch()
        // açılış filmi: görünür mü, müzik çalıyor mu, dokununca atlanıyor mu
        let gec = app.buttons["GEÇ"].firstMatch
        if gec.waitForExistence(timeout: 25) { sleep(2); resim("0-film"); print("[DOKUNUS] film \(tik())"); if gec.exists { gec.tap(); print("[DOKUNUS] film atlandı") } } else { print("[DOKUNUS] film görülmedi") }
        XCTAssertTrue(app.buttons["BAŞLAMAK İÇİN DOKUN"].firstMatch.waitForExistence(timeout: 40))
        sleep(2); resim("1-giris")
        print("[DOKUNUS] ekran \(app.windows.firstMatch.frame)")
        app.buttons["BAŞLAMAK İÇİN DOKUN"].firstMatch.tap(); sleep(1)
        let ad = app.textFields.firstMatch
        // ilk dokunuş kaybolduysa kayda yazılır, ikinci kez basılır
        if !ad.waitForExistence(timeout: 10) { print("[DOKUNUS] BAŞLAMAK ilk dokunuşta açılmadı | \(tik())"); resim("1b-giris"); let b = app.buttons["BAŞLAMAK İÇİN DOKUN"].firstMatch; if b.exists { b.tap() } }
        XCTAssertTrue(ad.waitForExistence(timeout: 10))
        ad.tap(); sleep(1); ad.typeText("Kenan"); sleep(1); let yazilan = ad.value as? String ?? ""; print("[DOKUNUS] \(yazilan == "Kenan" ? "tamam" : "YAZILMADI") ad: \(yazilan)"); XCTAssertEqual(yazilan, "Kenan"); resim("2-klavye")
        bas("OYNA", "kur"); sleep(5); resim("3-ana")
        bas("Garaj", "Garaj"); sleep(2); resim("4-garaj")
        bas("Boya ve jant", "Boya ve jant")
        let plaka = app.textFields["Plakan"].firstMatch
        if plaka.waitForExistence(timeout: 5) { plaka.tap(); sleep(1); plaka.typeText("KENAN 34"); sleep(1); let p = plaka.value as? String ?? ""; print("[DOKUNUS] \(p == "KENAN 34" ? "tamam" : "YAZILMADI") plaka: \(p) \(plaka.frame)"); resim("5-plaka"); plaka.typeText("\n"); sleep(1) } else { print("[DOKUNUS] YOK plaka") }
        bas("Geri", "uy-geri")
        bas("Arkadaşlar", "Arkadaşlar"); bas("Geri", "uy-geri")
        bas("Ayarlar", "ayarb"); bas("TAMAM", "durdur")
        bas("DEĞİŞTİR", "uy-hk"); bas("Sahil Yolu", "Sahil Yolu")
        bas("YARIŞ", "go")
        sleep(6)
        let fren = app.staticTexts.matching(NSPredicate(format: "label BEGINSWITH 'FREN'")).firstMatch
        if fren.exists { fren.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).press(forDuration: 3); print("[DOKUNUS] uzun basıldı FREN") } else { print("[DOKUNUS] FREN bulunamadı") }
        let elf = app.staticTexts.matching(NSPredicate(format: "label BEGINSWITH 'FRENİ' OR label BEGINSWITH 'EL'")).firstMatch
        if elf.exists { elf.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).press(forDuration: 2) } else { print("[DOKUNUS] EL FRENİ bulunamadı") }
        let elfYazi = app.staticTexts.matching(NSPredicate(format: "label BEGINSWITH 'ELF'")).firstMatch
        print("[DOKUNUS] \(elfYazi.exists ? "tamam" : "OLMADI") EL FRENİ: \(elfYazi.exists ? elfYazi.label : "")")
        sleep(5); resim("yaris-ani")
        print("[DOKUNUS] gök \(app.staticTexts.matching(NSPredicate(format: "label BEGINSWITH 'GOK'")).firstMatch.label)")
    }
}
