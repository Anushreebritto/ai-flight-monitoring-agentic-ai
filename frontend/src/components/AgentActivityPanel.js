import React from "react";

const STATUS_STYLES = {
  ACTIVE: { dot: "bg-mc-green", glow: "shadow-glow-green", text: "text-mc-green" },
  PROCESSING: { dot: "bg-mc-cyan", glow: "shadow-glow-cyan", text: "text-mc-cyan" },
  ALERT: { dot: "bg-mc-amber", glow: "shadow-glow-amber", text: "text-mc-amber" },
  CRITICAL: { dot: "bg-mc-red", glow: "shadow-glow-red", text: "text-mc-red" },
  IDLE: { dot: "bg-mc-text-dim", glow: "", text: "text-mc-text-dim" },
};

function formatTime(iso) {
  try {
    return new Date(iso).toLocaleTimeString("en-US", { hour12: false });
  } catch {
    return "—";
  }
}

function AgentCard({ name, status, output, timestamp }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.IDLE;
  return (
    <div className="mc-panel relative flex flex-col gap-2 p-3.5">
      <span className="mc-corner mc-corner-tl" />
      <span className="mc-corner mc-corner-br" />
      <div className="flex items-center justify-between">
        <h3 className="mc-label mc-mono text-[11px] text-mc-text">{name}</h3>
        <div className="flex items-center gap-1.5">
          <span className={`status-dot ${style.dot} ${style.glow} animate-pulseGlow`} />
          <span className={`mc-mono text-[10px] font-semibold ${style.text}`}>{status}</span>
        </div>
      </div>
      <p className="min-h-[2.5rem] text-sm leading-snug text-mc-text">{output}</p>
      <p className="mc-mono text-[10px] text-mc-text-dim">LAST UPDATE: {formatTime(timestamp)}</p>
    </div>
  );
}

export default function AgentActivityPanel({ snapshot }) {
  const ts = snapshot?.telemetry?.timestamp || new Date().toISOString();
  const alerts = snapshot?.alerts || [];
  const anomaly = snapshot?.anomaly || {};
  const ml = snapshot?.ml_prediction || {};
  const decision = snapshot?.decision || {};

  const agents = [
    {
      name: "Monitoring Agent",
      status: alerts.length > 0 ? (alerts.some((a) => a.level === "CRITICAL") ? "CRITICAL" : "ALERT") : "ACTIVE",
      output:
        alerts.length > 0
          ? `${alerts.length} active alert${alerts.length > 1 ? "s" : ""}: ${alerts[0].message}`
          : "All subsystems within nominal telemetry bounds.",
      timestamp: ts,
    },
    {
      name: "Anomaly Agent",
      status: anomaly.detected ? (anomaly.severity === "HIGH" ? "CRITICAL" : "ALERT") : "ACTIVE",
      output: anomaly.detected
        ? `Detected ${(anomaly.type || "unknown").replace(/_/g, " ")} — severity ${anomaly.severity}.`
        : "No anomalies detected across monitored subsystems.",
      timestamp: ts,
    },
    {
      name: "ML Agent",
      status: ml.next_anomaly_probability > 0.5 ? "ALERT" : "PROCESSING",
      output:
        ml.next_anomaly_probability !== undefined
          ? `Forecast anomaly probability ${(ml.next_anomaly_probability * 100).toFixed(0)}% (${
              ml.trend || "STABLE"
            }) over next ${ml.horizon_minutes || "—"} min.`
          : "Awaiting sufficient telemetry window for inference.",
      timestamp: ts,
    },
    {
      name: "Decision Agent",
      status: decision.action ? "ACTIVE" : "IDLE",
      output: decision.action || "Standing by for monitoring and ML agent inputs.",
      timestamp: ts,
    },
  ];

  return (
    <section>
      <div className="mb-2 flex items-center justify-between">
        <h2 className="mc-label mc-mono text-xs text-mc-cyan">Agent Activity // Multi-Agent Pipeline</h2>
        <div className="h-px flex-1 mx-3 bg-gradient-to-r from-mc-cyan/40 to-transparent" />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {agents.map((a) => (
          <AgentCard key={a.name} {...a} />
        ))}
      </div>
    </section>
  );
}
