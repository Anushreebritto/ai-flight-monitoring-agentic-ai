import { useEffect, useRef, useState } from "react";
import { fetchTelemetry } from "../services/api";

const HISTORY_LIMIT = 24;
const POLL_INTERVAL_MS = 3000;

export default function useTelemetry() {
  const [snapshot, setSnapshot] = useState(null);
  const [history, setHistory] = useState([]);
  const [eventLog, setEventLog] = useState([]);
  const [connection, setConnection] = useState("CONNECTING");
  const tCounter = useRef(0);
  const lastAnomalyKey = useRef(null);

  const pushEvent = (entry) => {
    setEventLog((prev) => {
      const next = [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          time: new Date().toISOString(),
          ...entry,
        },
        ...prev,
      ];
      return next.slice(0, 200);
    });
  };

  useEffect(() => {
    let mounted = true;

    const poll = async () => {
      const { data, source } = await fetchTelemetry();
      if (!mounted) return;

      setConnection(source === "live" ? "LIVE" : "SIMULATED");
      setSnapshot(data);
      console.log("FRONTEND TELEMETRY:", data.telemetry);
      console.log("FRONTEND MISSION PHASE:", data.telemetry?.mission_phase);

      tCounter.current += 1;
      setHistory((prev) => {
        const point = {
          t: tCounter.current,
          time: new Date(data.telemetry.timestamp || Date.now()).toLocaleTimeString("en-US", {
            hour12: false,
          }),
          altitude: data.telemetry.altitude,
          velocity: data.telemetry.velocity,
          fuel: data.telemetry.fuel,
          temperature: data.telemetry.temperature,
        };
        const next = [...prev, point];
        return next.slice(-HISTORY_LIMIT);
      });

      if (data.alerts && data.alerts.length > 0) {
        data.alerts.forEach((a) =>
          pushEvent({ category: "ALERT", level: a.level || "WARNING", message: a.message })
        );
      }

      if (data.anomaly && data.anomaly.detected) {
        const key = `${data.anomaly.type}-${data.anomaly.severity}`;
        if (key !== lastAnomalyKey.current) {
          lastAnomalyKey.current = key;
          pushEvent({
            category: "ANOMALY",
            level: data.anomaly.severity === "HIGH" ? "CRITICAL" : "WARNING",
            message: `${data.anomaly.type?.replace(/_/g, " ") || "Unknown anomaly"} — severity ${data.anomaly.severity}`,
          });
        }
      } else {
        lastAnomalyKey.current = null;
      }

      if (data.decision) {
        pushEvent({
          category: "DECISION",
          level: "INFO",
          message: data.decision.action || data.decision.summary || "Decision agent updated recommendation",
        });
      }

      if (data.ml_prediction) {
        const prob = data.ml_prediction.next_anomaly_probability;
        pushEvent({
          category: "PREDICTION",
          level: prob && prob > 0.5 ? "WARNING" : "INFO",
          message: `ML agent: anomaly probability ${
            prob !== undefined ? (prob * 100).toFixed(0) + "%" : "n/a"
          } over next ${data.ml_prediction.horizon_minutes || "—"} min (${data.ml_prediction.trend || "STABLE"})`,
        });
      }
    };

    poll();
    const id = setInterval(poll, POLL_INTERVAL_MS);
    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, []);

  return { snapshot, history, eventLog, connection };
}
