import React from "react";
import StatusCard from "./StatusCard";

const Icon = {
  altitude: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 2l3 7h6l-5 4 2 7-6-4-6 4 2-7-5-4h6z" />
    </svg>
  ),
  velocity: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 12h13M11 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  fuel: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M5 21V8l5-5h2v18M5 21h10M14 10h3a2 2 0 012 2v6a2 2 0 01-2 2" strokeLinecap="round" />
    </svg>
  ),
  temperature: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M14 14.76V3.5a2.5 2.5 0 00-5 0v11.26a4.5 4.5 0 105 0z" />
    </svg>
  ),
  battery: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="2" y="7" width="17" height="10" rx="1.5" />
      <path d="M22 10v4" strokeLinecap="round" />
    </svg>
  ),
  risk: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 2l9 16H3l9-16zM12 9v4M12 17h.01" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

function levelToState(value, warn, crit, invert = false) {
  if (invert) {
    if (value <= crit) return "critical";
    if (value <= warn) return "caution";
    return "nominal";
  }
  if (value >= crit) return "critical";
  if (value >= warn) return "caution";
  return "nominal";
}

export default function StatusCardsRow({ telemetry }) {
  const t = telemetry || {};
  const altitude = t.altitude ?? 0;
  const velocity = t.velocity ?? 0;
  const fuel = t.fuel ?? 0;
  const temperature = t.temperature ?? 0;
  const battery = t.battery ?? 0;
  const riskScore =
  telemetry?.ml_prediction?.risk_score ??
  telemetry?.risk_score ??
  0;

const riskLevel =
  telemetry?.ml_prediction?.risk_level ??
  telemetry?.risk_level ??
  "NOMINAL";

  const riskState = riskLevel === "CRITICAL" ? "critical" : riskLevel === "ELEVATED" ? "caution" : "nominal";

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      <StatusCard
        label="Altitude"
        value={altitude.toLocaleString(undefined, { maximumFractionDigits: 0 })}
        unit="m"
        icon={Icon.altitude}
        state="nominal"
        sublabel="Orbital altitude"
      />
      <StatusCard
        label="Velocity"
        value={velocity.toLocaleString(undefined, { maximumFractionDigits: 0 })}
        unit="m/s"
        icon={Icon.velocity}
        state="nominal"
        sublabel="Relative velocity"
      />
      <StatusCard
        label="Fuel"
        value={fuel.toFixed(1)}
        unit="%"
        icon={Icon.fuel}
        pct={fuel}
        state={levelToState(fuel, 30, 15, true)}
        sublabel="Propellant reserve"
      />
      <StatusCard
        label="Temperature"
        value={temperature.toFixed(1)}
        unit="°C"
        icon={Icon.temperature}
        state={levelToState(Math.abs(temperature - 21), 6, 10)}
        sublabel="Core module temp"
      />
      <StatusCard
        label="Battery"
        value={battery.toFixed(1)}
        unit="%"
        icon={Icon.battery}
        pct={battery}
        state={levelToState(battery, 30, 15, true)}
        sublabel="Power reserve"
      />
      <StatusCard
        label="Mission Risk"
        value={riskLevel}
        unit={`${riskScore.toFixed(0)}%`}
        icon={Icon.risk}
        pct={riskScore}
        state={riskState}
        sublabel="Composite risk index"
      />
    </div>
  );
}
