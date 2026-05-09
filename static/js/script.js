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
        weather.textContent = data.temperature;
    } catch(error) {
        const weather = document.getElementById("weather");
        weather.textContent = "Could not reach server.";
    }
}

updateWeather();

setInterval(updateWeather, 720000);