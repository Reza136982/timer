
document.getElementById('stertTimer').addEventListener('click',function(){
    let timeLeft = parseInt(document.getElementById('timeInput').value);
    const display = document.getElementById('timeDisplay');
    display.textContent = timeLeft;
    if(isNaN(timeLeft) || timeLeft <=0){
        display.textContent="Enter a valid nimber!"
        return;
    }

    const timer = setInterval(() => {
        timeLeft -- ;
        display.textContent=timeLeft;
        if (timeLeft <=0) {
            clearInterval(timer);
            display.textContent='Time s up!'
        }
    }, 1000);
    
})
