/* 일본어 음성(TTS) 공용 모듈
   - 기기·브라우저에 있는 일본어 음성 가운데 가장 자연스러운 것(신경망 Natural·Premium·Enhanced·Google)을 자동으로 고른다.
   - 사용자가 음성 설정 창에서 목소리와 속도를 직접 고를 수 있다(localStorage nh-voice, nh-rate).
   - 다른 파일은 window.JAVOICE 를 통해 쓴다. */
(function(){
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const UA=navigator.userAgent||'';
const APP=!!(window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.nhApp);
const IS={ios:/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1),android:/Android/.test(UA),mac:/Macintosh/.test(UA)&&!(navigator.maxTouchPoints>1),win:/Windows/.test(UA),edge:/Edg\//.test(UA),chrome:/Chrome\//.test(UA)&&!/Edg\//.test(UA),app:/Electron|Claude/i.test(UA)};
const MALE=/Keita|Daichi|Naoki|Ichiro|Otoya|Hattori|Masaru|Takumi|Kenji|Shinji|男性|\bmale\b/i;
const FEMALE=/female|女性|Nanami|Aoi|Mayu|Shiori|Haruka|Ayumi|Sayaka|Kyoko|O-ren|Mizuki|Nanako|Hina/i;
/* 애플 기기는 같은 "Kyoko"라도 기본(압축)·향상됨·프리미엄이 이름이 같고 voiceURI만 달라서 둘 다 본다 */
function kind(v){const n=v.name||'',t=n+' '+(v.voiceURI||'');
  if(/Natural|Neural|Online/i.test(n))return'n';
  if(/premium|プレミアム|프리미엄/i.test(t))return'p';
  if(/enhanced|拡張|高品質|향상|고품질/i.test(t))return'e';
  if(/siri/i.test(t))return's';
  if(/compact|コンパクト/i.test(t))return'c';
  return''}
const KL={p:'프리미엄',e:'향상됨',c:'기본'};
// 애플의 장난감 목소리(할머니·로봇 등): 일본어로도 나오지만 발음이 이상해서 맨 뒤로
const NOVEL=/^(Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Kathy|Ralph)/i;
function score(v){const n=v.name||'',k=kind(v);let s=30;
  if(NOVEL.test(n))return 5;
  if(k==='n')s=100;
  else if(k==='p')s=95;
  else if(k==='e')s=85;
  else if(k==='s')s=80;
  else if(/Google/i.test(n))s=72;
  else if(/Kyoko|O-ren|Otoya|Hattori/i.test(n))s=k==='c'?40:50;
  else if(/Haruka|Ayumi|Ichiro|Sayaka|Desktop/i.test(n))s=20;// 윈도우 기본(SAPI) 음성: 기계음
  else if(IS.android)s=65;// 안드로이드 Google TTS 엔진 음성은 이름에 엔진명이 없음
  if(/^ja[-_]JP$/i.test(v.lang))s+=2;
  return s}
let cache=null;const subs=[];
const BAD=new Set();// 이번 접속에서 재생에 실패한 온라인 음성 이름
function all(){if(cache&&cache.length)return cache;let vs=[];
  try{vs=speechSynthesis.getVoices().filter(v=>/^ja/i.test(v.lang)||/日本語|Japanese/i.test(v.name))}catch(e){}
  cache=vs.map(v=>({v,s:BAD.has(v.name)?3:score(v),m:MALE.test(v.name)&&!/female/i.test(v.name)})).sort((a,b)=>b.s-a.s||a.m-b.m||a.v.name.localeCompare(b.v.name));
  return cache}
try{speechSynthesis.addEventListener('voiceschanged',()=>{cache=null;subs.forEach(f=>{try{f()}catch(e){}})})}catch(e){}
try{speechSynthesis.getVoices()}catch(e){}
const vid=v=>v.voiceURI||v.name;
function pick(){const L=all(),want=LS.get('nh-voice','');return (want&&(L.find(x=>vid(x.v)===want)||L.find(x=>x.v.name===want||x.v.name.startsWith(want+' ('))))||L[0]||null}
function main(){const p=pick();return p?p.v:null}
/* 대화용 여자·남자 목소리 짝: 품질이 비슷한 것끼리만 묶는다(자연스러운 목소리와 기계음이 섞이지 않게) */
function pair(){const L=all(),p=pick();if(!p)return{fem:null,male:null,natural:false,all:[]};
  let fem=p.v,male=null;
  if(p.m){male=p.v;const f=L.find(x=>!x.m&&x.s>=p.s-25);fem=f?f.v:p.v;if(!f)male=null}
  else{const m=L.find(x=>x.m&&x.s>=p.s-25);male=m?m.v:null}
  return{fem,male,natural:p.s>=70,all:L.map(x=>x.v)}}
function rate(){const r=+LS.get('nh-rate',1);return r>=.5&&r<=1.5?r:1}
function quality(){if(srvOn())return 3;const p=pick();if(!p)return 0;return p.s>=85?3:p.s>=50?2:1}
const QL=['일본어 음성 없음','기계음에 가까운 음성','괜찮은 음성','자연스러운 원어민 음성'];
function utter(text,o){o=o||{};const u=new SpeechSynthesisUtterance(text);u.lang='ja-JP';if(o.who)u.nhWho=o.who;const v=o.voice||main();if(v)u.voice=v;
  u.rate=Math.max(.4,Math.min(2,(o.rate||.9)*rate()));if(o.pitch)u.pitch=o.pitch;return u}
/* ---------- 서버 음성 (Azure 신경망: Nanami·Keita 등) ----------
   - 진행도 서버(Supabase)의 tts 함수가 문장을 mp3로 만들어 주고, 한 번 만든 소리는 저장해 둬요.
   - 먼저 저장된 파일 주소(빠름)를 시도하고, 없으면 함수가 새로 만들어요.
   - 책 코드는 그대로 speechSynthesis.speak()를 부르고, 여기서 가로채서 mp3로 재생한 뒤 start/end 이벤트를 돌려줘요.
   - 서버를 못 쓰면(인터넷·한도) 자동으로 기기 음성으로 읽어요. 음성 설정 창에서 끌 수도 있어요(nh-srv). */
const TTS='https://pwbrpboubwjaimimbchl.supabase.co/functions/v1/tts';
const TTSPUB='https://pwbrpboubwjaimimbchl.supabase.co/storage/v1/object/public/tts/v1/';
const SV={f:'ja-JP-NanamiNeural',f2:'ja-JP-MayuNeural',m:'ja-JP-KeitaNeural',m2:'ja-JP-NaokiNeural',c:'ja-JP-AoiNeural',n:'ja-JP-ShioriNeural'};
const WHO={'女':'f','女2':'f2','男':'m','男2':'m2','子':'c','ナ':'n'};
const JA=/[\u3040-\u30ff\u3400-\u9fff]/;
const SRV={ok:null,fails:0};// ok: null=확인 중, true=사용 가능, false=못 씀
function srvOn(){return LS.get('nh-srv',true)!==false&&SRV.ok===true}
function changed(){cache=null;subs.forEach(f=>{try{f()}catch(x){}})}
(function ping(){let c=null;try{c=sessionStorage.getItem('nh~tts')}catch(e){}
  if(c==='1'||c==='0'){SRV.ok=c==='1';return}
  fetch(TTS+'?ping=1',{cache:'no-store'}).then(r=>r.json()).then(j=>{SRV.ok=!!j.ok}).catch(()=>{SRV.ok=false})
    .then(()=>{try{sessionStorage.setItem('nh~tts',SRV.ok?'1':'0')}catch(e){}changed()})})();
const normT=t=>String(t||'').replace(/\{[^}]*\}/g,'').replace(/\s+/g,' ').trim();
async function sha(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function whoOf(u){if(u.nhWho&&WHO[u.nhWho])return WHO[u.nhWho];if(u.voice&&MALE.test(u.voice.name)&&!/female/i.test(u.voice.name))return 'm';if(u.pitch&&u.pitch<.9)return 'm';if(u.pitch&&u.pitch>1.25)return 'c';return 'f'}
function fire(u,type,err){
  if(typeof u.dispatchEvent==='function'){try{u.dispatchEvent(type==='error'?new SpeechSynthesisErrorEvent('error',{utterance:u,error:err||'interrupted'}):new SpeechSynthesisEvent(type,{utterance:u}));return}catch(e){}}
  const e={type,utterance:u,target:u,error:err,charIndex:0,elapsedTime:0};
  try{if(typeof u['on'+type]==='function')u['on'+type](e)}catch(x){}
  ((u._l&&u._l[type])||[]).slice().forEach(f=>{try{f.call(u,e)}catch(x){}})}

(function(){
  if(!('speechSynthesis' in window))return;
  const ss=window.speechSynthesis,APPV=!!window.__nhTTS;// 아이폰 앱: 기기 음성은 앱의 음성 엔진
  let rawSpeak,rawCancel;
  try{rawSpeak=ss.speak.bind(ss);rawCancel=ss.cancel.bind(ss)}catch(e){return}

  /* --- 기기 음성 경로 (크롬 보정 포함) ---
     cancel() 바로 뒤 speak()가 묻히는 크롬 문제는 조금 뒤에 재생, 멈춘 엔진은 resume,
     온라인 음성 15초 끊김은 10초마다 pause/resume, 온라인 음성 실패 시 기기 음성으로 한 번 더 */
  let lastCancel=0,timers=[],netNow=false;
  const localAlt=()=>{const L=all().filter(x=>x.v.localService!==false&&!BAD.has(x.v.name));return L.length?L[0].v:null};
  function localSpeak(u){
    if(APPV){rawSpeak(u);return}
    if(u.voice&&BAD.has(u.voice.name)){const a=localAlt();if(a)u.voice=a}
    u.addEventListener('start',()=>{netNow=!!(u.voice&&u.voice.localService===false)});
    u.addEventListener('end',()=>{netNow=false});
    u.addEventListener('error',e=>{netNow=false;const er=e&&e.error;
      if(er==='interrupted'||er==='canceled'||u.__retry)return;
      if(u.voice&&u.voice.localService===false){BAD.add(u.voice.name);changed();
        const a=localAlt();if(a){const r=new SpeechSynthesisUtterance(u.text);r.lang=u.lang;r.voice=a;r.rate=u.rate;r.pitch=u.pitch;r.volume=u.volume;r.__retry=true;localSpeak(r)}}});
    const go=()=>{try{if(ss.paused)ss.resume()}catch(e){}rawSpeak(u)};
    const wait=120-(Date.now()-lastCancel);
    if(wait>0)timers.push(setTimeout(go,wait));else go()}
  if(!APPV)setInterval(()=>{if(netNow&&ss.speaking&&!ss.paused){try{ss.pause();ss.resume()}catch(e){}}},10000);

  /* --- 서버 음성 경로 --- */
  if(typeof Audio!=='function'){ss.cancel=function(){lastCancel=Date.now();timers.forEach(clearTimeout);timers=[];try{rawCancel()}catch(e){}};ss.speak=function(u){if(u)localSpeak(u)};return}
  const Q=[],au=new Audio();let cur=null,tok=0;au.preload='auto';
  function next(){if(cur)return;const u=Q.shift();if(!u)return;cur=u;const my=++tok;
    const vk=whoOf(u),t=normT(u.text);
    sha(SV[vk]+'|'+t).catch(()=>null).then(h=>{if(my!==tok)return;
      const urls=[];if(h)urls.push(TTSPUB+vk+'/'+h+'.mp3');urls.push(TTS+'?v='+vk+'&t='+encodeURIComponent(t));
      play(u,urls,my)})}
  function play(u,urls,my){const src=urls.shift();if(!src){fail(my);return}
    au.onplaying=()=>{if(my!==tok||u.__st)return;u.__st=1;fire(u,'start');warm()};
    au.onended=()=>{if(my!==tok)return;cur=null;SRV.fails=0;fire(u,'end');next()};
    au.onerror=()=>{if(my!==tok)return;play(u,urls,my)};
    const r=Math.max(.5,Math.min(2,+u.rate||1));
    au.src=src;au.defaultPlaybackRate=r;au.playbackRate=r;au.volume=u.volume==null?1:+u.volume;
    try{au.preservesPitch=true;au.webkitPreservesPitch=true}catch(e){}
    const p=au.play();if(p&&p.catch)p.catch(err=>{if(my!==tok)return;if(err&&err.name==='NotAllowedError')fail(my)})}
  // 서버가 안 되면 남은 문장을 기기 음성으로 (두 번 연속 실패하면 이번 접속 동안 기기 음성)
  function fail(my){if(my!==tok)return;const rest=[cur,...Q.splice(0)].filter(Boolean);cur=null;
    if(++SRV.fails>=2){SRV.ok=false;try{sessionStorage.setItem('nh~tts','0')}catch(e){}changed()}
    rest.forEach(x=>{x.__srvfail=1;localSpeak(x)})}
  // 다음 문장을 미리 만들어 두기 (대화 듣기에서 끊김 줄이기)
  function warm(){const n=Q[0];if(!n)return;const t=normT(n.text);if(!JA.test(t))return;
    fetch(TTS+'?v='+whoOf(n)+'&t='+encodeURIComponent(t)).then(r=>r.blob()).catch(()=>{})}
  function srvCancel(){tok++;const c=cur;cur=null;Q.splice(0);try{au.pause();au.removeAttribute('src');au.load()}catch(e){}if(c)fire(c,'error','interrupted')}

  ss.cancel=function(){lastCancel=Date.now();timers.forEach(clearTimeout);timers=[];netNow=false;srvCancel();try{rawCancel()}catch(e){}};
  ss.speak=function(u){if(!u)return;
    if(srvOn()&&JA.test(normT(u.text))){u.__srv=1;Q.push(u);next();return}
    localSpeak(u)};
  window.__nhSrv={state:()=>SRV.ok,on:srvOn};
})();
function say(text,o){try{if(!('speechSynthesis' in window))return null;if(!(o&&o.queue))speechSynthesis.cancel();const u=utter(text,o);speechSynthesis.speak(u);return u}catch(e){return null}}

/* 표 안의 일본어를 읽을 글자만 남기기: 한글·로마자·괄호 설명을 빼고, あ ア 처럼 같은 소리는 한 번만 */
const toHira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
function jaText(s){s=String(s).replace(/[（(][^）)]*[가-힣A-Za-zāīūēō][^）)]*[）)]/g,' ').replace(/[가-힣]+/g,' ').replace(/[A-Za-zāīūēō]+/g,' ')
  .replace(/[\/／・|｜→←⇔≒=＝+＋]/g,' ').replace(/[〜~…★☆○×]/g,'').replace(/\s+/g,' ').trim();
  const seen=new Set(),out=[];for(const t0 of s.replace(/[、，,]/g,' ').split(' ')){const t=t0.replace(/^[。．.]+|[。．.]+$/g,'');if(!/[ぁ-ゖァ-ヺー㐀-鿿々]/.test(t))continue;const k=toHira(t);if(seen.has(k))continue;seen.add(k);out.push(t)}
  return out.join('、')}

/* ---------- 음성 설정 창 ---------- */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SAMPLE='はじめまして。韓国から来ました。どうぞよろしくお願いします。';
const SAMPLE_M='こちらこそ、よろしく。分からないことがあったら、何でも聞いてね。';
function guideHtml(){const cur=IS.ios?'ios':IS.android?'android':IS.mac?'mac':IS.win?'win':'';
  const g=(k,t,b)=>`<details class="vgd"${k===cur?' open':''}><summary>${t}${k===cur?' <small>(지금 쓰는 기기)</small>':''}</summary>${b}</details>`;
  return g('win','🪟 윈도우 PC',`<ol><li><b>Microsoft Edge</b> 브라우저로 이 책을 열면 <b>Microsoft Nanami / Keita Online (Natural)</b> 같은 신경망 음성이 자동으로 쓰여요. 사람 목소리와 거의 구별이 안 될 만큼 자연스러워요(인터넷 연결 필요).</li><li>Chrome에서는 <b>Google 日本語</b> 음성이 쓰여요. 이것도 괜찮지만 Edge의 Natural 음성이 더 자연스러워요.</li><li>윈도우 기본 음성(Haruka·Ayumi·Sayaka·Ichiro)은 기계음에 가까워요. Claude 앱이나 다른 프로그램 안에서 열면 이 음성만 쓰일 수 있으니, 링크를 Edge에서 여는 게 가장 좋아요.</li></ol>`)+
  g('ios','📱 아이폰·아이패드',`<ol><li><b>설정 > 손쉬운 사용 > 읽기 및 말하기</b>(iOS 17 이하는 <b>콘텐츠 말하기</b>) <b>> 음성 > 일본어</b>로 들어가요.</li><li>여자 목소리 <b>Kyoko</b> 또는 <b>O-ren</b>을 누르고, <b>프리미엄</b>이 있으면 그것을, 없으면 <b>향상됨</b>을 눌러 내려받아요(☁️ 표시, 와이파이에서 수백 MB). 대화의 남자 역할용으로 <b>Otoya</b>나 <b>Hattori</b>의 향상됨도 받아 두면 좋아요.</li><li>'Siri 음성'은 다른 앱에서는 쓰이지 않는 경우가 많으니 위의 목소리를 받으세요.</li><li>${APP?'이 앱을 완전히 끄고(아래에서 위로 밀어 앱 전환 화면 → 앱을 위로 밀기) 다시 켜면':'Safari를 완전히 껐다가 다시 열면'} 내려받은 목소리가 자동으로 쓰여요. 이 창의 목록에서 <b>(향상됨)</b>·<b>(프리미엄)</b>이 붙은 걸 확인하세요.</li></ol>`)+
  g('android','🤖 안드로이드',`<ol><li><b>설정 > 일반(또는 시스템) > 언어 및 입력 > 텍스트 음성 변환(TTS) 출력</b>으로 들어가요(기기마다 메뉴 이름이 조금 달라요).</li><li>기본 엔진을 <b>Google 음성 인식 및 합성</b>으로 고르고, 톱니바퀴 > <b>음성 데이터 설치 > 일본어</b>를 내려받아요.</li><li>Chrome을 껐다 켜고 이 창에서 목소리를 다시 확인하세요.</li></ol>`)+
  g('mac','💻 맥',`<ol><li><b>시스템 설정 > 손쉬운 사용 > 콘텐츠 말하기 > 시스템 목소리 > 목소리 관리</b>로 들어가요.</li><li>일본어에서 <b>Kyoko (향상됨)</b>·<b>O-ren (프리미엄)</b>·<b>Otoya (향상됨)</b>을 내려받아요.</li><li>브라우저를 다시 열면 이 창의 목록에 나타나요.</li></ol>`)}
function quick(q){if(q>=3)return'';
  const t=IS.ios?'지금은 아이폰 기본(압축) 음성이라 로봇처럼 들려요. 설정에서 <b>Kyoko·O-ren의 향상됨(또는 프리미엄)</b> 음성을 내려받으면 실제 일본인에 훨씬 가까워져요. 방법은 아래 안내를 보세요.'
   :IS.android?'<b>Google 음성 인식 및 합성</b> 엔진의 일본어 음성 데이터를 설치하면 자연스러워져요. 방법은 아래 안내를 보세요.'
   :IS.mac?'맥 설정에서 <b>Kyoko (향상됨)</b>·<b>O-ren (프리미엄)</b> 음성을 내려받으면 훨씬 자연스러워져요.'
   :IS.win&&!IS.edge?'<b>사람 같은 목소리는 Microsoft Edge에서만 나와요.</b> Chrome에는 윈도우 기본 음성(기계음)과 Google 日本語 음성만 있고, Edge에는 사람 목소리와 거의 같은 <b>Nanami·Keita Natural</b> 음성이 있어요. 같은 주소를 Edge로 열고 홈 화면의 <b>자동 이어 하기</b>에 연결 코드를 넣으면 진행도도 그대로 이어져요.'+(IS.app?' 지금처럼 앱 안에서 열면 윈도우 기본 음성만 쓰여요.':'')
   :'더 자연스러운 음성을 쓰는 방법은 아래 안내를 보세요.';
  return `<div class="vquick">💡 ${t}</div>`}
function panel(){
  let d=document.getElementById('vpanel');
  if(!d){d=document.createElement('dialog');d.id='vpanel';d.className='vpanel';d.setAttribute('aria-label','음성 설정');document.body.appendChild(d);
    d.addEventListener('click',e=>{if(e.target===d){d.close();return}
      const b=e.target.closest('[data-vt]');if(b){const P=pair();const male=b.dataset.vt==='m';const u=say(male?SAMPLE_M:SAMPLE,{voice:male?(P.male||P.fem):P.fem,pitch:male&&!P.male?.82:1,who:male?'男':'女'});vstat(u);return}
      if(e.target.closest('.vclose'))d.close()});
    d.addEventListener('change',e=>{if(e.target.id==='vsrv'){LS.set('nh-srv',e.target.checked);if(e.target.checked&&SRV.ok===false){SRV.ok=null;SRV.fails=0;try{sessionStorage.removeItem('nh~tts')}catch(x){}fetch(TTS+'?ping=1',{cache:'no-store'}).then(r=>r.json()).then(j=>{SRV.ok=!!j.ok}).catch(()=>{SRV.ok=false}).then(()=>{try{sessionStorage.setItem('nh~tts',SRV.ok?'1':'0')}catch(x){}changed()})}cache=null;draw();vstat(say(SAMPLE));return}
      if(e.target.id==='vsel'){LS.set('nh-voice',e.target.value);cache=null;draw();vstat(say(SAMPLE))}});
    d.addEventListener('input',e=>{if(e.target.id==='vrate'){LS.set('nh-rate',+e.target.value);const o=d.querySelector('.vrv');if(o)o.textContent=(+e.target.value).toFixed(2)+'배'}});
    d.addEventListener('close',()=>{try{speechSynthesis.cancel()}catch(e){}});
    subs.push(()=>{if(d.open)draw()})}
  function draw(){const L=all(),p=pick(),q=quality(),P=pair();
    d.innerHTML=`<div class="vhd"><b>🔊 일본어 음성 설정</b><button type="button" class="vclose" aria-label="닫기">✕</button></div>
    ${srvBox()}
    <div class="vq q${q}"><span class="vdot"></span><div><b>${srvOn()?'자연스러운 원어민 음성 (서버)':QL[q]}</b><small>${srvOn()?'여자 Nanami · 남자 Keita (Microsoft 신경망 음성). 아래는 서버를 못 쓸 때 쓰는 기기 음성이에요: '+(p?esc(p.v.name):'없음'):p?esc(p.v.name)+(KL[kind(p.v)]&&!/[(（]/.test(p.v.name)?' ('+KL[kind(p.v)]+')':''):'이 기기·브라우저에서 일본어 음성을 찾지 못했어요. 아래 안내대로 일본어 음성을 설치해 주세요.'}</small></div></div>
    ${srvOn()?'':quick(q)}
    ${L.length?`<label class="vlab" for="vsel">목소리 고르기 <small>(★이 많을수록 자연스러워요)</small></label>
    <select id="vsel">${L.map(x=>`<option value="${esc(vid(x.v))}"${p&&x.v===p.v?' selected':''}>${x.s>=85?'★★★':x.s>=50?'★★':'★'} ${x.m?'남':'여'} · ${esc(x.v.name)}${KL[kind(x.v)]&&!/[(（]/.test(x.v.name)?' ('+KL[kind(x.v)]+')':''}${x.v.localService===false?' (온라인)':''}</option>`).join('')}</select>`:''}
    <label class="vlab" for="vrate">말하기 속도 <b class="vrv">${rate().toFixed(2)}배</b></label>
    <input id="vrate" type="range" min="0.6" max="1.3" step="0.05" value="${rate()}">
    <div class="kbtns" style="justify-content:flex-start;margin:10px 0 4px"><button type="button" class="kbtn pri" data-vt="f">▶ 들어 보기</button>${P.male||srvOn()?'<button type="button" class="kbtn" data-vt="m">▶ 남자 목소리</button>':''}</div>
    <p class="vnote vstat" aria-live="polite" style="min-height:1.4em;font-weight:600"></p>
    <p class="vnote">대화 듣기에서는 여자·남자 목소리를 나눠 읽어요. ${P.male?'지금은 진짜 남자 목소리가 있어서 그대로 써요.':'남자 목소리가 없으면 같은 목소리의 높낮이만 바꿔요.'}</p>
    <h4 class="vh4">${q>=3?'더 좋은 목소리가 필요하면':'원어민처럼 자연스러운 음성으로 바꾸는 방법'}</h4>
    ${guideHtml()}
    <p class="vnote">음성은 기기·브라우저에 들어 있는 일본어 음성 합성으로 재생돼요. 같은 문장도 기기마다 목소리가 달라요. 일본 친구나 선생님의 실제 발음, NHK 뉴스·애니처럼 진짜 원어민 소리도 함께 들으면 가장 좋아요.</p>`}
  draw();if(d.showModal)d.showModal();else d.setAttribute('open','')}

function srvBox(){const on=LS.get('nh-srv',true)!==false,st=SRV.ok;
  const t=!on?'꺼져 있어요. 기기 음성으로 읽어요.':st===true?'✓ 사용 중 — 처음 듣는 문장은 0.5초쯤 걸리고, 그다음부터는 바로 나와요.':st===null?'⏳ 서버에 연결하는 중…':'⚠️ 지금은 서버 음성을 쓸 수 없어서 기기 음성으로 읽어요(인터넷·서버 설정 확인).';
  return `<label class="vsrv" style="display:flex;gap:10px;align-items:flex-start;border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin:10px 0;cursor:pointer"><input type="checkbox" id="vsrv"${on?' checked':''} style="margin-top:4px;width:18px;height:18px"><span><b>🌸 자연스러운 서버 음성 (Nanami·Keita)</b><small style="display:block;opacity:.8;margin-top:2px">${t}</small></span></label>`}
/* 들어 보기: 소리가 시작됐는지·실패했는지 창에 표시 (안 들릴 때 원인 찾기) */
function vstat(u){const E=()=>document.querySelector('#vpanel .vstat')||{};if(!document.querySelector('#vpanel .vstat'))return;const el={set textContent(t){E().textContent=t},get textContent(){return E().textContent||''},get isConnected(){return !!document.querySelector('#vpanel .vstat')}};
  if(!u){el.textContent='❌ 이 브라우저에서 음성을 재생하지 못했어요.';return}
  let started=false;el.textContent='⏳ 재생 준비 중…';
  u.addEventListener('start',()=>{started=true;el.textContent='▶ 재생 중 — '+(u.__srv&&!u.__srvfail?'서버 음성 '+SV[whoOf(u)].replace('ja-JP-','').replace('Neural',''):(u.voice?u.voice.name:'기본 음성'))});
  u.addEventListener('end',()=>{if(started)el.textContent='✓ 재생 끝. 안 들렸다면 컴퓨터 소리와 탭 음소거(탭에 🔇)를 확인하세요.'});
  u.addEventListener('error',e=>{const er=e&&e.error;if(er==='interrupted'||er==='canceled')return;
    el.textContent=(u.voice&&u.voice.localService===false)?'⚠️ 온라인 음성('+u.voice.name+')이 실패해서 기기 음성으로 다시 읽어요.':'❌ 재생 실패('+(er||'오류')+'). 다른 목소리를 골라 보세요.'});
  setTimeout(()=>{if(!started&&el.isConnected&&/준비/.test(el.textContent))el.textContent='⚠️ 소리가 시작되지 않아요. 한 번 더 눌러 보거나 위에서 다른 목소리를 골라 보세요.'},4000)}

let warned=false;
function warnOnce(){if(warned)return;warned=true;const q=quality();if(q>=2||LS.get('nh-vwarn',0)>=3)return;LS.set('nh-vwarn',LS.get('nh-vwarn',0)+1);
  const t=document.createElement('div');t.className='toast vtoast';t.innerHTML=(q?'지금 음성은 기계음에 가까워요.':'일본어 음성이 없어 소리가 안 날 수 있어요.')+' <button type="button">🔊 원어민 음성으로 바꾸기</button>';
  t.querySelector('button').onclick=()=>{t.remove();panel()};document.body.appendChild(t);setTimeout(()=>t.remove(),6000)}

window.JAVOICE={all:()=>all().map(x=>x.v),main,pair,rate,quality,QL,utter,say,jaText,panel,warnOnce,onChange:f=>subs.push(f),IS};
})();
