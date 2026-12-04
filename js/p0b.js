/* 입문 단계 기초 장: 가나를 익힌 뒤, N5 문법(1장)에 들어가기 전에 알아야 할 뼈대와 첫 표현 */
BOOK.push({id:'basic',part:0,no:'C',title:'일본어의 뼈대: 문장 구조와 문법 용어',sub:'한국어와 같은 어순, 조사, 글자 섞어 쓰기, 품사, 활용, 정중체와 보통체, 이 책의 문법 용어',
goals:['일본어 문장이 한국어와 같은 순서로 만들어진다는 걸 알고, 조사가 하는 일 이해하기','한자·히라가나·가타카나가 문장 안에서 어떤 역할을 나눠 맡는지 알기','명사·동사·い형용사·な형용사·조사 같은 품사를 구별하기','활용(어간·어미)과 정중체·보통체가 무엇인지 알고 1장부터 나오는 문법 용어 읽기'],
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
<p>사전에 실린 모양이 <b>사전형</b>이고, 여기에 여러 끝을 붙여 뜻을 만들어요. 동사는 바뀌는 방법에 따라 <b>1그룹·2그룹·3그룹</b>으로 나뉘는데, 4장에서 나누는 법을 배워요.</p>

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
<qz>「キムさんは毎朝{まいあさ}コーヒーを飲{の}みます」에서 가타카나로 쓴 말 두 개와 그 이유는?||<span class="jpf">キム</span>(외국 사람 이름), <span class="jpf">コーヒー</span>(외래어). 외국 이름과 외래어는 가타카나로 써요.</qz>
<qz>「友達{ともだち}と図書館{としょかん}で本{ほん}を読{よ}みます」를 단어와 조사로 나눠 보세요.||<span class="jpf">友達{ともだち}／と／図書館{としょかん}／で／本{ほん}／を／読{よ}みます</span> — 친구／와／도서관／에서／책／을／읽습니다</qz>
<qz>"나는 학생이다"를 정중체와 보통체로 각각 말해 보세요.||정중체: <span class="jpf">私{わたし}は学生{がくせい}です。</span> 보통체: <span class="jpf">私{わたし}は学生{がくせい}だ。</span>(말할 때는 <span class="jpf">学生{がくせい}だよ</span>처럼 많이 써요)</qz>
</div>
`});

BOOK.push({id:'first',part:0,no:'D',title:'첫 인사·교실 표현과 기초 단어',sub:'하루 인사, 고마움·사과, 처음 만났을 때, 수업 시간에 듣는 말과 쓰는 말, N5 첫 단어 묶음',
goals:['아침·점심·저녁 인사와 고맙다·미안하다를 상황에 맞게 말하기','いただきます·いってきます처럼 생활 속 정해진 인사 쓰기','수업 시간에 선생님이 하는 지시를 알아듣고, 모를 때 물어보기','사람·가족·학교·장소·때·동사·형용사·의문사 기초 단어로 N5 공부 시작하기'],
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

<h2>처음 만났을 때</h2>
<x>はじめまして。キム・ミンジュンです。|처음 뵙겠습니다. 김민준입니다.</x>
<x>韓国{かんこく}から来{き}ました。|한국에서 왔습니다.</x>
<x>どうぞよろしくお願{ねが}いします。|잘 부탁드립니다.</x>
<x>こちらこそ、よろしくお願{ねが}いします。|저야말로 잘 부탁드립니다.</x>
<div class="box col"><b>よろしくお願いします는 만능 인사</b>처음 만날 때뿐 아니라 무언가를 부탁할 때, 새 학기 시작할 때, 같은 팀이 될 때도 써요. 한국어로 딱 맞는 말이 없지만 "앞으로 잘 부탁해요"라는 마음이에요. 친구끼리는 <span class="jpf">よろしく！</span>라고 짧게 말해요. 자기소개 전체는 1장에서 연습해요.</div>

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
<qz>홈스테이 가족과 하루를 보내며 쓰는 인사 4가지를 순서대로 말해 보세요. (아침 나갈 때 → 돌아왔을 때 → 저녁 먹기 전 → 먹은 뒤)||<span class="jpf">いってきます → ただいま → いただきます → ごちそうさまでした</span></qz>
<qz>"처음 뵙겠습니다. ○○입니다. 한국에서 왔습니다. 잘 부탁드립니다."를 일본어로 말해 보세요.||<span class="jpf">はじめまして。○○です。韓国{かんこく}から来{き}ました。よろしくお願{ねが}いします。</span></qz>
<qz>수업 중 화장실에 가고 싶을 때 선생님께 뭐라고 말하나요?||<span class="jpf">先生{せんせい}、トイレに行{い}ってもいいですか。</span></qz>
</div>
`});
