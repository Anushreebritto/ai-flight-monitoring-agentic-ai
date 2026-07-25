from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware
import asyncio


from simulator import generate_telemetry
from models import MonitoringAgent, DecisionAgent
from anomaly_agent import AnomalyDetectionAgent
from ml_prediction_agent import MLPredictionAgent
import ml_prediction_agent
from explainable_ai_agent import ExplainableAIAgent

print("===================================")
print("ML Agent file being used:")
print(ml_prediction_agent.__file__)
print("===================================")
from mission_advisor_agent import MissionAdvisorAgent
from schemas import TelemetryInput

# -------------------------
# APP INITIALIZATION
# -------------------------
app = FastAPI()

# -------------------------
# CORS
# -------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------
# AGENTS
# -------------------------
monitor = MonitoringAgent()
decision = DecisionAgent()
anomaly_agent = AnomalyDetectionAgent()
ml_agent = MLPredictionAgent()
mission_advisor = MissionAdvisorAgent()
explainable_ai = ExplainableAIAgent()

step = 0

# -------------------------
# MISSION STATISTICS
# -------------------------
telemetry_packets = 0
alerts_generated = 0
anomalies_detected = 0
ai_decisions = 0
# -------------------------
# MISSION TIMELINE
# -------------------------
mission_timeline = []
# -------------------------
# HOME ROUTE
# -------------------------
@app.get("/")
def home():
    return {
        "message": "THIS IS MY BACKEND"
    }

# -------------------------
# TELEMETRY API
# -------------------------
@app.get("/telemetry")
def get_telemetry():
    global step
    global telemetry_packets
    global alerts_generated
    global anomalies_detected
    global ai_decisions
    data = generate_telemetry(step)

    # Agent 1
    alerts = monitor.check(data)
    print("Telemetry:", data)
    print("Alerts:", alerts)

    # Agent 2
    anomaly_result = anomaly_agent.check(data)

    # Agent 3
    ml_prediction = ml_agent.predict(data)

    # Agent 3.5 (Explainable AI)
    ai_explanation = explainable_ai.explain(
    data,
    ml_prediction
)

    # Agent 4
    decision_status = decision.decide(
        alerts,
        anomaly_result,
        ml_prediction
    )

    # Agent 5
    advisor_message = mission_advisor.advise(
        data,
        anomaly_result,
        ml_prediction,
        decision_status
        
    )
    
    # Update Mission Statistics
    telemetry_packets += 1
    alerts_generated += len(alerts)

    if anomaly_result["detected"]:
        anomalies_detected += 1

    ai_decisions += 1
    step += 1

    return {
        "telemetry": data,
        "alerts": alerts,
        "anomaly": anomaly_result,
        "ml_prediction": ml_prediction,
        "ai_explanation": ai_explanation,
        "decision": decision_status,
        "advisor": advisor_message,

        "statistics": {
            "telemetry_packets": telemetry_packets,
            "alerts_generated": alerts_generated,
            "anomalies_detected": anomalies_detected,
            "ai_decisions": ai_decisions
        }
    }
# -------------------------
# MANUAL ML PREDICTION API
# -------------------------
@app.post("/predict")
def predict_risk(input_data: TelemetryInput):

    telemetry = {
        "altitude": input_data.altitude,
        "velocity": input_data.velocity,
        "fuel": input_data.fuel,
        "temperature": input_data.temperature,
        "battery": input_data.battery
    }

    prediction = ml_agent.predict(telemetry)

    print("RETURNING TO API:")
    print(prediction)

    return prediction

   
# -------------------------
# WEBSOCKET STREAM
# -------------------------
@app.websocket("/ws/telemetry")
async def websocket_telemetry(websocket: WebSocket):
    global step
    global telemetry_packets
    global alerts_generated
    global anomalies_detected
    global ai_decisions
    await websocket.accept()

    try:
        while True:

            data = generate_telemetry(step)

            alerts = monitor.check(data)

            anomaly_result = anomaly_agent.check(data)

            ml_prediction = ml_agent.predict(data)

            ai_explanation = explainable_ai.explain(
    data,
    ml_prediction
)

            decision_status = decision.decide(
                alerts,
                anomaly_result,
                ml_prediction
            )

            advisor_message = mission_advisor.advise(
                data,
                anomaly_result,
                ml_prediction,
                decision_status
            )

            telemetry_packets += 1

            alerts_generated += len(alerts)

            if anomaly_result["detected"]:
               anomalies_detected += 1

            ai_decisions += 1

            payload = {
    "telemetry": data,
    "alerts": alerts,
    "anomaly": anomaly_result,
    "ml_prediction": ml_prediction,
    "ai_explanation": ai_explanation,
    "decision": decision_status,
    "advisor": advisor_message,

    "statistics": {
        "telemetry_packets": telemetry_packets,
        "alerts_generated": alerts_generated,
        "anomalies_detected": anomalies_detected,
        "ai_decisions": ai_decisions
    }
}

            await websocket.send_json(payload)

            step += 1

            await asyncio.sleep(1)

    except Exception as e:
        print("WebSocket disconnected:", e)