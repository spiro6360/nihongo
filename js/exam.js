/* 단계(레벨) 구성과 단계 시험 엔진
   - 단계 시험을 통과해야 다음 단계의 장이 열린다.
   - 통과 기준: 전체 80% 이상 + 모든 영역 70% 이상.
   - 문제는 문제은행(exambank.js) + 각 장의 연습 문제 + 한자·단어 데이터에서 자동 출제. 칠 때마다 새로 섞인다. */
(function(){
const K=window.KDATA||{},EB=window.EXAMBANK||{},BOOK=window.BOOK;
const PASS_T=.8,PASS_S=.7;

const STAGES=[
 {id:'S0',name:'입문',lv:'가나·기초 개념',desc:'히라가나·가타카나와 발음, 일본어 문장의 뼈대(어순·조사·품사·활용·말투), 첫 인사·교실 표현과 기초 단어까지. N5 문법을 시작할 준비를 하는 단계.',
  chapters:['start','kana','basic','first'],
  sec:[{k:'h',name:'히라가나',n:10,src:[['kana','h'],['kana','h'],['kanaword']]},
       {k:'k',name:'가타카나',n:10,src:[['kana','k'],['kataword'],['kataword']]},
       {k:'p',name:'발음·표기',n:10,src:[['bank','p'],['ch',['kana']]]},
       {k:'b',name:'기초 개념·첫 표현',n:10,src:[['ch',['basic']],['ch',['first']]]}]},
 {id:'S1',name:'N5',lv:'기초 문법',desc:'명사·형용사·동사 문장, 조사, て형, 보통형, 활용 트레이닝. 일본어 뼈대를 세우는 단계.',
  chapters:['c1','c2','c3','c4','c5','c6','c7','drl1','lsn5','rdn5','vqn5','gqn5','kqn5','kn5'],
  sec:[{k:'g',name:'문법',n:15,src:[['bank','g'],['gq','N5:fk,so'],['ch',['c1','c2','c3','c4','c5','c6','c7']],['conj','n5'],['gq','N5:fk,so'],['tx','S1:g']]},
       {k:'v',name:'한자·어휘',n:13,src:[['kr','N5'],['kq','N5:yo,hy'],['km','N5'],['em','N5'],['kq','N5:yo,hy'],['tx','S1:v']]},
       {k:'j',name:'JLPT 형식',n:10,src:[['bank','jc'],['sort'],['vq','N5'],['bank','jp'],['hyoki','N5'],['vq','N5']]},
       {k:'r',name:'독해·회화',n:8,src:[['bank','r'],['rq','N5'],['cv','N5']]},
       {k:'l',name:'듣기',n:6,src:[['lq','N5'],['lq','N5'],['ls','N5']]}],
  jm:{lv:'N5',sec:[['漢字読み 한자 읽기',6,[['kr','N5']]],['表記 표기',5,[['hyoki','N5']]],['文脈規定 문맥 규정',5,[['bank','jc']]],['言い換え類義 바꿔 말하기',4,[['bank','jp']]],['文法形式の判断 문법 형식',8,[['bank','g'],['conj','n5'],['ch',['c1','c2','c3','c4','c5','c6','c7']]]],['文の組み立て ★배열',4,[['sort']]],['読解 독해',3,[['bank','r']]]]}},
 {id:'S2',name:'N4',lv:'중급 문법',desc:'가능·조건·수수·수동·사역·경어·추측, 보조동사, 활용 트레이닝. 교실과 홈스테이 생활의 문법.',
  chapters:['c8','c9','c10','c11','c12','c13','n4x','drl2','lsn4','rdn4','vqn4','gqn4','kqn4','kn4'],
  sec:[{k:'g',name:'문법',n:15,src:[['bank','g'],['gq','N4:fk,so'],['ch',['c8','c9','c10','c11','c12','c13','n4x']],['conj','n4'],['gq','N4:fk,so'],['tx','S2:g']]},
       {k:'v',name:'한자·어휘',n:13,src:[['kr','N4'],['kq','N4:yo,hy'],['km','N4'],['em','N4'],['kq','N4:yo,hy'],['tx','S2:v']]},
       {k:'j',name:'JLPT 형식',n:10,src:[['bank','jc'],['sort'],['vq','N4'],['bank','jp'],['bank','ju'],['hyoki','N4'],['vq','N4']]},
       {k:'r',name:'독해·회화',n:8,src:[['bank','r'],['rq','N4'],['cv','N4']]},
       {k:'l',name:'듣기',n:6,src:[['lq','N4'],['lq','N4'],['ls','N4']]}],
  jm:{lv:'N4',sec:[['漢字読み 한자 읽기',6,[['kr','N4']]],['表記 표기',5,[['hyoki','N4']]],['文脈規定 문맥 규정',5,[['bank','jc']]],['言い換え類義 바꿔 말하기',4,[['bank','jp']]],['用法 용법',3,[['bank','ju']]],['文法形式の判断 문법 형식',8,[['bank','g'],['conj','n4'],['ch',['c8','c9','c10','c11','c12','c13','n4x']]]],['文の組み立て ★배열',4,[['sort']]],['読解 독해',3,[['bank','r']]]]}},
 {id:'S3',name:'학교·생활',lv:'진짜 일본어',desc:'친구 말투·맞장구·신조어, 학교생활과 수업, 예절·문화·생활, 의성어·외래어, 자주 틀리는 표현.',
  chapters:['c14','c15','c16','c17','c18','c19','c20','c21','c22','kt','kt2','kv','c23','c24','kw','e1','e2'],
  sec:[{k:'c',name:'회화·말투',n:15,src:[['bank','c'],['cv','all'],['ch',['c14','c15','c16','c22','kt','kt2','kv']],['cv','all'],['tx','S3:c']]},
       {k:'s',name:'학교·문화·생활',n:13,src:[['bank','s'],['ch',['c17','c18','c19','c20','c21','c23']],['tx','S3:s']]},
       {k:'v',name:'학교 한자어',n:8,src:[['wm','W'],['wr','W'],['wk','W']]},
       {k:'m',name:'틀리기 쉬운 표현',n:9,src:[['bank','m'],['ch',['c24','e1','e2']],['tx','S3:m']]}]},
 {id:'S4',name:'N3',lv:'N3 완성',desc:'목적·변화·시점·판단·가정 표현, N3 한자 342자와 핵심 어휘.',
  chapters:['n3a','n3b','n3c','lsn3','rdn3','vqn3','gqn3','kqn3','kn3','voc'],
  sec:[{k:'g',name:'문법',n:15,src:[['bank','g'],['gq','N3:fk,so'],['ch',['n3a','n3b','n3c']],['gq','N3:fk,so'],['tx','S4:g']]},
       {k:'k',name:'한자',n:11,src:[['kr','N3'],['kq','N3'],['km','N3'],['kq','N3'],['tx','S4:k']]},
       {k:'v',name:'어휘',n:8,src:[['wm','V3'],['wr','V3'],['wk','V3']]},
       {k:'j',name:'JLPT 형식',n:10,src:[['bank','jc'],['sort'],['vq','N3'],['bank','jp'],['bank','ju'],['hyoki','N3'],['vq','N3']]},
       {k:'r',name:'독해',n:9,src:[['bank','r'],['rq','N3'],['tx','S4:r']]},
       {k:'l',name:'청해',n:6,src:[['lq','N3']]}],
  jm:{lv:'N3',sec:[['漢字読み 한자 읽기',6,[['kr','N3']]],['表記 표기',5,[['hyoki','N3']]],['文脈規定 문맥 규정',6,[['bank','jc'],['wk','V3']]],['言い換え類義 바꿔 말하기',4,[['bank','jp']]],['用法 용법',3,[['bank','ju']]],['文法形式の判断 문법 형식',8,[['bank','g'],['ch',['n3a','n3b','n3c']]]],['文の組み立て ★배열',4,[['sort']]],['読解 독해',4,[['bank','r']]]]}},
 {id:'S5',name:'N2',lv:'N2 글말',desc:'뉴스·교과서·소논문의 문법, N2 한자와 어휘. 대학 진학을 준비하는 단계.',
  chapters:['n2a','n2b','n2c','lsn2','rdn2','vqn2','gqn2','kqn2','kn2'],
  sec:[{k:'g',name:'문법',n:15,src:[['bank','g'],['gq','N2:fk,so'],['ch',['n2a','n2b','n2c']],['gq','N2:fk,so'],['tx','S5:g']]},
       {k:'k',name:'한자',n:11,src:[['kr','N2'],['kq','N2'],['km','N2'],['kq','N2'],['tx','S5:k']]},
       {k:'v',name:'어휘',n:8,src:[['wm','V2'],['wr','V2'],['wk','V2']]},
       {k:'j',name:'JLPT 형식',n:10,src:[['bank','jc'],['sort'],['vq','N2'],['bank','jp'],['bank','ju'],['hyoki','N2'],['vq','N2']]},
       {k:'r',name:'독해',n:9,src:[['bank','r'],['rq','N2'],['tx','S5:r']]},
       {k:'l',name:'청해',n:6,src:[['lq','N2']]}],
  jm:{lv:'N2',sec:[['漢字読み 한자 읽기',5,[['kr','N2']]],['表記 표기',5,[['hyoki','N2']]],['文脈規定 문맥 규정',6,[['bank','jc'],['wk','V2']]],['言い換え類義 바꿔 말하기',4,[['bank','jp']]],['用法 용법',4,[['bank','ju']]],['文法形式の判断 문법 형식',8,[['bank','g'],['ch',['n2a','n2b','n2c']]]],['文の組み立て ★배열',4,[['sort']]],['読解 독해',4,[['bank','r']]]]}},
 {id:'S6',name:'N1',lv:'최상급',desc:'문어체·논설 표현, 관용구·속담, N1 한자 430자와 어휘 205개.',
  chapters:['n1','n1b','lsn1','rdn1','vqn1','gqn1','kqn1','idm','kn1','voc1'],
  sec:[{k:'g',name:'문법',n:13,src:[['bank','g'],['gq','N1:fk,so'],['ch',['n1','n1b']],['gq','N1:fk,so'],['tx','S6:g']]},
       {k:'i',name:'관용구·속담',n:7,src:[['bank','i'],['ch',['idm']],['tx','S6:i']]},
       {k:'k',name:'한자',n:11,src:[['kr','N1'],['kq','N1'],['km','N1'],['kq','N1'],['tx','S6:k']]},
       {k:'v',name:'어휘',n:8,src:[['wm','V1'],['wr','V1'],['wk','V1']]},
       {k:'j',name:'JLPT 형식',n:10,src:[['bank','jc'],['sort'],['vq','N1'],['bank','jp'],['bank','ju'],['vq','N1']]},
       {k:'r',name:'독해',n:9,src:[['rq','N1'],['tx','S6:r']]},
       {k:'l',name:'청해',n:6,src:[['lq','N1']]}],
  jm:{lv:'N1',sec:[['漢字読み 한자 읽기',6,[['kr','N1']]],['文脈規定 문맥 규정',6,[['bank','jc'],['wk','V1']]],['言い換え類義 바꿔 말하기',5,[['bank','jp']]],['用法 용법',4,[['bank','ju']]],['文法形式の判断 문법 형식',8,[['bank','g'],['ch',['n1','n1b']]]],['文の組み立て ★배열',4,[['sort']]],['関用句 관용구',3,[['bank','i']]]]}},
 {id:'S7',name:'실전·교과',lv:'졸업',desc:'긴 독해와 청해, 고문·한문, 교과 용어. 마지막 졸업 시험으로 모든 단계를 마무리.',
  chapters:['rd','ls','kb','subj','e4'],
  sec:[{k:'r',name:'독해',n:11,src:[['bank','r'],['rq','N2'],['rq','N1'],['tx','S7:r']]},
       {k:'k',name:'고문·한문',n:8,src:[['bank','k'],['ch',['kb']]]},
       {k:'s',name:'교과 용어',n:11,src:[['wm','S'],['wk','S'],['tx','S7:s']]},
       {k:'l',name:'청해',n:6,src:[['lq','N2'],['lq','N1']]},
       {k:'x',name:'종합 복습',n:12,src:[['mix','S1'],['mix','S2'],['mix','S4'],['mix','S5'],['mix','S6'],['kr','N3'],['kq','N2'],['wm','V2'],['kq','N1:yo']]}]}
];
/* JLPT 형식 모의 연습의 어휘 영역: vocab.js 문제 은행을 같은 유형에 섞기 */
STAGES.forEach(s=>{if(!s.jm)return;const lv=s.jm.lv;s.jm.sec.forEach(x=>{const t=/^文脈規定/.test(x[0])?'jc':/^言い換え/.test(x[0])?'jp':/^用法/.test(x[0])?'ju':null;if(t){x[2]=x[2].concat([['vq',lv+':'+t]]);x[1]+=1}})});
/* JLPT 형식 모의 연습의 한자 영역: kanjiq.js 문제 은행 + N2 語形成 영역 추가 */
STAGES.forEach(s=>{if(!s.jm)return;const lv=s.jm.lv;let at=-1;s.jm.sec.forEach((x,i)=>{
  if(/^漢字読み/.test(x[0])){x[2]=x[2].concat([['kq',lv+':yo'],['kq',lv+':yo']]);x[1]+=2}
  if(/^表記/.test(x[0])){x[2]=x[2].concat([['kq',lv+':hy'],['kq',lv+':hy']]);x[1]+=2;at=i}});
  if(lv==='N2'&&at>=0)s.jm.sec.splice(at+1,0,['語形成 단어 만들기',3,[['kq','N2:gk']]])});
/* JLPT 형식 모의 연습의 문법 영역: grammar.js 문제 은행 + 文章の文法(글의 문법) 영역 추가 */
STAGES.forEach(s=>{if(!s.jm)return;const lv=s.jm.lv;let at=-1;s.jm.sec.forEach((x,i)=>{
  if(/^文法形式/.test(x[0])){x[2]=x[2].concat([['gq',lv+':fk'],['gq',lv+':fk']]);x[1]+=2}
  if(/^文の組み立て/.test(x[0])){x[2]=x[2].concat([['gq',lv+':so']]);x[1]+=1;at=i}});
  if(at>=0)s.jm.sec.splice(at+1,0,['文章の文法 글의 문법',lv==='N5'||lv==='N4'?4:5,[['gq',lv+':bn']]])});
/* JLPT 형식 모의 연습의 독해 영역 (reading.js 지문 은행, 지문 하나에 문제가 여러 개) */
const RJM={N5:[['tan,chu','内容理解 내용 이해',5],['jo','情報検索 정보 검색',1]],
  N3:[['tan','内容理解(短文) 단문',3],['chu','内容理解(中文) 중문',4],['cho','内容理解(長文) 장문',3],['jo','情報検索 정보 검색',2]],
  N2:[['tan','内容理解(短文) 단문',3],['chu','内容理解(中文) 중문',4],['tg','統合理解 통합 이해',2],['sh','主張理解(長文) 주장 이해',3],['jo','情報検索 정보 검색',2]],
  N1:[['tan','内容理解(短文) 단문',3],['chu','内容理解(中文) 중문',4],['cho','内容理解(長文) 장문',3],['tg','統合理解 통합 이해',2],['sh','主張理解(長文) 주장 이해',3],['jo','情報検索 정보 검색',2]]};RJM.N4=RJM.N5;
STAGES.forEach(s=>{if(s.jm&&RJM[s.jm.lv]){s.jm.sec=s.jm.sec.filter(x=>!/^読解/.test(x[0]));RJM[s.jm.lv].forEach(([t,name,n])=>s.jm.sec.push(['読解 '+name,n,[['rq',s.jm.lv+':'+t]]]))}});
/* JLPT 형식 모의 연습의 청해 영역 (listen.js 문제 은행) */
const LJM={N5:[['kd','課題理解 과제 이해',6],['pt','ポイント理解 포인트 이해',6],['hh','発話表現 발화 표현',4],['sk','即時応答 즉시 응답',6]],
 N3:[['kd','課題理解 과제 이해',5],['pt','ポイント理解 포인트 이해',5],['gy','概要理解 개요 이해',3],['hh','発話表現 발화 표현',3],['sk','即時応答 즉시 응답',7]],
 N2:[['kd','課題理解 과제 이해',4],['pt','ポイント理解 포인트 이해',5],['gy','概要理解 개요 이해',4],['sk','即時応答 즉시 응답',9],['tg','統合理解 통합 이해',2]]};
LJM.N4=LJM.N5;LJM.N1=LJM.N2;
STAGES.forEach(s=>{if(s.jm&&LJM[s.jm.lv])LJM[s.jm.lv].forEach(([t,name,n])=>s.jm.sec.push(['聴解 '+name,n,[['lq',s.jm.lv+':'+t]]]))});
const FREE={id:'REF',name:'자료실',lv:'언제나 열람',desc:'활용표·복습 계획, 혼자 공부하는 법, JLPT 문제 유형 공략, 여러 일본어 시험 맛보기, 레벨 판정 테스트는 단계와 상관없이 언제든 볼 수 있어요.',chapters:['appx','e3','jlpt','tx','lv'],free:true};

/* ---------- 저장 ---------- */
const st={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const passMap=()=>st.get('nh-pass',{});
const passed=id=>!!(passMap()[id]&&passMap()[id].passed);
function unlockedIndex(){let i=0;while(i<STAGES.length-1&&passed(STAGES[i].id))i++;return i}
const isUnlocked=i=>i<=unlockedIndex();
function stageOf(chId){for(let i=0;i<STAGES.length;i++)if(STAGES[i].chapters.includes(chId))return i;return -1}
function chapterOpen(chId){const i=stageOf(chId);return i<0||isUnlocked(i)}

/* ---------- 도구 ---------- */
const rnd=n=>Math.floor(Math.random()*n);
const pick=a=>a[rnd(a.length)];
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lines=s=>(s||'').split('\n').map(x=>x.trim()).filter(Boolean);
const hasKanji=s=>/[㐀-鿿々]/.test(s);
const J=s=>`<span class="jpf eqj">${esc(s)}</span>`;

/* ---------- 데이터 파싱 (한 번만) ---------- */
const cache={};
function kanjiSet(k){if(cache['k'+k])return cache['k'+k];const out=lines(K[k]).map(l=>{const p=l.split('|');return{c:p[0],ko:p[1],on:p[2],kun:p[3],ex:(p[4]||'').split(',').map(e=>{const [w,r,m]=e.split(':');return{w,r,m}}).filter(e=>e.w&&e.r&&e.m)}});return cache['k'+k]=out}
function exList(k){if(cache['e'+k])return cache['e'+k];const out=[];for(const x of kanjiSet(k))for(const e of x.ex)if(e.w!==e.r&&!out.some(o=>o.w===e.w))out.push(e);return cache['e'+k]=out}
function wordSet(k){if(cache['w'+k])return cache['w'+k];const out=lines(K[k]).map(l=>{const [w,r,m,c]=l.split('|');return{w,r,m,c}}).filter(x=>x.w&&x.m);return cache['w'+k]=out}
function chMC(ids){const key='c'+ids.join();if(cache[key])return cache[key];const out=[];
  for(const id of ids){const c=BOOK.find(b=>b.id===id);if(!c)continue;
    for(const m of c.html.matchAll(/<mc a="(\d+)"(?: e="([^"]*)")?>([\s\S]*?)<\/mc>/g)){
      const parts=m[3].split('|'),q=parts.shift(),a=+m[1]-1;
      if(parts.length<3||a<0||a>=parts.length)continue;
      if(/위 |위의|지문|대화|들은|음성|본문|이 글|다음 글/.test(q))continue;
      out.push({q,opts:parts,a,exp:m[2]||'',ch:id,key:'c:'+id+':'+q});
    }}
  return cache[key]=out}
function bankQ(stage,k){const key='b'+stage+k;if(cache[key])return cache[key];
  const out=lines((EB[stage]||{})[k]).map(l=>{const p=l.split('|');if(p.length<7)return null;return{q:p[0],opts:[p[1],p[2],p[3],p[4]],a:0,exp:p[5],ch:p[6],key:'b:'+p[0]}}).filter(Boolean);
  return cache[key]=out}

/* ---------- 가나 ---------- */
const HB='あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん';
const RB='a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa wo n'.split(' ');
const HD='がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ';
const RD='ga gi gu ge go za ji zu ze zo da ji zu de do ba bi bu be bo pa pi pu pe po'.split(' ');
const KM={};[...HB].forEach((c,i)=>KM[c]=RB[i]);[...HD].forEach((c,i)=>KM[c]=RD[i]);
const YB={'き':'ky','ぎ':'gy','し':'sh','じ':'j','ち':'ch','に':'ny','ひ':'hy','び':'by','ぴ':'py','み':'my','り':'ry'};
for(const [c,p] of Object.entries(YB))for(const [s,v] of [['ゃ','a'],['ゅ','u'],['ょ','o']])KM[c+s]=p+v;
const toHira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const toKata=s=>s.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+0x60));
function romaji(word){const s=toHira(word);let out='',dbl=false;
  for(let i=0;i<s.length;i++){
    const two=s.slice(i,i+2);let r;
    if(KM[two]&&/[ゃゅょ]/.test(s[i+1])){r=KM[two];i++}
    else if(s[i]==='っ'){dbl=true;continue}
    else if(s[i]==='ー'){out+='-';continue}
    else r=KM[s[i]];
    if(r===undefined)return null;
    if(dbl){out+=r.startsWith('ch')?'t':r[0];dbl=false}
    out+=r}
  return dbl?null:out}
const CONF=[['ぬ','め'],['ね','れ','わ'],['る','ろ'],['は','ほ','け'],['さ','き','ち'],['い','り'],['こ','に','た'],['あ','お','め'],['う','つ','ら'],['し','つ','く'],['ま','も','ほ'],['そ','る'],['の','め'],['ぬ','ね'],['ゆ','よ'],['へ','く'],['む','す'],['え','ん'],['な','た'],['ふ','ぶ','ぷ'],['ひ','び','ぴ'],['か','が'],['き','ぎ'],['さ','ざ'],['た','だ'],['て','で'],['と','ど'],['し','じ'],['ち','じ'],['つ','ず']];
const CONFK=[['シ','ツ'],['ソ','ン'],['ク','ケ','タ'],['ウ','ワ','フ'],['コ','ユ','ロ'],['チ','テ'],['ヌ','ス','メ'],['マ','ア'],['ナ','メ'],['ル','レ'],['ト','ヒ'],['ノ','メ','ソ'],['キ','チ'],['セ','サ'],['オ','ホ'],['ヲ','ラ'],['ヤ','セ']];
function confOf(c,list){const g=list.filter(x=>x.includes(c)).flat().filter(x=>x!==c);return [...new Set(g)]}
const DK={'か':'が','き':'ぎ','く':'ぐ','け':'げ','こ':'ご','さ':'ざ','し':'じ','す':'ず','せ':'ぜ','そ':'ぞ','た':'だ','て':'で','と':'ど','は':'ば','ひ':'び','ふ':'ぶ','へ':'べ','ほ':'ぼ'};
Object.entries({...DK}).forEach(([a,b])=>DK[b]=a);
/* 비슷하게 틀린 읽기 만들기 (장음·촉음·탁음·닮은 글자) */
function variants(r){const v=new Set(),s=[...r];
  const idx=s.map((c,i)=>i);
  if(r.includes('っ'))v.add(r.replace('っ',''));
  else for(const i of idx)if(i>0&&/[かきくけこさしすせそたちつてとぱぴぷぺぽ]/.test(s[i])){v.add(s.slice(0,i).join('')+'っ'+s.slice(i).join(''));break}
  if(/[おこそとのほもよろごぞどぼぽょ]う/.test(r))v.add(r.replace(/([おこそとのほもよろごぞどぼぽょ])う/,'$1'));
  else{const m=r.match(/[こそとのほもよろごぞどぼぽょ](?!う)/);if(m)v.add(r.slice(0,m.index+1)+'う'+r.slice(m.index+1))}
  if(/[えけせてねへめれげぜでべぺ]い/.test(r))v.add(r.replace(/([えけせてねへめれげぜでべぺ])い/,'$1'));
  if(/[ゃゅょ]/.test(r))v.add(r.replace(/([きしちにひみりぎじびぴ])([ゃゅょ])/,(a,b,c)=>b+({'ゃ':'や','ゅ':'ゆ','ょ':'よ'}[c])));
  for(const i of shuffle(idx)){if(DK[s[i]]){v.add(s.slice(0,i).join('')+DK[s[i]]+s.slice(i+1).join(''));break}}
  if(r.endsWith('ん'))v.add(r.slice(0,-1));else if(r.length<=4)v.add(r+'ん');
  v.delete(r);return shuffle([...v])}

/* 오답 보기 채우기 */
function fill(correct,cands,n,near){const out=[];const seen=new Set([correct]);
  for(const x of near||[]){if(out.length>=Math.min(2,n))break;if(!seen.has(x)){seen.add(x);out.push(x)}}
  for(const x of shuffle(cands)){if(out.length>=n)break;if(x&&!seen.has(x)){seen.add(x);out.push(x)}}
  return out}
function likeLen(list,len,get){const a=list.filter(x=>Math.abs(get(x).length-len)<=1);return a.length>=6?a:list}

/* ---------- 문제 만들기 ---------- */
const KATA=`テスト|시험,ノート|공책,ペン|펜,コンビニ|편의점,スマホ|스마트폰,パン|빵,ジュース|주스,コーヒー|커피,テレビ|텔레비전,カメラ|카메라,バス|버스,タクシー|택시,ホテル|호텔,レストラン|레스토랑,アイス|아이스크림,ケーキ|케이크,ゲーム|게임,サッカー|축구,テニス|테니스,ピアノ|피아노,メール|메일,パソコン|컴퓨터,エアコン|에어컨,トイレ|화장실,シャワー|샤워,アルバイト|아르바이트,クラス|반(학급),チャイム|종소리,プリント|프린트물,ドア|문,ベッド|침대,シャツ|셔츠,スカート|치마,ズボン|바지,ハンバーガー|햄버거,チーズ|치즈,バナナ|바나나,トマト|토마토,メロン|멜론,カレー|카레,ラーメン|라멘,チョコレート|초콜릿,ボールペン|볼펜,エレベーター|엘리베이터,デパート|백화점,スーパー|슈퍼마켓,マンション|아파트,アニメ|애니메이션,ニュース|뉴스`.split(',').map(x=>{const [w,m]=x.split('|');return{w,m}});
function hiraWords(){if(cache.hw)return cache.hw;const out=[];for(const k of ['N5','N4'])for(const e of exList(k))if(/^[ぁ-ゖ]+$/.test(e.r)&&e.r.length>=2&&e.r.length<=6&&romaji(e.r)&&!out.includes(e.r))out.push(e.r);return cache.hw=out}

const MAKE={
 kana(arg){const kata=arg==='k';
   const pool=Object.keys(KM).filter(c=>c!=='ぢ'&&c!=='づ'&&c!=='を');
   const c=pick(pool),show=kata?toKata(c):c,ans=KM[c];
   const near=(c.length===1?confOf(show,kata?CONFK:CONF):[]).map(x=>KM[toHira(x)]).filter(Boolean);
   if(c.length>1){const b=c[0],sm=c[1];for(const o of ['ゃ','ゅ','ょ'])if(o!==sm)near.push(KM[b+o]);near.push(KM[b]+({'ゃ':'ya','ゅ':'yu','ょ':'yo'}[sm]))}
   const opts=fill(ans,Object.values(KM),3,near.filter(x=>x&&x!==ans));
   return{q:`${kata?'가타카나':'히라가나'} ${J(show)} 의 소리는?`,opts:[ans,...opts],a:0,exp:`${show} = ${ans}`,ch:'kana',key:'kana:'+show}},
 kanaword(){const w=pick(hiraWords()),ans=romaji(w);
   const near=variants(w).map(romaji).filter(Boolean);
   const opts=fill(ans,hiraWords().map(romaji),3,near);
   return{q:`${J(w)} 를 바르게 읽은 것은?`,opts:[ans,...opts],a:0,exp:`${w} = ${ans}. 장음·촉음·탁음을 한 글자씩 확인하세요.`,ch:'kana',key:'hw:'+w}},
 kataword(){const all=KATA.concat(['V3','V2'].flatMap(k=>wordSet(k).filter(x=>/^[ァ-ヶー]+$/.test(x.w))));
   const x=pick(all);
   if(Math.random()<.5){const ans=romaji(x.w);if(ans){const near=variants(toHira(x.w)).map(romaji).filter(Boolean);
     return{q:`${J(x.w)} 를 바르게 읽은 것은?`,opts:[ans,...fill(ans,all.map(y=>romaji(y.w)).filter(Boolean),3,near)],a:0,exp:`${x.w} = ${ans} (${x.m})`,ch:'e2',key:'kw:'+x.w}}}
   return{q:`${J(x.w)} 의 뜻은?`,opts:[x.m,...fill(x.m,all.map(y=>y.m),3)],a:0,exp:`${x.w} = ${x.m}`,ch:'e2',key:'km:'+x.w}},
 kr(set){const ex=pick(exList(set)),ch=chOfSet(set);
   const near=variants(ex.r);const cands=likeLen(exList(set),ex.r.length,e=>e.r).map(e=>e.r);
   return{q:`${J(ex.w)} 의 읽기는?`,opts:[ex.r,...fill(ex.r,cands,3,near)],a:0,exp:`${ex.w}（${ex.r}）: ${ex.m}`,ch,key:'kr:'+ex.w}},
 km(set){const L=kanjiSet(set),x=pick(L),ch=chOfSet(set);
   if(Math.random()<.5)return{q:`한자 ${J(x.c)} 의 한국 음훈은?`,opts:[x.ko,...fill(x.ko,L.map(y=>y.ko),3)],a:0,exp:`${x.c} = ${x.ko} / 음독 ${x.on} / 훈독 ${x.kun}`,ch,key:'km:'+x.c};
   return{q:`"${esc(x.ko)}"에 해당하는 한자는?`,opts:[x.c,...fill(x.c,L.map(y=>y.c),3)].map(J),a:0,exp:`${x.ko} = ${x.c} (${x.on})`,ch,key:'kk:'+x.c}},
 em(set){const ex=pick(exList(set)),ch=chOfSet(set);
   return{q:`${J(ex.w)} 의 뜻은?`,opts:[ex.m,...fill(ex.m,exList(set).map(e=>e.m),3)],a:0,exp:`${ex.w}（${ex.r}）: ${ex.m}`,ch,key:'em:'+ex.w}},
 wm(set){const L=wordSet(set),x=pick(L),same=L.filter(y=>y.c===x.c),ch=chOfSet(set);
   const shown=hasKanji(x.w)?`<ruby class="eqj">${esc(x.w)}<rt>${esc(x.r)}</rt></ruby>`:J(x.w);
   return{q:`${shown} 의 뜻은?`,opts:[x.m,...fill(x.m,(same.length>=6?same:L).map(y=>y.m),3)],a:0,exp:`${x.w}（${x.r}）: ${x.m}`,ch,key:'wm:'+x.w}},
 wr(set){const L=wordSet(set).filter(x=>hasKanji(x.w));if(!L.length)return MAKE.wm(set);const x=pick(L),ch=chOfSet(set);
   const cands=likeLen(L,x.r.length,y=>y.r).map(y=>y.r);
   return{q:`${J(x.w)} 의 읽기는?`,opts:[x.r,...fill(x.r,cands,3,variants(x.r))],a:0,exp:`${x.w}（${x.r}）: ${x.m}`,ch,key:'wr:'+x.w}},
 wk(set){const L=wordSet(set),x=pick(L),same=L.filter(y=>y.c===x.c),ch=chOfSet(set);
   return{q:`"${esc(x.m)}"를 일본어로 하면?`,opts:[x.w,...fill(x.w,(same.length>=6?same:L).map(y=>y.w),3)].map(J),a:0,exp:`${x.m} = ${x.w}（${x.r}）`,ch,key:'wk:'+x.w}},
 ls(set){const ex=pick(exList(set)),ch=chOfSet(set);
   return{q:`음성을 듣고 뜻을 고르세요. <button class="say big" data-say="${esc(ex.r)}" type="button">${SPK}듣기</button>`,opts:[ex.m,...fill(ex.m,exList(set).map(e=>e.m),3)],a:0,exp:`들린 말: ${ex.w}（${ex.r}）: ${ex.m}`,ch,key:'ls:'+ex.w,say:ex.r}},
 mix(stage){const s=STAGES.find(x=>x.id===stage);const pool=[];for(const sec of s.sec)for(const [t,arg] of sec.src){if(t==='bank')pool.push(...bankQ(stage,arg));if(t==='ch')pool.push(...chMC(arg))}
   return pool.length?Object.assign({},pick(pool)):null}
};
const SPK='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/></svg>';
function chOfSet(set){return{N5:'kn5',N4:'kn4',N3:'kn3',N2:'kn2',N1:'kn1',W:'kw',V3:'voc',V2:'voc',V1:'voc1',S:'subj'}[set]||''}
function hasJaVoice(){try{return speechSynthesis.getVoices().some(v=>/^ja/i.test(v.lang))}catch(e){return false}}

/* ---------- 동사·형용사 활용 엔진 ---------- */
const VERBS=`書く|かく|1|쓰다,聞く|きく|1|듣다,歩く|あるく|1|걷다,行く|いく|1|가다,働く|はたらく|1|일하다,泳ぐ|およぐ|1|헤엄치다,急ぐ|いそぐ|1|서두르다,脱ぐ|ぬぐ|1|벗다,話す|はなす|1|이야기하다,貸す|かす|1|빌려주다,出す|だす|1|내다,押す|おす|1|누르다,待つ|まつ|1|기다리다,持つ|もつ|1|들다,立つ|たつ|1|서다,死ぬ|しぬ|1|죽다,遊ぶ|あそぶ|1|놀다,呼ぶ|よぶ|1|부르다,選ぶ|えらぶ|1|고르다,飲む|のむ|1|마시다,読む|よむ|1|읽다,休む|やすむ|1|쉬다,住む|すむ|1|살다,頼む|たのむ|1|부탁하다,買う|かう|1|사다,会う|あう|1|만나다,言う|いう|1|말하다,使う|つかう|1|사용하다,習う|ならう|1|배우다,洗う|あらう|1|씻다,笑う|わらう|1|웃다,歌う|うたう|1|노래하다,手伝う|てつだう|1|돕다,作る|つくる|1|만들다,乗る|のる|1|타다,取る|とる|1|집다,送る|おくる|1|보내다,座る|すわる|1|앉다,帰る|かえる|1|돌아가다,入る|はいる|1|들어가다,走る|はしる|1|달리다,知る|しる|1|알다,切る|きる|1|자르다,食べる|たべる|2|먹다,見る|みる|2|보다,起きる|おきる|2|일어나다,寝る|ねる|2|자다,着る|きる|2|입다,教える|おしえる|2|가르치다,覚える|おぼえる|2|외우다,忘れる|わすれる|2|잊다,出る|でる|2|나가다,開ける|あける|2|열다,閉める|しめる|2|닫다,借りる|かりる|2|빌리다,浴びる|あびる|2|(샤워를) 하다,始める|はじめる|2|시작하다,答える|こたえる|2|대답하다,考える|かんがえる|2|생각하다,降りる|おりる|2|내리다,決める|きめる|2|정하다,調べる|しらべる|2|조사하다,続ける|つづける|2|계속하다,集める|あつめる|2|모으다,見せる|みせる|2|보여 주다,する|する|3|하다,来る|くる|3|오다,勉強する|べんきょうする|3|공부하다,練習する|れんしゅうする|3|연습하다,説明する|せつめいする|3|설명하다,掃除する|そうじする|3|청소하다,心配する|しんぱいする|3|걱정하다,運動する|うんどうする|3|운동하다`.split(',').map(x=>{const [w,r,g,m]=x.split('|');return{w,r,g:+g,m}});
const ADJS=`高い|たかい|i|비싸다·높다,安い|やすい|i|싸다,大きい|おおきい|i|크다,小さい|ちいさい|i|작다,新しい|あたらしい|i|새롭다,古い|ふるい|i|오래되다,暑い|あつい|i|덥다,寒い|さむい|i|춥다,楽しい|たのしい|i|즐겁다,難しい|むずかしい|i|어렵다,忙しい|いそがしい|i|바쁘다,おいしい|おいしい|i|맛있다,面白い|おもしろい|i|재미있다,広い|ひろい|i|넓다,長い|ながい|i|길다,かわいい|かわいい|i|귀엽다,いい|いい|i|좋다,静か|しずか|na|조용하다,元気|げんき|na|건강하다,有名|ゆうめい|na|유명하다,好き|すき|na|좋아하다,嫌い|きらい|na|싫어하다,きれい|きれい|na|예쁘다·깨끗하다,便利|べんり|na|편리하다,大切|たいせつ|na|소중하다,簡単|かんたん|na|간단하다,親切|しんせつ|na|친절하다,暇|ひま|na|한가하다,上手|じょうず|na|잘하다,下手|へた|na|서툴다`.split(',').map(x=>{const [w,r,t,m]=x.split('|');return{w,r,t,m}});
const ROW={u:'うくぐすつぬぶむる',i:'いきぎしちにびみり',a:'わかがさたなばまら',e:'えけげせてねべめれ',o:'おこごそとのぼもろ'};
const shift=(ch,to)=>ROW[to][ROW.u.indexOf(ch)];
const FORMS={
 n5:[['masu','ます형'],['nai','ない형'],['te','て형'],['ta','た형'],['nakatta','なかった형'],['tai','たい형'],['aneg','형용사 부정'],['apast','형용사 과거'],['ate','형용사 て형'],['anoun','형용사+명사']],
 n4:[['pot','가능형'],['vol','의지형'],['ba','ば형'],['imp','명령형'],['proh','금지형'],['pass','수동형'],['caus','사역형'],['cp','사역수동형'],['hon','존경어'],['hum','겸양어']]};
const FN={};Object.values(FORMS).flat().forEach(([k,n])=>FN[k]=n);
const KURU={masu:'きます',nai:'こない',te:'きて',ta:'きた',nakatta:'こなかった',tai:'きたい',pot:'こられる',vol:'こよう',ba:'くれば',imp:'こい',proh:'くるな',pass:'こられる',caus:'こさせる',cp:'こさせられる'};
const SURU={masu:'します',nai:'しない',te:'して',ta:'した',nakatta:'しなかった',tai:'したい',pot:'できる',vol:'しよう',ba:'すれば',imp:'しろ',proh:'するな',pass:'される',caus:'させる',cp:'させられる'};
const HON={'行く':['いらっしゃる'],'来る':['いらっしゃる'],'食べる':['召し上がる','めしあがる'],'飲む':['召し上がる','めしあがる'],'言う':['おっしゃる'],'見る':['ご覧になる','ごらんになる'],'する':['なさる'],'知る':['ご存じだ','ごぞんじだ'],'寝る':['お休みになる','おやすみになる'],'着る':['お召しになる','おめしになる']};
const HUM={'行く':['参る','まいる'],'来る':['参る','まいる'],'食べる':['いただく'],'飲む':['いただく'],'言う':['申す','もうす'],'見る':['拝見する','はいけんする'],'する':['いたす'],'知る':['存じる','ぞんじる'],'会う':['お目にかかる','おめにかかる'],'聞く':['伺う','うかがう']};
/* 그룹 g로 간주하고 활용 (오답 만들 때 다른 그룹 규칙도 씀) */
const KOK=['待つ','書く','読む','話す','帰る','使う','送る','持つ','呼ぶ','頼む','手伝う','教える','借りる','調べる','集める','見せる','決める','開ける','閉める','出す','貸す','会う','聞く','説明する'];
function vform(v,f,g){
  g=g||v.g;const w=v.w,r=v.r;
  if(f==='hon'||f==='hum'){const T=f==='hon'?HON:HUM;if(T[w])return{w:T[w][0],r:T[w][1]||T[w][0]};if(!KOK.includes(w))return null;
    if(v.g===3){if(w==='来る')return null;const n=w.slice(0,-2),nr=r.slice(0,-2);return f==='hon'?{w:n+'なさる',r:nr+'なさる'}:{w:'ご'+n+'する',r:'ご'+nr+'する'}}
    const m=vform(v,'masu');if(!m)return null;const sw=m.w.slice(0,-2),sr=m.r.slice(0,-2);if(sr.length<2)return null;
    return f==='hon'?{w:'お'+sw+'になる',r:'お'+sr+'になる'}:{w:'お'+sw+'する',r:'お'+sr+'する'}}
  if(g===3){if(w==='来る'){const s=KURU[f];return s?{w:'来'+s.slice(1),r:s}:null}
    const base=w.endsWith('する')?w.slice(0,-2):w,rb=r.endsWith('する')?r.slice(0,-2):r;const s=SURU[f];return s?{w:base+s,r:rb+s}:null}
  const sw=w.slice(0,-1),sr=r.slice(0,-1),last=r.slice(-1);
  const both=x=>({w:sw+x,r:sr+x});
  if(g===2){if(last!=='る')return null;
    return both({masu:'ます',nai:'ない',te:'て',ta:'た',nakatta:'なかった',tai:'たい',pot:'られる',vol:'よう',ba:'れば',imp:'ろ',proh:'るな',pass:'られる',caus:'させる',cp:'させられる'}[f])}
  // 1그룹
  if(ROW.u.indexOf(last)<0)return null;
  const I=shift(last,'i'),A=shift(last,'a'),E=shift(last,'e'),O=shift(last,'o');
  const teMap={'う':'って','つ':'って','る':'って','む':'んで','ぶ':'んで','ぬ':'んで','く':'いて','ぐ':'いで','す':'して'};
  let te=w==='行く'?'って':teMap[last];
  switch(f){
   case 'masu':return both(I+'ます');case 'tai':return both(I+'たい');
   case 'nai':return w==='ある'?{w:'ない',r:'ない'}:both(A+'ない');case 'nakatta':return both(A+'なかった');
   case 'te':return both(te);case 'ta':return both(te.slice(0,-1)+(te.endsWith('で')?'だ':'た'));
   case 'pot':return both(E+'る');case 'vol':return both(O+'う');case 'ba':return both(E+'ば');case 'imp':return both(E);
   case 'proh':return both(last+'な');case 'pass':return both(A+'れる');case 'caus':return both(A+'せる');
   case 'cp':return both(last==='す'?A+'せられる':A+'される')}
  return null}
function aform(a,f,t){t=t||a.t;const w=a.w,r=a.r;
  if(t==='i'){const iiw=a.w==='いい'&&t===a.t;const sw=iiw?'よ':w.slice(0,-1),sr=iiw?'よ':r.slice(0,-1);
    const s={aneg:'くない',apast:'かった',ate:'くて',anoun:'い'}[f];if(f==='anoun')return{w:w+'本',r:r+'ほん'};return{w:sw+s,r:sr+s}}
  const s={aneg:'じゃない',apast:'だった',ate:'で',anoun:'な'}[f];if(f==='anoun')return{w:w+'な人',r:r+'なひと'};return{w:w+s,r:r+s}}
function ruleText(v,f){
  if(v.t){const nm=v.t==='i'?'い형용사':'な형용사';const R={aneg:{i:'い → くない',na:'+ じゃない'},apast:{i:'い → かった',na:'+ だった'},ate:{i:'い → くて',na:'+ で'},anoun:{i:'그대로 + 명사',na:'+ な + 명사'}}[f][v.t];
    return `${nm}: ${R}${v.w==='いい'&&f!=='anoun'?' (いい는 よ로 바뀜: よくない·よかった·よくて)':''}${['きれい','嫌い'].includes(v.w)?' — い로 끝나지만 な형용사예요!':''}`}
  const gn=['','1그룹','2그룹','3그룹'][v.g];
  const ex={'帰る':1,'入る':1,'走る':1,'知る':1,'切る':1}[v.w]?' — 생김새는 2그룹이지만 1그룹 예외 동사예요.':'';
  if(f==='hon'||f==='hum')return (f==='hon'?HON:HUM)[v.w]?'특수 경어 동사예요. 통째로 외워요.':(v.g===3?(f==='hon'?'명사 + なさる':'ご + 명사 + する'):(f==='hon'?'お + ます형 + になる':'お + ます형 + する'));
  if(v.w==='来る')return '来る는 3그룹 불규칙. 읽기가 き·こ·く로 바뀌어요.';
  if(v.g===3)return 'する동사: する 부분만 바뀌어요.';
  const R1={masu:'う단 → い단 + ます',nai:'う단 → あ단 + ない (う → わ)',te:'うつる→って · むぶぬ→んで · く→いて · ぐ→いで · す→して',ta:'て형의 て → た (で → だ)',nakatta:'あ단 + なかった',tai:'い단 + たい',pot:'う단 → え단 + る',vol:'う단 → お단 + う',ba:'う단 → え단 + ば',imp:'う단 → え단',proh:'사전형 + な',pass:'あ단 + れる',caus:'あ단 + せる',cp:'あ단 + される (す로 끝나면 させられる)'};
  const R2={masu:'る → ます',nai:'る → ない',te:'る → て',ta:'る → た',nakatta:'る → なかった',tai:'る → たい',pot:'る → られる',vol:'る → よう',ba:'る → れば',imp:'る → ろ',proh:'사전형 + な',pass:'る → られる',caus:'る → させる',cp:'る → させられる'};
  return `${gn}: ${(v.g===1?R1:R2)[f]}${v.w==='行く'&&(f==='te'||f==='ta')?' (行く는 예외로 行って·行った)':''}${ex}`}
/* 문제 하나: 대상·형태·정답·오답 */
function conjItem(lv,forms){
  const fs=forms&&forms.length?forms:FORMS[lv].map(x=>x[0]);
  for(let t=0;t<40;t++){const f=pick(fs);const isA=f[0]==='a'&&f!=='te';
    if(isA){const a=pick(ADJS),ans=aform(a,f);const wrong=[aform(a,f,a.t==='i'?'na':'i')];
      if(a.t==='i'&&a.w!=='いい')wrong.push({w:a.w+({aneg:'じゃない',apast:'でした',ate:'で',anoun:'な本'}[f]),r:''});
      if(a.w==='いい')wrong.push({w:'い'+({aneg:'くない',apast:'かった',ate:'くて'}[f]||'い本'),r:''});
      if(a.t==='na')wrong.push({w:a.w.replace(/い$/,'')+({aneg:'くない',apast:'かった',ate:'くて',anoun:'の人'}[f]),r:''});
      if(f==='anoun'){wrong.push(a.t==='i'?{w:a.w+'の本'}:{w:a.w+'の人'});wrong.push(a.t==='i'?{w:a.w.slice(0,-1)+'く本'}:{w:a.w+'だ人'})}
      if(a.t==='i'&&f!=='anoun')wrong.push({w:a.w+({aneg:'くない',apast:'かった',ate:'くて'}[f])});
      const seenA=new Set([ans.w]);const WA=[];for(const x of shuffle(wrong))if(x&&x.w&&!seenA.has(x.w)){seenA.add(x.w);WA.push(x)}
      if(WA.length<2)continue;return{item:a,f,ans,wrong:WA}}
    const v=pick(VERBS);if((f==='hon'||f==='hum')&&v.w==='来る'&&f==='hum')continue;
    const ans=vform(v,f);if(!ans)continue;
    const wrong=[];[1,2,3].forEach(g=>{if(g!==v.g&&g!==3){const x=vform(v,f,g);if(x)wrong.push(x)}});
    if(v.g===1&&(f==='te'||f==='ta')){const sw=v.w.slice(0,-1);for(const e of ['いて','って','んで','して','いで'])wrong.push({w:sw+(f==='ta'?e.replace(/て$/,'た').replace(/で$/,'だ'):e)})}
    if(f==='pass'||f==='caus'||f==='cp'||f==='pot'){for(const o of ['pass','caus','cp','pot'])if(o!==f){const x=vform(v,o);if(x)wrong.push(x)}}
    if(f==='vol'||f==='ba'||f==='imp'){for(const o of ['vol','ba','imp','pot'])if(o!==f){const x=vform(v,o);if(x)wrong.push(x)}}
    if(f==='hon'||f==='hum'){const x=vform(v,f==='hon'?'hum':'hon');if(x)wrong.push(x);const m=vform(v,'masu');if(m)wrong.push({w:'お'+m.w.slice(0,-2)+'られる'})}
    if(f==='nai'||f==='nakatta'){const m=vform(v,'masu');if(m)wrong.push({w:m.w.slice(0,-2)+(f==='nai'?'ない':'なかった')})}
    if(f==='masu'||f==='tai'){wrong.push({w:v.w.slice(0,-1)+shift(v.r.slice(-1),'a')+(f==='masu'?'ます':'たい')})}
    const seen=new Set([ans.w]);const W=[];for(const x of shuffle(wrong))if(x&&x.w&&!seen.has(x.w)){seen.add(x.w);W.push(x)}
    if(W.length<2)continue;return{item:v,f,ans,wrong:W}}
  return null}
const rubyW=x=>hasKanji(x.w)&&x.r&&x.r!==x.w?`<ruby>${esc(x.w)}<rt>${esc(x.r)}</rt></ruby>`:esc(x.w);
MAKE.conj=function(lv){const c=conjItem(lv);if(!c)return null;const it=c.item;
  return{q:`${'<span class="jpf eqj">'+rubyW(it)+'</span>'}（${esc(it.m)}）의 <b>${FN[c.f]}</b>은?`,opts:[c.ans,...c.wrong.slice(0,3)].map(x=>`<span class="jpf">${esc(x.w)}</span>`),a:0,exp:`${it.w} → ${c.ans.w}（${c.ans.r}）. ${ruleText(it,c.f)}`,ch:lv==='n5'?'drl1':'drl2',key:'cj:'+it.w+c.f}};

/* ---------- 표기(表記) 문제: 같은 음의 다른 한자로 바꾼 오답 ---------- */
function onMap(){if(cache.on)return cache.on;const m={};for(const k of ['N5','N4','N3','N2','N1'])for(const x of kanjiSet(k)){const ons=(x.on||'').replace(/[（(].*?[)）]/g,'').split(/[・、,\/]/).map(s=>s.trim()).filter(s=>/^[ァ-ヶー]+$/.test(s));m[x.c]={ons,lv:k}}return cache.on=m}
MAKE.hyoki=function(set){const M=onMap(),L=exList(set).filter(e=>/^[㐀-鿿々]+[ぁ-ゖ]*$/.test(e.w)&&e.w.length>=2);
  const lvOrder=['N5','N4','N3','N2','N1'],maxLv=lvOrder.indexOf(set);
  for(let t=0;t<30;t++){const e=pick(L);const vs=new Set();
    [...e.w].forEach((ch,i)=>{const info=M[ch];if(!info)return;const used=info.ons.filter(o=>e.r.includes(toHira(o)));if(!used.length)return;
      for(const [c2,in2] of shuffle(Object.entries(M))){if(vs.size>=8)break;if(c2===ch||lvOrder.indexOf(in2.lv)>maxLv+1)continue;if(in2.ons.some(o=>used.includes(o)))vs.add(e.w.slice(0,i)+c2+e.w.slice(i+1))}});
    vs.delete(e.w);if(vs.size<3)continue;
    return{q:`밑줄 친 말을 한자로 쓰면? <span class="jpf eqj"><u>${esc(e.r)}</u></span>`,opts:[e.w,...shuffle([...vs]).slice(0,3)].map(J),a:0,exp:`${e.r} = ${e.w}（${e.m}）. 오답은 소리가 같은 다른 한자로 바꾼 거예요. 뜻으로 구별하세요.`,ch:chOfSet(set),key:'hy:'+e.w}}
  return null};

/* ---------- ★ 배열(文の組み立て) ---------- */
function sortQ(stage){
  const out=lines((EB[stage]||{}).so).map(l=>{const p=l.split('|');if(p.length<6)return null;const [pre,ch,post,star,exp,chap]=p;const c=ch.split('/');const s=1+rnd(4);if(c.length!==4||s<1||s>4)return null;
    const blanks=c.map((_,i)=>i===s-1?'<b class="star">★</b>':'<span class="blank">＿＿</span>').join(' ');
    return{q:`<span class="jpf eqj sortq">${pre} ${blanks} ${post}</span><br><small class="exsc">조각을 바르게 놓았을 때 ★에 들어가는 것은?</small>`,opts:c.slice(),a:s-1,exp:`바른 순서: ${pre}${c.join('')}${post}（★ = ${c[s-1]}） ${exp}`,ch:chap,key:'so:'+pre+ch}}).filter(Boolean);
  return out}

/* ---------- 활용 드릴 위젯 ---------- */
function drill(el,lv){
  const key='nh-drill-'+lv,S=Object.assign({forms:FORMS[lv].map(x=>x[0]),mode:'mc',ok:0,n:0,streak:{},best:{}},st.get(key,{}));
  let item=null,answered=false,run=0;
  el.innerHTML=`<div class="dr"><div class="drtop"><div class="kseg" role="group" aria-label="연습 방식"><button type="button" data-m="mc">보기 고르기</button><button type="button" data-m="in">직접 쓰기</button></div><span class="drs"></span></div>
   <div class="kcats drf">${FORMS[lv].map(([k,n])=>`<button type="button" data-f="${k}">${n}</button>`).join('')}</div>
   <div class="drc"><div class="drq"></div><div class="dra"></div><div class="drfb" aria-live="polite"></div><div class="kbtns" style="justify-content:flex-start"><button type="button" class="kbtn pri drn">다음 문제</button></div></div>
   <div class="drg"></div></div>`;
  const q=el.querySelector('.drq'),A=el.querySelector('.dra'),fb=el.querySelector('.drfb'),sc=el.querySelector('.drs'),nb=el.querySelector('.drn'),grid=el.querySelector('.drg');
  const save=()=>st.set(key,S);
  const paint=()=>{el.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.mode));
    el.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',S.forms.includes(b.dataset.f)));
    sc.innerHTML=`맞힘 <b>${S.ok}</b> / ${S.n} · 연속 <b>${run}</b>`;
    grid.innerHTML=FORMS[lv].map(([k,n])=>{const b=S.best[k]||0;return `<span class="${b>=10?'ok':''}">${n}<b>${b>=10?'합격':`최고 ${b}연속`}</b></span>`}).join('')};
  const next=()=>{answered=false;fb.innerHTML='';fb.className='drfb';item=conjItem(lv,S.forms);if(!item){q.textContent='형태를 하나 이상 고르세요.';A.innerHTML='';return}
    const it=item.item;q.innerHTML=`<span class="jpf drw">${rubyW(it)}</span> <small>（${esc(it.m)}）</small> → <b>${FN[item.f]}</b>`;
    if(S.mode==='mc'){const opts=shuffle([item.ans,...item.wrong.slice(0,3)]);A.innerHTML=`<div class="opts">${opts.map(o=>`<button type="button" data-w="${esc(o.w)}"><span class="jpf">${esc(o.w)}</span></button>`).join('')}</div>`}
    else{A.innerHTML=`<form class="drin"><input class="kq" lang="ja" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="히라가나로 입력 (예: かいて)" aria-label="답 입력"><button class="kbtn" type="submit">확인</button></form>`;const inp=A.querySelector('input');setTimeout(()=>inp.focus({preventScroll:true}),0);
      A.querySelector('form').onsubmit=e=>{e.preventDefault();if(answered)return next();const v=toHira(inp.value.trim().replace(/\s/g,''));if(!v)return;judge(v===item.ans.r||v===toHira(item.ans.w),inp.value)}}};
  const judge=(ok,mine)=>{answered=true;S.n++;const f=item.f;if(ok){S.ok++;run++;S.streak[f]=(S.streak[f]||0)+1;S.best[f]=Math.max(S.best[f]||0,S.streak[f])}else{run=0;S.streak[f]=0}
    fb.className='drfb '+(ok?'ok':'no');fb.innerHTML=`${ok?'⭕ 정답!':'❌ 아쉬워요.'} 정답: <span class="jpf">${rubyW(item.ans)}</span>${!ok&&mine?` · 내 답: ${esc(mine)}`:''}<br><small>${esc(ruleText(item.item,f))}</small>${ok&&S.streak[f]===10?'<br><b>🎉 이 형태 10연속 정답! 합격이에요.</b>':''}`;
    save();paint()};
  A.addEventListener('click',e=>{const b=e.target.closest('.opts button');if(!b||answered)return;const ok=b.dataset.w===item.ans.w;
    A.querySelectorAll('.opts button').forEach(x=>{x.disabled=true;if(x.dataset.w===item.ans.w)x.classList.add('ok')});if(!ok)b.classList.add('no');judge(ok)});
  el.querySelector('.drtop').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;S.mode=b.dataset.m;save();paint();next()});
  el.querySelector('.drf').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;const f=b.dataset.f;S.forms=S.forms.includes(f)?S.forms.filter(x=>x!==f):[...S.forms,f];save();paint();next()});
  nb.onclick=next;paint();next()}

/* 영역 하나의 문제 뽑기 */
function buildSection(stage,sec,used){
  let src=sec.src;let name=sec.name,swapped=false;
  const nv=!hasJaVoice();
  if(nv&&src.some(s=>s[0]==='ls')){src=src.map(s=>s[0]==='ls'?['em',s[1]]:s);swapped=true}
  if(nv&&sec.src.some(s=>s[0]==='ls'||s[0]==='lq'))name=sec.name+' (음성 없음 → 글로 읽고 풀기)';
  const fixed={};// 유한한 출처는 섞어서 차례로
  src.forEach((s,i)=>{if(s[0]==='bank')fixed[i]=shuffle(bankQ(stage.id,s[1]));else if(s[0]==='ch')fixed[i]=shuffle(chMC(s[1]));else if(s[0]==='sort')fixed[i]=shuffle(sortQ(stage.id));else if(s[0]==='lq')fixed[i]=shuffle(window.LISTEN?LISTEN.examItems(s[1],nv):[]);else if(s[0]==='rq')fixed[i]=shuffle(window.READING?READING.examItems(s[1]):[]);else if(s[0]==='vq')fixed[i]=shuffle(window.VOCABQ?VOCABQ.examItems(s[1]):[]);else if(s[0]==='gq')fixed[i]=shuffle(window.GRAMQ?GRAMQ.examItems(s[1]):[]);else if(s[0]==='kq')fixed[i]=shuffle(window.KANJIQ?KANJIQ.examItems(s[1]):[]);else if(s[0]==='cv')fixed[i]=shuffle(window.KAIWAQ?KAIWAQ.examItems(s[1]):[]);else if(s[0]==='tx')fixed[i]=shuffle(window.TESTMIX?TESTMIX.examItems(s[1]):[])});
  const mix=q=>{if(!q.ao){const order=shuffle(q.opts.map((_,k)=>k));q.opts=order.map(k=>q.opts[k]);q.a=order.indexOf(q.a)}q.sec=sec.k;return q};
  const out=[];let guard=0,turn=rnd(src.length);
  while(out.length<sec.n&&guard++<400){
    const i=turn++%src.length,[t,arg]=src[i];let q=null;
    if(fixed[i]){while(fixed[i].length&&!q){const c=fixed[i].pop();if(!used.has(c.key))q=Object.assign({},c)}}
    else{try{q=MAKE[t](arg)}catch(e){q=null}}
    if(!q||used.has(q.key))continue;
    // 독해: 지문 하나에 딸린 문제를 이어서 (남은 칸만큼)
    if(q.bundle){used.add(q.key);q.bundle.slice(0,sec.n-out.length).forEach((x,k)=>{const y=Object.assign({},x,{q:k?x.qRef:x.qFull});used.add(y.key);out.push(mix(y))});continue}
    if(new Set(q.opts).size!==q.opts.length||q.opts.length<2)continue;
    used.add(q.key);
    // 보기 섞기
    out.push(mix(q))}
  return{k:sec.k,name,qs:out,swapped}}
function buildExam(stage){const used=new Set();return stage.sec.map(sec=>buildSection(stage,sec,used))}

/* ---------- 화면 ---------- */
let cur=null;// 진행 중인 시험
function fmtT(ms){const s=Math.round(ms/1000);return Math.floor(s/60)+'분 '+String(s%60).padStart(2,'0')+'초'}
function dateStr(t){const d=new Date(t);return `${d.getMonth()+1}/${d.getDate()}`}

/* JLPT 형식 모의 연습: 실제 JLPT 득점 구분으로 환산(추정) */
const JPASS={N1:[100,19],N2:[90,19],N3:[95,19],N4:[90,38],N5:[80,38]};
function jlptScore(lv,secRes){const g={V:[0,0],R:[0,0],L:[0,0]};
  secRes.forEach(r=>{const k=/^聴解/.test(r.name)?'L':/^読解/.test(r.name)?'R':'V';g[k][0]+=r.ok;g[k][1]+=r.n});
  const rate=k=>g[k][1]?g[k][0]/g[k][1]:0,low=lv==='N4'||lv==='N5',[need,min]=JPASS[lv];
  const parts=low?[['言語知識(文字·語彙·文法)·読解',Math.round((g.V[0]+g.R[0])/Math.max(1,g.V[1]+g.R[1])*120),120,38],['聴解',Math.round(rate('L')*60),60,19]]
    :[['言語知識(文字·語彙·文法)',Math.round(rate('V')*60),60,19],['読解',Math.round(rate('R')*60),60,19],['聴解',Math.round(rate('L')*60),60,19]];
  const total=parts.reduce((a,x)=>a+x[1],0);return{parts,total,need,pass:total>=need&&parts.every(x=>x[1]>=x[3])}}
function jsBox(lv,js){if(!js)return '';
  return `<div class="box note" style="margin-top:12px"><b>실제 JLPT ${lv} 점수로 바꿔 보면 (추정)</b><div class="scroll"><table><tr><th>득점 구분</th><th>환산 점수</th><th>기준점</th></tr>${js.parts.map(x=>`<tr><td>${x[0]}</td><td><b>${x[1]}</b> / ${x[2]}</td><td>${x[3]}점 이상 ${x[1]>=x[3]?'✓':'✗'}</td></tr>`).join('')}<tr><td><b>종합</b></td><td><b>${js.total}</b> / 180</td><td>${js.need}점 이상 ${js.total>=js.need?'✓':'✗'}</td></tr></table></div><p style="margin:6px 0 0">${js.pass?'<b>합격권이에요.</b> ':'<b>아직 합격선 아래예요.</b> '}실제 JLPT는 문제마다 배점이 다르고 통계 처리(척도 득점)를 하기 때문에 정확한 점수는 아니에요. 종합 점수와 함께 <u>모든 득점 구분이 기준점을 넘는지</u>를 보세요.</p></div>`}
function render(app,id,ctx){
  const i=STAGES.findIndex(s=>s.id===id);if(i<0){location.hash='';return}
  const s=STAGES[i],R=ctx.ruby,B=ctx.B;
  if(cur&&cur.id!==id)cur=null;
  document.title=`${s.name} 단계 시험 · 일본 고교 유학 일본어`;
  if(!isUnlocked(i)){
    app.innerHTML=`<div class="read gut solo"><article><header class="chead"><div class="kick">${i+1}단계 시험</div><h1>🔒 아직 잠겨 있어요</h1><p>${esc(STAGES[i-1].name)} 단계 시험을 먼저 통과해야 이 시험을 칠 수 있어요.</p></header><p><a class="kbtn pri" href="#exam-${STAGES[unlockedIndex()].id}">지금 칠 수 있는 시험으로 →</a></p></article></div>`;return}
  const pm=passMap()[id],tries=st.get('nh-tries',{})[id]||[],wrong=st.get('nh-wrong',{})[id]||[];
  const chs=s.chapters.map(c=>B.find(b=>b.id===c)).filter(Boolean);
  const nd=chs.filter(c=>ctx.done.has(c.id)).length;
  const total=s.sec.reduce((a,b)=>a+b.n,0);
  const jmh=s.jm?(st.get('nh-jm',{})[s.jm.lv]||[]):[];
  const intro=`<header class="chead"><div class="kick">${i+1}단계 · ${esc(s.lv)}</div><h1>${esc(s.name)} 단계 시험</h1><p>${esc(s.desc)}</p></header>
   ${pm&&pm.passed?`<div class="box tip"><b>✓ 통과한 단계예요</b>최고 점수 ${pm.best}% · ${dateStr(pm.date)} 통과. 다시 쳐서 실력이 유지되는지 확인할 수 있어요.</div>`:''}
   <div class="exrule">
    <div><b>${total}문항</b><span>${s.sec.map(x=>`${esc(x.name)} ${x.n}`).join(' · ')}</span></div>
    <div><b>통과 기준</b><span>전체 80% 이상, 그리고 <u>모든 영역</u> 70% 이상</span></div>
    <div><b>이 단계 공부</b><span>${nd} / ${chs.length}장 완료 표시</span></div>
   </div>
   <p class="exnote">칠 때마다 문제은행·각 장의 연습 문제·한자·단어 데이터에서 새로 뽑아요. 외워서 통과할 수 없으니, 떨어지면 알려 주는 영역과 장을 복습하고 다시 도전하세요. ${nd<chs.length?'<b>아직 다 공부하지 않았어도</b> 이미 아는 단계라면 바로 쳐서 넘어갈 수 있어요.':''}</p>
   <div class="kbtns" style="justify-content:flex-start"><button class="kbtn pri" id="exStart">${tries.length?'새 시험지로 다시 치기':'시험 시작'}</button>${s.jm?`<button class="kbtn" id="exJM">JLPT ${s.jm.lv} 형식 모의 연습 (${s.jm.sec.reduce((a,x)=>a+x[1],0)}문항)</button>`:''}${wrong.length?`<button class="kbtn" id="exWrong">오답 노트 ${wrong.length}문제 다시 풀기</button>`:''}</div>
   ${tries.length?`<h2>지난 기록</h2><div class="exhist">${tries.slice(-8).reverse().map(t=>`<span class="${t.passed?'ok':''}"><b>${t.pct}%</b>${dateStr(t.date)} ${t.passed?'통과':'불합격'}</span>`).join('')}</div>`:''}
   ${jmh.length?`<h2>JLPT ${s.jm.lv} 형식 모의 연습 기록</h2><div class="exhist">${jmh.slice(-8).reverse().map(t=>`<span class="${t.pass?'ok':''}"><b>${t.score}<small>/180</small></b>${dateStr(t.date)} ${t.pct}%${t.pass?' 합격권':''}</span>`).join('')}</div>`:''}
   <h2>이 단계에서 공부할 장</h2><div class="cards">${chs.map(c=>`<a class="card${ctx.done.has(c.id)?' done':''}" href="#${c.id}"><span class="n">${esc(c.no)}</span><span><b>${esc(c.title)}</b><small>${esc(c.sub)}</small></span><span class="ck"></span></a>`).join('')}</div>`;
  app.innerHTML=`<div class="read gut solo"><article id="exA">${intro}</article></div>`;
  const A=document.getElementById('exA');
  A.querySelector('#exStart').onclick=()=>{cur={id,mode:'exam',secs:buildExam(s),ans:{},t0:Date.now()};paper(A,s,i,ctx)};
  const jb=A.querySelector('#exJM');if(jb)jb.onclick=()=>{const used=new Set();cur={id,mode:'jlpt',secs:s.jm.sec.map(([name,n,src],k)=>buildSection(s,{k:'jm'+k,name,n,src},used)),ans:{},t0:Date.now()};paper(A,s,i,ctx)};
  const w=A.querySelector('#exWrong');if(w)w.onclick=()=>{const qs=shuffle(wrong).slice(0,30).map(q=>Object.assign({},q));cur={id,mode:'wrong',secs:[{k:'w',name:'오답 노트',qs}],ans:{},t0:Date.now()};paper(A,s,i,ctx)};
}

function paper(A,s,i,ctx){
  const R=ctx.ruby;let n=0;
  const all=[];cur.secs.forEach(sec=>sec.qs.forEach(q=>all.push(q)));
  A.innerHTML=`<header class="chead"><div class="kick">${i+1}단계 · ${{exam:'단계 시험',wrong:'오답 노트 (연습, 기록 안 됨)',jlpt:'JLPT 형식 모의 연습 (점수만 기록, 단계 통과와는 별개)'}[cur.mode]}</div><h1>${cur.mode==='jlpt'?'JLPT '+s.jm.lv+' 형식 모의 연습':esc(s.name)+' '+(cur.mode==='wrong'?'오답 다시 풀기':'단계 시험')}</h1><p>모두 고른 뒤 아래의 채점 버튼을 누르세요. 채점 전까지 답을 바꿀 수 있어요.</p></header>
   <div class="exbar" id="exBar"></div>
   ${cur.secs.map(sec=>`<h2>${esc(sec.name)} <small class="exsc">${sec.qs.length}문항</small></h2>${sec.qs.map(q=>{const k=n++;return `<div class="eq" data-i="${k}"><div class="eqn">${k+1}</div><div><div class="qq">${R(q.q)}</div><div class="opts">${q.opts.map((o,j)=>`<button type="button" data-j="${j}">${R(o)}</button>`).join('')}</div></div></div>`}).join('')}`).join('')}
   <div class="kbtns" style="margin-top:28px"><button class="kbtn pri" id="exSubmit">채점하기</button></div>`;
  const bar=A.querySelector('#exBar'),sub=A.querySelector('#exSubmit');
  const upd=()=>{const a=Object.keys(cur.ans).length,left=all.length-a;
    bar.innerHTML=`<span>푼 문제 <b>${a}</b> / ${all.length}</span><span class="exbarr">${left?`<button type="button" class="kbtn sm" id="exJump">안 푼 문제로</button>`:''}<button type="button" class="kbtn sm ${left?'':'ok'}" id="exSub2">${left?`${left}문제 남음`:'채점하기'}</button></span>`;
    sub.textContent=left?`아직 ${left}문제 남았어요`:'채점하기';sub.disabled=!!left;
    const j=bar.querySelector('#exJump');if(j)j.onclick=()=>{const e=[...A.querySelectorAll('.eq')].find(x=>cur.ans[x.dataset.i]===undefined);if(e)e.scrollIntoView({behavior:'smooth',block:'center'})};
    const s2=bar.querySelector('#exSub2');s2.disabled=!!left;s2.onclick=()=>grade(A,s,i,ctx,all)};
  A.querySelectorAll('.eq').forEach(el=>{el.querySelector('.opts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||cur.graded)return;
    el.querySelectorAll('.opts button').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');cur.ans[el.dataset.i]=+b.dataset.j;el.classList.add('done');upd()})});
  sub.onclick=()=>grade(A,s,i,ctx,all);
  upd();window.scrollTo(0,0);
}

function grade(A,s,i,ctx,all){
  if(cur.graded)return;cur.graded=true;
  const R=ctx.ruby,el=Date.now()-cur.t0;
  let ok=0;const secRes=cur.secs.map(sec=>({name:sec.name,n:sec.qs.length,ok:0}));
  let idx=0;cur.secs.forEach((sec,si)=>sec.qs.forEach(q=>{q.my=cur.ans[idx++];q.ok=q.my===q.a;if(q.ok){ok++;secRes[si].ok++}}));
  const pct=Math.round(ok/all.length*100);
  const secOk=secRes.map(r=>r.n?r.ok/r.n>=PASS_S:true);
  const pass=cur.mode==='exam'&&ok/all.length>=PASS_T&&secOk.every(Boolean);
  // 오답 노트 저장
  const W=st.get('nh-wrong',{});let wl=W[s.id]||[];
  const strip=q=>({q:q.qFull||q.q,opts:q.opts,a:q.a,exp:q.exp,ch:q.ch,key:q.key,say:q.say});
  if(cur.mode==='wrong'){const right=new Set(all.filter(q=>q.ok).map(q=>q.key));wl=wl.filter(q=>!right.has(q.key))}
  for(const q of all)if(!q.ok&&!wl.some(w=>w.key===q.key))wl.push(strip(q));
  W[s.id]=wl.slice(-80);st.set('nh-wrong',W);
  let unlockedNext=false;
  if(cur.mode==='exam'){
    const T=st.get('nh-tries',{});(T[s.id]=T[s.id]||[]).push({pct,date:Date.now(),passed:pass});T[s.id]=T[s.id].slice(-20);st.set('nh-tries',T);
    const P=passMap(),was=P[s.id]&&P[s.id].passed;
    if(pass||was){P[s.id]={passed:true,best:Math.max(pct,(P[s.id]&&P[s.id].best)||0),date:was?P[s.id].date:Date.now()};st.set('nh-pass',P)}
    unlockedNext=pass&&!was&&i<STAGES.length-1;
  }
  let js=null;if(cur.mode==='jlpt'){js=jlptScore(s.jm.lv,secRes);const J=st.get('nh-jm',{});(J[s.jm.lv]=J[s.jm.lv]||[]).push({pct,score:js.total,pass:js.pass,date:Date.now()});J[s.jm.lv]=J[s.jm.lv].slice(-20);st.set('nh-jm',J)}
  const next=STAGES[i+1];
  const weak=secRes.map((r,k)=>({...r,bad:!secOk[k]})).filter(r=>r.bad);
  const chCount={};all.filter(q=>!q.ok&&q.ch).forEach(q=>chCount[q.ch]=(chCount[q.ch]||0)+1);
  const chList=Object.entries(chCount).sort((a,b)=>b[1]-a[1]).map(([c,n])=>{const b=ctx.B.find(x=>x.id===c);return b?`<a class="tg" style="text-decoration:none;color:var(--ink)" href="#${b.id}">${esc(b.no)}. ${esc(b.title)} · ${n}문제</a>`:''}).join('');
  let verdict;
  if(cur.mode==='wrong')verdict=`<div class="exres note"><b>오답 노트 결과 ${ok} / ${all.length}</b><p>맞힌 문제는 오답 노트에서 빠졌어요. 남은 문제: ${wl.length}개.</p></div>`;
  else if(cur.mode==='jlpt')verdict=`<div class="exres ${pct>=70?'pass':'fail'}"><div class="exbig">${pct}<small>%</small></div><div><b>JLPT ${s.jm.lv} 형식 모의 연습 ${ok} / ${all.length}</b><p>${pct>=70?'실제 시험 합격권 실력이에요. 영역별 막대에서 70% 아래인 유형만 골라 복습하세요.':'실제 JLPT는 영역마다 60~70%를 꾸준히 넘겨야 안정적으로 합격해요. 막대가 짧은 유형부터 27B장(JLPT 문제 유형 공략)의 요령을 다시 보고 복습하세요.'} 점수는 시작 화면의 모의 연습 기록에 남지만, 단계 통과에는 들어가지 않아요.</p></div></div>`+jsBox(s.jm.lv,js);
  else if(pass)verdict=`<div class="exres pass"><div class="exbig">${pct}<small>%</small></div><div><b>합격! ${esc(s.name)} 단계를 통과했어요</b><p>${i===STAGES.length-1?'모든 단계를 마쳤어요. 일본 고등학교에서 공부할 준비가 정말 많이 됐어요. 本当{ほんとう}にお疲{つか}れさまでした！':unlockedNext?`<b>${i+2}단계 「${esc(next.name)}」이(가) 열렸어요.</b> ${ruby2(R,'よく頑張{がんば}ったね！')}`:'이미 통과한 단계예요. 실력이 그대로 유지되고 있어요.'}</p></div></div>`;
  else verdict=`<div class="exres fail"><div class="exbig">${pct}<small>%</small></div><div><b>아직 조금 부족해요</b><p>${ok/all.length<PASS_T?`전체 점수가 80%에 못 미쳤어요(${pct}%). `:''}${weak.length?`약한 영역: <b>${weak.map(w=>esc(w.name)).join(', ')}</b> (70% 미만). `:''}아래 장을 복습한 뒤 새 시험지로 다시 도전하세요. 틀린 문제는 오답 노트에 모아 뒀어요.</p></div></div>`;
  const secHtml=`<div class="exsecs">${secRes.map((r,k)=>{const p=r.n?Math.round(r.ok/r.n*100):0;return `<div class="${secOk[k]?'':'bad'}"><span>${esc(r.name)}</span><div class="bar"><i style="width:${p}%"></i><em style="left:${PASS_S*100}%"></em></div><b>${r.ok}/${r.n}</b></div>`}).join('')}</div>`;
  const head=`<header class="chead"><div class="kick">${i+1}단계 · 채점 결과 · 걸린 시간 ${fmtT(el)}</div><h1>${cur.mode==='jlpt'?'JLPT '+s.jm.lv+' 형식 모의 연습':esc(s.name)+' '+(cur.mode==='wrong'?'오답 노트':'단계 시험')} 결과</h1></header>${verdict}${cur.mode!=='wrong'?secHtml:''}
   ${chList?`<h3>틀린 문제가 나온 장</h3><div class="exchs">${chList}</div>`:''}
   <div class="kbtns" style="justify-content:flex-start;margin:18px 0">${pass&&next&&unlockedNext?`<a class="kbtn pri" href="#${next.chapters[0]}">${i+2}단계 첫 장으로 →</a>`:''}<button class="kbtn ${pass?'':'pri'}" id="exAgain">${cur.mode==='jlpt'?'단계 시험 화면으로':'새 시험지로 다시 치기'}</button>${wl.length?`<button class="kbtn" id="exW2">오답 노트 ${wl.length}문제</button>`:''}<a class="kbtn" href="#">표지로</a></div>
   <h2>문제 다시 보기</h2><p class="exnote">초록색이 정답, 분홍색이 내가 고른 답이에요.</p>`;
  // 문제지 위에 결과 붙이기, 정답 표시
  A.querySelectorAll('.eq').forEach(el=>{const q=all[+el.dataset.i];el.classList.add(q.ok?'right':'wrongq');
    el.querySelectorAll('.opts button').forEach(b=>{const j=+b.dataset.j;b.disabled=true;b.removeAttribute('aria-pressed');if(j===q.a)b.classList.add('ok');else if(j===q.my)b.classList.add('no')});
    const ex=document.createElement('div');ex.className='mexp';ex.innerHTML=(q.ok?'✓ ':'✗ ')+R(esc(q.exp||'')).replace(/&lt;(\/?b)&gt;/g,'<$1>')+(q.ch&&!q.ok?` <a href="#${q.ch}">→ 복습</a>`:'');el.querySelector('.qq').parentNode.appendChild(ex)});
  A.querySelector('.chead').outerHTML=head;
  const bar=A.querySelector('#exBar');if(bar)bar.remove();
  const sb=A.querySelector('#exSubmit');if(sb)sb.parentNode.remove();
  const wasJ=cur.mode==='jlpt';A.querySelector('#exAgain').onclick=()=>{cur=null;render(document.getElementById('app'),s.id,ctx);if(!wasJ)setTimeout(()=>{const b=document.getElementById('exStart');if(b)b.click()},0)};
  const w2=A.querySelector('#exW2');if(w2)w2.onclick=()=>{cur=null;render(document.getElementById('app'),s.id,ctx);setTimeout(()=>{const b=document.getElementById('exWrong');if(b)b.click()},0)};
  window.scrollTo(0,0);
  if(typeof ctx.onChange==='function')ctx.onChange();
}
function ruby2(R,s){return R(s)}

window.EXAMAPP={drill,conjItem,vform,STAGES,FREE,render,stageOf,isUnlocked,unlockedIndex,chapterOpen,passed,passMap,PASS_T,PASS_S,
  _cur:()=>cur,_sec:buildSection,_verbs:VERBS,_build:buildExam,_make:MAKE,_romaji:romaji,_variants:variants};
})();
