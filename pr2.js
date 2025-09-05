let hours = 0, minutes = 0, seconds = 0;
let interval;
let running = false;

const display = document.getElementById('display');
const startPauseBtn = document.getElementById('startPause');
const resetBtn = document.getElementById('reset');
const lapBtn = document.getElementById('lap');
const lapsList = document.getElementById('laps');

function updateDisplay() {
  const h = hours.toString().padStart(2,'0');
  const m = minutes.toString().padStart(2,'0');
  const s = seconds.toString().padStart(2,'0');
  display.textContent = `${h}:${m}:${s}`;
}

function tick() {
  seconds++;
  if(seconds >= 60){ seconds = 0; minutes++; }
  if(minutes >= 60){ minutes = 0; hours++; }
  updateDisplay();
}

startPauseBtn.addEventListener('click', () => {
  if(!running){
    interval = setInterval(tick,1000);
    running = true;
    startPauseBtn.textContent = 'Pause';
    startPauseBtn.classList.add('paused');
  } else {
    clearInterval(interval);
    running = false;
    startPauseBtn.textContent = 'Start';
    startPauseBtn.classList.remove('paused');
  }
});

resetBtn.addEventListener('click', () => {
  clearInterval(interval);
  hours = minutes = seconds = 0;
  running = false;
  updateDisplay();
  startPauseBtn.textContent = 'Start';
  startPauseBtn.classList.remove('paused');
  lapsList.innerHTML = '';
});

lapBtn.addEventListener('click', () => {
  if(running){
    const li = document.createElement('li');
    li.textContent = display.textContent;
    lapsList.appendChild(li);
  }
});
