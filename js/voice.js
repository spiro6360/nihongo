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
function quality(){const p=pick();if(!p)return 0;return p.s>=85?3:p.s>=50?2:1}
const QL=['일본어 음성 없음','기계음에 가까운 음성','괜찮은 음성','자연스러운 원어민 음성'];
function utter(text,o){o=o||{};const u=new SpeechSynthesisUtterance(text);u.lang='ja-JP';const v=o.voice||main();if(v)u.voice=v;
  u.rate=Math.max(.4,Math.min(2,(o.rate||.9)*rate()));if(o.pitch)u.pitch=o.pitch;return u}
/* ---------- 크롬 보정 ----------
   - cancel() 바로 뒤에 speak()하면 크롬(특히 Google 온라인 음성)이 소리를 안 내는 문제: 조금 뒤에 재생
   - 엔진이 '일시 정지' 상태로 멈춰 있으면 resume()
   - 온라인 음성은 15초쯤에서 끊기는 문제: 재생 중 10초마다 pause/resume
   - 온라인 음성이 실패하면(인터넷 등) 이번 접속 동안은 기기 음성으로 바꿔서 한 번 더
   - 재생 중인 문장을 붙잡아 둬서 끝남 이벤트가 사라지지 않게 */
(function(){
  if(!('speechSynthesis' in window)||window.__nhTTS)return;// 아이폰 앱은 자체 음성 엔진 사용
  const ss=window.speechSynthesis;let rawSpeak,rawCancel;
  try{rawSpeak=ss.speak.bind(ss);rawCancel=ss.cancel.bind(ss)}catch(e){return}
  let lastCancel=0,timers=[],netNow=false;const live=new Set();
  const localAlt=()=>{const L=all().filter(x=>x.v.localService!==false&&!BAD.has(x.v.name));return L.length?L[0].v:null};
  ss.cancel=function(){lastCancel=Date.now();timers.forEach(clearTimeout);timers=[];netNow=false;try{rawCancel()}catch(e){}};
  ss.speak=function(u){if(!u)return;
    if(u.voice&&BAD.has(u.voice.name)){const a=localAlt();if(a)u.voice=a}
    live.add(u);
    u.addEventListener('start',()=>{netNow=!!(u.voice&&u.voice.localService===false)});
    u.addEventListener('end',()=>{live.delete(u);netNow=false});
    u.addEventListener('error',e=>{live.delete(u);netNow=false;const er=e&&e.error;
      if(er==='interrupted'||er==='canceled'||u.__retry)return;
      if(u.voice&&u.voice.localService===false){BAD.add(u.voice.name);cache=null;subs.forEach(f=>{try{f()}catch(x){}});
        const a=localAlt();if(a){const r=new SpeechSynthesisUtterance(u.text);r.lang=u.lang;r.voice=a;r.rate=u.rate;r.pitch=u.pitch;r.volume=u.volume;r.__retry=true;ss.speak(r)}}});
    const go=()=>{try{if(ss.paused)ss.resume()}catch(e){}rawSpeak(u)};
    const wait=120-(Date.now()-lastCancel);
    if(wait>0)timers.push(setTimeout(go,wait));else go()};
  setInterval(()=>{if(netNow&&ss.speaking&&!ss.paused){try{ss.pause();ss.resume()}catch(e){}}},10000);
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
      const b=e.target.closest('[data-vt]');if(b){const P=pair();const male=b.dataset.vt==='m';const u=say(male?SAMPLE_M:SAMPLE,{voice:male?(P.male||P.fem):P.fem,pitch:male&&!P.male?.82:1});vstat(u);return}
      if(e.target.closest('.vclose'))d.close()});
    d.addEventListener('change',e=>{if(e.target.id==='vsel'){LS.set('nh-voice',e.target.value);cache=null;draw();vstat(say(SAMPLE))}});
    d.addEventListener('input',e=>{if(e.target.id==='vrate'){LS.set('nh-rate',+e.target.value);const o=d.querySelector('.vrv');if(o)o.textContent=(+e.target.value).toFixed(2)+'배'}});
    d.addEventListener('close',()=>{try{speechSynthesis.cancel()}catch(e){}});
    subs.push(()=>{if(d.open)draw()})}
  function draw(){const L=all(),p=pick(),q=quality(),P=pair();
    d.innerHTML=`<div class="vhd"><b>🔊 일본어 음성 설정</b><button type="button" class="vclose" aria-label="닫기">✕</button></div>
    <div class="vq q${q}"><span class="vdot"></span><div><b>${QL[q]}</b><small>${p?esc(p.v.name)+(KL[kind(p.v)]&&!/[(（]/.test(p.v.name)?' ('+KL[kind(p.v)]+')':''):'이 기기·브라우저에서 일본어 음성을 찾지 못했어요. 아래 안내대로 일본어 음성을 설치해 주세요.'}</small></div></div>
    ${quick(q)}
    ${L.length?`<label class="vlab" for="vsel">목소리 고르기 <small>(★이 많을수록 자연스러워요)</small></label>
    <select id="vsel">${L.map(x=>`<option value="${esc(vid(x.v))}"${p&&x.v===p.v?' selected':''}>${x.s>=85?'★★★':x.s>=50?'★★':'★'} ${x.m?'남':'여'} · ${esc(x.v.name)}${KL[kind(x.v)]&&!/[(（]/.test(x.v.name)?' ('+KL[kind(x.v)]+')':''}${x.v.localService===false?' (온라인)':''}</option>`).join('')}</select>`:''}
    <label class="vlab" for="vrate">말하기 속도 <b class="vrv">${rate().toFixed(2)}배</b></label>
    <input id="vrate" type="range" min="0.6" max="1.3" step="0.05" value="${rate()}">
    <div class="kbtns" style="justify-content:flex-start;margin:10px 0 4px"><button type="button" class="kbtn pri" data-vt="f">▶ 들어 보기</button>${P.male?'<button type="button" class="kbtn" data-vt="m">▶ 남자 목소리</button>':''}</div>
    <p class="vnote vstat" aria-live="polite" style="min-height:1.4em;font-weight:600"></p>
    <p class="vnote">대화 듣기에서는 여자·남자 목소리를 나눠 읽어요. ${P.male?'지금은 진짜 남자 목소리가 있어서 그대로 써요.':'남자 목소리가 없으면 같은 목소리의 높낮이만 바꿔요.'}</p>
    <h4 class="vh4">${q>=3?'더 좋은 목소리가 필요하면':'원어민처럼 자연스러운 음성으로 바꾸는 방법'}</h4>
    ${guideHtml()}
    <p class="vnote">음성은 기기·브라우저에 들어 있는 일본어 음성 합성으로 재생돼요. 같은 문장도 기기마다 목소리가 달라요. 일본 친구나 선생님의 실제 발음, NHK 뉴스·애니처럼 진짜 원어민 소리도 함께 들으면 가장 좋아요.</p>`}
  draw();if(d.showModal)d.showModal();else d.setAttribute('open','')}

/* 들어 보기: 소리가 시작됐는지·실패했는지 창에 표시 (안 들릴 때 원인 찾기) */
function vstat(u){const E=()=>document.querySelector('#vpanel .vstat')||{};if(!document.querySelector('#vpanel .vstat'))return;const el={set textContent(t){E().textContent=t},get textContent(){return E().textContent||''},get isConnected(){return !!document.querySelector('#vpanel .vstat')}};
  if(!u){el.textContent='❌ 이 브라우저에서 음성을 재생하지 못했어요.';return}
  let started=false;el.textContent='⏳ 재생 준비 중…';
  u.addEventListener('start',()=>{started=true;el.textContent='▶ 재생 중 — '+(u.voice?u.voice.name:'기본 음성')});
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
