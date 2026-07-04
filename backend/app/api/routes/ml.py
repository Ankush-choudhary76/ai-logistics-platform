from fastapi import APIRouter, Depends
from pydantic import BaseModel
from typing import Dict, Any

from app.services.ml_service import ml_service
from app.api.dependencies import get_current_active_user
from app.models.user import User

router = APIRouter()

class ETARequest(BaseModel):
    Distance_km: float
    Weather: str
    Traffic_Level: str
    Time_of_Day: str
    Vehicle_Type: str
    Preparation_Time_min: float
    Courier_Experience_yrs: float

class ETAResponse(BaseModel):
    predicted_eta_minutes: float
    is_delayed: bool

@router.post("/predict-eta", response_model=ETAResponse)
def predict_eta(
    request: ETARequest,
    current_user: User = Depends(get_current_active_user)
):
    features = request.model_dump()
    eta_mins = ml_service.predict_eta(features)
    is_delayed = ml_service.predict_delay(features)
    
    return {
        "predicted_eta_minutes": round(eta_mins, 2),
        "is_delayed": is_delayed
    }
