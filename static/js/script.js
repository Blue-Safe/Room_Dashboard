async function updateStatus() {
    try {
        const response = await fetch("/status");
        const data = await response.json();

        const statusText = document.getElementById("status-text");
        statusText.textContent = data.message;
    } catch (error) {
        const statusText = document.getElementById("status-text");
        statusText.textContent = "Could not reach server.";
    }
}

updateStatus();

async function updateWeather() {
    try {
        const response = await fetch("/weather");
        const data = await response.json();

        const weather = document.getElementById("weather");
        weather.textContent = data.temperature + "°F";
    } catch(error) {
        const weather = document.getElementById("weather");
        weather.textContent = "Could not reach server.";
    }
}

updateWeather();

async function updateTime() {
    try {
        const now = new Date();
        const time = document.getElementById("time");
        const date = document.getElementById("date");
        const message = document.getElementById("welcome-message");
        const hour = now.getHours();

        if ((hour >= 5) & (hour < 11)) {
            message.textContent = "Good Morning, Isaiah";
        }
        else if ((hour >= 11) & (hour < 16)) {
            message.textContent = "Good Afternoon, Isaiah";
        }
        else if ((hour >= 16) & (hour < 21)) {
            message.textContent = "Good Evening, Isaiah";
        }
        else if ((hour >= 21) & (hour < 5)) {
            message.textContent = "Good Night, Isaiah";
        }
        else {
            message.textContent ="Welcome, Isaiah";
        }

        time.textContent = now.toLocaleTimeString();
        date.textContent = now.toLocaleDateString();

    }
    catch(error) {
        const time = document.getElementById("time");
        const date = document.getElementById("date");
        time.textContent = "Could not reach Time";
        date.textContent = "Could not reach Date";
    }
}

updateTime();

/**
 * Define Sorting functions. 
 * Sorted by
 * 1. Date
 * 2. Priority
 * 3. Alphabetically 
 */
function compareTasks(a, b) {
    const dateCompare = new Date(a.Due) - new Date(b.Due);

    if (dateCompare !== 0) {
        return dateCompare;
    }

    return a.Name.localeCompare(b.Name);
}
/**
 * Make Tasks Due date pretty before they are displayed
 */
function formatDueDate(rawDue) {
    if (!rawDue) {
        return "No due date";
    }

    const date = new Date(rawDue);

    if (isNaN(date)) {
        return "";
    }

    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    });
}

async function updateTasks() {
    try {
        const response = await fetch("/tasks");
        const data = await response.json();

        const taskOne = document.getElementById("Task-One");
        const taskTwo = document.getElementById("Task-Two");
        const taskThree = document.getElementById("Task-Three");

        const taskOneDue = document.getElementById("Task-One-Due");
        const taskTwoDue = document.getElementById("Task-Two-Due");
        const taskThreeDue = document.getElementById("Task-Three-Due");

        const sorted = [...data.tasks].sort(compareTasks);
        
        taskOne.textContent = sorted[0]["Name"];
        taskTwo.textContent = sorted[1]["Name"];
        taskThree.textContent = sorted[2]["Name"];

        
        taskOneDue.textContent = formatDueDate(sorted[0]["Due"]);
        taskTwoDue.textContent = formatDueDate(sorted[1]["Due"]);
        taskThreeDue.textContent = formatDueDate(sorted[2]["Due"]);
    }
    catch(error) {
        const taskOne = document.getElementById("Task-One");
        const taskTwo = document.getElementById("Task-Two");
        const taskThree = document.getElementById("Task-Three");
        const taskOneDue = document.getElementById("Task-One-Due");
        const taskTwoDue = document.getElementById("Task-Two-Due");
        const taskThreeDue = document.getElementById("Task-Three-Due");

        taskOne.textContent = "Could not reach server";
        taskTwo.textContent = "Could not reach server";
        taskThree.textContent = "Could not reach server";
        taskOneDue.textContent = "";
        taskTwoDue.textContent = "";
        taskThreeDue.textContent = "";
    }
}

updateTasks();

async function updateEvents() {
    try {
        const response = await fetch("/calendar");
        const data = await response.json();

        const taskOne = document.getElementById("Event-One");
        const taskTwo = document.getElementById("Event-Two");
        const taskThree = document.getElementById("Event-Three");

        const taskOneDue = document.getElementById("Event-One-Time");
        const taskTwoDue = document.getElementById("Event-Two-Time");
        const taskThreeDue = document.getElementById("Event-Three-Time");
        
        taskOne.textContent = data["events"][0][0];
        taskTwo.textContent = data["events"][1][0];
        taskThree.textContent = data["events"][2][0];

        taskOneDue.textContent = data["events"][0][1];
        taskTwoDue.textContent = data["events"][1][1];
        taskThreeDue.textContent = data["events"][2][1];
    }
    catch(error) {
        const taskOne = document.getElementById("Event-One");
        const taskTwo = document.getElementById("Event-Two");
        const taskThree = document.getElementById("Event-Three");

        const taskOneDue = document.getElementById("Event-One-Time");
        const taskTwoDue = document.getElementById("Event-Two-Time");
        const taskThreeDue = document.getElementById("Event-Three-Time");

        taskOne.textContent = "Could not reach server";
        taskTwo.textContent = "Could not reach server";
        taskThree.textContent = "Could not reach server";
        taskOneDue.textContent = "";
        taskTwoDue.textContent = "";
        taskThreeDue.textContent = "";
    }
}

updateEvents();

async function updateFact() {
    try {
        const response = await fetch("/fact");
        const data = await response.json();
        const fact = document.getElementById("fact");

        fact.textContent = data[0]["fact"];


        
    } catch(error) {
        const fact = document.getElementById("fact");
        fact.textContent = "Could not reach fact";
    }
    
}

updateFact();

/**
 * Helper function for updateMoney()
 * determines the percent that should be filled
 */

function percent(current, max) {
    return Math.min((current / max) * 100, 100);
}


async function updateMoney() {
    try {
        const response = await fetch("/money");
        const data = await response.json();

        const checking = document.getElementById("checking-fill");
        const savings  = document.getElementById("savings-fill");
        const credit   = document.getElementById("credit-fill");

        const checkingLabel = document.getElementById("checking-label");
        const savingsLabel  = document.getElementById("savings-label");
        const creditLabel   = document.getElementById("credit-label");

        const checkingAmount = data["accounts"]["checking"];
        const savingsAmount  = data["accounts"]["savings"];
        const creditAmount   = data["accounts"]["credit_card"];

        checking.style.height = `${percent(checkingAmount, 1000)}%`;
        savings.style.height  = `${percent(savingsAmount, 5000)}%`;
        credit.style.height   = `${percent(creditAmount, 3000)}%`;

        checkingLabel.textContent = `$${checkingAmount} / $1000`;
        savingsLabel.textContent  = `$${savingsAmount} / $5000`;
        creditLabel.textContent   = `$${creditAmount} / $3000`;

    } catch (error) {
        console.error("Money update failed:", error);

        const checking = document.getElementById("checking-fill");
        const savings  = document.getElementById("savings-fill");
        const credit   = document.getElementById("credit-fill");

        const checkingLabel = document.getElementById("checking-label");
        const savingsLabel  = document.getElementById("savings-label");
        const creditLabel   = document.getElementById("credit-label");

        checking.style.height = "0%";
        savings.style.height = "0%";
        credit.style.height = "0%";

        checkingLabel.textContent = "Error";
        savingsLabel.textContent = "Error";
        creditLabel.textContent = "Error";
    }
}

updateMoney();

setInterval(updateMoney,3600000);
setInterval(updateFact,216000);
setInterval(updateEvents,3600000);
setInterval(updateTasks,30000);
setInterval(updateTime,1000);
setInterval(updateWeather, 3600000/60);
