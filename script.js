let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;

const display = document.getElementById("display");

// Format time
function formatTime(ms){
    let hours = Math.floor(ms / 3600000);
    let minutes = Math.floor((ms % 3600000) / 60000);
    let seconds = Math.floor((ms % 60000) / 1000);
    let milliseconds = ms % 1000;

    return (
        String(hours).padStart(2,'0') + ":" +
        String(minutes).padStart(2,'0') + ":" +
        String(seconds).padStart(2,'0') + "." +
        String(milliseconds).padStart(3,'0')
    );
}

// Update display smoothly
function update(){
    elapsedTime = Date.now() - startTime;
    display.innerText = formatTime(elapsedTime);
}

function start(){
    if(!running){
        running = true;
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(update,10); // 🔥 millisecond precision
    }
}

function pause(){
    running = false;
    clearInterval(timerInterval);
}

function reset(){
    running = false;
    clearInterval(timerInterval);
    elapsedTime = 0;
    display.innerText = "00:00:00.000";
    document.getElementById("laps").innerHTML="";
}

function lap(){
    if(elapsedTime === 0) return;

    const li = document.createElement("li");
    li.textContent = formatTime(elapsedTime);
    document.getElementById("laps").appendChild(li);
}

// 🌙 Dark Mode
const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", ()=>{
    document.body.classList.toggle("dark");

    toggleBtn.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";
});
