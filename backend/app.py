from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import joblib
import csv
import os
from datetime import datetime


app = FastAPI()


# Allow CORS from your React frontend
origins = ["http://localhost:3000"]


app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Load scaler, selector, and model once at startup
scaler = joblib.load("models/scaler.pkl")
selector = joblib.load("models/selector.pkl")
model = joblib.load("models/adhd_model.pkl")


CSV_FILE = "game_output.csv"
PREDICTIONS_LOG_FILE = "predictions_log.csv"


CSV_COLUMNS = [
    "working memory performance combined task",
    "response inhibition performance combined task",
    "omission errors combined task",
    "reaction time combined task",
    "SD of reaction time combined task",
]


class GameResult(BaseModel):
    working_memory_performance_combined_task: float
    response_inhibition_performance_combined_task: float
    omission_errors_combined_task: float  # Percentage 0-100
    reaction_time_combined_task: float
    sd_of_reaction_time_combined_task: float


def convert_to_csv_row(data: GameResult):
    d = data.dict()
    return {
        "working memory performance combined task": d["working_memory_performance_combined_task"],
        "response inhibition performance combined task": d["response_inhibition_performance_combined_task"],
        "omission errors combined task": d["omission_errors_combined_task"],
        "reaction time combined task": d["reaction_time_combined_task"],
        "SD of reaction time combined task": d["sd_of_reaction_time_combined_task"],
    }


@app.post("/submit_results")
def submit_results(data: GameResult):
    row = convert_to_csv_row(data)
    file_exists = os.path.isfile(CSV_FILE)
    with open(CSV_FILE, "a", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=CSV_COLUMNS)
        if not file_exists:
            writer.writeheader()
        writer.writerow(row)
    return {"message": "Results saved"}


@app.post("/predict")
def predict(data: GameResult):
    # Convert input to DataFrame
    row = convert_to_csv_row(data)
    df = pd.DataFrame([row])

    # Scale features
    X_scaled = scaler.transform(df)

    # Feature selection
    X_selected = selector.transform(X_scaled)

    # Predict probabilities and label
    probs = model.predict_proba(X_selected)[0]  # [prob_control, prob_adhd]
    default_pred = model.predict(X_selected)[0]
    default_label = "ADHD" if default_pred == 1 else "Control"

    # Log prediction with inputs and timestamp
    log_dict = row.copy()
    log_dict["predicted_label"] = default_label
    log_dict["prob_control"] = probs[0]
    log_dict["prob_adhd"] = probs[1]
    log_dict["timestamp"] = datetime.now().isoformat()
    log_exists = os.path.isfile(PREDICTIONS_LOG_FILE)
    df_log = pd.DataFrame([log_dict])
    with open(PREDICTIONS_LOG_FILE, "a", newline="") as f:
        df_log.to_csv(f, header=not log_exists, index=False)

    # Return default label to frontend
    return {
        "prediction": int(default_pred),
        "label": default_label,
        "prob_control": probs[0],
        "prob_adhd": probs[1],
    }
