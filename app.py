from flask import Flask, render_template, jsonify,request
from pathlib import Path
from datetime import datetime
import uuid
import json
import requests
from services import fact_service, google_service,money_service

app = Flask(__name__)

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
PENDING_DIR = DATA_DIR / "pending"

PENDING_DIR.mkdir(parents=True, exist_ok=True)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/user")
def user():
     return render_template("user.html")

@app.route("/api/submit_prompt", methods=["POST"])
def submit_prompt():
    data = request.get_json(silent=True) or {}
    prompt = data.get("prompt", "").strip()

    if not prompt:
        return jsonify({
            "ok": False,
            "error": "Prompt is empty"
        }), 400

    request_id = str(uuid.uuid4())
    now = datetime.now()

    created_at = now.isoformat(timespec="seconds")
    filename_time = now.strftime("%Y%m%d_%H%M%S")

    payload = {
        "id": request_id,
        "created_at": created_at,
        "status": "pending",
        "source": "phone",
        "prompt": prompt
    }

    file_path = PENDING_DIR / f"{filename_time}_{request_id}.json"

    with open(file_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)

    return jsonify({
        "ok": True,
        "id": request_id
    })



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
     return google_service.readTasks()

@app.route("/calendar")
def calendar():
    return google_service.readCalendar()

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