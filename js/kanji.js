/* 5부 한자 단어장: 설명 3장 + 카드 목록·퀴즈 위젯 */
(function(){
const K=window.KDATA||{N5:'',N4:'',W:''};
const lines=s=>s.trim().split('\n').map(l=>l.trim()).filter(Boolean);
const parseK=(s,p)=>lines(s).map(l=>{const [k,ko,on,kun,ex='']=l.split('|');return{id:p+k,k,ko,on,kun:kun==='-'?'':kun,ex:ex.split(',').filter(Boolean).map(t=>{const [w,r,m]=t.split(':');return{w,r,m}})}});
const parseW=s=>lines(s).map(l=>{const [w,r,m,c]=l.split('|');return{id:'w'+w,w,r,m,c}});
/* N으로 시작하는 키 = 한자 세트, 그 밖 = 단어 세트 */
const SETS={},WORD={};
for(const key of Object.keys(K)){if(/^N\d$/.test(key))SETS[key]=parseK(K[key],key[1]);else{SETS[key]=parseW(K[key]).map(x=>({...x,id:(key==='W'?'w':'v')+x.w}));WORD[key]=1}}
const NAMES={N5:'N5 한자',N4:'N4 한자',N3:'N3 한자',N2:'N2 한자',N1:'N1 한자',W:'학교 한자어',V3:'N3 어휘',V2:'N2 어휘',V1:'N1 어휘',S:'교과 용어'};
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hira=s=>String(s).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

function app(el,list,set,h){
  const SPK=h.SPK,store=h.store,isW=!!WORD[set];
  const st={mode:'list',q:'',f:'all',cat:'전체',deck:[],i:0,flip:false,rev:false,ok:0};
  const known=()=>new Set(store.get('nh-kanji',[]));
  const toggleKnown=(id,on)=>{const s=known();(on===undefined?!s.has(id):on)?s.add(id):s.delete(id);store.set('nh-kanji',[...s])};
  const cats=isW?['전체',...new Set(list.map(x=>x.c))]:[];
  el.innerHTML=`<div class="kbar">
    <input type="search" class="kq" id="kq-${set}" placeholder="${isW?'단어·읽기·뜻 검색':'한자·음훈·읽기·뜻 검색'}" aria-label="${NAMES[set]} 검색">
    <select class="kf" id="kf-${set}" aria-label="보기 범위"><option value="all">전체</option><option value="todo">아직 못 외운 것</option><option value="done">외운 것</option></select>
    <div class="kseg" role="group" aria-label="보기 방식"><button data-m="list" aria-pressed="true">목록</button><button data-m="quiz" aria-pressed="false">카드 퀴즈</button></div>
    <span class="kcount"></span></div>
    ${isW?`<div class="kcats">${cats.map(c=>`<button data-c="${e(c)}" aria-pressed="${c==='전체'}">${e(c)}</button>`).join('')}</div>`:''}
    <div class="kbody"></div>`;
  const body=el.querySelector('.kbody'),cnt=el.querySelector('.kcount');
  const count=()=>{const s=known();cnt.innerHTML=`외움 <b>${list.filter(x=>s.has(x.id)).length}</b> / ${list.length}`};
  const match=(x,q)=>{if(!q)return true;const hay=isW?[x.w,x.r,x.m,x.c]:[x.k,x.ko,x.on,x.kun,...x.ex.flatMap(t=>[t.w,t.r,t.m])];return hay.some(v=>hira(v).toLowerCase().includes(q))};
  const filtered=()=>{const s=known(),q=hira(st.q.trim()).toLowerCase();return list.filter(x=>(st.f==='all'||(st.f==='done')===s.has(x.id))&&(!isW||st.cat==='전체'||x.c===st.cat)&&match(x,q))};
  const mark=(x,kn)=>`<button class="kmark" data-id="${e(x.id)}" aria-pressed="${kn}">${kn?'✓ 외웠어요':'외웠어요 표시'}</button>`;
  const say=(r,w)=>`<button class="say" data-say="${e(r)}" aria-label="${e(w)} 듣기">${SPK}</button>`;
  const cardK=(x,kn,withMark=true)=>`<div class="kc${kn?' kn':''}"><div class="khead"><span class="kk" lang="ja">${e(x.k)}</span><span class="kko">${e(x.ko)}</span></div>
    <dl><dt>음독</dt><dd lang="ja">${x.on==='-'?'—':e(x.on)}</dd><dt>훈독</dt><dd lang="ja">${x.kun?e(x.kun):'—'}</dd></dl>
    <ul class="kex">${x.ex.map(t=>`<li>${say(t.r,t.w)}<ruby class="jpf" lang="ja">${e(t.w)}<rt>${e(t.r)}</rt></ruby><span>${e(t.m)}</span></li>`).join('')}</ul>${withMark?mark(x,kn):''}</div>`;
  const cardW=(x,kn,withMark=true)=>`<div class="kc kw${kn?' kn':''}"><span class="ktag">${e(x.c)}</span><div class="khead"><span class="kk" lang="ja"><ruby>${e(x.w)}<rt>${e(x.r)}</rt></ruby></span>${say(x.r,x.w)}</div><div class="kko">${e(x.m)}</div>${withMark?mark(x,kn):''}</div>`;
  const card=(x,kn,m)=>isW?cardW(x,kn,m):cardK(x,kn,m);

  function list_(){
    const s=known(),xs=filtered();
    body.innerHTML=xs.length?`<div class="kgrid">${xs.map(x=>card(x,s.has(x.id))).join('')}</div>`:`<div class="kempty">${st.f==='done'?'아직 외웠다고 표시한 카드가 없어요.':st.f==='todo'?'전부 외웠어요! 대단해요 🎉':'검색 결과가 없어요.'}</div>`;
  }
  function startQuiz(){st.deck=shuffle(filtered().map(x=>x.id));st.i=0;st.flip=false;st.ok=0}
  function quiz(){
    const byId=id=>list.find(x=>x.id===id);
    if(!st.deck.length){body.innerHTML=`<div class="kempty">퀴즈로 볼 카드가 없어요. 위에서 범위나 검색어를 바꿔 보세요.</div>`;return}
    const tools=`<div class="kbtns"><button class="kbtn sm" data-a="shuffle">처음부터 섞기</button><button class="kbtn sm" data-a="rev" aria-pressed="${st.rev}">거꾸로 (뜻 → ${isW?'단어':'한자'})</button></div>`;
    if(st.i>=st.deck.length){
      body.innerHTML=`<div class="kquiz"><div class="kcard"><div><div class="kfront m">다 봤어요!</div><p class="khint">이번 판에서 "알아요" ${st.ok}개. 못 외운 카드만 다시 보려면 위 범위를 "아직 못 외운 것"으로 바꾸세요.</p></div></div><div class="kbtns"><button class="kbtn pri" data-a="shuffle">한 번 더</button></div>${tools}</div>`;return}
    const x=byId(st.deck[st.i]),kn=known().has(x.id);
    const front=st.rev?`<div class="kfront m">${e(isW?x.m:x.ko)}</div>`:isW?`<div class="kfront w" lang="ja">${e(x.w)}</div>`:`<div class="kfront" lang="ja">${e(x.k)}</div>`;
    const hint=st.rev?(isW?'일본어 단어와 읽기를 떠올려 보세요':'어떤 한자인지 떠올리고, 손가락으로 허공에 써 보세요'):(isW?'읽는 법과 뜻을 소리 내어 말해 보세요':'음독·훈독·단어를 하나라도 말해 보세요');
    body.innerHTML=`<div class="kquiz"><div class="kprog">${st.i+1} / ${st.deck.length}${kn?' · 외운 카드':''}</div>
      <div class="kcard">${st.flip?`<div class="kback">${card(x,kn,false)}</div>`:`<div>${front}<p class="khint">${hint}</p></div>`}</div>
      <div class="kbtns">${st.flip?`<button class="kbtn" data-a="again">다시 볼래요</button><button class="kbtn ok" data-a="ok">알아요</button>`:`<button class="kbtn pri" data-a="flip">뒤집기</button>`}</div>
      <p class="khint">키보드: 스페이스 = 뒤집기, ← 다시 볼래요, → 알아요</p>${tools}</div>`;
  }
  const render=()=>{count();st.mode==='list'?list_():quiz()};
  const setMode=m=>{st.mode=m;el.querySelectorAll('.kseg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));if(m==='quiz')startQuiz();render()};

  el.querySelector('.kq').addEventListener('input',ev=>{st.q=ev.target.value;if(st.mode==='quiz')startQuiz();render()});
  el.querySelector('.kf').addEventListener('change',ev=>{st.f=ev.target.value;if(st.mode==='quiz')startQuiz();render()});
  el.addEventListener('click',ev=>{
    const t=ev.target;
    const m=t.closest('.kseg button');if(m){setMode(m.dataset.m);return}
    const c=t.closest('.kcats button');if(c){st.cat=c.dataset.c;el.querySelectorAll('.kcats button').forEach(b=>b.setAttribute('aria-pressed',b===c));if(st.mode==='quiz')startQuiz();render();return}
    const k=t.closest('.kmark');if(k){const on=k.getAttribute('aria-pressed')!=='true';toggleKnown(k.dataset.id,on);k.setAttribute('aria-pressed',on);k.textContent=on?'✓ 외웠어요':'외웠어요 표시';k.closest('.kc').classList.toggle('kn',on);count();return}
    const p=t.closest('.kgrid .kko,.kgrid .kex span');if(p&&document.body.classList.contains('hideko')){p.classList.toggle('peek');return}
    const a=t.closest('[data-a]');if(!a)return;
    const act=a.dataset.a;
    if(act==='flip'){st.flip=true}
    else if(act==='ok'){toggleKnown(st.deck[st.i],true);st.ok++;st.i++;st.flip=false}
    else if(act==='again'){st.deck.push(st.deck[st.i]);st.i++;st.flip=false}
    else if(act==='shuffle'){startQuiz()}
    else if(act==='rev'){st.rev=!st.rev;st.flip=false}
    render();
  });
  render();
}

document.addEventListener('keydown',ev=>{
  const qz=document.querySelector('.kquiz');if(!qz||/INPUT|SELECT|TEXTAREA|BUTTON/.test(ev.target.tagName))return;
  const pick=a=>qz.querySelector(`[data-a="${a}"]`);
  let b=null;
  if(ev.key===' ')b=pick('flip');else if(ev.key==='ArrowRight')b=pick('ok');else if(ev.key==='ArrowLeft')b=pick('again');
  if(b){ev.preventDefault();b.click()}
});

const mount=(root,h)=>root.querySelectorAll('.kapp').forEach(el=>{const s=el.dataset.set;if(SETS[s])app(el,SETS[s],s,h)});
const howto=`<div class="box note"><b>단어장 쓰는 법</b><ul>
<li><b>목록</b>: 카드를 훑어보고, 스피커 버튼으로 발음을 들어요. 다 외운 카드는 <b>외웠어요 표시</b>를 눌러 두세요 (이 기기에 저장돼요).</li>
<li><b>카드 퀴즈</b>: 앞면만 보고 떠올린 뒤 <b>뒤집기</b>. 맞혔으면 <b>알아요</b>(외운 카드로 표시), 헷갈리면 <b>다시 볼래요</b>(이번 판 맨 뒤로).</li>
<li><b>거꾸로</b> 모드는 뜻을 보고 한자·단어를 떠올리는 연습이에요. 쓰기 시험 대비에 좋아요.</li>
<li>위쪽 <b>후리가나</b> 버튼을 끄면 카드의 읽기가 숨겨지고, <b>번역 가리기</b>를 켜면 뜻이 흐려져서 혼자 시험 보기 좋아요 (흐린 글자는 눌러서 확인).</li>
<li>범위를 <b>아직 못 외운 것</b>으로 바꾸면 못 외운 카드만 남아요. 매일 이 상태로 퀴즈 한 판이 가장 효율적이에요.</li>
</ul></div>`;

BOOK.push({id:'kn5',part:5,no:'K1',title:'N5 기초 한자와 한자 공부법',sub:'한국 한자음으로 일본 음독 맞히기, 훈독과 오쿠리가나, 특수한 읽기, 기초 한자 '+SETS.N5.length+'자 카드',
goals:['음독과 훈독의 차이를 알고 단어를 보고 어느 쪽인지 짐작한다','한국 한자음의 받침으로 일본 음독을 70% 이상 맞힌다','今日{きょう}·大人{おとな} 같은 특수한 읽기를 따로 외운다','N5 한자 '+SETS.N5.length+'자를 카드로 외운다'],
html:`
<h2>한국인은 한자의 절반을 이미 알고 있어요</h2>
<p>일본어 한자는 한국인에게 가장 큰 무기예요. 한자 하나하나에 붙은 <b>한국 한자음</b>(學 = 학)이 일본어의 <b>음독</b>(学 = ガク)과 규칙적으로 닮았거든요. 한자를 하나도 모른다고 생각해도, "학교, 교실, 숙제" 같은 한자어를 매일 쓰고 있으니 실은 뜻의 대부분을 이미 아는 셈이에요.</p>
<p>일본 한자에는 읽는 방법이 크게 두 가지 있어요.</p>
<div class="scroll"><table><tr><th></th><th>음독(音読み)</th><th>훈독(訓読み)</th></tr>
<tr><td>정체</td><td>옛날 중국에서 들어온 <b>소리</b>. 한국 한자음과 닮음</td><td>그 한자의 뜻에 해당하는 <b>원래 일본말</b></td></tr>
<tr><td>표기</td><td>사전에서 보통 가타카나로 적음</td><td>사전에서 보통 히라가나로 적음</td></tr>
<tr><td>언제 쓰나</td><td>한자 두 글자 이상 이어진 <b>한자어</b>: 学校{がっこう}, 先生{せんせい}</td><td>한자 하나 + 히라가나: 学{まな}ぶ, 山{やま}, 食{た}べる</td></tr>
<tr><td>山 의 예</td><td>サン: 富士山{ふじさん} 후지산</td><td>やま: 山{やま} 산</td></tr>
<tr><td>食 의 예</td><td>ショク: 食堂{しょくどう} 식당</td><td>た(べる): 食{た}べる 먹다</td></tr>
</table></div>
<div class="box tip"><b>대략적인 감</b> — 한자가 두 개 이상 붙어 있으면 <b>음독</b>, 한자 하나 뒤에 히라가나가 붙어 있거나 한자 하나만 있으면 <b>훈독</b>일 확률이 높아요. 예외도 있지만 처음 보는 단어를 읽을 때 꽤 잘 맞아요.</div>

<h2>한국 한자음 → 일본 음독 변환 법칙</h2>
<p>한국 한자음의 <b>받침</b>을 보면 일본 음독의 끝소리를 거의 맞힐 수 있어요. 법칙이라기보다 "그렇게 될 확률이 높은 경향"이니 예외는 그때그때 외우면 돼요.</p>
<div class="scroll"><table><tr><th>한국 받침</th><th>일본 음독 끝</th><th>예</th></tr>
<tr><td>ㄱ</td><td>ク・キ</td><td>学 학 → ガク, 国 국 → コク, 食 식 → ショク, 駅 역 → エキ, 力 력 → リョク</td></tr>
<tr><td>ㄹ</td><td>ツ・チ</td><td>一 일 → イチ, 月 월 → ゲツ, 発 발 → ハツ, 出 출 → シュツ, 物 물 → ブツ</td></tr>
<tr><td>ㅂ</td><td>ウ (긴소리)</td><td>習 습 → シュウ, 入 입 → ニュウ, 十 십 → ジュウ, 合 합 → ゴウ, 急 급 → キュウ</td></tr>
<tr><td>ㅇ</td><td>ウ・イ (긴소리)</td><td>生 생 → セイ, 東 동 → トウ, 京 경 → キョウ, 場 장 → ジョウ, 中 중 → チュウ</td></tr>
<tr><td>ㄴ・ㅁ</td><td>ン</td><td>山 산 → サン, 先 선 → セン, 文 문 → ブン, 金 금 → キン, 音 음 → オン</td></tr>
<tr><td>받침 없음</td><td>짧게 끝남</td><td>家 가 → カ, 語 어 → ゴ, 地 지 → チ, 書 서 → ショ, 私 사 → シ</td></tr>
</table></div>
<p>첫소리(초성)에도 경향이 있어요.</p>
<div class="scroll"><table><tr><th>한국 초성</th><th>일본 음독 첫소리</th><th>예</th></tr>
<tr><td>ㅎ</td><td><b>カ・ガ행</b> (가장 놀라운 법칙!)</td><td>学 학 → ガク, 漢 한 → カン, 花 화 → カ, 海 해 → カイ, 会 회 → カイ, 後 후 → コウ</td></tr>
<tr><td>ㅇ (소리 없음)</td><td>ガ・ゲ・ゴ 또는 ア・イ・ユ</td><td>語 어 → ゴ, 外 외 → ガイ, 午 오 → ゴ, 元 원 → ゲン, 安 안 → アン, 有 유 → ユウ</td></tr>
<tr><td>ㅁ</td><td>マ행 또는 バ행</td><td>万 만 → マン, 名 명 → メイ, 文 문 → ブン, 物 물 → ブツ</td></tr>
<tr><td>ㅂ・ㅍ</td><td>ハ행・バ행</td><td>本 본 → ホン, 白 백 → ハク, 半 반 → ハン, 八 팔 → ハチ</td></tr>
<tr><td>ㅅ・ㅈ・ㅊ</td><td>サ행・ザ행</td><td>子 자 → シ, 車 차 → シャ, 時 시 → ジ, 自 자 → ジ, 心 심 → シン</td></tr>
<tr><td>ㄷ・ㅌ</td><td>タ행・ダ행</td><td>大 대 → ダイ, 道 도 → ドウ, 土 토 → ド, 東 동 → トウ</td></tr>
<tr><td>ㄴ・ㄹ</td><td>ナ행・ラ행</td><td>南 남 → ナン, 来 래 → ライ, 料 료 → リョウ</td></tr>
</table></div>
<div class="box warn"><b>자주 만나는 예외</b><ul>
<li>立 립 → <b>リツ</b> (ㅂ인데 ツ). 그래서 私立{しりつ} 사립, 起立{きりつ} 기립.</li>
<li>天 천 → テン, 女 녀 → ジョ 처럼 초성이 법칙에서 벗어나는 한자도 있어요.</li>
<li>ㄱ・ㄹ・ㅂ 받침 한자 뒤에 다른 한자가 오면 작은 っ 로 줄어들 때가 많아요: 学{がく} + 校{こう} → 学校{がっこう}, 出{しゅつ} + 発{はつ} → 出発{しゅっぱつ}, 十{じゅう} + 分{ふん} → 十分{じゅっぷん}.</li>
</ul></div>
<mc a="2" e="ㄱ 받침이니 ク・キ 로 끝나요. 力 력 → リョク.">"力(력)"의 음독으로 가장 자연스러운 것은?|リン|リョク|リツ|リョウ</mc>
<mc a="3" e="ㅂ 받침은 ウ(긴소리). 答 답 → トウ. 問答{もんどう}처럼 써요.">"答(답)"의 음독은?|タツ|タン|トウ|タク</mc>
<mc a="1" e="ㅎ 초성은 カ행으로! 海 해 → カイ. 海外{かいがい} 해외.">"海(해)"의 음독은?|カイ|ハイ|アイ|サイ</mc>
<mc a="4" e="ㄹ 받침은 ツ・チ. 説 설 → セツ. 説明{せつめい} 설명.">"説(설)"의 음독은?|セン|セイ|セキ|セツ</mc>

<h2>훈독과 오쿠리가나</h2>
<p>훈독으로 읽는 동사·형용사는 한자 뒤에 히라가나가 붙어요. 이 히라가나를 <b>오쿠리가나</b>(送り仮名{おくりがな})라고 해요. 활용해서 모양이 바뀌는 부분이 히라가나로 남는 거예요.</p>
<x>食{た}べる → 食{た}べます → 食{た}べない → 食{た}べた|먹다 → 먹습니다 → 먹지 않다 → 먹었다 (食 은 그대로, 뒤만 바뀜)</x>
<x>新{あたら}しい → 新{あたら}しくない → 新{あたら}しかった|새롭다 → 새롭지 않다 → 새로웠다</x>
<p>그래서 단어장에서 훈독은 <b>た(べる)</b>처럼 괄호로 적었어요. 괄호 앞이 한자가 맡는 소리, 괄호 안이 오쿠리가나예요.</p>
<div class="box tip"><b>같은 한자, 다른 오쿠리가나</b> — 오쿠리가나가 바뀌면 다른 단어가 돼요. 上{あ}がる 올라가다 / 上{あ}げる 올리다, 出{で}る 나가다 / 出{だ}す 내다, 入{はい}る 들어가다 / 入{い}れる 넣다. 자동사·타동사 짝이 많으니 함께 외우세요.</div>

<h2>읽기가 여러 개인 한자</h2>
<p>자주 쓰는 한자일수록 읽기가 많아요. 하지만 단어로 외우면 헷갈리지 않아요.</p>
<div class="scroll"><table><tr><th>한자</th><th>읽기와 단어</th></tr>
<tr><td>生</td><td>セイ 学生{がくせい} 학생 / ショウ 一生{いっしょう} 평생 / い(きる) 生{い}きる 살다 / う(まれる) 生{う}まれる 태어나다 / なま 生{なま}ビール 생맥주</td></tr>
<tr><td>日</td><td>ニチ 毎日{まいにち} 매일 / ジツ 休日{きゅうじつ} 휴일 / ひ 日{ひ} 해·날 / か 三日{みっか} 3일 / び 日曜日{にちようび} 일요일</td></tr>
<tr><td>上</td><td>ジョウ 上手{じょうず} 잘함 / うえ 上{うえ} 위 / あ(がる) 上{あ}がる 오르다 / のぼ(る) 上{のぼ}る 오르다</td></tr>
<tr><td>下</td><td>カ 地下{ちか} 지하 / ゲ 下校{げこう} 하교 / した 下{した} 아래 / さ(がる) 下{さ}がる 내려가다 / くだ(さい) 下{くだ}さい 주세요</td></tr>
<tr><td>行</td><td>コウ 旅行{りょこう} 여행 / ギョウ 行事{ぎょうじ} 행사 / い(く) 行{い}く 가다 / おこな(う) 行{おこな}う 행하다</td></tr>
</table></div>

<h2>특수한 읽기 (숙자훈)</h2>
<p>몇몇 단어는 한자 하나하나의 읽기와 상관없이 <b>단어 전체에 읽기가 붙어</b> 있어요. 이것을 <b>숙자훈</b>(熟字訓{じゅくじくん})이라고 해요. 규칙이 없으니 통째로 외워야 하지만, 매일 쓰는 말이라 금방 익숙해져요.</p>
<div class="voc">
<div><span class="jpf">今日{きょう}</span><small>오늘</small></div>
<div><span class="jpf">明日{あした}</span><small>내일</small></div>
<div><span class="jpf">昨日{きのう}</span><small>어제</small></div>
<div><span class="jpf">今朝{けさ}</span><small>오늘 아침</small></div>
<div><span class="jpf">今年{ことし}</span><small>올해</small></div>
<div><span class="jpf">大人{おとな}</span><small>어른</small></div>
<div><span class="jpf">一人{ひとり}</span><small>한 명, 혼자</small></div>
<div><span class="jpf">二人{ふたり}</span><small>두 명</small></div>
<div><span class="jpf">一日{ついたち}</span><small>(달의) 1일</small></div>
<div><span class="jpf">二十日{はつか}</span><small>20일</small></div>
<div><span class="jpf">二十歳{はたち}</span><small>스무 살</small></div>
<div><span class="jpf">時計{とけい}</span><small>시계</small></div>
<div><span class="jpf">眼鏡{めがね}</span><small>안경</small></div>
<div><span class="jpf">上手{じょうず}</span><small>잘함</small></div>
<div><span class="jpf">下手{へた}</span><small>서툶</small></div>
<div><span class="jpf">部屋{へや}</span><small>방</small></div>
<div><span class="jpf">果物{くだもの}</span><small>과일</small></div>
<div><span class="jpf">景色{けしき}</span><small>경치</small></div>
<div><span class="jpf">真面目{まじめ}</span><small>성실함</small></div>
<div><span class="jpf">お土産{みやげ}</span><small>기념품, 선물</small></div>
</div>
<qz>다음을 읽어 보세요: 今日, 明日, 一日 (4월 1일의 1일)||今日 きょう, 明日 あした (격식 있게는 あす), 一日 ついたち. 一日を いちにち로 읽으면 "하루"라는 뜻이 돼요.</qz>

<h2>한자를 오래 기억하는 공부법</h2>
<ol>
<li><b>한자 혼자 말고 단어로</b> — 学 을 "배울 학, ガク"로만 외우면 금방 잊어요. 学校{がっこう}, 大学{だいがく}, 学{まな}ぶ 처럼 단어와 함께 외우면 읽기가 자연스럽게 따라와요. 카드마다 단어를 2~3개씩 넣은 이유예요.</li>
<li><b>한국 한자음부터 떠올리기</b> — 처음 보는 한자어는 먼저 한국어로 읽어 보세요. 図書館 → 도서관 → としょかん. 법칙 덕분에 상당수는 읽기까지 맞힐 수 있어요.</li>
<li><b>하루 10자, 3일 뒤 복습</b> — 새 한자는 하루 10자 정도가 적당해요. 외운 지 1일, 3일, 7일 뒤에 카드 퀴즈로 다시 보면 장기 기억으로 넘어가요.</li>
<li><b>쓰기는 일본식 모양으로</b> — 시험에서는 일본 신자체(学, 国, 気)로 써야 해요. 한국식 정자(學, 國, 氣)는 틀린 답이 될 수 있어요. 자세한 비교는 다음 장에서 볼게요.</li>
<li><b>소리 내어 읽기</b> — 카드의 스피커 버튼으로 듣고 따라 읽으세요. 눈으로만 본 한자는 읽기가 금방 흐려져요.</li>
<li><b>생활 속에서 찾기</b> — 역 이름, 간판, 편의점 상품 이름에서 아는 한자를 찾는 놀이를 해 보세요. 駅{えき}, 出口{でぐち}, 入口{いりぐち}, 東口{ひがしぐち} 같은 글자는 매일 보게 돼요.</li>
</ol>
<div class="box col"><b>일본 학생들도 한자 시험을 봐요</b> — 일본 학교에서는 <b>漢字{かんじ}テスト</b>(한자 쪽지시험)를 자주 보고, <b>漢字検定{かんじけんてい}</b>(줄여서 漢検{かんけん})이라는 한자 능력 시험도 인기예요. 고등학생은 보통 2급을 목표로 해요. 유학생이 漢検 급수를 따면 노력한 증거로 좋은 인상을 줄 수 있어요.</div>

<h2>N5 한자 ${SETS.N5.length}자 카드</h2>
<p>숫자·요일·방향·사람·학교 같은 가장 기본적인 한자예요. 이 정도만 알아도 시간표, 역 안내판, 간단한 공지를 읽을 수 있어요.</p>
${howto}
<div class="kapp" data-set="N5"></div>
`,mount});

BOOK.push({id:'kn4',part:5,no:'K2',title:'N4 한자와 헷갈리는 한자',sub:'일본 신자체와 한국 정자 비교, 모양이 닮은 한자, 소리가 같은 한자, 반대말 짝, N4 한자 '+SETS.N4.length+'자 카드',
goals:['한국에서 배운 정자와 일본 신자체를 연결한다','待·持·特 처럼 닮은 한자를 구별한다','あつい·あう 처럼 소리가 같은 말의 한자를 골라 쓴다','N4 한자 '+SETS.N4.length+'자를 카드로 외운다'],
html:`
<h2>일본 한자는 모양이 조금 달라요 (신자체)</h2>
<p>한국 학교와 한자 교재는 옛날 모양인 <b>정자</b>(번체)를 써요. 일본은 1946년 무렵부터 획을 줄인 <b>신자체</b>(新字体{しんじたい})를 써요. 중국의 간체자와도 또 달라서, 일본 한자는 일본 모양으로 따로 익혀야 해요.</p>
<div class="scroll"><table><tr><th>일본 신자체</th><th>한국 정자</th><th>단어</th></tr>
<tr><td>学</td><td>學</td><td>学校{がっこう} 학교</td></tr>
<tr><td>国</td><td>國</td><td>韓国{かんこく} 한국</td></tr>
<tr><td>気</td><td>氣</td><td>天気{てんき} 날씨</td></tr>
<tr><td>楽</td><td>樂</td><td>音楽{おんがく} 음악</td></tr>
<tr><td>読</td><td>讀</td><td>読書{どくしょ} 독서</td></tr>
<tr><td>来</td><td>來</td><td>来年{らいねん} 내년</td></tr>
<tr><td>会</td><td>會</td><td>会話{かいわ} 회화</td></tr>
<tr><td>発</td><td>發</td><td>発表{はっぴょう} 발표</td></tr>
<tr><td>図</td><td>圖</td><td>図書館{としょかん} 도서관</td></tr>
<tr><td>広</td><td>廣</td><td>広島{ひろしま} 히로시마</td></tr>
<tr><td>売</td><td>賣</td><td>売店{ばいてん} 매점</td></tr>
<tr><td>写</td><td>寫</td><td>写真{しゃしん} 사진</td></tr>
<tr><td>薬</td><td>藥</td><td>薬局{やっきょく} 약국</td></tr>
<tr><td>転</td><td>轉</td><td>自転車{じてんしゃ} 자전거</td></tr>
<tr><td>歩</td><td>步</td><td>散歩{さんぽ} 산책</td></tr>
<tr><td>体</td><td>體</td><td>体育{たいいく} 체육</td></tr>
<tr><td>駅</td><td>驛</td><td>駅前{えきまえ} 역 앞</td></tr>
<tr><td>円</td><td>圓</td><td>百円{ひゃくえん} 100엔</td></tr>
</table></div>
<div class="box warn"><b>시험에서는 반드시 신자체로</b> — 일본 학교 시험에서 學 이나 國 으로 쓰면 틀린 것으로 처리될 수 있어요. 한국에서 정자를 배웠다면 읽기는 유리하지만, 쓰기는 신자체로 다시 연습하세요.</div>

<h2>모양이 닮은 한자</h2>
<p>한자 실력이 늘수록 비슷하게 생긴 한자에서 실수가 나와요. <b>다른 부분</b>과 그 부분의 뜻에 집중해서 구별하세요.</p>
<div class="scroll"><table><tr><th>한자들</th><th>구별 포인트</th></tr>
<tr><td>待 / 持 / 特 / 時</td><td>彳(걷다) 待{ま}つ 기다리다 · 扌(손) 持{も}つ 들다 · 牛(소) 特{とく}に 특히 · 日(해) 時間{じかん} 시간</td></tr>
<tr><td>間 / 問 / 聞 / 開</td><td>門 안에 日 間{あいだ} 사이 · 口 問題{もんだい} 문제 · 耳 聞{き}く 듣다 · 开 開{あ}ける 열다</td></tr>
<tr><td>読 / 続 / 売</td><td>言(말)이 붙으면 読{よ}む 읽다 · 糸(실)이 붙으면 続{つづ}く 이어지다 · 아무것도 없으면 売{う}る 팔다</td></tr>
<tr><td>未 / 末</td><td>윗줄이 짧으면 未(아직 미) 未来{みらい} · 윗줄이 길면 末(끝 말) 週末{しゅうまつ}</td></tr>
<tr><td>土 / 士</td><td>아랫줄이 길면 土(흙) 土曜日{どようび} · 윗줄이 길면 士(선비) 博士{はかせ}</td></tr>
<tr><td>午 / 牛</td><td>위로 안 뚫리면 午 午後{ごご} · 위로 뚫리면 牛 牛乳{ぎゅうにゅう}</td></tr>
<tr><td>休 / 体</td><td>亻+木 休{やす}む 쉬다 · 亻+本 体{からだ} 몸</td></tr>
<tr><td>貸 / 借</td><td>貸{か}す 빌려주다 · 借{か}りる 빌리다. 뜻이 반대라 특히 주의!</td></tr>
<tr><td>右 / 石</td><td>右{みぎ} 오른쪽 · 石{いし} 돌. 첫 획 모양이 달라요</td></tr>
<tr><td>鳥 / 島</td><td>鳥{とり} 새 · 島{しま} 섬 (새가 앉은 산)</td></tr>
</table></div>
<mc a="3" e="'빌려주다'는 貸す(かす), '빌리다'는 借りる(かりる). 貸 아래의 貝(조개, 돈)를 '돈을 내준다'로 기억하세요.">"친구에게 펜을 빌렸다"의 '빌렸다'는?|貸した|持った|借りた|待った</mc>
<mc a="2" e="耳(귀)가 들어간 聞 이 '듣다'. 問 은 口(입)로 '묻다'.">"音楽を＿＿く" (음악을 듣다)에 맞는 한자는?|問|聞|間|開</mc>

<h2>소리가 같은 말, 한자로 구별하기</h2>
<p>일본어는 소리가 같고 한자만 다른 말이 많아요. 히라가나로만 외우면 쓸 때 헷갈리니 <b>뜻과 한자를 짝</b>으로 외우세요.</p>
<div class="scroll"><table><tr><th>소리</th><th>한자와 뜻</th></tr>
<tr><td>あつい</td><td>暑{あつ}い (날씨가) 덥다 · 熱{あつ}い (물건이) 뜨겁다 · 厚{あつ}い 두껍다</td></tr>
<tr><td>あう</td><td>会{あ}う (사람을) 만나다 · 合{あ}う 맞다, 어울리다</td></tr>
<tr><td>はやい</td><td>早{はや}い (시간이) 이르다 · 速{はや}い (속도가) 빠르다</td></tr>
<tr><td>あける</td><td>開{あ}ける (문을) 열다 · 明{あ}ける (날이) 밝다, 새해가 되다</td></tr>
<tr><td>うつす</td><td>写{うつ}す 베끼다, 사진 찍다 · 映{うつ}す (화면·거울에) 비추다</td></tr>
<tr><td>きく</td><td>聞{き}く 듣다, 묻다 · 聴{き}く (주의 깊게) 듣다 · 効{き}く (약이) 듣다</td></tr>
<tr><td>かわ</td><td>川{かわ} 강 · 皮{かわ} 껍질</td></tr>
</table></div>
<x>今日{きょう}は暑{あつ}いから、熱{あつ}いお茶{ちゃ}より冷{つめ}たいお茶{ちゃ}がいい。|오늘은 더우니까 뜨거운 차보다 차가운 차가 좋아.</x>
<x>朝{あさ}早{はや}く起{お}きて、速{はや}く走{はし}る練習{れんしゅう}をした。|아침 일찍 일어나서 빨리 달리는 연습을 했다.</x>
<mc a="1" e="날씨는 暑い, 물건의 온도는 熱い.">"今年の夏は本当に＿＿い" (올여름은 정말 덥다)|暑|熱|厚|圧</mc>

<h2>반대말 짝으로 외우기</h2>
<div class="voc">
<div><span class="jpf">強{つよ}い ↔ 弱{よわ}い</span><small>강하다 ↔ 약하다</small></div>
<div><span class="jpf">長{なが}い ↔ 短{みじか}い</span><small>길다 ↔ 짧다</small></div>
<div><span class="jpf">高{たか}い ↔ 低{ひく}い</span><small>높다 ↔ 낮다</small></div>
<div><span class="jpf">遠{とお}い ↔ 近{ちか}い</span><small>멀다 ↔ 가깝다</small></div>
<div><span class="jpf">明{あか}るい ↔ 暗{くら}い</span><small>밝다 ↔ 어둡다</small></div>
<div><span class="jpf">重{おも}い ↔ 軽{かる}い</span><small>무겁다 ↔ 가볍다</small></div>
<div><span class="jpf">暑{あつ}い ↔ 寒{さむ}い</span><small>덥다 ↔ 춥다</small></div>
<div><span class="jpf">始{はじ}まる ↔ 終{お}わる</span><small>시작되다 ↔ 끝나다</small></div>
<div><span class="jpf">貸{か}す ↔ 借{か}りる</span><small>빌려주다 ↔ 빌리다</small></div>
<div><span class="jpf">売{う}る ↔ 買{か}う</span><small>팔다 ↔ 사다</small></div>
<div><span class="jpf">起{お}きる ↔ 寝{ね}る</span><small>일어나다 ↔ 자다</small></div>
<div><span class="jpf">教{おし}える ↔ 習{なら}う</span><small>가르치다 ↔ 배우다</small></div>
</div>
<qz>반대말을 한자로 써 보세요: ① 強い ↔ ? ② 近い ↔ ? ③ 始まる ↔ ?||① 弱い(よわい) ② 遠い(とおい) ③ 終わる(おわる)</qz>

<h2>N4 한자 ${SETS.N4.length}자 카드</h2>
<p>계절·가족·감정·학교·생활 동사가 많이 들어 있어요. N5 한자와 합치면 약 ${SETS.N5.length+SETS.N4.length}자로, 일본 초등학교 3~4학년 수준의 한자를 읽을 수 있게 돼요. 교과서와 학교 프린트의 기본 단어 대부분이 이 안에 있어요.</p>
${howto}
<div class="kapp" data-set="N4"></div>
`,mount});

BOOK.push({id:'kw',part:5,no:'K3',title:'학교생활 한자어',sub:'시설·사람·수업·과목·시험·행사·생활·진로·문구 '+SETS.W.length+'단어, 한국어와 뜻이 다른 한자어, 학교 공지 읽기',
goals:['학교 공지와 시간표에 나오는 한자어를 읽는다','한국어와 뜻이 다른 한자어에 속지 않는다','시험·성적·행사 관련 단어로 선생님 말을 알아듣는다','학교 한자어 '+SETS.W.length+'개를 카드로 외운다'],
html:`
<h2>입학 첫날부터 쏟아지는 한자어</h2>
<p>일본 고등학교에 가면 첫날부터 <b>プリント</b>(학교 안내문)가 잔뜩 나와요. 時間割{じかんわり}, 提出{ていしゅつ}, 締{し}め切{き}り, 保護者{ほごしゃ}… 이런 단어를 읽을 수 있으면 놓치는 정보가 확 줄어요. 이 장의 단어는 실제 학교생활에서 자주 보는 것만 골랐어요.</p>

<h2>한국어와 같은 한자, 다른 뜻 (주의!)</h2>
<p>한국인에게 한자어는 큰 도움이지만, 가끔 <b>같은 한자인데 뜻이 다른</b> 말이 있어서 함정이 돼요.</p>
<div class="scroll"><table><tr><th>일본어</th><th>일본에서의 뜻</th><th>한국인이 착각하기 쉬운 뜻</th></tr>
<tr><td>勉強{べんきょう}</td><td>공부</td><td>(한국어에 '면강'이라는 말은 거의 안 씀)</td></tr>
<tr><td>工夫{くふう}</td><td>궁리, 아이디어를 짜냄</td><td>공부 ✕</td></tr>
<tr><td>生徒{せいと}</td><td>중·고등학생</td><td>대학생은 学生{がくせい}라고 해요</td></tr>
<tr><td>塾{じゅく}</td><td>학원 (입시·보충)</td><td>学院 이라고 하지 않아요</td></tr>
<tr><td>先生{せんせい}</td><td>선생님 (의사·변호사·작가에게도)</td><td>먼저 태어난 사람 ✕</td></tr>
<tr><td>大丈夫{だいじょうぶ}</td><td>괜찮다</td><td>대장부 ✕</td></tr>
<tr><td>心配{しんぱい}</td><td>걱정</td><td>마음을 나눠 줌 ✕</td></tr>
<tr><td>約束{やくそく}</td><td>약속</td><td>(같은 뜻이라 안심!)</td></tr>
<tr><td>留守{るす}</td><td>집을 비움, 부재중</td><td>유수 ✕</td></tr>
<tr><td>結構{けっこう}</td><td>꽤, 충분함, (거절) 괜찮습니다</td><td>구조 ✕</td></tr>
<tr><td>一生懸命{いっしょうけんめい}</td><td>열심히</td><td>목숨을 건다는 무거운 뜻이 아니라 일상어</td></tr>
<tr><td>文句{もんく}</td><td>불평</td><td>글귀 ✕</td></tr>
</table></div>
<div class="box tip"><b>"공부"는 勉強, "궁리"는 工夫</b> — 한국어 '공부'와 한자가 같은 工夫{くふう}는 "방법을 연구함"이라는 뜻이에요. 先生{せんせい}に「もっと工夫{くふう}して」と言{い}われたら "더 아이디어를 내 봐"라는 말이에요.</div>

<h2>학교 공지 읽기 연습</h2>
<p>실제로 받을 법한 안내문이에요. 후리가나를 끄고 먼저 읽어 본 다음, 켜서 확인해 보세요.</p>
<div class="box note"><b>【お知{し}らせ】期末試験{きまつしけん}について</b></div>
<x>来週{らいしゅう}の月曜日{げつようび}から期末試験{きまつしけん}が始{はじ}まります。|다음 주 월요일부터 기말고사가 시작됩니다.</x>
<x>試験範囲{しけんはんい}は各教科{かくきょうか}の先生{せんせい}に確認{かくにん}してください。|시험 범위는 각 과목 선생님께 확인하세요.</x>
<x>提出物{ていしゅつぶつ}の締{し}め切{き}りは金曜日{きんようび}の放課後{ほうかご}です。|제출물 마감은 금요일 방과 후입니다.</x>
<x>試験期間中{しけんきかんちゅう}は部活動{ぶかつどう}が休{やす}みになります。|시험 기간 중에는 동아리 활동이 쉽니다.</x>
<x>赤点{あかてん}の生徒{せいと}は追試{ついし}と補習{ほしゅう}を受{う}けることになります。|낙제점을 받은 학생은 재시험과 보충 수업을 받게 됩니다.</x>
<x>欠席{けっせき}・遅刻{ちこく}する場合{ばあい}は、朝{あさ}8時{じ}までに学校{がっこう}へ連絡{れんらく}してください。|결석·지각하는 경우에는 아침 8시까지 학교에 연락해 주세요.</x>
<qz>이 공지를 읽고 답하세요. ① 시험 중 동아리는? ② 제출물 마감은 언제? ③ 지각할 것 같으면 어떻게 해야 해요?||① 쉰다 (部活動が休み) ② 금요일 방과 후 ③ 아침 8시까지 학교에 연락한다</qz>

<h2>교무실에서 쓰는 대화</h2>
<div class="talk" data-t="교무실에서 담임 선생님께 과제 제출하기">
<tk s="나">失礼{しつれい}します。2年{ねん}3組{くみ}のキムです。田中先生{たなかせんせい}はいらっしゃいますか。|실례합니다. 2학년 3반 김입니다. 다나카 선생님 계신가요?</tk>
<tk s="선생님">はい、どうしたの？|네, 무슨 일이니?</tk>
<tk s="나">昨日{きのう}休{やす}んだので、数学{すうがく}の課題{かだい}を提出{ていしゅつ}しに来{き}ました。|어제 결석해서 수학 과제를 제출하러 왔습니다.</tk>
<tk s="선생님">ありがとう。体調{たいちょう}はもう大丈夫{だいじょうぶ}？|고마워. 몸은 이제 괜찮니?</tk>
<tk s="나">はい、大丈夫{だいじょうぶ}です。あの、来週{らいしゅう}の小{しょう}テストの範囲{はんい}を教{おし}えていただけますか。|네, 괜찮습니다. 저, 다음 주 쪽지시험 범위를 알려 주실 수 있나요?</tk>
<tk s="선생님">教科書{きょうかしょ}の30ページから45ページまでだよ。|교과서 30쪽부터 45쪽까지야.</tk>
<tk s="나">分{わ}かりました。ありがとうございます。失礼{しつれい}しました。|알겠습니다. 감사합니다. 실례했습니다.</tk>
</div>
<div class="box tip"><b>교무실 매너</b> — 들어갈 때 「失礼{しつれい}します」, 나올 때 「失礼{しつれい}しました」. 학년·반·이름을 먼저 말하고, 찾는 선생님 이름을 말해요. 일본 학교에서 정말 많이 쓰는 표현이니 통째로 외워 두세요.</div>

<h2>확인 문제</h2>
<mc a="2" e="期末試験(きまつしけん)은 학기 말 시험. 중간고사는 中間試験.">"기말고사"는?|中間試験|期末試験|模試|追試</mc>
<mc a="4" e="昇降口(しょうこうぐち)는 신발을 갈아 신는 학생 현관. 下駄箱는 신발장 자체.">학교에 들어가서 실내화로 갈아 신는 '학생 현관'은?|校門|廊下|屋上|昇降口</mc>
<mc a="1" e="顧問(こもん)은 동아리를 맡은 지도 교사. 担任은 담임.">동아리 지도 선생님은?|顧問|担任|教頭|先輩</mc>
<mc a="3" e="工夫(くふう)는 궁리. '공부'는 勉強(べんきょう).">"毎日3時間＿＿＿しています" (매일 3시간 공부하고 있어요)|工夫|研究|勉強|練習</mc>
<mc a="2" e="早退(そうたい)는 조퇴. 遅刻는 지각, 欠席는 결석.">수업 도중에 일찍 집에 가는 것은?|遅刻|早退|欠席|下校</mc>
<qz>다음 단어를 읽고 뜻을 말해 보세요: 時間割, 放課後, 上履き, 赤点, 修学旅行||時間割 じかんわり 시간표 / 放課後 ほうかご 방과 후 / 上履き うわばき 실내화 / 赤点 あかてん 낙제점 / 修学旅行 しゅうがくりょこう 수학여행</qz>

<h2>학교 한자어 ${SETS.W.length}개 카드</h2>
<p>아래 분류 버튼으로 주제별로 골라 볼 수 있어요. 입학 전에는 <b>학교 시설·사람·생활·규칙</b>부터, 입학 후 첫 시험 전에는 <b>시험·성적</b>을 먼저 외우는 것을 추천해요.</p>
${howto}
<div class="kapp" data-set="W"></div>
`,mount});
window.KAPP={SETS,mount,howto};
})();
