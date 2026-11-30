/*
  2급 한자 학습
  진행상태는 브라우저 localStorage에 저장됩니다.
  HANJA_DATA 배열에 원본 자료의 한자 항목을 추가하면 전체 목록으로 확장됩니다.
*/
const HANJA_DATA = [
["價","값 가"],["街","거리 가"],["假","거짓 가"],["暇","겨를 가"],["歌","노래 가"],["加","더할 가"],["架","시렁 가"],["佳","아름다울 가"],["可","옳을 가"],["家","집 가"],["各","각각 각"],["覺","깨달을 각"],["脚","다리 각"],["却","물리칠 각"],["刻","새길 각"],["閣","집 각"],["肝","간 간"],["姦","간음할 간"],["懇","간절할 간"],["簡","대쪽 간"],["看","볼 간"],["間","사이 간"],["刊","새길 간"],["幹","줄기 간"],["渴","목마를 갈"],["敢","감히 감"],["鑑","거울 감"],["感","느낄 감"],["減","덜 감"],["監","볼 감"],["甲","갑옷 갑"],["江","강 강"],["鋼","강철 강"],["強","강할 강"],["剛","굳셀 강"],["降","내릴 강"],["綱","벼리 강"],["講","욀 강"],["康","편안할 강"],["改","고칠 개"],["介","낄 개"],["個","낱 개"],["皆","다 개"],["槪","대개 개"],["蓋","덮을 개"],["開","열 개"],["客","손 객"],["去","갈 거"],["據","근거 거"],["擧","들 거"],["拒","막을 거"],["居","살 거"],["巨","클 거"],["健","굳셀 건"],["件","물건 건"],["建","세울 건"],["乾","하늘 건"],["傑","뛰어날 걸"],["乞","빌 걸"],["檢","검사할 검"],["儉","검소할 검"],["劍","칼 검"],["格","격식 격"],["激","격할 격"],["隔","사이뜰 격"],["擊","칠 격"],["堅","굳을 견"],["遣","보낼 견"],["見","볼 견"],["絹","비단 견"],["肩","어깨 견"],["牽","이끌 견"],["決","결단할 결"],["潔","깨끗할 결"],["結","맺을 결"],["缺","이지러질 결"],["季","계절 계"],["械","기계 계"],["鷄","닭 계"],["計","셀 계"],["溪","시내 계"],["啓","열 계"],["系","이어맬 계"],["繼","이을 계"],["界","지경 계"],["癸","천간 계"],["告","고할 고"],["庫","곳집 고"],["固","굳을 고"],["高","높을 고"],["顧","돌아볼 고"],["枯","마를 고"],["考","생각할 고"],["姑","시어미 고"],["苦","쓸 고"],["故","연고 고"],["古","예 고"],["孤","외로울 고"],["稿","원고 고"],["穀","곡식 곡"],["曲","굽을 곡"],["哭","울 곡"],["困","곤할 곤"],["坤","따 곤"],["骨","뼈 골"],["功","공 공"],["恭","공손할 공"],["公","공평할 공"],["孔","구멍 공"],["恐","두려울 공"],["貢","바칠 공"],["空","빌 공"],["攻","칠 공"],["共","한가지 공"],["課","공부할 과"],["科","과목 과"],["果","실과 과"],["誇","자랑할 과"],["寡","적을 과"],["過","지날 과"],["館","집 관"],["群","무리 군"],["君","임금 군"],["軍","군사 군"],["窮","다할 궁"],["宮","집 궁"],["權","권세 권"],["勸","권할 권"],["券","문서 권"],["拳","주먹 권"],["卷","책 권"],["歸","돌아갈 귀"],["貴","귀할 귀"],["規","법 규"],["救","구원할 구"],["求","구할 구"],["句","글귀 구"],["具","갖출 구"],["球","공 구"],["九","아홉 구"],["國","나라 국"],["局","판 국"],["郡","고을 군"],["近","가까울 근"],["勤","부지런할 근"],["根","뿌리 근"],["筋","힘줄 근"],["金","쇠 금"],["今","이제 금"],["急","급할 급"],["級","등급 급"],["及","미칠 급"],["給","줄 급"]
];

const $ = id => document.getElementById(id);
const STORE_KEY = "level2HanjaStudy_v1";
let saved = JSON.parse(localStorage.getItem(STORE_KEY) || '{"known":[],"wrong":[]}');
let deck = [...HANJA_DATA];
let index = 0;
let quizReverse = false;
let quizAnswer = null;
let wrongDeck = [];

function save(){ localStorage.setItem(STORE_KEY, JSON.stringify(saved)); }
function shuffle(arr){ for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]];} return arr; }
function current(){ return deck[index]; }
function renderLearn(){
  const item=current(); if(!item)return;
  $("learnHanja").textContent=item[0];
  $("learnReading").textContent=item[1];
  $("learnReading").classList.add("hidden");
  $("showReadingBtn").textContent="훈음 보기";
  $("learnCount").textContent=`학습 ${index+1} / ${deck.length}`;
  $("memoryInfo").textContent=saved.known.includes(item[0])?"✓ 암기 완료한 한자입니다.":"암기 상태가 저장됩니다.";
}
function markKnown(known){
  const h=current()[0];
  saved.known=saved.known.filter(x=>x!==h);
  if(known)saved.known.push(h);
  save(); index=(index+1)%deck.length; renderLearn();
}
function showView(id){
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===id));
  document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.view===id));
  if(id==="wrongView")renderWrong();
}
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>showView(t.dataset.view)));
$("showReadingBtn").onclick=()=>{$("learnReading").classList.remove("hidden");$("showReadingBtn").textContent="훈음 확인 완료";};
$("memorizedBtn").onclick=()=>markKnown(true);
$("reviewBtn").onclick=()=>markKnown(false);
$("prevBtn").onclick=()=>{index=(index-1+deck.length)%deck.length;renderLearn();};
$("nextBtn").onclick=()=>{index=(index+1)%deck.length;renderLearn();};
$("shuffleBtn").onclick=()=>{shuffle(deck);index=0;renderLearn();};

function makeQuiz(){
  const pool=wrongDeck.length?wrongDeck:HANJA_DATA;
  quizAnswer=pool[Math.floor(Math.random()*pool.length)];
  const distractors=shuffle(HANJA_DATA.filter(x=>x[0]!==quizAnswer[0])).slice(0,3);
  const options=shuffle([quizAnswer,...distractors]);
  $("quizPrompt").textContent=quizReverse?quizAnswer[1]:quizAnswer[0];
  $("quizOptions").innerHTML="";
  $("quizFeedback").textContent="";
  options.forEach(item=>{
    const b=document.createElement("button");b.className="option";
    b.textContent=quizReverse?item[0]:item[1];
    b.onclick=()=>{
      document.querySelectorAll(".option").forEach(x=>x.disabled=true);
      if(item[0]===quizAnswer[0]){
        b.classList.add("correct");$("quizFeedback").textContent="정답입니다!";
        saved.wrong=saved.wrong.filter(x=>x!==quizAnswer[0]);
      }else{
        b.classList.add("wrong");$("quizFeedback").textContent=`오답! 정답은 ${quizReverse?quizAnswer[0]:quizAnswer[1]} 입니다.`;
        if(!saved.wrong.includes(quizAnswer[0]))saved.wrong.push(quizAnswer[0]);
        const right=[...document.querySelectorAll(".option")].find(x=>x.textContent===(quizReverse?quizAnswer[0]:quizAnswer[1]));
        if(right)right.classList.add("correct");
      }
      save();
    };
    $("quizOptions").appendChild(b);
  });
}
$("quizModeBtn").onclick=()=>{quizReverse=!quizReverse;$("quizModeBtn").textContent=quizReverse?"훈음 → 한자":"한자 → 훈음";makeQuiz();};
$("nextQuizBtn").onclick=makeQuiz;

function renderWrong(){
  const list=$("wrongList");list.innerHTML="";
  $("wrongCount").textContent=`오답 ${saved.wrong.length}개`;
  if(!saved.wrong.length){list.innerHTML='<p class="empty">아직 오답이 없습니다.</p>';return;}
  saved.wrong.forEach(h=>{
    const item=HANJA_DATA.find(x=>x[0]===h);if(!item)return;
    const row=document.createElement("div");row.className="wrong-item";
    row.innerHTML=`<strong>${item[0]}</strong><span>${item[1]}</span>`;
    list.appendChild(row);
  });
}
$("retryWrongBtn").onclick=()=>{
  wrongDeck=saved.wrong.map(h=>HANJA_DATA.find(x=>x[0]===h)).filter(Boolean);
  if(!wrongDeck.length){$("wrongList").innerHTML='<p class="empty">복습할 오답이 없습니다.</p>';return;}
  showView("quizView");makeQuiz();
};
renderLearn();makeQuiz();renderWrong();
