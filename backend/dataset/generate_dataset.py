import random
import pandas as pd

NUM_SAMPLES = 50000

rows = []

for _ in range(NUM_SAMPLES):

    # -----------------------------
    # Mission Phase
    # -----------------------------
    mission_phase = random.choices(
        ["LAUNCH", "ORBIT", "DESCENT"],
        weights=[25, 50, 25]
    )[0]

    # -----------------------------
    # Generate Telemetry
    # -----------------------------
    if mission_phase == "LAUNCH":

        altitude = random.uniform(50, 350)
        velocity = random.uniform(2.0, 7.5)
        fuel = random.uniform(70, 100)
        temperature = random.uniform(55, 80)
        battery = random.uniform(95, 100)

    elif mission_phase == "ORBIT":

        altitude = random.uniform(380, 420)
        velocity = random.uniform(7.5, 8.2)
        fuel = random.uniform(40, 85)
        temperature = random.uniform(20, 50)
        battery = random.uniform(70, 95)

    else:   # DESCENT

        altitude = random.uniform(0, 400)
        velocity = random.uniform(3.0, 7.0)
        fuel = random.uniform(10, 60)
        temperature = random.uniform(45, 90)
        battery = random.uniform(30, 80)

    # -----------------------------
    # Engine Status
    # -----------------------------
    engine_status = random.choices(
        ["OK", "WARNING"],
        weights=[90, 10]
    )[0]

    # -----------------------------
    # Risk Score
    # -----------------------------
    risk_score = 0

    # Fuel
    if fuel < 15:
        risk_score += 45
    elif fuel < 30:
        risk_score += 30
    elif fuel < 50:
        risk_score += 15

    # Battery
    if battery < 20:
        risk_score += 35
    elif battery < 40:
        risk_score += 20
    elif battery < 60:
        risk_score += 10

    # Temperature
    if temperature > 85:
        risk_score += 40
    elif temperature > 75:
        risk_score += 25
    elif temperature > 65:
        risk_score += 10

    # Velocity
    if velocity > 8:
        risk_score += 15

    # Engine Warning
    if engine_status == "WARNING":
        risk_score += 20

    # Random mission uncertainty
    risk_score += random.randint(-10, 20)

    risk_score = max(0, min(100, risk_score))

    # -----------------------------
    # Final Label
    # -----------------------------
    if risk_score >= 60:
        status = "Critical"

    elif risk_score >= 30:
        status = "Warning"

    else:
        status = "Normal"

    rows.append({
        "altitude": round(altitude, 2),
        "velocity": round(velocity, 2),
        "fuel": round(fuel, 2),
        "temperature": round(temperature, 2),
        "battery": round(battery, 2),
        "mission_phase": mission_phase,
        "engine_status": engine_status,
        "status": status
    })

# -----------------------------
# Save Dataset
# -----------------------------
df = pd.DataFrame(rows)

df.to_csv("telemetry_dataset.csv", index=False)

print("\nDataset Generated Successfully!\n")

print(df.head())

print("\nClass Distribution:\n")

print(df["status"].value_counts())