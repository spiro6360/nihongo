import SwiftUI

/// 책 주소 바꾸기 (보통은 건드릴 필요 없음). 화면을 세 손가락으로 길게 누르면 열린다.
struct SettingsView: View {
    @Binding var bookURL: String
    let defaultURL: String
    var onReload: () -> Void
    @State private var draft = ""
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationView {
            Form {
                Section(header: Text("책 주소"),
                        footer: Text("진행도는 주소마다 따로 저장돼요. 주소를 바꾸기 전에 책 홈 화면의 '백업 코드'로 진행도를 옮겨 두세요.")) {
                    TextField("https://", text: $draft)
                        .keyboardType(.URL).textInputAutocapitalization(.never).disableAutocorrection(true)
                    Button("기본 주소로 되돌리기") { draft = defaultURL }
                }
                Section {
                    Button("지금 새 내용 받아 오기") { onReload(); dismiss() }
                }
            }
            .navigationTitle("앱 설정")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("닫기") { dismiss() } }
                ToolbarItem(placement: .confirmationAction) {
                    Button("저장") {
                        let t = draft.trimmingCharacters(in: .whitespacesAndNewlines)
                        if let u = URL(string: t), u.scheme?.hasPrefix("http") == true { bookURL = t }
                        dismiss()
                    }
                }
            }
        }
        .onAppear { draft = bookURL }
    }
}
