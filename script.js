let timer = 60;
let countdown;

const timerDisplay = document.getElementById("timer");
const startButton = document.getElementById("startButton");

alert(startButton);

alert("JavaScript Loaded Successfully");

startButton.addEventListener("click", function () {

    alert("Start Button Clicked");

    clearInterval(countdown);

    timer = 60;
    timerDisplay.innerHTML = timer;

    countdown = setInterval(function () {

        timer--;

        timerDisplay.innerHTML = timer;

        if (timer <= 0) {
            clearInterval(countdown);
            alert("Time's Up!");
        }

    }, 1000);

});