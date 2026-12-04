/* 진행도 계정 저장(동기화)
   - 진행도는 지금처럼 브라우저(localStorage)에 바로 저장되고, Claude 계정으로 연 화면에서는
     같은 내용을 계정 안의 "나만 볼 수 있는 공간"(db: data/users/<내 id>/progress/keys)에도 자동으로 올려요.
   - 다른 기기에서 열면 바뀐 항목만 받아 와서 이어서 공부할 수 있어요. 혼자 쓰는 책이라 계정 하나 기준이에요.
   - 항목마다 rev(바꿀 때마다 새로 만드는 값)와 마지막으로 맞춘 내용의 해시를 기억해서
     "이 기기에서 바뀐 것"은 올리고 "다른 기기에서 바뀐 것"은 받아 와요. 양쪽 다 바뀌었으면 더 긴(=기록이 더 많은) 쪽을 남겨요.
   - 음성 이름·속도처럼 기기마다 다른 설정은 올리지 않아요. */
(function(){
const EXCL=new Set(['nh-voice','nh-vwarn','nh-rate']);
const MAP='nh~sync',CH=50000;
const APP=!!(window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.nhApp);
const S={state:'local',msg:APP?'📱 이 앱 안에 자동 저장 중이에요. 다른 기기로 옮길 때는 아래 백업 코드를 쓰세요.':'이 기기의 브라우저에 저장 중이에요.'};
const MSG={cloud:'☁️ Claude 계정에 자동 저장 중이에요. 같은 계정으로 열면 폰·컴퓨터 어디서든 이어져요.',wait:'계정 저장에 연결하는 중이에요…'};
function setSt(state,msg){S.state=state;S.msg=msg||MSG[state]||S.msg;const el=document.getElementById('syncSt');if(el)el.textContent=S.msg}
window.NHSYNC={get state(){return S.state},get msg(){return S.msg}};

const hash=s=>{let x=5381;for(let i=0;i<s.length;i++)x=((x<<5)+x+s.charCodeAt(i))|0;return (x>>>0).toString(36)+'.'+s.length};
const rid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
function local(){const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('nh-')&&!EXCL.has(k)&&/^[A-Za-z0-9_.:@+-]+$/.test(k))o[k]=localStorage.getItem(k)}return o}
let M={};try{M=JSON.parse(localStorage.getItem(MAP))||{}}catch(e){M={}}
const saveM=()=>{try{localStorage.setItem(MAP,JSON.stringify(M))}catch(e){}};

let col=null,busy=false,ready=false,pending=null,timer=null;

/* 올리기: 큰 값은 여러 문서로 나눠서(조각 먼저, 본문 마지막) */
async function push(k,v){
  const old=M[k]&&M[k].n||1;
  if(v==null){await col.doc(k).delete();for(let i=1;i<old;i++)await col.doc(k+'~'+i).delete();delete M[k];saveM();return}
  const r=rid(),parts=[];for(let i=0;i<v.length;i+=CH)parts.push(v.slice(i,i+CH));if(!parts.length)parts.push('');
  for(let i=1;i<parts.length;i++)await col.doc(k+'~'+i).set({r,s:parts[i]});
  await col.doc(k).set({r,n:parts.length,s:parts[0],t:Date.now()});
  for(let i=parts.length;i<old;i++)await col.doc(k+'~'+i).delete();
  M[k]={h:hash(v),r,n:parts.length};saveM()}

/* 받은 문서들을 항목별 값으로 다시 합치기 (조각이 다 도착한 것만) */
function remoteOf(snap){const all={};snap.docs.forEach(d=>{if(d.exists)all[d.id]=d.data()});const out={};
  for(const id in all){if(id.includes('~'))continue;const d=all[id];if(typeof d.r!=='string')continue;let s=String(d.s||''),ok=true;
    for(let i=1;i<(d.n||1);i++){const c=all[id+'~'+i];if(!c||c.r!==d.r){ok=false;break}s+=c.s}
    if(ok)out[id]={r:d.r,v:s,n:d.n||1}}
  return out}

async function reconcile(snap){
  const R=remoteOf(snap),L=local(),todo=[];let pulled=false;
  const keys=new Set([...Object.keys(L),...Object.keys(R),...Object.keys(M)]);
  for(const k of keys){if(EXCL.has(k))continue;const lv=L[k],rv=R[k],m=M[k];
    const lDirty=lv===undefined?!!m:(!m||m.h!==hash(lv));
    const rDirty=rv===undefined?!!m:(!m||m.r!==rv.r);
    if(!lDirty&&!rDirty)continue;
    let take;// 'remote' | 'local'
    if(rDirty&&!lDirty)take='remote';else if(lDirty&&!rDirty)take='local';
    else if(rv&&lv!==undefined&&lv===rv.v){M[k]={h:hash(lv),r:rv.r,n:rv.n};continue}
    else if(rv===undefined)take='local';else if(lv===undefined)take='remote';
    else take=rv.v.length>lv.length?'remote':'local';
    if(take==='remote'){
      if(rv===undefined){localStorage.removeItem(k);delete M[k]}else{localStorage.setItem(k,rv.v);M[k]={h:hash(rv.v),r:rv.r,n:rv.n}}
      pulled=true}
    else todo.push([k,lv===undefined?null:lv])}
  saveM();
  for(const [k,v] of todo)await push(k,v);
  return pulled}

/* 이 기기에서 바뀐 항목 찾아서 올리기 */
async function check(){if(!col||busy||!ready)return;busy=true;
  try{const L=local();const keys=new Set([...Object.keys(L),...Object.keys(M)]);
    for(const k of keys){const lv=L[k],m=M[k];if(lv===undefined?!!m:(!m||m.h!==hash(lv)))await push(k,lv===undefined?null:lv)}
    if(S.state!=='cloud')setSt('cloud')}
  catch(e){setSt('local','계정 저장이 잠시 안 되고 있어요. 이 기기에는 그대로 저장돼요.')}
  finally{busy=false;if(pending){const p=pending;pending=null;onSnap(p)}}}

function banner(){if(document.getElementById('syncBn'))return;const d=document.createElement('div');d.id='syncBn';d.setAttribute('role','status');
  d.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:99;background:var(--ink,#222);color:#fff;padding:10px 14px;border-radius:12px;font-size:14.5px;display:flex;gap:10px;align-items:center;box-shadow:0 6px 20px rgba(0,0,0,.25);max-width:92vw';
  d.innerHTML='<span>☁️ 다른 기기에서 공부한 진행도를 받아 왔어요.</span><button type="button" style="border:0;border-radius:8px;padding:6px 10px;font-weight:700;cursor:pointer">새로 고침</button>';
  d.querySelector('button').onclick=()=>location.reload();document.body.appendChild(d)}

async function onSnap(snap){
  if(busy){pending=snap;return}busy=true;let pulled=false;
  try{pulled=await reconcile(snap);setSt('cloud')}
  catch(e){setSt('local','계정 저장이 잠시 안 되고 있어요. 이 기기에는 그대로 저장돼요.')}
  finally{busy=false}
  const first=!ready;ready=true;
  if(pulled){
    let recent=false;try{recent=Date.now()-(+sessionStorage.getItem('nh~rl')||0)<20000}catch(e){}
    if(first&&!recent){try{sessionStorage.setItem('nh~rl',String(Date.now()))}catch(e){}location.reload();return}
    banner()}
  if(pending){const p=pending;pending=null;onSnap(p)}}

async function init(){
  if(!window.claude||typeof window.claude.use!=='function')return;// 로컬 미리보기 등: 브라우저에만 저장
  setSt('wait');
  const to=setTimeout(()=>{if(!ready)setSt('local','계정 저장에 아직 연결되지 않았어요. 이 기기에는 그대로 저장돼요.')},10000);
  try{
    const [db,user]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);
    const id=user?await user.id():null;
    if(!db||!id){clearTimeout(to);setSt('local','이 화면에서는 계정 저장을 쓸 수 없어서, 이 기기의 브라우저에만 저장 중이에요.');return}
    col=db.doc('data/users/'+id+'/progress').collection('keys');
    col.onSnapshot(snap=>{if(snap.metadata.fromCache)return;clearTimeout(to);onSnap(snap)},
      ()=>{clearTimeout(to);ready=false;col=null;setSt('local','계정 저장 연결이 끊겼어요. 이 기기에는 그대로 저장돼요.')});
    timer=setInterval(check,4000);
    document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')check()});
    window.addEventListener('pagehide',check);
  }catch(e){clearTimeout(to);setSt('local','계정 저장에 연결하지 못했어요. 이 기기에는 그대로 저장돼요.')}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
