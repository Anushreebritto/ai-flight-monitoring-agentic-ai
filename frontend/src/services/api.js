import axios from "axios";

const BASE_URL =
  process.env.REACT_APP_API_URL || "http://127.0.0.1:8000";
  const client = axios.create({
  baseURL: BASE_URL,
  timeout: 4000,
});

/* ---------------------------------------------------------------------
 * Simulated telemetry generator
 * Used as a graceful fallback whenever the live FastAPI/Flask backend
 * at 127.0.0.1:8000 is unreachable, so the dashboard is always alive.
 * ------------------------------------------------------------------- */
let simTime = 0;
const RNG = (min, max) => Math.random() * (max - min) + min;

function simulateTelemetry() {
  simTime += 1;
  const altitude = 408000 + Math.sin(simTime / 12) * 1200 + RNG(-60, 60);
  const velocity = 7660 + Math.cos(simTime / 9) * 35 + RNG(-5, 5);
  const fuel = Math.max(2, 86 - simTime * 0.04 + RNG(-0.3, 0.3));
  const temperature = 21 + Math.sin(simTime / 6) * 4 + RNG(-0.5, 0.5);
  const battery = Math.max(5, 97 - simTime * 0.015 + RNG(-0.2, 0.2));

  const anomalyChance = Math.random();
  const anomaly =
    anomalyChance > 0.93
      ? { detected: true, type: "THERMAL_DEVIATION", severity: "MEDIUM" }
      : anomalyChance > 0.985
      ? { detected: true, type: "POWER_BUS_FLUCTUATION", severity: "HIGH" }
      : { detected: false, type: null, severity: "NONE" };

  const riskScore = Math.min(
    100,
    Math.max(
      2,
      (100 - fuel) * 0.25 +
        (anomaly.detected ? (anomaly.severity === "HIGH" ? 35 : 18) : 0) +
        Math.abs(temperature - 21) * 2 +
        RNG(0, 6)
    )
  );

  const riskLevel = riskScore > 65 ? "CRITICAL" : riskScore > 35 ? "ELEVATED" : "NOMINAL";

  const mlPrediction = {
    next_anomaly_probability: Math.round(Math.min(98, riskScore + RNG(-5, 10))) / 100,
    trend: riskScore > 50 ? "DEGRADING" : "STABLE",
    horizon_minutes: 15,
  };

  const decisionPool = [
    "Maintain current trajectory and monitor subsystems.",
    "Throttle non-critical systems to conserve battery reserve.",
    "Recommend crew review of thermal control loop.",
    "Hold for ground confirmation before maneuver burn.",
    "Switch to backup power bus as precaution.",
  ];
  const decision = {
    action:
      riskLevel === "CRITICAL"
        ? "Initiate contingency protocol Alpha-3 and alert flight director."
        : riskLevel === "ELEVATED"
        ? decisionPool[Math.floor(RNG(2, decisionPool.length))]
        : decisionPool[Math.floor(RNG(0, 2))],
    confidence: Math.round((100 - Math.abs(50 - riskScore)) * RNG(0.85, 0.98)) / 100,
  };

  const alerts = [];
  if (anomaly.detected) {
    alerts.push({
      level: anomaly.severity === "HIGH" ? "CRITICAL" : "WARNING",
      message: `Anomaly detected: ${anomaly.type.replace(/_/g, " ")}`,
    });
  }
  if (fuel < 15) {
    alerts.push({ level: "WARNING", message: "Fuel reserve below 15% threshold" });
  }
  if (battery < 20) {
    alerts.push({ level: "CRITICAL", message: "Battery reserve critically low" });
  }

  return {
    telemetry: {
      altitude: Number(altitude.toFixed(1)),
      velocity: Number(velocity.toFixed(1)),
      fuel: Number(fuel.toFixed(1)),
      temperature: Number(temperature.toFixed(1)),
      battery: Number(battery.toFixed(1)),
      risk_score: Number(riskScore.toFixed(1)),
      risk_level: riskLevel,
      timestamp: new Date().toISOString(),
    },
    alerts,
    anomaly,
    ml_prediction: mlPrediction,
    decision,
  };
}

function simulatePrediction(payload) {
  const { altitude, velocity, fuel, temperature, battery } = payload;
  let score = 0;
  score += (100 - Number(fuel)) * 0.3;
  score += (100 - Number(battery)) * 0.25;
  score += Math.abs(Number(temperature) - 21) * 2.5;
  score += Math.abs(Number(velocity) - 7660) * 0.01;
  score += Math.abs(Number(altitude) - 408000) * 0.0008;
  score = Math.min(99, Math.max(1, score));

  const risk_level = score > 65 ? "CRITICAL" : score > 35 ? "ELEVATED" : "NOMINAL";
  const confidence = Math.round((92 - Math.abs(50 - score) * 0.3) * 10) / 10;

  const recommendations = {
    NOMINAL: "All parameters within nominal range. Continue standard monitoring cadence.",
    ELEVATED: "Increase monitoring frequency and prepare contingency checklist for affected subsystem.",
    CRITICAL: "Initiate contingency protocol immediately and notify flight director for go/no-go review.",
  };

  return {
    risk_level,
    confidence,
    risk_score: Number(score.toFixed(1)),
    recommended_action: recommendations[risk_level],
  };
}

/* ------------------------------- API ---------------------------------- */

export async function fetchTelemetry() {
  try {
    const res = await client.get("/telemetry");
    return { data: res.data, source: "live" };
  } catch (err) {
    return { data: simulateTelemetry(), source: "simulated" };
  }
}

export async function postPrediction(payload) {
  try {
    const res = await client.post("/predict", payload);
    return { data: res.data, source: "live" };
  } catch (err) {
    await new Promise((r) => setTimeout(r, 650));
    return { data: simulatePrediction(payload), source: "simulated" };
  }
}
