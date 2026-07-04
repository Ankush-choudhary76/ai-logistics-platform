import os
import joblib
import pandas as pd
from typing import Dict, Any

class MLService:
    def __init__(self):
        self.eta_model = None
        self.delay_model = None
        self._load_models()

    def _load_models(self):
        base_path = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
        eta_path = os.path.join(base_path, "ml", "models", "eta_model.joblib")
        delay_path = os.path.join(base_path, "ml", "models", "delay_model.joblib")
        
        if os.path.exists(eta_path):
            self.eta_model = joblib.load(eta_path)
        if os.path.exists(delay_path):
            self.delay_model = joblib.load(delay_path)

    def predict_eta(self, features: Dict[str, Any]) -> float:
        """
        Features should match the training data:
        Distance_km, Weather, Traffic_Level, Time_of_Day, Vehicle_Type, 
        Preparation_Time_min, Courier_Experience_yrs
        """
        if not self.eta_model:
            return 30.0 # fallback default

        df = pd.DataFrame([features])
        prediction = self.eta_model.predict(df)
        return float(prediction[0])
        
    def predict_delay(self, features: Dict[str, Any]) -> bool:
        """
        Returns True if predicted to be delayed (>60 mins)
        """
        if not self.delay_model:
            return False
            
        df = pd.DataFrame([features])
        prediction = self.delay_model.predict(df)
        return bool(prediction[0] == 1)

ml_service = MLService()
