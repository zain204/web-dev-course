let display = document.querySelector('.display')
let startbtn = document.querySelector('.start')
let stopbtn = document.querySelector('.stop')
let resetbtn = document.querySelector('.reset')


let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let interval;

function updateDisplay(){
    let m = minutes < 10 ? '0' + minutes : minutes
    let s = seconds < 10 ? '0' + seconds : seconds
    let ms = milliseconds < 10 ? '0' + milliseconds : milliseconds

    display.textContent = `${m}.${s}.${ms}`
}

function start(){
    if (interval) {
        return        
    }
    else{
        interval = setInterval(()=>{
            milliseconds += 1
            if (milliseconds === 100) {
                milliseconds = 0
                seconds += 1
            }
            if (seconds === 60) {
                seconds = 0
                minutes += 1
            }
            updateDisplay()
        },10)
    }
}

function stoop(){
    clearInterval(interval)
    interval = null
}

function reset(){
    stop();
    milliseconds = 0;
    seconds = 0;
    minutes = 0;
    updateDisplay()
}
startbtn.addEventListener('click',start)
stopbtn.addEventListener('click',stoop)
resetbtn.addEventListener('click',reset)