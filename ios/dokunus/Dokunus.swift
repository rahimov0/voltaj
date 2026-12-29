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
        let d = app.buttons[ad].firstMatch
        guard d.waitForExistence(timeout: 20) else { print("[DOKUNUS] YOK \(ad)"); resim("yok-\(kimlik)"); XCTFail("\(ad) düğmesi yok"); return }
        d.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).tap()
        sleep(2)
        let t = tik(), oldu = t.contains(kimlik)
        print("[DOKUNUS] \(oldu ? "tamam" : "BASILMADI") \(ad) \(d.exists ? "\(d.frame)" : "") | \(t)")
        resim(kimlik)
        XCTAssertTrue(oldu, "\(ad) basılmadı")
    }
    func testIsimYazipBas() {
        continueAfterFailure = true
        app.launch()
        let ad = app.textFields.firstMatch
        XCTAssertTrue(ad.waitForExistence(timeout: 40))
        sleep(2); resim("acilis")
        print("[DOKUNUS] ekran \(app.windows.firstMatch.frame)")
        ad.tap(); sleep(1); ad.typeText("Kenan"); sleep(1); resim("klavye")
        bas("OYNA", "kur"); sleep(4); resim("lobi")
        bas("Garaj", "garaj"); bas("Bağlan", "davet"); bas("Yarış", "yaris"); bas("Ayarlar", "ayarb")
        bas("TAMAM", "durdur"); bas("YARIŞ", "go")
        sleep(12); resim("yaris-ani")
    }
}
