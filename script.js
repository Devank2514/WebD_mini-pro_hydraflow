let count = localStorage.getItem("waterCount") ? parseInt(localStorage.getItem("waterCount")) : 0;
let goal = localStorage.getItem("waterGoal") ? parseInt(localStorage.getItem("waterGoal")) : 8;

let reminderInterval = null;

// Daily reset system
let today = new Date().toLocaleDateString();
if (localStorage.getItem("lastDate") !== today) {
    count = 0;
    localStorage.setItem("lastDate", today);
    localStorage.setItem("waterCount", 0);
}

// Notification permission
function requestPermission() {
    if ("Notification" in window && Notification.permission !== "granted") {
        Notification.requestPermission();
    }
}

// Set goal
function setGoal() {
    let input = document.getElementById("goalInput").value;

    if (!input || input <= 0) {
        alert("Please enter a valid goal!");
        return;
    }

    goal = parseInt(input);
    localStorage.setItem("waterGoal", goal);
    updateUI();
}

// Add glass
function addGlass() {
    requestPermission();

    if (count < goal) {
        count++;
        localStorage.setItem("waterCount", count);
        updateUI();
    }
}

// Reset
function resetTracker() {
    count = 0;
    localStorage.setItem("waterCount", 0);
    updateUI();
}

// Start reminder
function startReminder() {
    requestPermission();

    if (reminderInterval) return alert("Reminder already running!");

    let minutes = document.getElementById("reminderTime").value || 60;
    let interval = minutes * 60000;

    reminderInterval = setInterval(() => {
        if (count < goal) {
            showReminder();
        }
    }, interval);

    alert("⏰ Reminder started every " + minutes + " minutes");
}

// Stop reminder
function stopReminder() {
    clearInterval(reminderInterval);
    reminderInterval = null;
    alert("❌ Reminder stopped");
}

// Notification
function showReminder() {
    if (Notification.permission === "granted") {
        new Notification("💧 Hydration Reminder", {
            body: "Stay fit! Drink some water now."
        });
    }
}

// UI update
function updateUI() {
    document.getElementById("progressText").innerText =
        `${count} / ${goal} Glasses`;

    let percent = goal > 0 ? Math.min((count / goal) * 100, 100) : 0;

    let bar = document.getElementById("progressFill");
    bar.style.width = percent + "%";

    // Fitness-style color progression
    if (percent < 40) {
        bar.style.background = "#f44336";
    } else if (percent < 80) {
        bar.style.background = "#ff9800";
    } else {
        bar.style.background = "#4caf50";
    }

    let msg = document.getElementById("message");

    if (count >= goal) {
        msg.innerText = "🏆 Goal achieved! You’re hydrated like an athlete!";
    } else if (percent > 50) {
        msg.innerText = "💪 Keep going! Stay strong!";
    } else {
        msg.innerText = "💧 Drink water to stay fit!";
    }
}

// Init
updateUI();