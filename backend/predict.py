import pandas as pd
import joblib

# 1. Load saved scaler, selector, and model
scaler = joblib.load("models/scaler.pkl")
selector = joblib.load("models/selector.pkl")
model = joblib.load("models/adhd_model.pkl")

# 2. Load new game data
new_data = pd.read_csv("game_output.csv")

# 3. Extract only features (ensure order matches training)
feature_cols = [
    "working memory performance combined task",
    "response inhibition performance combined task",
    "omission errors combined task",
    "reaction time combined task",
    "SD of reaction time combined task"
]
X_new = new_data[feature_cols]
X_new_recent = X_new.tail(1)

# 4. Scale just the last row
X_new_scaled = scaler.transform(X_new_recent)

# 5. Apply feature selection (same as training)
X_new_selected = selector.transform(X_new_scaled)

# 6. Predict probabilities and class
probs = model.predict_proba(X_new_selected)[0]  # [prob_control, prob_adhd]
default_pred = model.predict(X_new_selected)[0]
default_label = "ADHD" if default_pred == 1 else "Control"
print(f"🧠 Default Prediction: {default_label}")
print(f"Probabilities (Control, ADHD): {probs}")

# 7. Custom threshold prediction—change value as needed
#threshold = 0.4  # Example: lower threshold than default 0.5
#adhd_prob = probs[1]
#custom_pred = 1 if adhd_prob > threshold else 0
#custom_label = "ADHD" if custom_pred == 1 else "Control"
#print(f"Custom threshold ({threshold}) prediction: {custom_label}")



#for saving predicitons in results csv
from datetime import datetime

input_features_dict = {
    "working memory performance combined task": X_new_recent.iloc[0, 0],
    "response inhibition performance combined task": X_new_recent.iloc[0, 1],
    "omission errors combined task": X_new_recent.iloc[0, 2],
    "reaction time combined task": X_new_recent.iloc[0, 3],
    "SD of reaction time combined task": X_new_recent.iloc[0, 4]
}

log_dict = input_features_dict.copy()
log_dict["predicted_label"] = default_label
log_dict["prob_control"] = probs[0]
log_dict["prob_adhd"] = probs[1]
log_dict["timestamp"] = datetime.now().isoformat()

df_log = pd.DataFrame([log_dict])
with open("predictions_log.csv", "a", newline="") as f:
    df_log.to_csv(f, header=f.tell()==0, index=False)

print("Prediction logged to predictions_log.csv")


