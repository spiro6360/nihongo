import SwiftUI
import WebKit

/// 책 웹 화면을 띄우는 뷰.
/// - 진행도(localStorage)는 웹뷰의 기본 저장소에 남아서 앱을 껐다 켜도 그대로예요.
/// - 웹에서 window.webkit.messageHandlers.nhApp 으로 보낸 요청(백업 파일 저장)을 처리해요.
/// - 책 바깥 주소(공식 예시 문제 페이지 등)는 Safari로 열어요.
struct BookWebView: UIViewRepresentable {
    let url: URL
    let reloadToken: Int
    var onError: (String) -> Void
    var onLoaded: () -> Void
    var onSettings: () -> Void

    func makeCoordinator() -> Coordinator { Coordinator(self) }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.websiteDataStore = .default()   // 진행도를 기기에 계속 보관
        config.userContentController.add(context.coordinator, name: "nhApp")
        // 일본어 읽어 주기는 아이폰 음성 엔진으로 (내려받은 향상됨·프리미엄 음성 사용)
        config.userContentController.add(context.coordinator, name: "nhTTS")
        config.userContentController.addUserScript(TTSBridge.userScript())

        let web = WKWebView(frame: .zero, configuration: config)
        context.coordinator.tts.webView = web
        web.navigationDelegate = context.coordinator
        web.uiDelegate = context.coordinator
        web.isOpaque = false
        web.backgroundColor = .clear
        web.scrollView.backgroundColor = .clear
        web.scrollView.contentInsetAdjustmentBehavior = .never  // 이미 안전 영역 안에 놓여 있음
        web.allowsBackForwardNavigationGestures = true            // 왼쪽 끝에서 밀면 이전 화면
        web.allowsLinkPreview = false

        // 세 손가락으로 길게 누르면 앱 설정
        let press = UILongPressGestureRecognizer(target: context.coordinator, action: #selector(Coordinator.openSettings(_:)))
        press.numberOfTouchesRequired = 3
        press.minimumPressDuration = 0.8
        web.addGestureRecognizer(press)

        context.coordinator.lastToken = reloadToken
        web.load(URLRequest(url: url, cachePolicy: .useProtocolCachePolicy, timeoutInterval: 20))
        return web
    }

    func updateUIView(_ web: WKWebView, context: Context) {
        context.coordinator.parent = self
        if context.coordinator.lastToken != reloadToken {
            context.coordinator.lastToken = reloadToken
            if web.url == nil {
                web.load(URLRequest(url: url, cachePolicy: .reloadRevalidatingCacheData, timeoutInterval: 20))
            } else {
                web.reloadFromOrigin()
            }
        }
    }

    static func dismantleUIView(_ web: WKWebView, coordinator: Coordinator) {
        web.configuration.userContentController.removeScriptMessageHandler(forName: "nhApp")
        web.configuration.userContentController.removeScriptMessageHandler(forName: "nhTTS")
        coordinator.tts.handle(["cmd": "cancel"])
    }

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
        var parent: BookWebView
        var lastToken = 0
        let tts = TTSBridge()
        init(_ parent: BookWebView) { self.parent = parent }

        @objc func openSettings(_ g: UILongPressGestureRecognizer) {
            if g.state == .began { parent.onSettings() }
        }

        // ---- 웹 → 앱 메시지
        func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
            guard let body = message.body as? [String: Any], let cmd = body["cmd"] as? String else { return }
            if message.name == "nhTTS" { tts.handle(body); return }
            switch cmd {
            case "save":
                let name = (body["name"] as? String ?? "nihongo-backup.txt").replacingOccurrences(of: "/", with: "_")
                let text = body["text"] as? String ?? ""
                let dest = FileManager.default.temporaryDirectory.appendingPathComponent(name)
                do { try text.write(to: dest, atomically: true, encoding: .utf8) } catch { return }
                guard let web = message.webView else { return }
                let share = UIActivityViewController(activityItems: [dest], applicationActivities: nil)
                share.popoverPresentationController?.sourceView = web
                share.popoverPresentationController?.sourceRect = CGRect(x: web.bounds.midX, y: web.bounds.midY, width: 1, height: 1)
                present(share, from: web) {}
            case "settings":
                parent.onSettings()
            default:
                break
            }
        }

        // ---- 책 바깥 링크는 Safari로
        private func isBook(_ url: URL?) -> Bool {
            guard let url else { return true }
            if url.scheme == "about" || url.scheme == "blob" || url.scheme == "data" { return true }
            return url.host == parent.url.host && url.path.hasPrefix(parent.url.path)
        }

        func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            if let url = action.request.url, action.targetFrame?.isMainFrame != false, !isBook(url),
               ["http", "https", "mailto", "tel"].contains(url.scheme ?? "") {
                UIApplication.shared.open(url)
                decisionHandler(.cancel)
                return
            }
            decisionHandler(.allow)
        }

        // target="_blank" 링크
        func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
                     for action: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
            if let url = action.request.url {
                if isBook(url) { webView.load(action.request) } else { UIApplication.shared.open(url) }
            }
            return nil
        }

        // ---- 로딩 결과
        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) { parent.onLoaded() }
        func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
            if (error as NSError).code == NSURLErrorCancelled { return }
            parent.onError(error.localizedDescription)
        }
        func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
            if (error as NSError).code == NSURLErrorCancelled { return }
            parent.onError(error.localizedDescription)
        }
        // 메모리 부족으로 웹 화면이 꺼지면 다시 불러오기 (진행도는 그대로)
        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { webView.reload() }

        // ---- 웹의 alert / confirm / prompt 창을 iOS 알림창으로 (없으면 confirm이 항상 '취소'가 됨)
        func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String,
                     initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
            let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
            alert.addAction(UIAlertAction(title: "확인", style: .default) { _ in completionHandler() })
            present(alert, from: webView, fallback: completionHandler)
        }

        func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String,
                     initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
            let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
            alert.addAction(UIAlertAction(title: "취소", style: .cancel) { _ in completionHandler(false) })
            alert.addAction(UIAlertAction(title: "확인", style: .default) { _ in completionHandler(true) })
            present(alert, from: webView) { completionHandler(false) }
        }

        func webView(_ webView: WKWebView, runJavaScriptTextInputPanelWithPrompt prompt: String, defaultText: String?,
                     initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (String?) -> Void) {
            let alert = UIAlertController(title: nil, message: prompt, preferredStyle: .alert)
            alert.addTextField { $0.text = defaultText }
            alert.addAction(UIAlertAction(title: "취소", style: .cancel) { _ in completionHandler(nil) })
            alert.addAction(UIAlertAction(title: "확인", style: .default) { _ in completionHandler(alert.textFields?.first?.text) })
            present(alert, from: webView) { completionHandler(nil) }
        }

        private func present(_ controller: UIViewController, from view: UIView, fallback: @escaping () -> Void) {
            var top = view.window?.rootViewController
            while let next = top?.presentedViewController { top = next }
            guard let vc = top else { fallback(); return }
            vc.present(controller, animated: true)
        }
    }
}
