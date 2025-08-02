// script.js
let startTime = 0;
let interval;
let running = false;

const display = document.getElementById("display");
const startStopBtn = document.getElementById("startStop");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const laps = document.getElementById("laps");

function formatTime(ms) {
  const date = new Date(ms);
  const hours = String(date.getUTCHours()).padStart(2, '0');
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');
  const seconds = String(date.getUTCSeconds()).padStart(2, '0');
  const milliseconds = String(date.getUTCMilliseconds()).padStart(3, '0');
  return `${hours}:${minutes}:${seconds}.${milliseconds}`;
}

function updateDisplay() {
  const now = Date.now();
  const diff = now - startTime;
  display.textContent = formatTime(diff);
}

startStopBtn.addEventListener("click", () => {
  if (!running) {
    startTime = Date.now() - (parseInt(display.dataset.time) || 0);
    interval = setInterval(updateDisplay, 10);
    startStopBtn.textContent = "Pause";
    running = true;
  } else {
    clearInterval(interval);
    display.dataset.time = Date.now() - startTime;
    startStopBtn.textContent = "Start";
    running = false;
  }
});

resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  display.textContent = "00:00:00.000";
  display.removeAttribute("data-time");
  startStopBtn.textContent = "Start";
  laps.innerHTML = "";
  running = false;
});

lapBtn.addEventListener("click", () => {
  if (running) {
    const li = document.createElement("li");
    li.textContent = display.textContent;
    laps.appendChild(li);
  }
});
