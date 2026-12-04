import SwiftUI

/// 책 화면(웹)을 앱 안에 띄운다. 책 내용은 인터넷 주소에서 매번 받아 오므로
/// 웹 파일을 고치면 앱을 다시 설치하지 않아도 다음 실행 때 바로 바뀐다.
struct ContentView: View {
    static let defaultURL = "https://spiro6360.github.io/nihongo/"
    @AppStorage("bookURL") private var bookURL = ContentView.defaultURL
    @State private var reloadToken = 0
    @State private var error: String?
    @State private var showSettings = false
    @Environment(\.scenePhase) private var scenePhase
    @State private var leftAt = Date()

    var body: some View {
        ZStack {
            // 안전 영역(노치·홈 막대) 바깥은 책 배경색으로 채움
            Color(UIColor { $0.userInterfaceStyle == .dark
                ? UIColor(red: 0x11/255, green: 0x15/255, blue: 0x13/255, alpha: 1) : .white })
                .ignoresSafeArea()

            BookWebView(url: URL(string: bookURL) ?? URL(string: Self.defaultURL)!,
                        reloadToken: reloadToken,
                        onError: { error = $0 },
                        onLoaded: { error = nil },
                        onSettings: { showSettings = true })
                .id(bookURL)
                .ignoresSafeArea(.keyboard)   // 키보드는 웹 화면이 알아서 처리

            if let error {
                VStack(spacing: 14) {
                    Text("📶").font(.system(size: 44))
                    Text("책을 불러오지 못했어요").font(.headline)
                    Text("인터넷 연결을 확인한 뒤 다시 시도해 주세요.\n(\(error))")
                        .font(.footnote).multilineTextAlignment(.center).foregroundColor(.secondary)
                    Button("다시 시도") { self.error = nil; reloadToken += 1 }
                        .buttonStyle(.borderedProminent)
                    Button("주소 설정") { showSettings = true }.font(.footnote)
                }
                .padding(24)
                .background(RoundedRectangle(cornerRadius: 18).fill(Color(UIColor.systemBackground)))
                .shadow(radius: 12)
                .padding(24)
            }
        }
        .sheet(isPresented: $showSettings) {
            SettingsView(bookURL: $bookURL, defaultURL: Self.defaultURL) { reloadToken += 1 }
        }
        .onChange(of: scenePhase) { phase in
            if phase == .background { leftAt = Date() }
            // 30분 넘게 나갔다 오면 새 내용이 있는지 다시 받아 옴 (진행도는 그대로)
            if phase == .active, Date().timeIntervalSince(leftAt) > 1800 { reloadToken += 1 }
        }
    }
}
