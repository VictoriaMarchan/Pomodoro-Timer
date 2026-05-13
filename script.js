let timer;
let timeLeft = 25 * 60;
let isResting = false;
let currentTask = "";

const timeDisplay = document.getElementById('time-display');
const title = document.getElementById('timer-title');
const subtitle = document.getElementById('timer-subtitle');
const actionBtn = document.getElementById('action-btn');
const mascotRight = document.getElementById('mascot-right');
const taskInput = document.getElementById('task-input');

function changeScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function startFocus() {
    currentTask = taskInput.value || "Foco total";
    timeLeft = 25 * 60; 
    isResting = false;
    
    title.innerText = "VAMO LÁ!";
    subtitle.innerText = currentTask;
    actionBtn.classList.add('hidden');
    mascotRight.classList.remove('hidden'); 
    
    updateDisplay();
    changeScreen('screen-timer');
    startTimer();
}

function startRest() {
    timeLeft = 5 * 60;
    isResting = true;
    
    title.innerText = "DESCANSO";
    actionBtn.innerText = "Início";
    actionBtn.classList.remove('hidden');
    mascotRight.classList.add('hidden'); 
    
    updateDisplay();
    startTimer();
}

function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
            clearInterval(timer);
            timeIsUp();
        }
    }, 1000);
}

function timeIsUp() {
    timeDisplay.innerText = "00:00";
    
    if (!isResting) {
        title.innerText = "ACABOU O TEMPO!";
        actionBtn.innerText = "Começar descanso";
        actionBtn.classList.remove('hidden');
        mascotRight.classList.add('hidden');
    } else {
        changeScreen('screen-home');
    }
}

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    
    const formattedMinutes = minutes.toString().padStart(2, '0');
    const formattedSeconds = seconds.toString().padStart(2, '0');
    
    timeDisplay.innerText = `${formattedMinutes}:${formattedSeconds}`;
}

function nextPhase() {
    if (!isResting && timeLeft <= 0) {
        startRest();
    } else if (isResting) {
        clearInterval(timer);
        taskInput.value = "";
        changeScreen('screen-home');
    }
}