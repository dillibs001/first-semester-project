let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let timer = null;

// Grab ALL button elements on the page
const buttons = document.querySelectorAll("button");

// Pick buttons
const startBtn = buttons[0];
const stopBtn = buttons[1];
const resetBtn = buttons[2];

function updateDisplay() {
    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;
    let ms = milliseconds < 10 ? "0" + milliseconds : milliseconds;

    document.getElementById("display").innerText = `${h}:${m}:${s}.${ms}`;
}

function stopwatch() {
    
    seconds++;
    if (seconds === 60) {
      seconds = 0;
      minutes++;
    }
    if (minutes === 60) {
      minutes = 0;
      hours++;
    }
    updateDisplay();
  }
  function start() {
    if (timer) return; // prevents multiple timers
    timer = setInterval(stopwatch, 1000);
  }
  
  function stop() {
    clearInterval(timer);
    timer = null;
  }
  
  function reset() {
    stop();
    seconds = 0;
    minutes = 0;
    hours = 0;
    milliseconds = 0; 
    updateDisplay();
  }
  timer = setInterval(() => {
    milliseconds += 1;
    if (milliseconds === 100) {
        milliseconds = 0;
        seconds++;
    }
    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }
    if (minutes === 60) {
        minutes = 0;
        hours++;
    }
    updateDisplay();
}, 10);


// Now attach the actions
startBtn.addEventListener("click", start);
stopBtn.addEventListener("click", stop);
resetBtn.addEventListener("click", reset);
