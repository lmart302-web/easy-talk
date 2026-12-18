/* 유형보기: 올려주신 최근 기출(115_20) 150문항의 구성. [시작, 끝, 유형, 설명, 예시(첫 문항), 예시 번호]  [[ ]] = 밑줄 */
const EXAM_TYPES=[
[1,20,"독음 (문장 속 한자어)","문장 속 밑줄 친 한자어의 독음 쓰기","전쟁이 끝나자 점령군은 모두 [[撤收]]하였다."],
[21,45,"독음 (한자어)","제시된 한자어의 독음 쓰기","硯滴"],
[46,72,"훈음","한자의 훈(뜻)과 음 쓰기","雉"],
[73,77,"부수","한자의 부수 쓰기","呂"],
[78,80,"약자","한자의 약자 쓰기","縣"],
[81,85,"장음","두 단어 중 첫소리가 장음인 것의 번호 쓰기","① 團地 ② 但只"],
[86,90,"유의자","밑줄 친 한자와 뜻이 같거나 비슷한 한자를 괄호에 정자로 쓰기","북극 탐험대는 [[酷]](  )한 추위와 싸워야 했다."],
[91,95,"반의자","밑줄 친 한자와 뜻이 반대(상대)되는 한자를 괄호에 정자로 쓰기","그는 사업을 하는 동안 여러 번 [[浮]](  )을 겪었다."],
[96,100,"반의어","한자어의 반대어(상대어)를 한자로 쓰기","動搖"],
[101,105,"뜻풀이","한자어의 뜻 쓰기","不佑"],
[106,110,"동음이의어","괄호 속 단어의 동음이의어를 뜻에 맞게 한자로 쓰기","(加擊) - 대대로 내려오는 그 집안의 사회적 신분이나 지위."],
[111,120,"사자성어","사자성어의 빈칸에 들어갈 한자 쓰기","塗(  )之苦 : 진구렁에 빠지고 숯불에 타는 괴로움."],
[121,150,"한자어 쓰기","문장 속 밑줄 친 한글 단어를 한자(정자)로 쓰기","그는 한동안 여색에 [[미혹]]되어 다른 일을 전혀 할 수 없었다."]
];
// 유형 카드에 붙는 연습 버튼 (시작 번호 → [모드, 라벨]). "quiz"는 한자 퀴즈 탭으로 이동
const ACT={1:[["word_eum","한자어 독음 연습"]],21:[["word_eum","한자어 독음 연습"]],46:[["quiz","한자 훈음 퀴즈 →"],["same_hun","훈이 같은 한자 연습"]],86:[["syno","유의자 연습"]],91:[["anto","반의자 연습"]],96:[["anto","반의자 연습"]],101:[["word_mean","한자어 뜻 연습"]],106:[["same_eum","음이 같은 한자 연습"]],111:[["idiom","사자성어 연습"]]};
(function(){
  const box=document.getElementById("typesList");
  const total=EXAM_TYPES.reduce((s,t)=>s+(t[1]-t[0]+1),0);
  document.getElementById("typesTotal").textContent=`총 ${total}문항 · ${EXAM_TYPES.length}개 유형`;
  box.innerHTML=EXAM_TYPES.map((t,i)=>{
    const n=t[1]-t[0]+1, ex=t[4].replace(/\[\[(.+?)\]\]/g,"<u>$1</u>");
    const acts=(ACT[t[0]]||[]).map(a=>`<button class="sub-btn type-act" data-i="${i}" data-mode="${a[0]}">${a[1]}</button>`).join("");
    return `<div class="type-card"><div class="type-head"><span class="type-range">${t[0]}~${t[1]}번</span><span class="type-title">${t[2]}</span><span class="type-count">${n}문항</span></div><p class="type-desc">${t[3]}</p><div class="type-ex"><small>예시 ${t[0]}번</small>${ex}</div>${acts?`<div class="type-acts">${acts}</div>`:""}<div class="type-slot" id="slot-${i}"></div></div>`;
  }).join("");
  box.addEventListener("click",e=>{
    const b=e.target.closest(".type-act");if(!b)return;
    if(b.dataset.mode==="quiz"){showView("quizView");return;}
    openPractice(b.dataset.mode,b.textContent,document.getElementById("slot-"+b.dataset.i));
  });
})();
