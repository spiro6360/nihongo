import AVFoundation
import WebKit

/// 웹 화면의 일본어 읽어 주기(speechSynthesis)를 아이폰 음성 엔진(AVSpeechSynthesizer)으로 바꿔 준다.
/// 앱 안의 웹 화면은 설정에서 내려받은 "향상됨·프리미엄" 음성을 못 쓰는 경우가 많아서,
/// 웹의 speechSynthesis / SpeechSynthesisUtterance 를 같은 모양의 대역으로 바꾸고 실제 재생은 여기서 한다.
/// 책 코드(음성 고르기, 듣기 문제의 끝남 이벤트 등)는 그대로 동작한다.
final class TTSBridge: NSObject, AVSpeechSynthesizerDelegate {
    weak var webView: WKWebView?
    private let synth = AVSpeechSynthesizer()
    private var ids: [ObjectIdentifier: Int] = [:]

    override init() {
        super.init()
        synth.delegate = self
        if #available(iOS 17.0, *) {
            // 앱을 켜 둔 채 설정에서 새 음성을 받으면 목록을 다시 보내기
            NotificationCenter.default.addObserver(forName: AVSpeechSynthesizer.availableVoicesDidChangeNotification,
                                                   object: nil, queue: .main) { [weak self] _ in self?.pushVoices() }
        }
    }

    // ---- 일본어 음성 목록 (좋은 것 먼저)
    private static func jaVoices() -> [AVSpeechSynthesisVoice] {
        AVSpeechSynthesisVoice.speechVoices()
            .filter { $0.language.lowercased().hasPrefix("ja") }
            .sorted { rank($0) > rank($1) }
    }
    private static func rank(_ v: AVSpeechSynthesisVoice) -> Int {
        let id = v.identifier.lowercased()
        if id.contains("eloquence") || id.contains("speech.synthesis") { return 0 }   // 장난감 목소리
        switch v.quality {
        case .enhanced: return 2
        default:
            if #available(iOS 16.0, *), v.quality == .premium { return 3 }
            return 1
        }
    }
    private static func label(_ v: AVSpeechSynthesisVoice) -> Int {
        if #available(iOS 16.0, *), v.quality == .premium { return 3 }
        return v.quality == .enhanced ? 2 : 1
    }

    static func voicesJSON() -> String {
        let list: [[String: Any]] = jaVoices().map {
            ["name": $0.name, "voiceURI": $0.identifier, "lang": $0.language, "q": label($0)]
        }
        let data = (try? JSONSerialization.data(withJSONObject: list)) ?? Data("[]".utf8)
        return String(data: data, encoding: .utf8) ?? "[]"
    }

    private func pushVoices() {
        webView?.evaluateJavaScript("window.__nhTTS&&__nhTTS.setVoices(\(Self.voicesJSON()))")
    }

    /// 페이지가 시작될 때(책 코드보다 먼저) 넣는 대역 코드
    static func userScript() -> WKUserScript {
        let js = """
        (function(){
          if(window.__nhTTS)return;
          var voices=[],map={},seq=0,listeners={};
          function mk(list){voices=list.map(function(o){
            var n=o.name;if(n.indexOf('(')<0){if(o.q===3)n+=' (프리미엄)';else if(o.q===2)n+=' (향상됨)';}
            return {name:n,voiceURI:o.voiceURI,lang:o.lang,localService:true,default:false};});}
          mk(\(voicesJSON()));
          function U(text){this.text=text==null?'':String(text);this.lang='ja-JP';this.voice=null;this.rate=1;this.pitch=1;this.volume=1;
            this.onstart=null;this.onend=null;this.onerror=null;this.onboundary=null;this.onpause=null;this.onresume=null;this.onmark=null;this._l={};}
          U.prototype.addEventListener=function(t,f){(this._l[t]=this._l[t]||[]).push(f);};
          U.prototype.removeEventListener=function(t,f){var a=this._l[t];if(a){var i=a.indexOf(f);if(i>=0)a.splice(i,1);}};
          function fire(u,type){var e={type:type,utterance:u,target:u,charIndex:0,elapsedTime:0,name:''};
            if(type==='error')e.error='interrupted';
            try{if(typeof u['on'+type]==='function')u['on'+type](e);}catch(x){}
            (u._l[type]||[]).slice().forEach(function(f){try{f.call(u,e);}catch(x){}});}
          var post=function(m){try{window.webkit.messageHandlers.nhTTS.postMessage(m);}catch(x){}};
          var ss=window.speechSynthesis||{};
          var api={
            speak:function(u){if(!u)return;var id=++seq;map[id]=u;
              post({cmd:'speak',id:id,text:String(u.text||''),voice:u.voice&&u.voice.voiceURI||'',
                    rate:+u.rate||1,pitch:+u.pitch||1,volume:u.volume==null?1:+u.volume});},
            cancel:function(){var old=map;map={};post({cmd:'cancel'});
              setTimeout(function(){Object.keys(old).forEach(function(k){fire(old[k],'error');});},0);},
            pause:function(){post({cmd:'pause'});},
            resume:function(){post({cmd:'resume'});},
            getVoices:function(){return voices.slice();},
            addEventListener:function(t,f){(listeners[t]=listeners[t]||[]).push(f);},
            removeEventListener:function(t,f){var a=listeners[t];if(a){var i=a.indexOf(f);if(i>=0)a.splice(i,1);}}
          };
          Object.keys(api).forEach(function(k){try{ss[k]=api[k];}catch(x){}});
          try{Object.defineProperty(ss,'speaking',{configurable:true,get:function(){return Object.keys(map).length>0;}});}catch(x){}
          try{Object.defineProperty(ss,'pending',{configurable:true,get:function(){return Object.keys(map).length>1;}});}catch(x){}
          try{Object.defineProperty(ss,'paused',{configurable:true,get:function(){return false;}});}catch(x){}
          if(!window.speechSynthesis){try{Object.defineProperty(window,'speechSynthesis',{configurable:true,value:ss});}catch(x){}}
          try{window.SpeechSynthesisUtterance=U;}catch(x){}
          try{Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,writable:true,value:U});}catch(x){}
          window.__nhTTS={
            ev:function(id,type){var u=map[id];if(!u)return;if(type!=='start')delete map[id];fire(u,type);},
            setVoices:function(list){mk(list);var e={type:'voiceschanged'};
              try{if(typeof ss.onvoiceschanged==='function')ss.onvoiceschanged(e);}catch(x){}
              (listeners.voiceschanged||[]).slice().forEach(function(f){try{f(e);}catch(x){}});},
            native:true
          };
        })();
        """
        return WKUserScript(source: js, injectionTime: .atDocumentStart, forMainFrameOnly: true)
    }

    // ---- 웹 → 앱
    func handle(_ body: [String: Any]) {
        switch body["cmd"] as? String {
        case "speak":
            let u = AVSpeechUtterance(string: body["text"] as? String ?? "")
            let want = body["voice"] as? String ?? ""
            let list = Self.jaVoices()
            u.voice = list.first(where: { $0.identifier == want }) ?? list.first ?? AVSpeechSynthesisVoice(language: "ja-JP")
            // 웹의 rate 1 = 아이폰 기본 속도
            let r = Float(body["rate"] as? Double ?? 1) * AVSpeechUtteranceDefaultSpeechRate
            u.rate = min(max(r, AVSpeechUtteranceMinimumSpeechRate), AVSpeechUtteranceMaximumSpeechRate)
            u.pitchMultiplier = min(max(Float(body["pitch"] as? Double ?? 1), 0.5), 2)
            u.volume = min(max(Float(body["volume"] as? Double ?? 1), 0), 1)
            if let id = body["id"] as? Int { ids[ObjectIdentifier(u)] = id }
            try? AVAudioSession.sharedInstance().setActive(true)
            synth.speak(u)
        case "cancel":
            ids.removeAll()
            synth.stopSpeaking(at: .immediate)
        case "pause":
            synth.pauseSpeaking(at: .word)
        case "resume":
            synth.continueSpeaking()
        default:
            break
        }
    }

    // ---- 앱 → 웹 (시작·끝 알림: 듣기 문제가 다음 줄로 넘어갈 때 씀)
    private func send(_ u: AVSpeechUtterance, _ type: String, remove: Bool) {
        let key = ObjectIdentifier(u)
        guard let id = ids[key] else { return }
        if remove { ids.removeValue(forKey: key) }
        webView?.evaluateJavaScript("window.__nhTTS&&__nhTTS.ev(\(id),'\(type)')")
    }
    func speechSynthesizer(_ s: AVSpeechSynthesizer, didStart u: AVSpeechUtterance) { send(u, "start", remove: false) }
    func speechSynthesizer(_ s: AVSpeechSynthesizer, didFinish u: AVSpeechUtterance) { send(u, "end", remove: true) }
    func speechSynthesizer(_ s: AVSpeechSynthesizer, didCancel u: AVSpeechUtterance) { send(u, "end", remove: true) }
}
