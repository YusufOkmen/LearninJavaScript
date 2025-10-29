// Get references to the HTML elements
const timerDisplay = document.getElementById('timer');
const timerButton = document.getElementById('timerBtn');

// Use 'let' for the time and the interval ID since both will change
let timeLeft = 5; 
let timerInterval; 

// Initial state check: Is the timer running?
let isRunning = false;

// --- Function to Format and Update Display ---
function updateDisplay(timeInSeconds) {
    // Ensures the display is formatted correctly (e.g., 5 -> "5.00")
    const displayTime = timeInSeconds.toFixed(2);
    timerDisplay.textContent = displayTime;
}

// --- Function for Countdown Logic ---
function countdown() {
    // 1. Check for stop condition
    if (timeLeft <= 0) {
        clearInterval(timerInterval);
        updateDisplay(0);
        alert("finished");
        timerButton.disabled = false; // Disable the button once done
        isRunning = false;
        timeLeft = 5;
        updateDisplay(timeLeft)
        timerButton.textContent = "Start";
        return; 
    }

    // 2. Decrease time
    timeLeft -= 1;

    // 3. Update the visual display
    updateDisplay(timeLeft);
}

// --- Function to Handle the Button Click ---
function startTimer() {
    // Prevent multiple timers from starting if the button is clicked rapidly
    if (isRunning) {
        return; 
    }
    
    // Set the state
    isRunning = true;
    timerButton.textContent = "Running...";
    timerButton.disabled = true; // Optional: Disable button while running

    // Start the interval, calling countdown every 1000ms (1 second)
    timerInterval = setInterval(countdown, 1000); 
}

// 1. Set the initial display when the script loads
updateDisplay(timeLeft);

// 2. Attach the Event Listener to the button
// This tells the browser: "When the 'timerBtn' is clicked, run the 'startTimer' function."
timerButton.addEventListener('click', startTimer);