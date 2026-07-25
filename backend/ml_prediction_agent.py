import joblib
import pandas as pd


class MLPredictionAgent:

    def __init__(self):
        self.model = joblib.load("dataset/flight_model.pkl")

    def predict(self, telemetry):
        print("NEW ML PREDICTION AGENT IS RUNNING")

        input_data = pd.DataFrame([{
            "altitude": telemetry["altitude"],
            "velocity": telemetry["velocity"],
            "fuel": telemetry["fuel"],
            "temperature": telemetry["temperature"],
            "battery": telemetry["battery"]
        }])

        prediction = self.model.predict(input_data)[0]

        probabilities = self.model.predict_proba(input_data)[0]

        confidence = float(max(probabilities))
        print("Prediction:", prediction)
        print("Raw confidence:", confidence)
        print("Confidence x100:", confidence * 100)

        # Convert dataset labels to NASA dashboard labels
        if prediction == "Normal":
            risk_level = "NOMINAL"
            recommendation = "Continue normal mission operations."

        elif prediction == "Warning":
            risk_level = "ELEVATED"
            recommendation = "Increase monitoring frequency."

        else:
            risk_level = "CRITICAL"
            recommendation = "Immediate intervention required."

        return {

            # NASA Dashboard fields
            "risk_level": risk_level,

            # convert 0.98 -> 98
            "confidence": round(confidence * 100, 1),

            # risk score = same percentage
            "risk_score": round(confidence * 100, 1),

            "recommended_action": recommendation,

            # Existing dashboard fields
            "risk": prediction,

            "next_anomaly_probability": round(confidence, 2),

            "trend": (
                "DEGRADING"
                if prediction != "Normal"
                else "STABLE"
            ),

            "horizon_minutes": 15
        }