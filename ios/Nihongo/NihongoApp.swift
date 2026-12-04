import SwiftUI
import AVFoundation

@main
struct NihongoApp: App {
    init() {
        // 무음 스위치를 켜 둬도 일본어 읽어 주기(듣기 문제) 소리가 나게
        try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .spokenAudio, options: [.mixWithOthers])
    }

    var body: some Scene {
        WindowGroup { ContentView() }
    }
}
