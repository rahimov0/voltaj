import UIKit
import WebKit
import Capacitor

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }

        window = UIWindow(windowScene: windowScene)
        window?.rootViewController = OyunViewController()
        window?.makeKeyAndVisible()

        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)
    }

    func sceneDidBecomeActive(_ scene: UIScene) {
        // yarışta ekran kararmasın
        UIApplication.shared.isIdleTimerDisabled = true
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        SceneDelegateProxy.shared.scene(scene, openURLContexts: URLContexts)
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
    }
}

/// Oyunun tam ekran sayfası. Kenardan kaydırma ilk seferde yarışı bölmez, sistem ikinci kaydırmayı bekler.
class OyunViewController: CAPBridgeViewController {
    override var preferredScreenEdgesDeferringSystemGestures: UIRectEdge { .all }

    override var supportedInterfaceOrientations: UIInterfaceOrientationMask { .landscape }

    override func webView(with frame: CGRect, configuration: WKWebViewConfiguration) -> WKWebView {
        // uygulama zaten tam ekran: sayfa ayrı bir tam ekran penceresi açamasın
        if #available(iOS 15.4, *) { configuration.preferences.isElementFullscreenEnabled = false }
        // isTextInteractionEnabled kapatılmaz: ad ve oda kodu kutularına yazı yazılamıyordu. Büyüteci kabuk.js ve kol.js engeller
        return super.webView(with: frame, configuration: configuration)
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(red: 14 / 255, green: 16 / 255, blue: 18 / 255, alpha: 1)
        webView?.isOpaque = false
        webView?.backgroundColor = view.backgroundColor
        webView?.scrollView.backgroundColor = view.backgroundColor
        webView?.scrollView.bounces = false
        webView?.allowsLinkPreview = false
    }
}
