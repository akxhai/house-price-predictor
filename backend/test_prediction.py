from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_predict_success():
    payload = {
        "MedInc": 8.3,
        "HouseAge": 41,
        "AveRooms": 6.98,
        "AveBedrms": 1.02,
        "Population": 322,
        "AveOccup": 2.55,
        "Latitude": 37.88,
        "Longitude": -122.23
    }

    response = client.post("/api/v1/predict", json=payload)

    assert response.status_code == 200

    data = response.json()

    assert "predicted_value" in data
    assert "predicted_price_usd" in data
    assert data["currency"] == "USD"
    
def test_predict_invalid_input():
    payload = {
        "MedInc": -5,
        "HouseAge": 41,
        "AveRooms": 6.98,
        "AveBedrms": 1.02,
        "Population": 322,
        "AveOccup": 2.55,
        "Latitude": 37.88,
        "Longitude": -122.23
    }

    response = client.post("/api/v1/predict", json=payload)

    assert response.status_code == 422
    
def test_predict_missing_field():
    payload = {
        "MedInc": 8.3,
        "HouseAge": 41,
        "AveRooms": 6.98,
        "AveBedrms": 1.02,
        "Population": 322,
        "AveOccup": 2.55,
        "Latitude": 37.88
    }

    response = client.post("/api/v1/predict", json=payload)

    assert response.status_code == 422