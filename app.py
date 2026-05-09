from flask import Flask, render_template
import requests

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
        url = "https://api.open-meteo.com/v1/forecast?latitude=43.1548&longitude=-77.6156&daily=temperature_2m_max,temperature_2m_min&hourly=temperature_2m,precipitation,apparent_temperature&timezone=America%2FNew_York&forecast_days=1&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch"

        response = requests.get(url)
        data = response.json()

        current = data["hourly"]

        return {
            "temperature": current["temperature_2m"][14]
        }


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )