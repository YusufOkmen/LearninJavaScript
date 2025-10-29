const allTimersDisplays = document.querySelectorAll('h1[id^="timer"]');
const allButtons = document.querySelectorAll('button[id^="displayTimer"]');

function showOnly(targetElementId) {
    // Looping
    allTimersDisplays.forEach(timer => {
        timer.style.display = "none";
    });

    // Find the specific timer and display it
    const targetTimer = document.getElementById(targetElementId);
    if (targetTimer) {
        targetTimer.style.display = "block";
    }
}  

allButtons.forEach(button => {
    button.addEventListener("click", (event) => {
        const targetId = event.currentTarget.dataset.targetId;

        showOnly(targetId);
    })
})
