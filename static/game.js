const stackEl=document.getElementById("stack");
const levelEl=document.getElementById("level");
const movesEl=document.getElementById("moves");
const scoreEl=document.getElementById("score");
const messageEl=document.getElementById("message");
const modal=document.getElementById("winModal");
let pancakes=[],moves=0,finished=false;
const layouts={4:[3,1,4,2],5:[3,1,5,2,4],6:[4,1,6,2,5,3],8:[5,2,8,1,6,3,7,4]};

function newGame(){
  pancakes=[...layouts[Number(levelEl.value)]];
  moves=0;finished=false;modal.classList.add("hidden");
  document.getElementById("saveStatus").textContent="";
  updateStats();render();
  setMessage("Tap any pancake line except the top one. It and everything above it will flip.");
}
function render(){
  stackEl.innerHTML="";
  const max=Math.max(...pancakes);
  pancakes.forEach((value,index)=>{
    const line=document.createElement("button");
    line.type="button";
    line.className="pancake"+(index===0?" top-pancake":"");
    line.style.width=`${Math.round(34+(value/max)*52)}%`;
    line.textContent=index===0?`${value} · TOP`:`${value}  ↕`;
    line.setAttribute("aria-label",index===0?`Pancake ${value}, top pancake, cannot be flipped`:`Flip top ${index+1} pancakes`);
    line.title=index===0?"Top pancake cannot be flipped":`Touch to flip the top ${index+1} pancakes`;
    line.disabled=finished||index===0;
    line.addEventListener("click",()=>flipAt(index));
    stackEl.appendChild(line);
  });
}
function flipAt(index){
  if(finished||index===0)return;
  pancakes=[...pancakes.slice(0,index+1).reverse(),...pancakes.slice(index+1)];
  moves++;updateStats();render();
  if(isSorted()){
    finished=true;render();setMessage("Amazing! Every pancake is in the correct order.",true);
    document.getElementById("winText").textContent=`You sorted ${pancakes.length} pancakes in ${moves} moves. Your score is ${calculateScore()} points.`;
    modal.classList.remove("hidden");
  }else setMessage(`You flipped ${index+1} pancakes. Keep going!`);
}
function isSorted(){return pancakes.every((v,i)=>i===0||pancakes[i-1]<=v)}
function calculateScore(){return Math.max(0,1000-moves*40)}
function updateStats(){movesEl.textContent=moves;scoreEl.textContent=calculateScore()}
function setMessage(text,success=false){messageEl.textContent=text;messageEl.classList.toggle("success",success)}

async function loadScores(){
  const list=document.getElementById("leaderboard");
  try{
    const response=await fetch("/api/scores"),records=await response.json();
    list.innerHTML="";
    if(!records.length){list.innerHTML="<li>No scores yet. Be the first!</li>";return}
    records.slice(0,5).forEach(record=>{const li=document.createElement("li");li.textContent=`${record.name} — ${record.score} pts (${record.moves} moves)`;list.appendChild(li)});
  }catch{list.innerHTML="<li>Leaderboard unavailable.</li>"}
}
async function saveScore(){
  const name=document.getElementById("playerName").value.trim()||"Player";
  const status=document.getElementById("saveStatus");
  try{
    const response=await fetch("/api/scores",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,score:calculateScore(),moves})});
    if(!response.ok)throw new Error("Save failed");
    status.textContent="Score saved successfully!";await loadScores();
  }catch{status.textContent="Could not save score. Check the Python server."}
}
document.getElementById("restart").addEventListener("click",newGame);
document.getElementById("playAgain").addEventListener("click",newGame);
document.getElementById("saveScore").addEventListener("click",saveScore);
levelEl.addEventListener("change",newGame);
newGame();loadScores();
