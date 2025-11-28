import pandas as pd
import joblib
import shap

# Load previously fitted model, scaler, and feature selector
model = joblib.load("models/adhd_model.pkl")
scaler = joblib.load("models/scaler.pkl")
selector = joblib.load("models/selector.pkl")

# Load cleaned feature data (same as for prediction)
df = pd.read_csv("data/cleanedADHD2.csv")
feature_cols = [
    "working memory performance combined task",
    "response inhibition performance combined task",
    "omission errors combined task",
    "reaction time combined task",
    "SD of reaction time combined task"
]
X = df[feature_cols]
X_scaled = scaler.transform(X)
X_selected = selector.transform(X_scaled)

# Run SHAP analysis with updated argument name
explainer = shap.LinearExplainer(model, X_selected, feature_perturbation="independent")
shap_values = explainer.shap_values(X_selected)

# Visualization 
shap.summary_plot(shap_values, X_selected, feature_names=selector.get_feature_names_out())

# For detailed feature effect on single prediction:
shap.force_plot(explainer.expected_value, shap_values[0], X_selected[0,:], feature_names=selector.get_feature_names_out())
