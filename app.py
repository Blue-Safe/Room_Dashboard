from flask import Flask, render_template
import requests
from services import calendar_service,fact_service,money_service

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/status")
def status():
    return {
        "status": "running",
        "message": "Kiosk server is alive"
    }

@app.route("/weather")
def weather():
        url = "https://api.open-meteo.com/v1/forecast?latitude=43.1548&longitude=-77.6156&daily=temperature_2m_max,temperature_2m_min&hourly=temperature_2m,precipitation,apparent_temperature&timezone=America%2FNew_York&forecast_days=1&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch&forecast_hours=1"

        response = requests.get(url)
        data = response.json()

        current = data["hourly"]

        return {
            "temperature": current["temperature_2m"]
        }

@app.route("/tasks")
def task():
     return {
        "tasks": [
            {"Name": "Final", "Due": "2026-05-10", "Priority": 2, "Complete": False},
            {"Name": "Take out Trash", "Due": "2026-05-12", "Priority": 2, "Complete": False},
            {"Name": "Clean room", "Due": "2026-05-13", "Priority": 1, "Complete": False},
            {"Name": "Pay Bills", "Due": "2026-05-14", "Priority": 3, "Complete": False}
        ]
    }

@app.route("/calendar")
def calendar():
    return calendar_service.readCalendar()

@app.route("/fact")
def fact():
     return fact_service.getFact()

@app.route("/money")
def money():
     return money_service.getMoney()

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )