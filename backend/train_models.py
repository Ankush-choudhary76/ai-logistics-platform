import pandas as pd
import numpy as np
import joblib
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
import xgboost as xgb

def train_eta_model():
    print("Loading dataset...")
    df = pd.read_csv("ml/data/Food_Delivery_Times.csv")
    
    # Target variable for ETA prediction
    y_eta = df['Delivery_Time_min']
    
    # We will also create a binary target for delay prediction.
    # Let's say any delivery taking > 60 mins is considered "delayed"
    y_delay = (df['Delivery_Time_min'] > 60).astype(int)
    
    # Drop Order_ID and the target from features
    X = df.drop(columns=['Order_ID', 'Delivery_Time_min'])
    
    # Define categorical and numerical features
    categorical_features = ['Weather', 'Traffic_Level', 'Time_of_Day', 'Vehicle_Type']
    numerical_features = ['Distance_km', 'Preparation_Time_min', 'Courier_Experience_yrs']
    
    # Create preprocessing pipeline
    preprocessor = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), numerical_features),
            ('cat', OneHotEncoder(handle_unknown='ignore'), categorical_features)
        ])
    
    # Split data
    X_train, X_test, y_eta_train, y_eta_test = train_test_split(X, y_eta, test_size=0.2, random_state=42)
    _, _, y_delay_train, y_delay_test = train_test_split(X, y_delay, test_size=0.2, random_state=42)
    
    print("Training ETA Model (XGBoost Regressor)...")
    eta_pipeline = Pipeline(steps=[
        ('preprocessor', preprocessor),
        ('model', xgb.XGBRegressor(n_estimators=100, learning_rate=0.1, max_depth=5, random_state=42))
    ])
    eta_pipeline.fit(X_train, y_eta_train)
    eta_score = eta_pipeline.score(X_test, y_eta_test)
    print(f"ETA Model R2 Score: {eta_score:.4f}")
    
    print("Training Delay Prediction Model (XGBoost Classifier)...")
    delay_pipeline = Pipeline(steps=[
        ('preprocessor', preprocessor),
        ('model', xgb.XGBClassifier(n_estimators=100, learning_rate=0.1, max_depth=5, random_state=42))
    ])
    delay_pipeline.fit(X_train, y_delay_train)
    delay_score = delay_pipeline.score(X_test, y_delay_test)
    print(f"Delay Model Accuracy: {delay_score:.4f}")
    
    # Save the models
    joblib.dump(eta_pipeline, 'ml/models/eta_model.joblib')
    joblib.dump(delay_pipeline, 'ml/models/delay_model.joblib')
    print("Models saved successfully in ml/models/")

if __name__ == "__main__":
    train_eta_model()
