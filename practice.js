/* 유형별 연습 (직접 만든 연습 문제 — 실제 기출문제 아님)
   한자어/사자성어: [단어, 독음, 뜻]  반의·유의: [한자, 한자] (훈음은 HANJA_DATA에서 조회) */
const WORDS=[["改善","개선","나쁜 점을 고쳐 좋게 함"],["概念","개념","여러 대상에서 공통 속성을 뽑아 낸 생각"],["乾燥","건조","말라서 물기가 없음"],["謙遜","겸손","남을 높이고 자신을 낮춤"],["硬直","경직","굳어서 뻣뻣함"],["貢獻","공헌","힘을 써 이바지함"],["寬容","관용","너그럽게 받아들임"],["矯正","교정","틀어진 것을 바로잡음"],["拘束","구속","자유를 제한하거나 속박함"],["勸獎","권장","권하여 장려함"],["紀綱","기강","규율과 법도"],["忌避","기피","꺼리어 피함"],["寄與","기여","도움이 되도록 이바지함"],["緊張","긴장","마음을 조이고 정신을 바짝 차림"],["斷絶","단절","관계나 연결을 끊음"],["貸與","대여","물건이나 돈을 빌려 줌"],["挑戰","도전","싸움을 걸거나 어려운 일에 맞섬"],["蔑視","멸시","업신여겨 깔봄"],["妨害","방해","남의 일을 막아 해를 끼침"],["排斥","배척","물리쳐 내침"],["紛爭","분쟁","어지럽게 다툼"],["貧困","빈곤","가난하여 살기 어려움"],["削減","삭감","깎아서 줄임"],["偏見","편견","한쪽으로 치우친 생각"],["抑制","억제","내리눌러 그치게 함"],["慰勞","위로","수고를 치하하고 마음을 달래 줌"],["隱蔽","은폐","덮어 가리거나 숨김"],["滯留","체류","머물러 있음"]];
const IDIOM=[["見物生心","견물생심","물건을 보면 갖고 싶은 마음이 생김"],["過猶不及","과유불급","정도를 지나침은 미치지 못함과 같음"],["矯角殺牛","교각살우","작은 흠을 고치려다 큰일을 그르침"],["刻舟求劍","각주구검","융통성 없이 어리석음"],["曲學阿世","곡학아세","학문을 굽혀 세상에 아첨함"],["錦上添花","금상첨화","좋은 것 위에 더 좋은 일이 더해짐"],["難兄難弟","난형난제","누가 낫고 못한지 가리기 어려움"],["同病相憐","동병상련","같은 처지의 사람끼리 서로 가엾게 여김"],["背水之陣","배수지진","물러설 곳 없이 죽을 각오로 하는 싸움"],["首丘初心","수구초심","고향을 그리워하는 마음"],["識字憂患","식자우환","아는 것이 오히려 걱정거리가 됨"],["我田引水","아전인수","자기에게만 이롭게 생각하거나 행동함"],["羊頭狗肉","양두구육","겉은 훌륭하나 속은 그렇지 못함"],["緣木求魚","연목구어","불가능한 일을 하려 함"],["吳越同舟","오월동주","서로 미워하는 사람이 한 처지에 놓임"],["危機一髮","위기일발","매우 위태로운 순간"],["以心傳心","이심전심","말없이 마음으로 뜻이 통함"],["切磋琢磨","절차탁마","학문과 덕행을 갈고 닦음"],["風前燈火","풍전등화","매우 위태로운 처지"],["螢雪之功","형설지공","고생하며 공부한 보람"],["結草報恩","결초보은","죽어서도 은혜를 갚음"]];
const ANTO=[["強","弱"],["乾","濕"],["苦","樂"],["貴","賤"],["緊","緩"],["吉","凶"],["尊","卑"],["盛","衰"],["損","益"],["眞","僞"],["興","亡"],["深","淺"],["輕","重"],["難","易"],["授","受"],["賢","愚"],["厚","薄"],["往","來"],["得","失"],["利","害"],["勝","敗"],["賞","罰"]];
const SYNO=[["歌","謠"],["堅","固"],["恭","敬"],["技","術"],["敎","訓"],["勤","勉"],["貧","困"],["憂","患"],["停","止"],["繼","續"],["搜","索"],["秩","序"],["恐","懼"],["慈","愛"],["洗","濯"],["道","路"]];

const HMAP=Object.fromEntries(HANJA_DATA.map(x=>[x[0],x]));
const hzInfo=h=>HMAP[h]?`${h}(${HMAP[h][1]})`:h;
const eumSet=it=>new Set(it[1].split(", ").flatMap(p=>p.split(" ").pop().split("·")));
const hunSet=it=>new Set(it[1].split(", ").flatMap(p=>p.slice(0,p.lastIndexOf(" ")).split("·")));
const ES=HANJA_DATA.map(eumSet), HS=HANJA_DATA.map(hunSet);
const inter=(a,b)=>[...a].some(x=>b.has(x));
const rand=a=>a[Math.floor(Math.random()*a.length)];

function genSame(kind){
  const S=kind==="eum"?ES:HS, N=HANJA_DATA.length;
  for(;;){
    const i=Math.floor(Math.random()*N), cands=[];
    for(let j=0;j<N;j++)if(j!==i&&inter(S[i],S[j]))cands.push(j);
    if(!cands.length)continue;
    const wrong=[];
    while(wrong.length<3){const j=Math.floor(Math.random()*N);if(j!==i&&!inter(S[i],S[j])&&!wrong.includes(j))wrong.push(j);}
    const a=rand(cands);
    return {q:kind==="eum"?"다음 한자와 음이 같은 한자는?":"다음 한자와 훈이 같은 한자는?",prompt:HANJA_DATA[i][0],
      opts:shuffle([a,...wrong]).map(j=>HANJA_DATA[j][0]),answer:HANJA_DATA[a][0],hz:true,
      info:`${hzInfo(HANJA_DATA[i][0])} · ${hzInfo(HANJA_DATA[a][0])}`};
  }
}
function genText(list,fixed){
  const it=rand(list),k=fixed||(Math.random()<.5?1:2);
  const others=shuffle(list.filter(x=>x!==it)).slice(0,3);
  return {q:k===1?"다음의 독음은?":"다음의 뜻은?",prompt:it[0],opts:shuffle([it,...others]).map(x=>x[k]),
    answer:it[k],hz:false,info:`${it[0]}(${it[1]}): ${it[2]}`};
}
function genPair(t){
  const list=t==="anto"?ANTO:SYNO, pr=rand(list), f=Math.random()<.5;
  const a=pr[f?1:0], b=pr[f?0:1];
  const pool=[...new Set(list.flat())].filter(x=>x!==a&&x!==b);
  return {q:t==="anto"?"다음 한자의 반대(상대) 한자는?":"다음 한자와 뜻이 비슷한 한자는?",prompt:a,
    opts:shuffle([b,...shuffle(pool).slice(0,3)]),answer:b,hz:true,info:`${hzInfo(a)} · ${hzInfo(b)}`};
}

let pRight=0,pTotal=0,pTimer=null,pMode="same_eum";
function makePractice(){
  clearTimeout(pTimer);
  const t=pMode;
  const g=t==="same_eum"?genSame("eum"):t==="same_hun"?genSame("hun"):t==="word_eum"?genText(WORDS,1):t==="word_mean"?genText(WORDS,2):t==="idiom"?genText(IDIOM):genPair(t);
  $("pQuestion").textContent=g.q;
  $("pPrompt").textContent=g.prompt;
  $("pFeedback").textContent="";
  const box=$("pOptions");box.innerHTML="";
  g.opts.forEach((o,i)=>{
    const b=document.createElement("button");
    b.className="p-option"+(g.hz?" hz":"");b.dataset.n=i+1;b.textContent=o;
    b.onclick=()=>{
      b.blur();
      const all=[...document.querySelectorAll(".p-option")];
      all.forEach(x=>x.disabled=true);
      pTotal++;
      if(o===g.answer){
        pRight++;b.classList.add("correct");
        $("pFeedback").textContent="정답입니다! "+g.info;
        pTimer=setTimeout(makePractice,1200);
      }else{
        b.classList.add("wrong");
        $("pFeedback").textContent=`오답! 정답은 ${g.answer} · ${g.info}`;
        const r=all.find(x=>x.textContent===g.answer);if(r)r.classList.add("correct");
      }
      $("pScore").textContent=`${pRight} / ${pTotal}`;
    };
    box.appendChild(b);
  });
}
function openPractice(mode,label,slot){
  const panel=$("practicePanel");
  if(!panel.hidden&&panel.parentNode===slot&&pMode===mode){closePractice();return;}
  pMode=mode;pRight=pTotal=0;
  $("pScore").textContent="0 / 0";$("pTitle").textContent=label;
  slot.appendChild(panel);panel.hidden=false;makePractice();
}
function closePractice(){clearTimeout(pTimer);$("practicePanel").hidden=true;}
$("pCloseBtn").onclick=closePractice;
$("pNextBtn").onclick=makePractice;
