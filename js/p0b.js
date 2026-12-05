/* 입문 단계 기초 장: 가나를 익힌 뒤, N5 문법(1장)에 들어가기 전에 알아야 할 뼈대와 첫 표현 */
BOOK.push({id:'basic',part:0,no:'C',title:'일본어의 뼈대: 문장 구조와 문법 용어',sub:'한국어와 같은 어순, 조사, 음독·훈독, 품사와 こそあど, 활용과 동사 그룹, 문장의 네 가지 모양, 질문과 대답',
goals:['일본어 문장이 한국어와 같은 순서로 만들어진다는 걸 알고, 조사가 하는 일 이해하기','한자·히라가나·가타카나가 문장 안에서 어떤 역할을 나눠 맡는지 알기','명사·동사·い형용사·な형용사·조사 같은 품사를 구별하기','활용(어간·어미)과 정중체·보통체가 무엇인지 알고 1장부터 나오는 문법 용어 읽기','명사·형용사·동사 문장의 현재·부정·과거 모양과 こそあど, 음독·훈독 미리 보기'],
html:`
<div class="box tip"><b>이 장은 "지도"예요</b>여기서 다 외울 필요는 없어요. 1장부터 나오는 설명(조사, 활용, ます형, 정중체…)이 무슨 말인지 알아들을 수 있게 미리 큰 그림을 보는 장이에요. 나중에 헷갈리면 이 장으로 돌아와 보세요.</div>

<h2>한국어와 거의 같은 순서</h2>
<p>일본어는 한국어와 어순이 거의 같아요. <b>"누가 + 무엇을 + 한다"</b> 순서로 말하고, 단어 뒤에 <b>조사</b>(은·는, 을·를 같은 말)를 붙여요. 그래서 한국어 문장을 단어 하나씩 바꿔 끼우면 일본어 문장이 되는 경우가 많아요.</p>
<div class="scroll"><table>
<tr><th>한국어</th><td>저</td><td>는</td><td>매일</td><td>빵</td><td>을</td><td>먹습니다</td></tr>
<tr><th>일본어</th><td class="jpf">私{わたし}</td><td class="jpf">は</td><td class="jpf">毎日{まいにち}</td><td class="jpf">パン</td><td class="jpf">を</td><td class="jpf">食{た}べます</td></tr>
<tr><th>역할</th><td>주제</td><td>조사</td><td>때</td><td>목적어</td><td>조사</td><td>서술어(끝)</td></tr>
</table></div>
<x>私{わたし}は毎日{まいにち}パンを食{た}べます。|저는 매일 빵을 먹습니다.</x>
<x>友達{ともだち}と図書館{としょかん}で勉強{べんきょう}します。|친구와 도서관에서 공부합니다.</x>
<p>꾸며 주는 말이 앞에 오는 것도 같아요. "<b>큰</b> 가방" = <span class="jpf">大{おお}きいかばん</span>, "<b>어제 산</b> 책" = <span class="jpf">昨日{きのう}買{か}った本{ほん}</span>.</p>

<h3>조사: 한국어 조사와 짝 맞추기</h3>
<p>조사는 단어 뒤에 붙어서 "이 말이 문장에서 무슨 역할인지" 알려 줘요. 처음에는 아래처럼 한국어 조사와 짝지어 외우면 쉬워요. 정확한 차이(특히 は와 が)는 5장에서 자세히 배워요.</p>
<div class="scroll"><table>
<tr><th>한국어</th><th>일본어</th><th>예</th></tr>
<tr><td>은·는 (주제)</td><td class="jpf">は <small>(wa로 읽음)</small></td><td class="jpf">私{わたし}は学生{がくせい}です。</td></tr>
<tr><td>이·가</td><td class="jpf">が</td><td class="jpf">雨{あめ}が降{ふ}ります。</td></tr>
<tr><td>을·를</td><td class="jpf">を <small>(o로 읽음)</small></td><td class="jpf">水{みず}を飲{の}みます。</td></tr>
<tr><td>에 (장소·시간·대상)</td><td class="jpf">に</td><td class="jpf">七時{しちじ}に起{お}きます。</td></tr>
<tr><td>에, 으로 (방향)</td><td class="jpf">へ <small>(e로 읽음)</small></td><td class="jpf">学校{がっこう}へ行{い}きます。</td></tr>
<tr><td>에서 (장소), 으로 (수단)</td><td class="jpf">で</td><td class="jpf">教室{きょうしつ}で食{た}べます。バスで行{い}きます。</td></tr>
<tr><td>와·과, 하고</td><td class="jpf">と</td><td class="jpf">母{はは}と話{はな}します。</td></tr>
<tr><td>도</td><td class="jpf">も</td><td class="jpf">私{わたし}も行{い}きます。</td></tr>
<tr><td>의</td><td class="jpf">の</td><td class="jpf">私{わたし}の本{ほん}</td></tr>
<tr><td>부터, 에서(출발)</td><td class="jpf">から</td><td class="jpf">九時{くじ}から</td></tr>
<tr><td>까지</td><td class="jpf">まで</td><td class="jpf">五時{ごじ}まで</td></tr>
</table></div>
<div class="box warn"><b>글자와 읽는 소리가 다른 조사 3개</b>조사로 쓸 때 <span class="jpf">は</span>는 "wa", <span class="jpf">へ</span>는 "e", <span class="jpf">を</span>는 "o"로 읽어요. 단어 안에서는 원래 소리예요: <span class="jpf">はな</span>(hana, 꽃), <span class="jpf">へや</span>(heya, 방).</div>

<h3>한국어와 조사가 달라지는 말</h3>
<p>대부분은 한국어 조사를 그대로 바꿔 끼우면 되지만, 아래 동사·형용사는 <b>한국어와 다른 조사</b>를 써요. 처음부터 묶음으로 외우면 틀리지 않아요.</p>
<div class="scroll"><table>
<tr><th>한국어</th><th>틀리기 쉬운 말</th><th>맞는 말</th></tr>
<tr><td>친구<b>를</b> 만나다</td><td class="jpf">✕ 友達{ともだち}を会{あ}う</td><td class="jpf">○ 友達{ともだち}<b>に</b>会{あ}う</td></tr>
<tr><td>버스<b>를</b> 타다</td><td class="jpf">✕ バスを乗{の}る</td><td class="jpf">○ バス<b>に</b>乗{の}る</td></tr>
<tr><td>음악<b>을</b> 좋아하다</td><td class="jpf">✕ 音楽{おんがく}を好{す}きです</td><td class="jpf">○ 音楽{おんがく}<b>が</b>好{す}きです</td></tr>
<tr><td>일본어<b>를</b> 알다(이해하다)</td><td class="jpf">✕ 日本語{にほんご}を分{わ}かります</td><td class="jpf">○ 日本語{にほんご}<b>が</b>分{わ}かります</td></tr>
<tr><td>일본어<b>를</b> 할 수 있다</td><td class="jpf">✕ 日本語{にほんご}をできます</td><td class="jpf">○ 日本語{にほんご}<b>が</b>できます</td></tr>
<tr><td>새 신발<b>을</b> 갖고 싶다</td><td class="jpf">✕ 新{あたら}しい靴{くつ}を欲{ほ}しい</td><td class="jpf">○ 新{あたら}しい靴{くつ}<b>が</b>欲{ほ}しい</td></tr>
<tr><td>선생님<b>이</b> 되다</td><td class="jpf">✕ 先生{せんせい}がなる</td><td class="jpf">○ 先生{せんせい}<b>に</b>なる</td></tr>
</table></div>
<div class="box note"><b>は와 が, 첫 맛보기</b><span class="jpf">は</span>는 "<b>~로 말하자면</b>" 하고 이야기의 주제를 꺼낼 때, <span class="jpf">が</span>는 "<b>바로 그게</b>" 하고 누가·무엇이를 콕 집을 때 써요.
<br><span class="jpf">私{わたし}は学生{がくせい}です。</span> 저로 말하자면 학생이에요. (주제)
<br><span class="jpf">誰{だれ}が来{き}ましたか。― キムさんが来{き}ました。</span> 누가 왔어요? ― 김 씨가 왔어요. (콕 집기)
<br>의문사(<span class="jpf">誰{だれ}・何{なに}・どこ</span>) 뒤와 그 대답에는 <span class="jpf">が</span>를 써요. 나머지 차이는 5장에서 하나씩 정리해요.</div>

<h2>한국어와 다른 점 6가지</h2>
<div class="scroll"><table>
<tr><th></th><th>다른 점</th><th>예</th></tr>
<tr><td>1</td><td><b>띄어쓰기를 안 해요.</b> 한자와 가나가 섞여 있어서 어디서 끊기는지 보여요.</td><td class="jpf">私{わたし}は日本{にほん}へ行{い}きます。</td></tr>
<tr><td>2</td><td><b>주어("나는")를 자주 빼요.</b> 누가 하는지 뻔하면 말하지 않아요.</td><td class="jpf">（私{わたし}は）昨日{きのう}、映画{えいが}を見{み}ました。</td></tr>
<tr><td>3</td><td><b>질문은 끝에 か</b>를 붙여요. 말투는 그대로예요.</td><td class="jpf">学生{がくせい}ですか。</td></tr>
<tr><td>4</td><td><b>명사와 명사 사이에 の</b>를 꼭 넣어요. "학교 선생님" → 학교<b>의</b> 선생님</td><td class="jpf">学校{がっこう}の先生{せんせい}</td></tr>
<tr><td>5</td><td><b>높임은 문장 끝에서</b> 정해져요. 끝을 です・ます로 하면 존댓말, だ・る로 하면 반말.</td><td class="jpf">行{い}きます / 行{い}く</td></tr>
<tr><td>6</td><td><b>한자를 일본식으로 읽어요.</b> 같은 한자라도 소리가 달라서 읽는 법을 따로 외워야 해요.</td><td class="jpf">学生{がくせい} (학생 → 가쿠세이)</td></tr>
</table></div>

<h2>세 가지 글자의 역할 나누기</h2>
<p>일본어 문장에는 세 글자가 섞여 있는데, 아무렇게나 섞는 게 아니라 역할이 정해져 있어요.</p>
<div class="scroll"><table>
<tr><th>글자</th><th>맡는 부분</th><th>예</th></tr>
<tr><td>한자</td><td>뜻을 가진 부분: 명사, 동사·형용사의 앞부분</td><td class="jpf">学校{がっこう}、食{た}べる、高{たか}い</td></tr>
<tr><td>히라가나</td><td>조사, 동사·형용사의 끝(어미), です・ます, 한자로 안 쓰는 말</td><td class="jpf">は・を・ます・とても</td></tr>
<tr><td>가타카나</td><td>외래어(영어 등에서 온 말), 외국 이름, 의성어, 강조</td><td class="jpf">パン、スマホ、キム、ワンワン</td></tr>
</table></div>
<x>キムさんは毎朝{まいあさ}コーヒーを飲{の}みます。|김 씨는 매일 아침 커피를 마십니다.</x>
<p>위 문장을 나눠 보면 <span class="jpf">キム</span>(가타카나: 외국 이름) <span class="jpf">さん・は</span>(히라가나) <span class="jpf">毎朝{まいあさ}</span>(한자: 명사) <span class="jpf">コーヒー</span>(가타카나: 외래어) <span class="jpf">を</span>(히라가나: 조사) <span class="jpf">飲{の}</span>(한자: 동사 앞부분) <span class="jpf">みます</span>(히라가나: 끝부분)예요.</p>
<div class="box note"><b>오쿠리가나: 한자 뒤에 붙은 히라가나</b><span class="jpf">食{た}べる</span>의 <span class="jpf">べる</span>, <span class="jpf">高{たか}い</span>의 <span class="jpf">い</span>처럼 한자 뒤에 붙어서 모양이 바뀌는 부분을 <b>오쿠리가나</b>라고 해요. 동사·형용사가 "먹다→먹고→먹었다"처럼 바뀔 때 이 부분이 바뀌어요.</div>

<h3>한자 읽는 법: 음독과 훈독</h3>
<p>한자 하나에 읽는 법이 보통 두 가지 이상 있어요. 중국에서 한자와 함께 들어온 소리를 <b>음독</b>(<span class="jpf">音読{おんよ}み</span>), 원래 있던 일본말을 한자에 맞춘 읽기를 <b>훈독</b>(<span class="jpf">訓読{くんよ}み</span>)이라고 해요.</p>
<div class="scroll"><table>
<tr><th>한자</th><th>음독 (주로 두 글자 단어)</th><th>훈독 (주로 한 글자 + 히라가나)</th></tr>
<tr><td class="jpf">山</td><td class="jpf">さん — 富士山{ふじさん}(후지산)</td><td class="jpf">やま — 山{やま}(산)</td></tr>
<tr><td class="jpf">水</td><td class="jpf">すい — 水曜日{すいようび}(수요일)</td><td class="jpf">みず — 水{みず}(물)</td></tr>
<tr><td class="jpf">人</td><td class="jpf">じん・にん — 韓国人{かんこくじん}、三人{さんにん}</td><td class="jpf">ひと — 人{ひと}(사람)</td></tr>
<tr><td class="jpf">大</td><td class="jpf">だい — 大学{だいがく}(대학)</td><td class="jpf">おお — 大{おお}きい(크다)</td></tr>
<tr><td class="jpf">食</td><td class="jpf">しょく — 食堂{しょくどう}(식당)</td><td class="jpf">た — 食{た}べる(먹다)</td></tr>
</table></div>
<div class="box tip"><b>한국 사람만의 무기: 한자음 받침 규칙</b>음독은 한국 한자음과 닮은 경우가 많아요. 받침을 보면 일본 소리를 짐작할 수 있어요.
<ul>
<li>ㄱ 받침 → <span class="jpf">く・き</span>: 학 <span class="jpf">がく</span>, 국 <span class="jpf">こく</span>, 식 <span class="jpf">しょく</span></li>
<li>ㄴ·ㅁ 받침 → <span class="jpf">ん</span>: 산 <span class="jpf">さん</span>, 금 <span class="jpf">きん</span>, 신 <span class="jpf">しん</span></li>
<li>ㅇ 받침 → 장음(<span class="jpf">う・い</span>): 생 <span class="jpf">せい</span>, 동 <span class="jpf">どう</span>, 경 <span class="jpf">けい</span></li>
<li>ㄹ 받침 → <span class="jpf">つ・ち</span>: 월 <span class="jpf">げつ</span>, 일 <span class="jpf">いち・にち</span>, 실 <span class="jpf">しつ</span></li>
<li>ㅂ 받침 → <span class="jpf">う</span>(옛날엔 ふ): 십 <span class="jpf">じゅう</span>, 습 <span class="jpf">しゅう</span></li>
</ul>
그래서 학생 → <span class="jpf">がくせい</span>, 교실 → <span class="jpf">きょうしつ</span>, 운동 → <span class="jpf">うんどう</span>처럼 처음 보는 단어도 읽기를 짐작할 수 있어요. 100% 맞지는 않지만 한자 공부(K장)가 훨씬 쉬워져요.</div>
<div class="box note"><b>뒤에 붙으면 소리가 탁해지기도 해요</b>두 말이 합쳐질 때 뒷말 첫소리가 탁음이 되는 일이 있어요: <span class="jpf">本{ほん}＋棚{たな}→本棚{ほんだな}</span>(책장), <span class="jpf">人{ひと}＋人{ひと}→人々{ひとびと}</span>(사람들). 이걸 <b>연탁</b>이라고 해요. 단어마다 달라서 나올 때마다 외우면 돼요.</div>

<h3>후리가나와 문장 부호</h3>
<p>한자 위에 작게 단 읽는 법을 <b>후리가나</b>(<span class="jpf">振{ふ}り仮名{がな}</span>)라고 해요. 이 책은 모든 한자에 후리가나가 있고, 위쪽 <b>후리가나</b> 버튼으로 끄고 켤 수 있어요. 읽기에 익숙해지면 꺼 보세요.</p>
<div class="scroll"><table>
<tr><th>부호</th><th>이름</th><th>쓰임</th></tr>
<tr><td class="jpf">。</td><td>마루 (마침표)</td><td>문장 끝. 질문도 원래 。로 끝내요.</td></tr>
<tr><td class="jpf">、</td><td>텐 (쉼표)</td><td>문장 중간에서 끊을 때</td></tr>
<tr><td class="jpf">「 」</td><td>가기카코 (따옴표)</td><td>대화, 인용. 한국어의 " "</td></tr>
<tr><td class="jpf">『 』</td><td>겹낫표</td><td>책·영화 제목, 따옴표 안의 따옴표</td></tr>
<tr><td class="jpf">ー</td><td>장음 부호</td><td>가타카나 장음: <span class="jpf">ケーキ</span></td></tr>
<tr><td class="jpf">・</td><td>나카텐</td><td>외래어 사이, 나열: <span class="jpf">アイス・クリーム</span></td></tr>
<tr><td class="jpf">〜</td><td>물결</td><td>"~부터 ~까지", 문법에서 "어떤 말"을 대신</td></tr>
</table></div>
<div class="box col"><b>세로쓰기(縦書{たてが}き)</b>일본의 국어 교과서, 소설, 신문, 국어 시험은 세로로 써요. <b>오른쪽 줄부터 위에서 아래로</b> 읽고, 다음 줄은 왼쪽으로 넘어가요. 책도 오른쪽으로 넘기는 방향이에요. 수학·영어 교과서와 이 책 같은 가로쓰기(<span class="jpf">横書{よこが}き</span>)는 한국어처럼 읽어요.</div>

<h2>품사: 단어의 종류</h2>
<p>문법 설명은 "동사 뒤에는…", "い형용사는…"처럼 단어의 종류(품사)로 말해요. 일본어는 끝 글자만 보고도 품사를 짐작할 수 있는 경우가 많아요.</p>
<div class="scroll"><table>
<tr><th>품사</th><th>하는 일</th><th>알아보는 법</th><th>예</th></tr>
<tr><td>명사</td><td>이름 (사람·물건·때·장소)</td><td>모양이 안 바뀜</td><td class="jpf">学校{がっこう}、本{ほん}、明日{あした}</td></tr>
<tr><td>대명사</td><td>명사 대신</td><td>こ・そ・あ・ど, 사람</td><td class="jpf">私{わたし}、これ、どこ</td></tr>
<tr><td>동사</td><td>움직임·상태 (~하다)</td><td>기본형이 <b>う단</b>(う・く・す・つ・ぬ・む・る…)으로 끝남</td><td class="jpf">行{い}く、飲{の}む、食{た}べる</td></tr>
<tr><td>い형용사</td><td>성질·상태 (~하다/~ㄴ)</td><td>기본형이 <b>い</b>로 끝남</td><td class="jpf">高{たか}い、おいしい</td></tr>
<tr><td>な형용사</td><td>성질·상태</td><td>명사 앞에서 <b>な</b>가 붙음</td><td class="jpf">静{しず}かな、好{す}きな</td></tr>
<tr><td>부사</td><td>동사·형용사를 꾸밈</td><td>모양이 안 바뀜</td><td class="jpf">とても、よく、もう</td></tr>
<tr><td>조사</td><td>단어의 역할 표시</td><td>짧은 히라가나</td><td class="jpf">は、を、に、で</td></tr>
<tr><td>조동사</td><td>뒤에 붙어 뜻 더하기 (존댓말·부정·과거)</td><td>히라가나</td><td class="jpf">です、ます、ない、た</td></tr>
<tr><td>접속사</td><td>문장 잇기</td><td>문장 앞</td><td class="jpf">そして、でも</td></tr>
<tr><td>감동사</td><td>대답·감탄</td><td>혼자 쓰임</td><td class="jpf">はい、いいえ、ええ</td></tr>
</table></div>
<h3>こそあど: 이·그·저·어느</h3>
<p>가리키는 말은 첫 글자 <span class="jpf">こ・そ・あ・ど</span>만 바뀌는 규칙이 있어요. 표 하나로 16개를 한꺼번에 외울 수 있어요.</p>
<div class="scroll"><table>
<tr><th></th><th>こ (나에게 가까이)</th><th>そ (상대에게 가까이)</th><th>あ (둘 다에게 멀리)</th><th>ど (질문)</th></tr>
<tr><td>물건</td><td class="jpf">これ 이것</td><td class="jpf">それ 그것</td><td class="jpf">あれ 저것</td><td class="jpf">どれ 어느 것</td></tr>
<tr><td>명사 앞</td><td class="jpf">この 이</td><td class="jpf">その 그</td><td class="jpf">あの 저</td><td class="jpf">どの 어느</td></tr>
<tr><td>장소</td><td class="jpf">ここ 여기</td><td class="jpf">そこ 거기</td><td class="jpf">あそこ 저기</td><td class="jpf">どこ 어디</td></tr>
<tr><td>방향·정중</td><td class="jpf">こちら 이쪽</td><td class="jpf">そちら 그쪽</td><td class="jpf">あちら 저쪽</td><td class="jpf">どちら 어느 쪽</td></tr>
</table></div>
<x>これは何{なん}ですか。― それは辞書{じしょ}です。|이건 뭐예요? ― 그건 사전이에요.</x>
<div class="box warn"><b>この·その·あの 뒤에는 꼭 명사</b><span class="jpf">これ</span>는 혼자 쓰고, <span class="jpf">この</span>는 뒤에 명사가 와야 해요. <span class="jpf">✕ この は本{ほん}です</span> → <span class="jpf">○ これは本{ほん}です / この本{ほん}は私{わたし}のです</span>.</div>

<div class="box warn"><b>きれい・きらい는 な형용사</b>い로 끝나지만 な형용사인 단어가 몇 개 있어요: <span class="jpf">きれい</span>(예쁘다), <span class="jpf">きらい</span>(싫다), <span class="jpf">ゆうめい</span>(유명하다). 명사 앞에서 <span class="jpf">きれいな花{はな}</span>처럼 な가 붙는 걸로 구별해요. 3장에서 자세히 배워요.</div>

<h2>활용: 끝부분이 바뀌는 것</h2>
<p>한국어에서 "먹<b>다</b> → 먹<b>고</b> → 먹<b>어서</b> → 먹<b>었다</b>"처럼 끝이 바뀌듯, 일본어 동사·형용사도 끝이 바뀌어요. 이걸 <b>활용</b>이라고 해요. 바뀌지 않는 앞부분을 <b>어간</b>, 바뀌는 끝부분을 <b>어미</b>라고 해요.</p>
<div class="scroll"><table>
<tr><th>형 이름</th><th class="jpf">食{た}べる (먹다)</th><th class="jpf">書{か}く (쓰다)</th><th>뜻</th><th>배우는 곳</th></tr>
<tr><td>사전형 (기본형)</td><td class="jpf">食{た}べる</td><td class="jpf">書{か}く</td><td>먹다 / 먹는다 (반말)</td><td>4장</td></tr>
<tr><td>ます형</td><td class="jpf">食{た}べます</td><td class="jpf">書{か}きます</td><td>먹습니다 (존댓말)</td><td>4장</td></tr>
<tr><td>て형</td><td class="jpf">食{た}べて</td><td class="jpf">書{か}いて</td><td>먹고, 먹어서</td><td>6장</td></tr>
<tr><td>ない형</td><td class="jpf">食{た}べない</td><td class="jpf">書{か}かない</td><td>안 먹는다</td><td>7장</td></tr>
<tr><td>た형</td><td class="jpf">食{た}べた</td><td class="jpf">書{か}いた</td><td>먹었다</td><td>7장</td></tr>
</table></div>
<p>사전에 실린 모양이 <b>사전형</b>이고, 여기에 여러 끝을 붙여 뜻을 만들어요. 동사는 바뀌는 방법에 따라 <b>1그룹·2그룹·3그룹</b>으로 나뉘어요. 자세한 활용은 4장에서 배우지만, 나누는 법은 지금 알아 두면 좋아요.</p>
<div class="scroll"><table>
<tr><th>그룹</th><th>알아보는 법</th><th>예</th></tr>
<tr><td>3그룹</td><td><span class="jpf">する</span>(하다)와 <span class="jpf">来{く}る</span>(오다) 두 개뿐. <span class="jpf">勉強{べんきょう}する</span>처럼 명사+する도 여기.</td><td class="jpf">する、来{く}る、勉強{べんきょう}する</td></tr>
<tr><td>2그룹</td><td><span class="jpf">る</span>로 끝나고, <span class="jpf">る</span> 바로 앞 글자가 <b>い단</b>이나 <b>え단</b></td><td class="jpf">見{み}る(み=い단)、食{た}べる(べ=え단)、起{お}きる、寝{ね}る</td></tr>
<tr><td>1그룹</td><td>나머지 전부. <span class="jpf">る</span>가 아닌 글자로 끝나거나, <span class="jpf">る</span> 앞이 あ・う・お단</td><td class="jpf">書{か}く、飲{の}む、話{はな}す、分{わ}かる(か=あ단)、乗{の}る(の=お단)</td></tr>
</table></div>
<div class="box warn"><b>생김새는 2그룹인데 1그룹인 동사</b><span class="jpf">帰{かえ}る(돌아가다)、入{はい}る(들어가다)、走{はし}る(달리다)、知{し}る(알다)、切{き}る(자르다)</span>는 2그룹처럼 생겼지만 1그룹이에요. 자주 쓰는 것들이라 지금 이름만 기억해 두세요.</div>

<h2>말투: 정중체와 보통체</h2>
<p>일본어는 문장 끝 모양으로 존댓말과 반말이 갈려요. 이 책에서는 존댓말을 <b>정중체</b>(です・ます체), 반말을 <b>보통체</b>라고 불러요.</p>
<div class="scroll"><table>
<tr><th></th><th>정중체 (존댓말)</th><th>보통체 (반말)</th><th>글말 (논문·신문)</th></tr>
<tr><td>명사</td><td class="jpf">学生{がくせい}です</td><td class="jpf">学生{がくせい}だ</td><td class="jpf">学生{がくせい}である</td></tr>
<tr><td>동사</td><td class="jpf">食{た}べます</td><td class="jpf">食{た}べる</td><td class="jpf">食{た}べる</td></tr>
<tr><td>い형용사</td><td class="jpf">高{たか}いです</td><td class="jpf">高{たか}い</td><td class="jpf">高{たか}い</td></tr>
<tr><td>쓰는 상대</td><td>선생님, 선배, 처음 만난 사람, 가게 직원</td><td>친구, 가족, 후배</td><td>보고서, 작문, 신문</td></tr>
</table></div>
<div class="box tip"><b>처음에는 정중체부터</b>유학 첫날부터 쓰는 말은 정중체예요. 정중체는 누구에게 써도 실례가 안 되니까 1~6장은 정중체로 연습하고, 7장에서 친구와 쓰는 보통체를 배워요. 더 높이는 말(경어)은 12장에서 배워요.</div>

<h2>문장의 네 가지 모양 (정중체)</h2>
<p>일본어 문장은 끝에 오는 말에 따라 <b>명사 문장, な형용사 문장, い형용사 문장, 동사 문장</b> 네 가지로 나뉘어요. 각각 "~이다 / ~이 아니다 / ~이었다 / ~이 아니었다"를 만드는 모양이 정해져 있어요. 1~4장에서 하나씩 배우는 내용을 한 표로 미리 보면 이래요.</p>
<div class="scroll"><table>
<tr><th></th><th>현재</th><th>현재 부정</th><th>과거</th><th>과거 부정</th></tr>
<tr><td>명사<br><small>학생</small></td><td class="jpf">学生{がくせい}です</td><td class="jpf">学生{がくせい}ではありません</td><td class="jpf">学生{がくせい}でした</td><td class="jpf">学生{がくせい}ではありませんでした</td></tr>
<tr><td>な형용사<br><small>조용하다</small></td><td class="jpf">静{しず}かです</td><td class="jpf">静{しず}かではありません</td><td class="jpf">静{しず}かでした</td><td class="jpf">静{しず}かではありませんでした</td></tr>
<tr><td>い형용사<br><small>비싸다</small></td><td class="jpf">高{たか}いです</td><td class="jpf">高{たか}くないです</td><td class="jpf">高{たか}かったです</td><td class="jpf">高{たか}くなかったです</td></tr>
<tr><td>동사<br><small>먹다</small></td><td class="jpf">食{た}べます</td><td class="jpf">食{た}べません</td><td class="jpf">食{た}べました</td><td class="jpf">食{た}べませんでした</td></tr>
</table></div>
<ul>
<li><b>명사와 な형용사는 모양이 똑같아요.</b> 뒤에 <span class="jpf">です・ではありません・でした</span>를 붙이면 끝. 말할 때는 <span class="jpf">ではありません</span> 대신 <span class="jpf">じゃないです</span>도 많이 써요.</li>
<li><b>い형용사는 자기 끝의 い가 바뀌어요.</b> <span class="jpf">高{たか}い→高{たか}くない→高{たか}かった</span>. <span class="jpf">です</span>는 맨 뒤에 장식처럼 붙을 뿐이에요.</li>
<li><b>동사는 ます가 바뀌어요.</b> <span class="jpf">ます→ません→ました→ませんでした</span>.</li>
</ul>
<x>昨日{きのう}は雨{あめ}でした。|어제는 비였어요. (명사 과거)</x>
<x>この部屋{へや}は静{しず}かではありません。|이 방은 조용하지 않아요. (な형용사 부정)</x>
<x>テストは難{むずか}しかったです。|시험은 어려웠어요. (い형용사 과거)</x>
<x>朝{あさ}ごはんを食{た}べませんでした。|아침밥을 안 먹었어요. (동사 과거 부정)</x>
<div class="box warn"><b>한국 학생이 제일 많이 틀리는 것</b><span class="jpf">✕ 難{むずか}しいでした</span> → <span class="jpf">○ 難{むずか}しかったです</span>. い형용사의 과거는 <span class="jpf">でした</span>가 아니라 <span class="jpf">かった</span>로 만들어요. 또 <span class="jpf">いい</span>(좋다)는 바뀔 때 <span class="jpf">よくない・よかった</span>로 모양이 달라지는 예외예요.</div>

<h2>질문하고 대답하기</h2>
<p>문장 끝에 <span class="jpf">か</span>만 붙이면 질문이 돼요. 말할 때는 끝을 살짝 올려요.</p>
<div class="scroll"><table>
<tr><th>질문</th><th>"네"</th><th>"아니요"</th></tr>
<tr><td class="jpf">学生{がくせい}ですか。</td><td class="jpf">はい、そうです。</td><td class="jpf">いいえ、違{ちが}います。/ いいえ、学生{がくせい}ではありません。</td></tr>
<tr><td class="jpf">コーヒーを飲{の}みますか。</td><td class="jpf">はい、飲{の}みます。</td><td class="jpf">いいえ、飲{の}みません。</td></tr>
<tr><td class="jpf">寒{さむ}いですか。</td><td class="jpf">はい、寒{さむ}いです。</td><td class="jpf">いいえ、寒{さむ}くないです。</td></tr>
</table></div>
<div class="box note"><b>"네·아니요"는 한국어와 같은 방향이에요</b>영어와 달리 일본어는 <b>상대 말이 맞으면 はい, 틀리면 いいえ</b>예요. 그래서 <span class="jpf">食{た}べませんでしたか。</span>(안 먹었어요?)에 "응, 안 먹었어"는 <span class="jpf">はい、食{た}べませんでした。</span>예요. 한국어 감각 그대로 말하면 돼요. 친구에게는 <span class="jpf">うん</span>(응) / <span class="jpf">ううん</span>(아니), 부드럽게는 <span class="jpf">ええ</span>(네)를 써요.</div>
<div class="box tip"><b>의문사 + か = "누군가·어딘가"</b><span class="jpf">誰{だれ}か</span>(누군가), <span class="jpf">何{なに}か</span>(뭔가), <span class="jpf">どこか</span>(어딘가), <span class="jpf">いつか</span>(언젠가). <span class="jpf">誰{だれ}か来{き}ましたか。</span>(누군가 왔어요?)처럼 써요.</div>

<h2>이 책에 자주 나오는 문법 용어</h2>
<div class="scroll"><table>
<tr><th>용어</th><th>뜻</th><th>예</th></tr>
<tr><td>주제</td><td>"~은/는", 무엇에 대한 이야기인지</td><td class="jpf"><b>私{わたし}は</b>学生{がくせい}です</td></tr>
<tr><td>주어</td><td>동작·상태의 주인, 주로 が</td><td class="jpf"><b>雨{あめ}が</b>降{ふ}る</td></tr>
<tr><td>목적어</td><td>"~을/를", 주로 を</td><td class="jpf"><b>本{ほん}を</b>読{よ}む</td></tr>
<tr><td>서술어</td><td>문장 끝에서 "어떻다/한다"를 말하는 부분</td><td class="jpf">本{ほん}を<b>読{よ}みます</b></td></tr>
<tr><td>수식</td><td>앞에서 꾸며 주는 것</td><td class="jpf"><b>新{あたら}しい</b>本{ほん}</td></tr>
<tr><td>접속</td><td>"~에 붙는다", 어떤 형 뒤에 무엇이 오는지</td><td>"동사 ます형 + たい" = <span class="jpf">食{た}べたい</span></td></tr>
<tr><td>〜</td><td>문법 설명에서 "어떤 말"이 들어가는 자리</td><td>〜てください = 〜해 주세요</td></tr>
<tr><td>N, V, A</td><td>명사(Noun), 동사(Verb), 형용사(Adjective)의 약자</td><td>N + の + N</td></tr>
</table></div>

<h2>한 문장씩 뜯어 읽기</h2>
<p>지금은 다 몰라도 괜찮아요. 아래처럼 단어와 조사로 나누는 연습을 하면, 1장부터 새 문장이 나올 때 훨씬 빨리 읽혀요.</p>
<div class="scroll"><table>
<tr><th class="jpf">明日{あした}</th><th class="jpf">友達{ともだち}</th><th class="jpf">と</th><th class="jpf">映画{えいが}</th><th class="jpf">を</th><th class="jpf">見{み}ます</th></tr>
<tr><td>내일 (명사: 때)</td><td>친구 (명사)</td><td>~와 (조사)</td><td>영화 (명사)</td><td>~를 (조사)</td><td>봅니다 (동사 ます형)</td></tr>
</table></div>
<x>明日{あした}友達{ともだち}と映画{えいが}を見{み}ます。|내일 친구와 영화를 봅니다.</x>
<div class="scroll"><table>
<tr><th class="jpf">この</th><th class="jpf">ケーキ</th><th class="jpf">は</th><th class="jpf">とても</th><th class="jpf">おいしいです</th></tr>
<tr><td>이 (연체사: 명사 앞)</td><td>케이크 (명사, 가타카나)</td><td>~는 (조사)</td><td>아주 (부사)</td><td>맛있습니다 (い형용사+です)</td></tr>
</table></div>
<x>このケーキはとてもおいしいです。|이 케이크는 아주 맛있습니다.</x>
<div class="scroll"><table>
<tr><th class="jpf">兄{あに}</th><th class="jpf">は</th><th class="jpf">東京{とうきょう}</th><th class="jpf">の</th><th class="jpf">大学{だいがく}</th><th class="jpf">で</th><th class="jpf">勉強{べんきょう}しています</th></tr>
<tr><td>(우리) 형·오빠</td><td>~는</td><td>도쿄</td><td>~의</td><td>대학</td><td>~에서</td><td>공부하고 있습니다 (6장)</td></tr>
</table></div>
<x>兄{あに}は東京{とうきょう}の大学{だいがく}で勉強{べんきょう}しています。|형(오빠)은 도쿄의 대학에서 공부하고 있습니다.</x>

<h2>연습 문제</h2>
<div class="qset">
<mc a="2" e="일본어도 한국어처럼 '누가-무엇을-한다' 순서예요.">「저는 물을 마십니다」의 일본어 어순으로 맞는 것은?|飲{の}みます 私{わたし}は 水{みず}を|私{わたし}は 水{みず}を 飲{の}みます|水{みず}を 飲{の}みます 私{わたし}は|私{わたし}は 飲{の}みます 水{みず}を</mc>
<mc a="3" e="조사 は는 wa로 읽어요.">「私{わたし}は」의 は는 어떻게 읽나요?|ha|ba|wa|e</mc>
<mc a="1" e="방향의 조사 へ는 e로 읽어요.">「学校{がっこう}へ行{い}きます」의 へ는 어떻게 읽나요?|e|he|we|ni</mc>
<mc a="2" e="을·를에 해당하는 조사는 を(o로 읽음)예요.">한국어 "을·를"에 해당하는 조사는?|が|を|に|で</mc>
<mc a="4" e="장소에서 무엇을 할 때는 で(~에서)를 써요.">「図書館{としょかん}＿勉強{べんきょう}します」(도서관에서 공부합니다)의 빈칸은?|を|へ|が|で</mc>
<mc a="1" e="명사와 명사 사이에는 の를 꼭 넣어요.">"학교 선생님"을 일본어로 맞게 쓴 것은?|学校{がっこう}の先生{せんせい}|学校{がっこう}先生{せんせい}|学校{がっこう}が先生{せんせい}|学校{がっこう}を先生{せんせい}</mc>
<mc a="3" e="외래어는 가타카나로 써요.">외래어(영어 등에서 온 말)를 쓰는 글자는?|한자|히라가나|가타카나|로마자</mc>
<mc a="2" e="조사와 동사의 끝부분은 히라가나로 써요.">조사(は・を)와 동사의 끝부분(ます)을 쓰는 글자는?|한자|히라가나|가타카나|숫자</mc>
<mc a="4" e="동사의 기본형은 う단(う・く・す・つ・ぬ・む・る…)으로 끝나요.">다음 중 동사는?|学校{がっこう}|高{たか}い|とても|飲{の}む</mc>
<mc a="1" e="기본형이 い로 끝나고 명사 앞에서도 그대로 쓰는 말은 い형용사예요.">다음 중 い형용사는?|高{たか}い|静{しず}か|食{た}べる|明日{あした}</mc>
<mc a="3" e="きれい는 い로 끝나지만 명사 앞에서 きれいな가 되는 な형용사예요.">다음 중 な형용사는?|おいしい|大{おお}きい|きれい|新{あたら}しい</mc>
<mc a="2" e="문장 끝을 です・ます로 하면 정중체(존댓말)예요.">선생님께 말할 때 맞는 말투는?|行{い}く|行{い}きます|行{い}くよ|行{い}こう</mc>
<mc a="4" e="食べる→食べます/食べない/食べた처럼 끝이 바뀌는 것을 활용이라고 해요.">「食{た}べる→食{た}べます→食{た}べた」처럼 끝이 바뀌는 것을 뭐라고 하나요?|수식|조사|주제|활용</mc>
<mc a="2" e="일본어 질문은 끝에 か를 붙여요.">「학생입니까?」를 일본어로 하면?|学生{がくせい}ですね。|学生{がくせい}ですか。|学生{がくせい}ですよ。|学生{がくせい}でした。</mc>
<mc a="3" e="세로쓰기는 오른쪽 줄부터 위에서 아래로 읽어요.">세로쓰기(縦書{たてが}き) 글은 어디서부터 읽나요?|왼쪽 줄, 아래에서 위로|왼쪽 줄, 위에서 아래로|오른쪽 줄, 위에서 아래로|가운데부터</mc>
<mc a="1" e="「 」는 대화나 인용에 쓰는 따옴표예요.">일본어에서 대화를 옮겨 적을 때 쓰는 따옴표는?|「 」|《 》|＜ ＞|【 】</mc>
<mc a="4" e="일본어는 띄어쓰기를 하지 않아요.">일본어 문장의 띄어쓰기는?|단어마다 띄운다|조사 앞에서 띄운다|문장 끝에서만 띄운다|띄어 쓰지 않는다</mc>
<mc a="2" e="주어가 뻔할 때는 '私は'를 빼는 게 자연스러워요.">「（私{わたし}は）昨日{きのう}映画{えいが}を見{み}ました」에서 괄호 부분은?|꼭 말해야 한다|빼도 자연스럽다|は를 が로 바꿔야 한다|문장 끝에 와야 한다</mc>
<mc a="3" e="'~를 만나다'는 に会う예요. 한국어와 조사가 달라요.">「友達{ともだち}＿会{あ}います」(친구를 만납니다)의 빈칸은?|を|が|に|で</mc>
<mc a="2" e="好き는 '~が好き'로 써요.">「音楽{おんがく}＿好{す}きです」(음악을 좋아합니다)의 빈칸은?|を|が|に|へ</mc>
<mc a="4" e="탈것을 탈 때는 に乗る예요.">「バス＿乗{の}ります」(버스를 탑니다)의 빈칸은?|を|で|と|に</mc>
<mc a="1" e="의문사 誰(누구) 뒤에는 が를 써요.">「誰{だれ}＿来{き}ましたか」의 빈칸으로 맞는 것은?|が|は|を|の</mc>
<mc a="3" e="명사의 과거 정중체는 でした예요.">"어제는 비였습니다"를 맞게 쓴 것은?|昨日{きのう}は雨{あめ}です。|昨日{きのう}は雨{あめ}だでした。|昨日{きのう}は雨{あめ}でした。|昨日{きのう}は雨{あめ}かったです。</mc>
<mc a="2" e="い형용사의 과거는 い를 かった로 바꿔요. 難しいでした는 틀린 말이에요.">"시험은 어려웠습니다"를 맞게 쓴 것은?|テストは難{むずか}しいでした。|テストは難{むずか}しかったです。|テストは難{むずか}しくでした。|テストは難{むずか}しだったです。</mc>
<mc a="4" e="な형용사의 부정은 명사처럼 ではありません을 붙여요.">"이 방은 조용하지 않습니다"를 맞게 쓴 것은?|この部屋{へや}は静{しず}かくないです。|この部屋{へや}は静{しず}かないです。|この部屋{へや}は静{しず}かません。|この部屋{へや}は静{しず}かではありません。</mc>
<mc a="1" e="동사 정중체 과거 부정은 ませんでした예요.">"아침밥을 안 먹었습니다"의 끝부분은?|食{た}べませんでした|食{た}べないでした|食{た}べましたない|食{た}べくなかったです</mc>
<mc a="2" e="いい는 바뀔 때 よ로 시작해요: よくない, よかった.">「いい」(좋다)의 과거 정중체는?|いかったです|よかったです|いいでした|よいでした</mc>
<mc a="3" e="상대에게 가까운 물건은 それ(그것)예요.">상대가 들고 있는 물건을 가리키는 말은?|これ|あれ|それ|どれ</mc>
<mc a="4" e="둘 다에게 먼 장소는 あそこ(저기)예요.">"저기"를 일본어로 하면?|ここ|そこ|どこ|あそこ</mc>
<mc a="1" e="この・その・あの 뒤에는 명사가 와야 해요.">빈칸에 맞는 것은? 「＿＿本{ほん}は私{わたし}のです」(이 책은 제 것입니다)|この|これ|ここ|こちら</mc>
<mc a="2" e="중국에서 들어온 소리로 읽는 것을 음독이라고 해요. 学生(がくせい)는 한국 한자음 '학생'과 닮았어요.">「学生{がくせい}」처럼 한국 한자음과 비슷한 읽기는?|훈독|음독|후리가나|오쿠리가나</mc>
<mc a="1" e="山을 やま로 읽는 것은 원래 일본말을 맞춘 훈독이에요.">「山{やま}」의 やま는 어떤 읽기?|훈독|음독|장음|요음</mc>
<mc a="3" e="ㅇ 받침 한자는 일본 음독에서 장음(う・い)이 되는 경우가 많아요: 생→せい, 동→どう.">한국 한자음의 ㅇ 받침(생, 동, 경)은 일본 음독에서 보통 어떻게 될까요?|ん이 된다|つ가 된다|장음(う・い)이 된다|사라진다</mc>
<mc a="4" e="る 앞이 え단(べ)이라 食べる는 2그룹이에요.">다음 중 2그룹 동사는?|書{か}く|飲{の}む|帰{かえ}る|食{た}べる</mc>
<mc a="2" e="帰る는 2그룹처럼 생겼지만 1그룹인 예외 동사예요.">「帰{かえ}る」는 몇 그룹?|2그룹|1그룹|3그룹|그룹이 없다</mc>
<mc a="1" e="일본어도 상대 말이 맞으면 はい예요. '안 먹었어요?'에 '네, 안 먹었어요'.">「食{た}べませんでしたか」(안 먹었어요?)에 "응, 안 먹었어요"라고 답할 때는?|はい、食{た}べませんでした。|いいえ、食{た}べませんでした。|はい、食{た}べました。|いいえ、食{た}べました。</mc>
<qz>「キムさんは毎朝{まいあさ}コーヒーを飲{の}みます」에서 가타카나로 쓴 말 두 개와 그 이유는?||<span class="jpf">キム</span>(외국 사람 이름), <span class="jpf">コーヒー</span>(외래어). 외국 이름과 외래어는 가타카나로 써요.</qz>
<qz>「友達{ともだち}と図書館{としょかん}で本{ほん}を読{よ}みます」를 단어와 조사로 나눠 보세요.||<span class="jpf">友達{ともだち}／と／図書館{としょかん}／で／本{ほん}／を／読{よ}みます</span> — 친구／와／도서관／에서／책／을／읽습니다</qz>
<qz>"나는 학생이다"를 정중체와 보통체로 각각 말해 보세요.||정중체: <span class="jpf">私{わたし}は学生{がくせい}です。</span> 보통체: <span class="jpf">私{わたし}は学生{がくせい}だ。</span>(말할 때는 <span class="jpf">学生{がくせい}だよ</span>처럼 많이 써요)</qz>
<qz>「静{しず}か」(조용하다)를 정중체 네 가지(현재·현재 부정·과거·과거 부정)로 말해 보세요.||<span class="jpf">静{しず}かです／静{しず}かではありません／静{しず}かでした／静{しず}かではありませんでした</span> — な형용사는 명사와 같은 모양이에요.</qz>
<qz>「高{たか}い」(비싸다)를 정중체 네 가지로 말해 보세요.||<span class="jpf">高{たか}いです／高{たか}くないです／高{たか}かったです／高{たか}くなかったです</span> — い형용사는 끝의 い가 바뀌어요.</qz>
<qz>"저는 일본어를 조금 할 수 있어요"를 일본어로 말해 보세요. (조금 = 少{すこ}し)||<span class="jpf">私{わたし}は日本語{にほんご}が少{すこ}しできます。</span> — できる 앞에는 を가 아니라 が를 써요.</qz>
</div>
`});

BOOK.push({id:'first',part:0,no:'D',title:'첫 인사·교실 표현과 기초 단어',sub:'하루 인사, 고마움·사과의 정도, 이름 부르는 법, 수업 시간 표현, 맞장구, 숫자 0~10, N5 첫 단어 묶음',
goals:['아침·점심·저녁 인사와 고맙다·미안하다를 상황에 맞게 말하기','いただきます·いってきます처럼 생활 속 정해진 인사 쓰기','수업 시간에 선생님이 하는 지시를 알아듣고, 모를 때 물어보기','사람·가족·학교·장소·때·동사·형용사·의문사 기초 단어로 N5 공부 시작하기','감사·사과의 정도, 이름 부르는 법, 맞장구, 숫자 0~10 익히기'],
html:`
<div class="box tip"><b>통째로 외우는 표현</b>이 장의 표현은 문법을 몰라도 그대로 외워서 바로 쓰는 말이에요. 표나 예문의 일본어를 눌러 소리를 듣고 따라 말해 보세요. 문법은 1장부터 하나씩 풀어 줄게요.</div>

<h2>하루 인사</h2>
<div class="scroll"><table>
<tr><th>때</th><th>정중하게</th><th>친구에게</th><th>뜻</th></tr>
<tr><td>아침</td><td class="jpf">おはようございます</td><td class="jpf">おはよう</td><td>안녕하세요 (아침)</td></tr>
<tr><td>낮</td><td class="jpf">こんにちは</td><td class="jpf">こんにちは</td><td>안녕하세요 (낮)</td></tr>
<tr><td>저녁</td><td class="jpf">こんばんは</td><td class="jpf">こんばんは</td><td>안녕하세요 (저녁)</td></tr>
<tr><td>헤어질 때</td><td class="jpf">さようなら / 失礼{しつれい}します</td><td class="jpf">じゃあね / またね / バイバイ</td><td>안녕히 가세요, 또 봐</td></tr>
<tr><td>잘 때</td><td class="jpf">おやすみなさい</td><td class="jpf">おやすみ</td><td>안녕히 주무세요, 잘 자</td></tr>
</table></div>
<div class="box note"><b>こんにちは의 は는 wa</b><span class="jpf">こんにちは</span>, <span class="jpf">こんばんは</span>의 마지막 글자는 조사처럼 "wa"로 읽어요. 일본 학교에서는 선생님께 낮에도 <span class="jpf">こんにちは</span>보다 <span class="jpf">おはようございます</span>(그날 처음 만날 때)나 <span class="jpf">お疲{つか}れさまです</span>를 많이 써요. 친구끼리는 오후에도 <span class="jpf">おはよう</span>라고 하기도 해요.</div>
<div class="box warn"><b>さようなら는 자주 안 써요</b>"오랫동안 못 본다"는 느낌이 있어서 친구끼리 매일 쓰지는 않아요. 하교할 때 선생님께는 <span class="jpf">さようなら</span>나 <span class="jpf">失礼{しつれい}します</span>, 친구에게는 <span class="jpf">じゃあね</span>, <span class="jpf">またあした</span>(내일 봐)를 써요.</div>

<h2>고마움·사과·부탁</h2>
<div class="scroll"><table>
<tr><th>표현</th><th>뜻</th><th>언제</th></tr>
<tr><td class="jpf">ありがとうございます</td><td>감사합니다</td><td>선생님, 선배, 가게</td></tr>
<tr><td class="jpf">ありがとう</td><td>고마워</td><td>친구, 가족</td></tr>
<tr><td class="jpf">すみません</td><td>죄송합니다 / 실례합니다 / 고맙습니다</td><td>사과, 사람 부를 때, 미안할 만큼 고마울 때</td></tr>
<tr><td class="jpf">ごめんなさい / ごめん</td><td>미안해요 / 미안</td><td>가까운 사이의 사과</td></tr>
<tr><td class="jpf">お願{ねが}いします</td><td>부탁합니다</td><td>무언가를 부탁·주문할 때</td></tr>
<tr><td class="jpf">どうぞ</td><td>여기요, 드세요, 먼저 하세요</td><td>무언가를 건네거나 권할 때</td></tr>
<tr><td class="jpf">いいえ / 大丈夫{だいじょうぶ}です</td><td>아니에요 / 괜찮아요</td><td>고맙다·미안하다는 말에 대답할 때</td></tr>
</table></div>
<x>すみません、これはいくらですか。|저기요, 이거 얼마예요?</x>
<x>A：ありがとうございます。 B：いいえ、どういたしまして。|A: 감사합니다. B: 아니에요, 천만에요.</x>
<x>水{みず}、お願{ねが}いします。|물 부탁합니다.</x>
<h3>고마움·사과의 정도</h3>
<p>같은 "고마워요", "미안해요"도 상대와 상황에 따라 단계가 있어요. 아래로 갈수록 더 정중하고 무거워요.</p>
<div class="scroll"><table>
<tr><th>고마움</th><th>사과</th><th>쓰는 때</th></tr>
<tr><td class="jpf">ありがとう / どうも</td><td class="jpf">ごめん</td><td>친구, 가족</td></tr>
<tr><td class="jpf">ありがとうございます</td><td class="jpf">ごめんなさい / すみません</td><td>선생님, 선배, 가게 (기본)</td></tr>
<tr><td class="jpf">どうもありがとうございます</td><td class="jpf">本当{ほんとう}にすみません</td><td>크게 도움받았을 때, 큰 실수</td></tr>
<tr><td class="jpf">ありがとうございました</td><td class="jpf">申{もう}し訳{わけ}ありません</td><td>끝난 일에 대한 감사 / 아주 정중한 사과 (면접·교무실)</td></tr>
</table></div>
<div class="box note"><b>ございます와 ございました</b>지금 받는 도움에는 <span class="jpf">ありがとうございます</span>, 수업이 끝났을 때나 하루 도움을 다 받은 뒤처럼 <b>끝난 일</b>에는 <span class="jpf">ありがとうございました</span>를 많이 써요. 가게를 나올 때 직원이 하는 말도 <span class="jpf">ありがとうございました</span>예요.</div>
<div class="box col"><b>인사할 때는 고개를 숙여요 (おじぎ)</b>일본에서는 인사할 때 허리를 굽히는 <span class="jpf">お辞儀{じぎ}</span>를 해요. 친구나 지나가며 하는 가벼운 인사는 약 15도, 선생님께 하는 보통 인사는 약 30도, 깊은 감사·사과·면접은 약 45도예요. 말을 먼저 하고 고개를 숙이면 더 정중해 보여요.</div>

<h2>처음 만났을 때</h2>
<x>はじめまして。キム・ミンジュンです。|처음 뵙겠습니다. 김민준입니다.</x>
<x>韓国{かんこく}から来{き}ました。|한국에서 왔습니다.</x>
<x>どうぞよろしくお願{ねが}いします。|잘 부탁드립니다.</x>
<x>こちらこそ、よろしくお願{ねが}いします。|저야말로 잘 부탁드립니다.</x>
<div class="box col"><b>よろしくお願いします는 만능 인사</b>처음 만날 때뿐 아니라 무언가를 부탁할 때, 새 학기 시작할 때, 같은 팀이 될 때도 써요. 한국어로 딱 맞는 말이 없지만 "앞으로 잘 부탁해요"라는 마음이에요. 친구끼리는 <span class="jpf">よろしく！</span>라고 짧게 말해요. 자기소개 전체는 1장에서 연습해요.</div>

<h3>이름 부르는 법: さん·くん·ちゃん</h3>
<p>일본에서는 이름 뒤에 붙이는 말로 거리감을 나타내요. 처음에는 누구에게나 <span class="jpf">さん</span>을 붙이면 안전해요.</p>
<div class="scroll"><table>
<tr><th>붙이는 말</th><th>누구에게</th><th>예</th></tr>
<tr><td class="jpf">〜さん</td><td>기본. 반 친구, 이웃, 가게 사람, 처음 만난 사람</td><td class="jpf">田中{たなか}さん、キムさん</td></tr>
<tr><td class="jpf">〜くん</td><td>남학생 친구·후배 (선생님이 남학생을 부를 때도)</td><td class="jpf">佐藤{さとう}くん</td></tr>
<tr><td class="jpf">〜ちゃん</td><td>친한 여자 친구, 어린아이</td><td class="jpf">ゆいちゃん</td></tr>
<tr><td class="jpf">〜先生{せんせい}</td><td>선생님 (〜さん을 또 붙이지 않아요)</td><td class="jpf">山田{やまだ}先生{せんせい}</td></tr>
<tr><td class="jpf">〜先輩{せんぱい}</td><td>동아리·학교 선배</td><td class="jpf">鈴木{すずき}先輩{せんぱい}</td></tr>
</table></div>
<div class="box warn"><b>내 이름에는 さん을 붙이지 않아요</b><span class="jpf">✕ キムさんです</span> → <span class="jpf">○ キムです</span>. 또 일본에서는 처음엔 <b>성(김, 田中)</b>으로 부르는 게 보통이에요. 이름(민준, ゆい)으로 부르는 건 친해진 뒤예요. 친구가 "<span class="jpf">ミンジュンって呼{よ}んでいい？</span>(민준이라고 불러도 돼?)" 하고 물어보면 친해졌다는 신호예요.</div>

<h2>생활 속 정해진 인사</h2>
<div class="scroll"><table>
<tr><th>상황</th><th>내가 하는 말</th><th>상대가 하는 말</th></tr>
<tr><td>밥 먹기 전</td><td class="jpf">いただきます</td><td>-</td></tr>
<tr><td>밥 먹은 뒤</td><td class="jpf">ごちそうさまでした</td><td>-</td></tr>
<tr><td>집을 나갈 때</td><td class="jpf">いってきます</td><td class="jpf">いってらっしゃい</td></tr>
<tr><td>집에 돌아왔을 때</td><td class="jpf">ただいま</td><td class="jpf">おかえり(なさい)</td></tr>
<tr><td>교무실·방에 들어갈 때</td><td class="jpf">失礼{しつれい}します</td><td class="jpf">どうぞ</td></tr>
<tr><td>나올 때</td><td class="jpf">失礼{しつれい}しました</td><td>-</td></tr>
<tr><td>동아리·일이 끝났을 때</td><td class="jpf">お疲{つか}れさまでした</td><td class="jpf">お疲{つか}れさま</td></tr>
</table></div>
<div class="box tip"><b>홈스테이에서 꼭 쓰는 말</b>홈스테이 가족과 사는 동안 <span class="jpf">いってきます・ただいま・いただきます・ごちそうさまでした</span>는 하루에도 여러 번 써요. 이 네 마디를 잘하면 "예의 바른 학생"이라는 인상을 줄 수 있어요.</div>

<h2>수업 시간에 듣는 말</h2>
<p>일본 학교에 가면 첫날부터 선생님 지시를 알아들어야 해요. 아래 표현은 문장째 귀로 익혀 두세요. <span class="jpf">〜てください</span>(~해 주세요)의 문법은 6장에서 배워요.</p>
<div class="scroll"><table>
<tr><th>선생님 말</th><th>뜻</th></tr>
<tr><td class="jpf">起立{きりつ}、礼{れい}、着席{ちゃくせき}。</td><td>차렷(일어서), 경례, 앉아 (수업 시작·끝 인사)</td></tr>
<tr><td class="jpf">教科書{きょうかしょ}を開{ひら}いてください。</td><td>교과서를 펴 주세요.</td></tr>
<tr><td class="jpf">十{じゅう}ページを見{み}てください。</td><td>10쪽을 봐 주세요.</td></tr>
<tr><td class="jpf">よく聞{き}いてください。</td><td>잘 들어 주세요.</td></tr>
<tr><td class="jpf">読{よ}んでください。</td><td>읽어 주세요.</td></tr>
<tr><td class="jpf">ノートに書{か}いてください。</td><td>공책에 써 주세요.</td></tr>
<tr><td class="jpf">もう一度{いちど}言{い}ってください。</td><td>한 번 더 말해 주세요.</td></tr>
<tr><td class="jpf">静{しず}かにしてください。</td><td>조용히 해 주세요.</td></tr>
<tr><td class="jpf">分{わ}かりましたか。</td><td>알겠어요?</td></tr>
<tr><td class="jpf">質問{しつもん}はありますか。</td><td>질문 있어요?</td></tr>
<tr><td class="jpf">宿題{しゅくだい}を出{だ}してください。</td><td>숙제를 내 주세요.</td></tr>
<tr><td class="jpf">出席{しゅっせき}をとります。</td><td>출석을 부르겠습니다.</td></tr>
</table></div>

<h2>수업 시간에 내가 쓰는 말</h2>
<div class="scroll"><table>
<tr><th>내 말</th><th>뜻</th></tr>
<tr><td class="jpf">はい、分{わ}かりました。</td><td>네, 알겠습니다.</td></tr>
<tr><td class="jpf">すみません、分{わ}かりません。</td><td>죄송해요, 모르겠어요.</td></tr>
<tr><td class="jpf">もう一度{いちど}お願{ねが}いします。</td><td>한 번 더 부탁드려요.</td></tr>
<tr><td class="jpf">ゆっくりお願{ねが}いします。</td><td>천천히 부탁드려요.</td></tr>
<tr><td class="jpf">先生{せんせい}、質問{しつもん}があります。</td><td>선생님, 질문 있어요.</td></tr>
<tr><td class="jpf">「〜」は日本語{にほんご}で何{なん}ですか。</td><td>"~"는 일본어로 뭐예요?</td></tr>
<tr><td class="jpf">これはどういう意味{いみ}ですか。</td><td>이건 무슨 뜻이에요?</td></tr>
<tr><td class="jpf">ちょっと待{ま}ってください。</td><td>잠깐 기다려 주세요.</td></tr>
<tr><td class="jpf">トイレに行{い}ってもいいですか。</td><td>화장실에 가도 돼요?</td></tr>
</table></div>
<x>すみません、もう一度{いちど}お願{ねが}いします。ゆっくりお願{ねが}いします。|죄송해요, 한 번 더 부탁드려요. 천천히 부탁드려요.</x>

<h2>대답과 맞장구</h2>
<p>일본 사람은 상대가 말하는 중간중간 짧게 대답하며 "잘 듣고 있어요"를 표시해요. 이것을 <b>맞장구</b>(<span class="jpf">相{あい}づち</span>)라고 해요. 가만히 듣기만 하면 "내 말을 못 알아듣나?" 하고 걱정할 수 있어요.</p>
<div class="scroll"><table>
<tr><th>말</th><th>뜻</th><th>언제</th></tr>
<tr><td class="jpf">はい / ええ</td><td>네</td><td>정중하게 듣고 있을 때 (ええ는 조금 부드럽게)</td></tr>
<tr><td class="jpf">うん / ううん</td><td>응 / 아니</td><td>친구에게. ううん은 끝을 내렸다 올려요</td></tr>
<tr><td class="jpf">そうですか / そうなんだ</td><td>그렇군요 / 그렇구나</td><td>새로운 이야기를 들었을 때</td></tr>
<tr><td class="jpf">へえ</td><td>우와, 오</td><td>놀랍거나 신기할 때</td></tr>
<tr><td class="jpf">本当{ほんとう}ですか / ほんと？</td><td>정말요? / 진짜?</td><td>믿기지 않을 때</td></tr>
<tr><td class="jpf">なるほど</td><td>아하, 그렇구나</td><td>설명을 듣고 이해했을 때 (선생님께는 そうなんですね가 더 공손)</td></tr>
<tr><td class="jpf">いいですね</td><td>좋네요</td><td>상대의 계획·생각에 찬성할 때</td></tr>
</table></div>
<x>A：週末{しゅうまつ}、京都{きょうと}へ行{い}きました。 B：へえ、いいですね！|A: 주말에 교토에 갔어요. B: 우와, 좋네요!</x>

<h2>숫자 0~10 먼저 듣기</h2>
<p>"10쪽을 펴세요", "3번 문제" 같은 말을 알아들으려면 숫자부터 귀에 익어야 해요. 시간·날짜·세는 말은 2장에서 자세히 배워요.</p>
<div class="scroll"><table>
<tr><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>
<tr><td class="jpf">ゼロ / れい</td><td class="jpf">いち</td><td class="jpf">に</td><td class="jpf">さん</td><td class="jpf">よん / し</td><td class="jpf">ご</td></tr>
<tr><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th></th></tr>
<tr><td class="jpf">ろく</td><td class="jpf">なな / しち</td><td class="jpf">はち</td><td class="jpf">きゅう / く</td><td class="jpf">じゅう</td><td></td></tr>
</table></div>
<div class="box tip"><b>4·7·9는 읽는 법이 두 개</b><span class="jpf">し</span>(4)는 "죽을 사(死)"와 소리가 같고, <span class="jpf">く</span>(9)는 "괴로울 고(苦)"와 같아서 혼자 말할 때는 <span class="jpf">よん・なな・きゅう</span>를 더 많이 써요. 전화번호도 <span class="jpf">よん・なな・きゅう</span>로 읽어요. 11부터는 <span class="jpf">じゅういち(10+1)、にじゅう(2×10)</span>처럼 한국어 "십일, 이십"과 같은 방식이에요.</div>
<x>教科書{きょうかしょ}の十{じゅう}ページを開{ひら}いてください。三番{さんばん}の問題{もんだい}をやりましょう。|교과서 10쪽을 펴 주세요. 3번 문제를 풀어 봅시다.</x>

<h2>N5 첫 단어 묶음</h2>
<p>N5 시험과 1~7장 예문에 계속 나오는 단어예요. 먼저 소리와 뜻을 익혀 두면 문법 공부가 훨씬 편해져요. 한자 읽기는 K1장(N5 기초 한자)에서 따로 연습해요.</p>
<h3>사람</h3>
<div class="voc">
<div><span class="jpf">私{わたし}</span><small>나, 저</small></div>
<div><span class="jpf">あなた</span><small>당신 (실제로는 이름+さん을 더 많이 씀)</small></div>
<div><span class="jpf">友達{ともだち}</span><small>친구</small></div>
<div><span class="jpf">先生{せんせい}</span><small>선생님</small></div>
<div><span class="jpf">学生{がくせい}</span><small>학생 (고등학생은 生徒{せいと}라고도 함)</small></div>
<div><span class="jpf">人{ひと}</span><small>사람</small></div>
<div><span class="jpf">男{おとこ}の人{ひと}・女{おんな}の人{ひと}</span><small>남자·여자</small></div>
<div><span class="jpf">子{こ}ども</span><small>아이</small></div>
</div>
<h3>가족 — 우리 가족과 남의 가족은 말이 달라요</h3>
<div class="scroll"><table>
<tr><th>뜻</th><th>우리 가족을 말할 때</th><th>남의 가족·부를 때</th></tr>
<tr><td>아버지</td><td class="jpf">父{ちち}</td><td class="jpf">お父{とう}さん</td></tr>
<tr><td>어머니</td><td class="jpf">母{はは}</td><td class="jpf">お母{かあ}さん</td></tr>
<tr><td>형·오빠</td><td class="jpf">兄{あに}</td><td class="jpf">お兄{にい}さん</td></tr>
<tr><td>누나·언니</td><td class="jpf">姉{あね}</td><td class="jpf">お姉{ねえ}さん</td></tr>
<tr><td>남동생</td><td class="jpf">弟{おとうと}</td><td class="jpf">弟{おとうと}さん</td></tr>
<tr><td>여동생</td><td class="jpf">妹{いもうと}</td><td class="jpf">妹{いもうと}さん</td></tr>
<tr><td>가족</td><td class="jpf">家族{かぞく}</td><td class="jpf">ご家族{かぞく}</td></tr>
</table></div>
<x>私{わたし}の母{はは}は先生{せんせい}です。|저희 어머니는 선생님이에요.</x>
<x>お母{かあ}さんはお元気{げんき}ですか。|(상대의) 어머님은 잘 지내세요?</x>
<h3>학교와 물건</h3>
<div class="voc">
<div><span class="jpf">学校{がっこう}</span><small>학교</small></div>
<div><span class="jpf">教室{きょうしつ}</span><small>교실</small></div>
<div><span class="jpf">本{ほん}</span><small>책</small></div>
<div><span class="jpf">教科書{きょうかしょ}</span><small>교과서</small></div>
<div><span class="jpf">ノート</span><small>공책</small></div>
<div><span class="jpf">ペン・鉛筆{えんぴつ}</span><small>펜·연필</small></div>
<div><span class="jpf">消{け}しゴム</span><small>지우개</small></div>
<div><span class="jpf">かばん</span><small>가방</small></div>
<div><span class="jpf">机{つくえ}・いす</span><small>책상·의자</small></div>
<div><span class="jpf">スマホ</span><small>스마트폰</small></div>
</div>
<h3>장소</h3>
<div class="voc">
<div><span class="jpf">家{いえ}</span><small>집</small></div>
<div><span class="jpf">駅{えき}</span><small>역</small></div>
<div><span class="jpf">店{みせ}</span><small>가게</small></div>
<div><span class="jpf">図書館{としょかん}</span><small>도서관</small></div>
<div><span class="jpf">病院{びょういん}</span><small>병원</small></div>
<div><span class="jpf">トイレ</span><small>화장실</small></div>
<div><span class="jpf">コンビニ</span><small>편의점</small></div>
<div><span class="jpf">ここ・そこ・あそこ</span><small>여기·거기·저기</small></div>
</div>
<h3>때</h3>
<div class="voc">
<div><span class="jpf">今日{きょう}</span><small>오늘</small></div>
<div><span class="jpf">明日{あした}</span><small>내일</small></div>
<div><span class="jpf">昨日{きのう}</span><small>어제</small></div>
<div><span class="jpf">今{いま}</span><small>지금</small></div>
<div><span class="jpf">朝{あさ}・昼{ひる}・夜{よる}</span><small>아침·낮·밤</small></div>
<div><span class="jpf">毎日{まいにち}</span><small>매일</small></div>
<div><span class="jpf">今週{こんしゅう}</span><small>이번 주</small></div>
<div><span class="jpf">時間{じかん}</span><small>시간</small></div>
</div>
<h3>기초 동사 12개 (ます형으로)</h3>
<div class="scroll"><table>
<tr><th>기본형</th><th>ます형</th><th>뜻</th></tr>
<tr><td class="jpf">行{い}く</td><td class="jpf">行{い}きます</td><td>가다</td></tr>
<tr><td class="jpf">来{く}る</td><td class="jpf">来{き}ます</td><td>오다</td></tr>
<tr><td class="jpf">帰{かえ}る</td><td class="jpf">帰{かえ}ります</td><td>돌아가다·돌아오다</td></tr>
<tr><td class="jpf">食{た}べる</td><td class="jpf">食{た}べます</td><td>먹다</td></tr>
<tr><td class="jpf">飲{の}む</td><td class="jpf">飲{の}みます</td><td>마시다</td></tr>
<tr><td class="jpf">見{み}る</td><td class="jpf">見{み}ます</td><td>보다</td></tr>
<tr><td class="jpf">聞{き}く</td><td class="jpf">聞{き}きます</td><td>듣다, 묻다</td></tr>
<tr><td class="jpf">読{よ}む</td><td class="jpf">読{よ}みます</td><td>읽다</td></tr>
<tr><td class="jpf">書{か}く</td><td class="jpf">書{か}きます</td><td>쓰다</td></tr>
<tr><td class="jpf">話{はな}す</td><td class="jpf">話{はな}します</td><td>이야기하다</td></tr>
<tr><td class="jpf">する</td><td class="jpf">します</td><td>하다 (勉強{べんきょう}する = 공부하다)</td></tr>
<tr><td class="jpf">ある / いる</td><td class="jpf">あります / います</td><td>있다 (물건 / 사람·동물)</td></tr>
</table></div>
<div class="box note"><b>"있다"가 두 개</b>움직이지 않는 물건·식물은 <span class="jpf">ある</span>, 사람·동물처럼 스스로 움직이는 것은 <span class="jpf">いる</span>를 써요. <span class="jpf">本{ほん}があります</span>(책이 있어요), <span class="jpf">猫{ねこ}がいます</span>(고양이가 있어요).</div>
<h3>기초 형용사 10개</h3>
<div class="voc">
<div><span class="jpf">大{おお}きい ↔ 小{ちい}さい</span><small>크다 ↔ 작다</small></div>
<div><span class="jpf">新{あたら}しい ↔ 古{ふる}い</span><small>새롭다 ↔ 오래되다</small></div>
<div><span class="jpf">高{たか}い ↔ 安{やす}い</span><small>비싸다(높다) ↔ 싸다</small></div>
<div><span class="jpf">いい ↔ 悪{わる}い</span><small>좋다 ↔ 나쁘다</small></div>
<div><span class="jpf">おいしい</span><small>맛있다</small></div>
<div><span class="jpf">好{す}きな ↔ 嫌{きら}いな</span><small>좋아하는 ↔ 싫어하는 (な형용사)</small></div>
<div><span class="jpf">元気{げんき}な</span><small>건강한, 활기찬 (な형용사)</small></div>
</div>
<h3>의문사 — 질문을 만드는 말</h3>
<div class="scroll"><table>
<tr><th>의문사</th><th>뜻</th><th>예</th></tr>
<tr><td class="jpf">何{なに}・何{なん}</td><td>무엇</td><td class="jpf">これは何{なん}ですか。</td></tr>
<tr><td class="jpf">誰{だれ}</td><td>누구</td><td class="jpf">あの人{ひと}は誰{だれ}ですか。</td></tr>
<tr><td class="jpf">どこ</td><td>어디</td><td class="jpf">トイレはどこですか。</td></tr>
<tr><td class="jpf">いつ</td><td>언제</td><td class="jpf">テストはいつですか。</td></tr>
<tr><td class="jpf">いくら</td><td>얼마</td><td class="jpf">これはいくらですか。</td></tr>
<tr><td class="jpf">どう</td><td>어떻게</td><td class="jpf">日本{にほん}はどうですか。</td></tr>
<tr><td class="jpf">どれ</td><td>어느 것</td><td class="jpf">どれがいいですか。</td></tr>
<tr><td class="jpf">なぜ・どうして</td><td>왜</td><td class="jpf">どうしてですか。</td></tr>
</table></div>

<h2>회화: 전학 첫날 아침</h2>
<x>先生{せんせい}：おはようございます。|선생님: 좋은 아침이에요.</x>
<x>キム：おはようございます。はじめまして、キムです。よろしくお願{ねが}いします。|김: 안녕하세요. 처음 뵙겠습니다, 김입니다. 잘 부탁드립니다.</x>
<x>先生{せんせい}：よろしく。教室{きょうしつ}はあそこです。|선생님: 잘 부탁해요. 교실은 저기예요.</x>
<x>キム：すみません、もう一度{いちど}お願{ねが}いします。|김: 죄송해요, 한 번 더 부탁드려요.</x>
<x>先生{せんせい}：あ、ゆっくり言{い}いますね。教室{きょうしつ}は、あそこです。|선생님: 아, 천천히 말할게요. 교실은, 저기예요.</x>
<x>キム：分{わ}かりました。ありがとうございます！|김: 알겠습니다. 감사합니다!</x>

<h2>연습 문제</h2>
<div class="qset">
<mc a="1" e="아침 인사는 おはようございます예요.">아침에 선생님을 만났을 때 하는 인사는?|おはようございます|こんばんは|おやすみなさい|いただきます</mc>
<mc a="3" e="밥 먹기 전에는 いただきます라고 해요.">밥 먹기 전에 하는 말은?|ごちそうさまでした|いってきます|いただきます|ただいま</mc>
<mc a="2" e="밥을 다 먹은 뒤에는 ごちそうさまでした라고 해요.">밥을 다 먹은 뒤에 하는 말은?|いただきます|ごちそうさまでした|おかえりなさい|お願{ねが}いします</mc>
<mc a="4" e="집에 돌아오면 ただいま, 기다리던 사람은 おかえり라고 해요.">집에 돌아와서 하는 말은?|いってきます|いってらっしゃい|おかえりなさい|ただいま</mc>
<mc a="1" e="나가는 사람은 いってきます, 보내는 사람은 いってらっしゃい예요.">학교에 가려고 집을 나서며 하는 말은?|いってきます|いってらっしゃい|ただいま|さようなら</mc>
<mc a="2" e="교무실이나 방에 들어갈 때는 失礼します라고 해요.">교무실에 들어갈 때 하는 말은?|ただいま|失礼{しつれい}します|ごめん|おやすみ</mc>
<mc a="3" e="처음 만났을 때는 はじめまして로 시작해요.">처음 만난 사람에게 하는 첫마디는?|おひさしぶりです|おつかれさまです|はじめまして|おめでとう</mc>
<mc a="4" e="선생님이 하는 말을 못 알아들었을 때는 もう一度お願いします라고 해요.">선생님 말을 못 알아들었을 때 하는 말은?|どういたしまして|いただきます|おやすみなさい|もう一度{いちど}お願{ねが}いします</mc>
<mc a="2" e="すみません은 사과뿐 아니라 사람을 부를 때도 써요.">가게에서 직원을 부를 때 하는 말은?|ごめん|すみません|ただいま|さようなら</mc>
<mc a="1" e="ありがとう에 대답할 때는 いいえ나 どういたしまして를 써요.">「ありがとうございます」에 대한 대답으로 맞는 것은?|いいえ、どういたしまして。|はい、ありがとう。|ごちそうさまでした。|いってらっしゃい。</mc>
<mc a="3" e="우리 어머니를 남에게 말할 때는 母(はは)라고 해요.">다른 사람에게 "우리 어머니"를 말할 때 쓰는 말은?|お母{かあ}さん|お母{かあ}さま|母{はは}|ママさん</mc>
<mc a="2" e="사람·동물이 있을 때는 いる(います)를 써요.">「教室{きょうしつ}に先生{せんせい}が＿＿」(교실에 선생님이 있어요)의 빈칸은?|あります|います|します|きます</mc>
<mc a="1" e="물건이 있을 때는 ある(あります)를 써요.">「机{つくえ}の上{うえ}に本{ほん}が＿＿」(책상 위에 책이 있어요)의 빈칸은?|あります|います|みます|いきます</mc>
<mc a="4" e="どこ는 '어디'예요.">「トイレは＿＿ですか」(화장실은 어디예요?)의 빈칸은?|なに|だれ|いつ|どこ</mc>
<mc a="2" e="いくら는 가격을 물을 때 써요.">"이거 얼마예요?"를 일본어로 하면?|これはなんですか。|これはいくらですか。|これはどこですか。|これはだれですか。</mc>
<mc a="3" e="起立(일어서)·礼(경례)·着席(앉아)는 수업 시작과 끝의 인사예요.">수업 시작할 때 「起立{きりつ}、礼{れい}、着席{ちゃくせき}」의 着席는?|일어서|경례|앉아|조용히</mc>
<mc a="1" e="〜てください는 '~해 주세요'예요.">「教科書{きょうかしょ}を開{ひら}いてください」의 뜻은?|교과서를 펴 주세요|교과서를 덮어 주세요|교과서를 내 주세요|교과서를 읽어 주세요</mc>
<mc a="4" e="新しい(새롭다)의 반대말은 古い(오래되다)예요.">「新{あたら}しい」의 반대말은?|小{ちい}さい|安{やす}い|悪{わる}い|古{ふる}い</mc>
<mc a="2" e="수업이 끝난 뒤처럼 끝난 일에는 ありがとうございました를 많이 써요.">수업이 다 끝나고 선생님께 감사 인사를 할 때 가장 자연스러운 말은?|ありがとう|ありがとうございました|どうも|ごめんなさい</mc>
<mc a="4" e="申し訳ありません은 가장 정중한 사과예요.">교무실에서 선생님께 큰 실수를 사과할 때 가장 정중한 말은?|ごめん|ごめんね|すみませんね|申{もう}し訳{わけ}ありません</mc>
<mc a="1" e="자기 이름에는 さん을 붙이지 않아요.">자기소개로 맞는 것은?|キムです。|キムさんです。|キムくんです。|キム先生{せんせい}です。</mc>
<mc a="3" e="선생님은 이름 뒤에 先生만 붙여요.">야마다 선생님을 부르는 말로 맞는 것은?|山田{やまだ}さん先生{せんせい}|山田{やまだ}くん|山田{やまだ}先生{せんせい}|山田{やまだ}ちゃん</mc>
<mc a="2" e="처음 만난 반 친구에게는 성+さん이 가장 안전해요.">처음 만난 반 친구 다나카를 부를 때 가장 무난한 말은?|田中{たなか}ちゃん|田中{たなか}さん|田中{たなか}先輩{せんぱい}|田中{たなか}様{さま}</mc>
<mc a="3" e="へえ는 놀랍거나 신기한 이야기를 들었을 때 하는 맞장구예요.">신기한 이야기를 들었을 때 하는 맞장구는?|いただきます|ただいま|へえ|おやすみ</mc>
<mc a="1" e="ううん은 친구 사이에서 '아니'라는 뜻이에요.">친구에게 "아니"라고 대답하는 말은?|ううん|うん|ええ|はい</mc>
<mc a="4" e="혼자 말하거나 전화번호를 읽을 때 4는 보통 よん이에요.">전화번호를 읽을 때 4는 보통 어떻게 읽나요?|し|よ|しい|よん</mc>
<mc a="2" e="10은 じゅう예요.">「十{じゅう}ページ」는 몇 쪽인가요?|1쪽|10쪽|100쪽|9쪽</mc>
<mc a="3" e="7은 なな 또는 しち로 읽어요.">7을 읽는 법으로 맞는 것은?|きゅう|はち|なな|ろく</mc>
<qz>홈스테이 가족과 하루를 보내며 쓰는 인사 4가지를 순서대로 말해 보세요. (아침 나갈 때 → 돌아왔을 때 → 저녁 먹기 전 → 먹은 뒤)||<span class="jpf">いってきます → ただいま → いただきます → ごちそうさまでした</span></qz>
<qz>"처음 뵙겠습니다. ○○입니다. 한국에서 왔습니다. 잘 부탁드립니다."를 일본어로 말해 보세요.||<span class="jpf">はじめまして。○○です。韓国{かんこく}から来{き}ました。よろしくお願{ねが}いします。</span></qz>
<qz>수업 중 화장실에 가고 싶을 때 선생님께 뭐라고 말하나요?||<span class="jpf">先生{せんせい}、トイレに行{い}ってもいいですか。</span></qz>
</div>
`});
