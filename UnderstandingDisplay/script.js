const timerDisplay = document.getElementById("timer");
const displayButton = document.getElementById("displayTimer");
let hideTimer = true

function showTimer() {
    if (hideTimer){
        timerDisplay.style.display = "block";
        hideTimer = false;
        displayButton.textContent = "Hide Timer "
    }

    else {
        timerDisplay.style.display = "none";
        hideTimer = true
        displayButton.textContent = "Display Timer"
    }
}

displayButton.addEventListener("click", showTimer);