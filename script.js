// variables to track time and timer state
let hours = 0
let minutes = 0
let seconds = 0
let milliseconds = 0
let intervalId = null
let isRunning = false
let lapCounter = 1


// get DOM elems
const timerDisplay = document.getElementById('timerDisplay')
const startStopBtn = document.getElementById('startStopBtn')
const resetBtn = document.getElementById('resetBtn')
const lapBtn = document.getElementById('lapBtn')
const lapTimes = document.getElementById('lapTimes')
const themeToggle = document.getElementById('themeToggle')


// format number to always show two digits
const formatTime = num => num < 10 ? '0' + num : num


// update the timer display with milliseconds
const updateDisplay = () => {
  timerDisplay.innerHTML =
    formatTime(hours) + ':' +
    formatTime(minutes) + ':' +
    formatTime(seconds) +
    '<span class="milliseconds">.' + formatTime(milliseconds) + '</span>'
}


// timer function that runs every 10 milliseconds (for millisecond precision)
const tick = () => {
  milliseconds++
  if (milliseconds === 100) {
    milliseconds = 0
    seconds++
    if (seconds === 60) {
      seconds = 0
      minutes++
      if (minutes === 60) {
        minutes = 0
        hours++
      }
    }
  }
  updateDisplay()
}


// start/stop btn functionality
startStopBtn.addEventListener('click', () => {
  if (isRunning) {
    // stop the timer
    clearInterval(intervalId)
    intervalId = null
    isRunning = false
    lapBtn.disabled = true // disable lap btn when stopped
  } else {
    // start timer
    // prevent multiple intervals from running
    if (intervalId === null) {
      intervalId = setInterval(tick, 10) // update every 10ms for milliseconds
      isRunning = true
      lapBtn.disabled = false // enable lap btn when running 
    }
  }
})


// reset btn functionality
resetBtn.addEventListener('click', () => {
  // stop timer
  clearInterval(intervalId)
  intervalId = null
  isRunning = false

  // reset time values
  hours = 0
  minutes = 0
  seconds = 0
  milliseconds = 0


  // reset lap counter and clear lap times
  lapCounter = 1
  lapTimes.innerHTML = ''


  // disable lap btn
  lapBtn.disabled = true

  // update display
  updateDisplay()
})


// lap btn functionality
lapBtn.addEventListener('click', () => {
  if (isRunning) {
    const lapTime = formatTime(hours) + ':' +
                    formatTime(minutes) + ':' +
                    formatTime(seconds) + ':' +
                    formatTime(milliseconds)
    
    const lapItem = document.createElement('div')
    lapItem.className = 'lap-item'
    lapItem.innerHTML = `
        <span class="lap-number">Lap ${lapCounter}</span>
        <span class="lap-time">${lapTime}</span>
    `


    // add to the beginning of lap times
    lapTimes.insertBefore(lapItem, lapTimes.firstChild)

    lapCounter++
  }
})



// theme toggle functionality
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme')

  // change emoji based on theme
  if (document.body.classList.contains('dark-theme')) {
    themeToggle.textContent = '☀️'
  } else {
    themeToggle.textContent = '🌙'
  }
})


