from app.model import load_model

model = load_model()

print("Model loaded successfully!")
print(type(model))

import pandas as pd

sample_house = pd.DataFrame([{
    "MedInc": 8.3,
    "HouseAge": 41,
    "AveRooms": 6.98,
    "AveBedrms": 1.02,
    "Population": 322,
    "AveOccup": 2.55,
    "Latitude": 37.88,
    "Longitude": -122.23
}])

prediction = model.predict(sample_house)

predicted_price = prediction[0] * 100000

print("Predicted house value:", f"${predicted_price:,.2f}")