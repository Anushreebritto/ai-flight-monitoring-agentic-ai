import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function App() {
  const [data, setData] = useState(null);
  const [history, setHistory] = useState([]);

  const [prediction, setPrediction] = useState(null);

  const [formData, setFormData] = useState({
    altitude: 5000,
    velocity: 1200,
    fuel: 50,
    temperature: 70,
    battery: 90,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      axios
        .get("http://127.0.0.1:8000/telemetry")
        .then((res) => {
          setData(res.data);

          setHistory((prev) => [
            ...prev.slice(-20),
            res.data.telemetry,
          ]);
        })
        .catch((err) => console.log(err));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const predictRisk = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/predict",
        formData
      );

      setPrediction(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      style={{
        background: "#0b0f1a",
        color: "white",
        minHeight: "100vh",
        padding: 20,
      }}
    >
      <h1>🚀 AI Flight Control Dashboard</h1>

      {data && (
        <>
          <div
            style={{
              display: "flex",
              gap: 20,
              marginBottom: 20,
            }}
          >
            <div>Altitude: {data.telemetry.altitude}</div>
            <div>Velocity: {data.telemetry.velocity}</div>
            <div>Fuel: {data.telemetry.fuel}</div>
            <div>Temp: {data.telemetry.temperature}</div>
          </div>

          <h2>🧠 Decision: {data.decision}</h2>

          <h3
            style={{
              color:
                data.anomaly.status === "ANOMALY_DETECTED"
                  ? "red"
                  : "lime",
            }}
          >
            🤖 Anomaly: {data.anomaly.status}
          </h3>

          <h3>
            🎯 ML Risk: {data.ml_prediction.risk}
          </h3>

          <h3>
            📈 Confidence:{" "}
            {(data.ml_prediction.confidence * 100).toFixed(0)}%
          </h3>
        </>
      )}

      <br />

      <h2>📊 Altitude Trend</h2>

      <LineChart width={700} height={300} data={history}>
        <XAxis dataKey="timestamp" />
        <YAxis />
        <Tooltip />
        <CartesianGrid stroke="#444" />
        <Line
          type="monotone"
          dataKey="altitude"
          stroke="#00ffcc"
        />
      </LineChart>

      <br />
      <hr />
      <br />

      <h2>🛰️ Mission Risk Predictor</h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: 300,
          gap: 10,
        }}
      >
        <input
          type="number"
          value={formData.altitude}
          onChange={(e) =>
            setFormData({
              ...formData,
              altitude: Number(e.target.value),
            })
          }
          placeholder="Altitude"
        />

        <input
          type="number"
          value={formData.velocity}
          onChange={(e) =>
            setFormData({
              ...formData,
              velocity: Number(e.target.value),
            })
          }
          placeholder="Velocity"
        />

        <input
          type="number"
          value={formData.fuel}
          onChange={(e) =>
            setFormData({
              ...formData,
              fuel: Number(e.target.value),
            })
          }
          placeholder="Fuel"
        />

        <input
          type="number"
          value={formData.temperature}
          onChange={(e) =>
            setFormData({
              ...formData,
              temperature: Number(e.target.value),
            })
          }
          placeholder="Temperature"
        />

        <input
          type="number"
          value={formData.battery}
          onChange={(e) =>
            setFormData({
              ...formData,
              battery: Number(e.target.value),
            })
          }
          placeholder="Battery"
        />

        <button onClick={predictRisk}>
          Predict Risk
        </button>
      </div>

      <br />

      {prediction && (
        <div
          style={{
            border: "1px solid white",
            padding: 15,
            width: 300,
          }}
        >
          <h3>🤖 ML Prediction</h3>

          <p>
            <strong>Risk:</strong> {prediction.risk}
          </p>

          <p>
            <strong>Confidence:</strong>{" "}
            {(prediction.confidence * 100).toFixed(0)}%
          </p>
        </div>
      )}
    </div>
  );
}

export default App;