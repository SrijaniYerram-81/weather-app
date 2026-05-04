/* ================= STATE ================= */

let timer;
let timeLeft = 1500;
let totalTime = 1500;
let sessions = +localStorage.getItem("sessions") || 0;
let streak = +localStorage.getItem("streak") || 0;
let focusToday = +localStorage.getItem("focusToday") || 0;
let mode = "focus";

let focusMinutes = 25;
let shortMinutes = 5;
let longMinutes = 15;

const ring = document.getElementById("progressRing");
const timerDisplay = document.getElementById("timer");

/* ================= MOTIVATION ================= */

const quotes = [
"Stay locked in 🔥",
"Discipline beats motivation",
"One session at a time",
"Focus now, flex later",
"Deep work mode activated"
];

function newQuote(){
document.getElementById("motivation").textContent =
quotes[Math.floor(Math.random()*quotes.length)];
}

/* ================= TIMER ================= */

function updateDisplay() {
let m = Math.floor(timeLeft/60);
let s = timeLeft%60;
timerDisplay.textContent =
String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");

let progress = (timeLeft/totalTime)*691;
ring.style.strokeDashoffset = progress;
}

function startTimer() {
if (timer) return;

timer = setInterval(()=>{
if(timeLeft>0){
timeLeft--;
updateDisplay();
}else{
clearInterval(timer);
timer=null;
document.getElementById("alarmSound").play();

if(mode==="focus"){
sessions++;
streak++;
focusToday += focusMinutes;
saveStats();
setMode("short");
}else{
setMode("focus");
}

newQuote();
}
},1000);
}

function pauseTimer(){
clearInterval(timer);
timer=null;
}

function resetTimer(){
pauseTimer();
setMode(mode);
}

function setMode(newMode){
pauseTimer();
mode=newMode;

if(mode==="focus") totalTime=timeLeft=focusMinutes*60;
if(mode==="short") totalTime=timeLeft=shortMinutes*60;
if(mode==="long") totalTime=timeLeft=longMinutes*60;

updateDisplay();
}

/* ================= STATS ================= */

function saveStats(){
localStorage.setItem("sessions",sessions);
localStorage.setItem("streak",streak);
localStorage.setItem("focusToday",focusToday);
updateStatsUI();
}

function updateStatsUI(){
document.getElementById("sessions").textContent=sessions;
document.getElementById("streak").textContent=streak;
document.getElementById("focusToday").textContent=focusToday;
}
updateStatsUI();

/* ================= TASKS ================= */

const taskInput=document.getElementById("taskInput");
const taskList=document.getElementById("taskList");

function saveTasks(){
localStorage.setItem("tasks",taskList.innerHTML);
}

function loadTasks(){
taskList.innerHTML=localStorage.getItem("tasks")||"";
}
loadTasks();

document.getElementById("addTaskBtn").onclick=()=>{
if(!taskInput.value.trim()) return;

const li=document.createElement("li");
li.className="bg-white/30 p-2 rounded-xl flex justify-between";

li.innerHTML=`
<span onclick="this.classList.toggle('line-through'); saveTasks();" class="cursor-pointer">
${taskInput.value}
</span>
<button onclick="this.parentElement.remove(); saveTasks();" class="text-red-300">✖</button>
`;

taskList.appendChild(li);
taskInput.value="";
saveTasks();
};

/* ================= MUSIC ================= */

const music=document.getElementById("focusMusic");
let musicOn=false;

document.getElementById("musicToggle").onclick=()=>{
musicOn=!musicOn;
musicOn?music.play():music.pause();
};

/* ================= SETTINGS ================= */

document.getElementById("saveSettings").onclick=()=>{
focusMinutes=+focusTime.value||focusMinutes;
shortMinutes=+shortTime.value||shortMinutes;
longMinutes=+longTime.value||longMinutes;
setMode(mode);
};

/* ================= THEME ================= */

document.getElementById("themeToggle").onclick=()=>{
document.body.classList.toggle("bg-gray-900");
};

/* ================= BUTTONS ================= */

document.getElementById("startBtn").onclick=startTimer;
document.getElementById("pauseBtn").onclick=pauseTimer;
document.getElementById("resetBtn").onclick=resetTimer;

updateDisplay();
newQuote();