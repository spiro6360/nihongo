/* 자동 이어 하기 (연결 코드 동기화)
   - 아이폰 앱·컴퓨터 브라우저(github.io 주소)처럼 Claude 계정 저장을 못 쓰는 곳에서,
     같은 "연결 코드"를 넣은 기기끼리 진행도를 자동으로 주고받아요. 계정·비밀번호는 없어요(혼자 쓰는 책).
   - 서버: Supabase 프로젝트 nihongo-sync. 표는 직접 못 건드리고 nh_list / nh_get / nh_push 함수로만,
     코드는 서버에 해시로만 저장돼요. 코드를 아는 사람만 그 진행도를 볼 수 있으니 남에게 알려 주지 않기.
   - 항목마다 rev(바꿀 때마다 새 값)와 마지막으로 맞춘 내용의 해시를 기억해서
     이 기기에서 바뀐 것은 올리고, 다른 기기에서 바뀐 것은 받아 와요. 양쪽 다 바뀌면 더 긴(기록이 많은) 쪽을 남겨요.
   - 음성 이름·속도처럼 기기마다 다른 설정은 주고받지 않아요. */
(function(){
const API='https://pwbrpboubwjaimimbchl.supabase.co/rest/v1/rpc/';
const KEY='sb_publishable_oeL6VdTiHs8ZUmfrSbHlpA_rGtRY5hc';// 공개용 키(함수 호출만 가능)
const EXCL=new Set(['nh-voice','nh-vwarn','nh-rate']);
const CODEK='nh~code',MAPK='nh~cs',ALPH='23456789ABCDEFGHJKMNPQRSTVWXYZ';
const hash=s=>{let x=5381;for(let i=0;i<s.length;i++)x=((x<<5)+x+s.charCodeAt(i))|0;return (x>>>0).toString(36)+'.'+s.length};
const rid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const put=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};

function genCode(){const a=new Uint32Array(12);crypto.getRandomValues(a);let s='';for(let i=0;i<12;i++){s+=ALPH[a[i]%ALPH.length];if(i===3||i===7)s+='-'}return s}
function normCode(c){const t=String(c||'').toUpperCase().replace(/[^0-9A-Z]/g,'');if(t.length!==12||[...t].some(ch=>!ALPH.includes(ch)))return null;return t.slice(0,4)+'-'+t.slice(4,8)+'-'+t.slice(8)}

let code=normCode(get(CODEK));
let M={};try{M=JSON.parse(get(MAPK))||{}}catch(e){M={}}
const saveM=()=>put(MAPK,JSON.stringify(M));
const S={state:code?'wait':'off',msg:'',last:0};
function local(){const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('nh-')&&!EXCL.has(k)&&/^nh-[A-Za-z0-9_.:@+-]{1,60}$/.test(k))o[k]=localStorage.getItem(k)}return o}
const lh=v=>v===undefined?'-':hash(v);

async function rpc(name,body){const r=await fetch(API+name,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store'});
  const j=await r.json().catch(()=>null);if(!r.ok)throw new Error((j&&j.message)||('HTTP '+r.status));return j}

/* 한 번 맞추기. 받아 온 게 있으면 true */
async function syncOnce(){
  const list=await rpc('nh_list',{p_code:code});const R={};(list||[]).forEach(x=>{R[x.k]={r:x.r,del:x.n<0}});
  const L=local(),keys=new Set([...Object.keys(L),...Object.keys(R),...Object.keys(M)]);
  const pushK=[],fetchK=[],both=new Set();
  for(const k of keys){if(EXCL.has(k)||!/^nh-/.test(k))continue;const lv=L[k],rv=R[k],m=M[k];
    const lDirty=m?m.h!==lh(lv):lv!==undefined;
    const rDirty=m?(rv?rv.r!==m.r:false):!!(rv&&!rv.del);
    if(!lDirty&&!rDirty){if(!m&&rv)M[k]={h:lh(lv),r:rv.r};continue}
    if(rDirty&&!lDirty){if(rv.del){put(k,null);M[k]={h:'-',r:rv.r};S.pulled=true}else fetchK.push(k)}
    else if(lDirty&&!rDirty)pushK.push(k);
    else if(rv.del){if(lv===undefined)M[k]={h:'-',r:rv.r};else pushK.push(k)}
    else{fetchK.push(k);both.add(k)}}
  let pulled=false;
  for(let i=0;i<fetchK.length;i+=40){const got=await rpc('nh_get',{p_code:code,p_keys:fetchK.slice(i,i+40)})||[];
    for(const g of got){const k=g.k,lv=L[k];
      if(g.v==null){if(!both.has(k)||lv===undefined){put(k,null);M[k]={h:'-',r:g.r};pulled=true}else pushK.push(k);continue}
      if(both.has(k)&&lv!==undefined){
        if(lv===g.v){M[k]={h:hash(lv),r:g.r};continue}
        if(lv.length>=g.v.length){pushK.push(k);continue}}
      put(k,g.v);M[k]={h:hash(g.v),r:g.r};pulled=true}}
  // 올리기: 한 번에 너무 크지 않게 나눠서
  let batch=[],size=0;
  const flush=async()=>{if(!batch.length)return;await rpc('nh_push',{p_code:code,p_items:batch});batch.forEach(it=>{M[it.k]={h:it.v==null?'-':hash(it.v),r:it.r}});batch=[];size=0;saveM()};
  for(const k of pushK){const v=L[k]===undefined?null:L[k],it={k,v,r:rid()};const n=(v||'').length+80;
    if(batch.length&&(size+n>900000||batch.length>=90))await flush();batch.push(it);size+=n}
  await flush();saveM();
  if(S.pulled){S.pulled=false;pulled=true}
  return pulled}

let first=true,lastList=0,chain=Promise.resolve(),queued=null;
/* 겹쳐 부르면 차례로 한 번씩만 (기다리는 쪽은 끝날 때까지 기다림) */
function sync(){if(!code)return Promise.resolve();if(queued)return queued;
  queued=chain=chain.then(()=>{queued=null;return run()});return queued}
async function run(){if(!code)return;let pulled=false;
  try{pulled=await syncOnce();S.last=Date.now();lastList=Date.now();setSt('on')}
  catch(e){setSt('err')}
  const wasFirst=first;first=false;
  if(pulled){let recent=false;try{recent=Date.now()-(+sessionStorage.getItem('nh~crl')||0)<20000}catch(e){}
    if(wasFirst&&!recent){try{sessionStorage.setItem('nh~crl',String(Date.now()))}catch(e){}location.reload();return}
    banner()}}

function dirty(){const L=local();for(const k in L){const m=M[k];if(!m||m.h!==hash(L[k]))return true}for(const k in M){if(M[k].h!=='-'&&L[k]===undefined&&!EXCL.has(k))return true}return false}

function banner(){if(document.getElementById('syncBn'))return;const d=document.createElement('div');d.id='syncBn';d.setAttribute('role','status');
  d.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:99;background:var(--ink,#222);color:var(--bg,#fff);padding:10px 14px;border-radius:12px;font-size:14.5px;display:flex;gap:10px;align-items:center;box-shadow:0 6px 20px rgba(0,0,0,.25);max-width:92vw';
  d.innerHTML='<span>🔗 다른 기기에서 공부한 진행도를 받아 왔어요.</span><button type="button" style="border:0;border-radius:8px;padding:6px 10px;font-weight:700;cursor:pointer">새로 고침</button>';
  d.querySelector('button').onclick=()=>location.reload();document.body.appendChild(d)}

const MSG={on:'🔗 자동 이어 하기 켜짐 — 같은 연결 코드를 넣은 폰·컴퓨터와 진행도가 자동으로 이어져요.',
  wait:'🔗 자동 이어 하기 서버에 연결하는 중이에요…',
  err:'자동 이어 하기 서버에 지금 연결되지 않아요(인터넷 확인). 이 기기에는 그대로 저장되고, 연결되면 다시 맞춰요.'};
function setSt(st){S.state=st;S.msg=MSG[st]||'';const el=document.getElementById('syncSt');if(el&&code)el.textContent=S.msg;draw()}

function ago(t){if(!t)return'아직';const s=(Date.now()-t)/1000;return s<60?'방금':s<3600?Math.floor(s/60)+'분 전':new Date(t).toLocaleString('ko-KR')}
function html(){
  if(window.claude)return `<details class="bkup" id="cloudp"><summary>🔗 아이폰 앱·다른 브라우저와 자동 이어 하기</summary><p>이 화면(Claude 아티팩트)은 <b>Claude 계정</b>에 자동 저장돼요. 아이폰 앱과 진행도를 자동으로 이어 하려면 컴퓨터에서 <b>https://spiro6360.github.io/nihongo/</b> 를 Microsoft Edge로 열고, 거기서 연결 코드를 쓰세요. 이 화면의 진행도는 "백업 코드"로 옮길 수 있어요.</p></details>`;
  return `<details class="bkup" id="cloudp"${code?'':' open'}><summary>🔗 폰·컴퓨터 자동 이어 하기</summary><div id="cloudBody"></div></details>`}
function body(){
  if(code)return `<p><b>✓ 켜져 있어요.</b> 이 기기에서 공부한 내용이 자동으로 올라가고, 다른 기기에서 공부한 내용도 자동으로 받아 와요. <small>(마지막으로 맞춘 때: ${ago(S.last)})</small></p>
    <p>연결 코드 <b class="cl-code" style="font:700 19px ui-monospace,monospace;letter-spacing:1px;padding:2px 8px;border:1px dashed var(--line);border-radius:6px">${esc(code)}</b></p>
    <p class="vnote" style="font-size:13.5px">다른 기기(아이폰 앱, 컴퓨터의 Edge 등)에서 이 책을 열고, 이 칸의 <b>"연결 코드 넣기"</b>에 위 코드를 넣으면 이어져요. 이 코드를 아는 사람은 내 진행도를 볼 수 있으니 남에게 알려 주지 마세요.</p>
    <div class="kbtns" style="justify-content:flex-start"><button type="button" class="kbtn pri" id="clCopy">코드 복사</button><button type="button" class="kbtn" id="clNow">지금 맞추기</button><button type="button" class="kbtn" id="clOff">연결 끊기</button></div>
    <p class="bkmsg" id="clMsg" aria-live="polite">${S.state==='err'?esc(MSG.err):''}</p>`;
  return `<p>아이폰 앱과 컴퓨터에서 공부한 진행도를 <b>자동으로</b> 이어 줘요. 계정은 필요 없어요.</p>
    <ol style="margin:6px 0 10px 20px;padding:0;line-height:1.7"><li><b>처음 기기</b>(지금까지 공부한 기기)에서 <b>"연결 코드 만들기"</b>를 눌러요.</li><li>나온 코드(예: <code>ABCD-EFGH-JKMN</code>)를 <b>다른 기기</b>의 같은 칸 "연결 코드 넣기"에 넣어요.</li><li>끝! 이제 어느 기기에서 공부해도 몇 초 안에 다른 기기에 이어져요.</li></ol>
    <div class="kbtns" style="justify-content:flex-start"><button type="button" class="kbtn pri" id="clMake">연결 코드 만들기</button></div>
    <p style="margin-top:12px"><b>연결 코드 넣기</b> <small>— 다른 기기에서 만든 코드</small></p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><input id="clIn" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD-EFGH-JKMN" aria-label="연결 코드" style="font:600 17px ui-monospace,monospace;letter-spacing:1px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:transparent;color:inherit;width:15em;max-width:100%"><button type="button" class="kbtn" id="clGo">이 코드로 연결</button></div>
    <p class="bkmsg" id="clMsg" aria-live="polite"></p>`}
function draw(){const b=document.getElementById('cloudBody');if(!b)return;const keepIn=document.getElementById('clIn');const v=keepIn?keepIn.value:'';
  if(keepIn&&document.activeElement===keepIn)return;// 입력 중엔 다시 그리지 않기
  b.innerHTML=body();const i=document.getElementById('clIn');if(i&&v)i.value=v;wire()}
function msg(t){const m=document.getElementById('clMsg');if(m)m.textContent=t}
function wire(){const $=id=>document.getElementById(id);
  if($('clMake'))$('clMake').onclick=()=>{code=genCode();put(CODEK,code);M={};saveM();first=false;setSt('wait');sync()};
  if($('clGo'))$('clGo').onclick=()=>{const c=normCode($('clIn').value);if(!c){msg('❌ 연결 코드는 영문·숫자 12자리예요(예: ABCD-EFGH-JKMN). 다시 확인해 주세요.');return}
    if(!confirm(`연결 코드 ${c} 로 이어 할까요?\n이 기기의 진행도와 합쳐져요. 같은 항목은 기록이 더 많은 쪽이 남아요.`))return;
    code=c;put(CODEK,code);M={};saveM();first=true;try{sessionStorage.removeItem('nh~crl')}catch(e){}setSt('wait');msg('연결하는 중이에요…');sync()};
  if($('clCopy'))$('clCopy').onclick=()=>{(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(code):Promise.reject()).then(()=>msg('✓ 연결 코드를 복사했어요. 카톡 "나에게 보내기" 등으로 다른 기기에 옮기세요.'),()=>msg('코드를 눌러 직접 적어 주세요: '+code))};
  if($('clNow'))$('clNow').onclick=()=>{msg('맞추는 중…');sync().then(()=>msg(S.state==='on'?'✓ 맞췄어요.':MSG.err))};
  if($('clOff'))$('clOff').onclick=()=>{if(!confirm('이 기기의 자동 이어 하기를 끌까요?\n이 기기의 진행도는 그대로 남고, 다른 기기와 더는 주고받지 않아요.'))return;
    code=null;put(CODEK,null);put(MAPK,null);M={};S.state='off';const el=document.getElementById('syncSt');if(el)el.textContent=window.NHSYNC?NHSYNC.msg:'';draw()}}

/* 주기: 5초마다 이 기기에서 바뀐 게 있으면 올리고, 화면을 보고 있으면 20초마다 다른 기기 것을 확인 */
function tick(){if(!code||window.claude)return;if(dirty()||(document.visibilityState==='visible'&&Date.now()-lastList>20000))sync()}
function start(){if(window.claude)return;if(code)sync();setInterval(tick,5000);
  document.addEventListener('visibilitychange',()=>{if(!code)return;if(document.visibilityState==='visible')sync();else if(dirty())sync()});
  window.addEventListener('pagehide',()=>{if(code&&dirty())sync()})}

window.NHCLOUD={get on(){return !!code&&!window.claude},get msg(){return S.msg||MSG.wait},get state(){return S.state},html,wire:()=>{draw()},sync,normCode,genCode};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
