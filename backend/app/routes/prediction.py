from fastapi import APIRouter, HTTPException, status
from app.schemas.house import HouseFeatures, PredictionResponse
import pandas as pd
from app.model import load_model


model = load_model()

router = APIRouter()

@router.post("/predict", response_model=PredictionResponse)
async def predict_house_price(features: HouseFeatures):
    """
    Predict the price of a house based on its features.

    Args:
        features (HouseFeatures): The features of the house.

    Returns:
        dict: A dictionary containing the predicted price.
    """

    # Convert the input features to a DataFrame
    input_data = pd.DataFrame([features.model_dump()])
    
    try:
        # Make the prediction
        prediction = model.predict(input_data)
    
        # Convert the prediction to a dollar amount
        predicted_price = prediction[0] * 100000
                 
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An error occurred while predicting the house price."
        )
    
    return {
        "predicted_value": round(float(prediction[0]), 6),
        "predicted_price_usd": round(float(predicted_price), 2),
        "currency": "USD"
    }