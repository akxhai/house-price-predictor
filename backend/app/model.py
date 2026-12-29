import joblib
from pathlib import Path

MODEL_PATH = (
    Path(__file__).resolve().parent.parent
    / "models"
    / "california_house_model.joblib"
)

model = None


def load_model():
    global model

    model = joblib.load(MODEL_PATH)

    return model