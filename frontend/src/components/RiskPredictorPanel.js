import React, { useState } from "react";
import { postPrediction } from "../services/api";

const FIELDS = [
  { key: "altitude", label: "Altitude", unit: "m", placeholder: "408000", step: "1" },
  { key: "velocity", label: "Velocity", unit: "m/s", placeholder: "7660", step: "0.1" },
  { key: "fuel", label: "Fuel", unit: "%", placeholder: "72.5", step: "0.1" },
  { key: "temperature", label: "Temperature", unit: "°C", placeholder: "21.0", step: "0.1" },
  { key: "battery", label: "Battery", unit: "%", placeholder: "85.0", step: "0.1" },
];

const RISK_STYLES = {
  NOMINAL: {
    text: "text-mc-green",
    border: "border-mc-green/50",
    glow: "shadow-glow-green",
    bg: "bg-mc-green/10",
  },
  ELEVATED: {
    text: "text-mc-amber",
    border: "border-mc-amber/50",
    glow: "shadow-glow-amber",
    bg: "bg-mc-amber/10",
  },
  CRITICAL: {
    text: "text-mc-red",
    border: "border-mc-red/50",
    glow: "shadow-glow-red",
    bg: "bg-mc-red/10",
  },
};

export default function RiskPredictorPanel({ onPredicted }) {
  const [form, setForm] = useState({
    altitude: "",
    velocity: "",
    fuel: "",
    temperature: "",
    battery: "",
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [source, setSource] = useState(null);

  const handleChange = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const isValid = FIELDS.every((f) => form[f.key] !== "" && !Number.isNaN(Number(form[f.key])));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid) {
      setError("All five fields are required and must be numeric.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const payload = {
        altitude: Number(form.altitude),
        velocity: Number(form.velocity),
        fuel: Number(form.fuel),
        temperature: Number(form.temperature),
        battery: Number(form.battery),
      };
      const { data, source: src } = await postPrediction(payload);
      setResult(data);
      setSource(src);
      if (onPredicted) onPredicted(data);
    } catch (err) {
      setError("Prediction request failed. Check backend connectivity.");
    } finally {
      setLoading(false);
    }
  };

  const style = result ? RISK_STYLES[result.risk_level] || RISK_STYLES.NOMINAL : null;

  return (
    <section>
      <div className="mb-2 flex items-center justify-between">
        <h2 className="mc-label mc-mono text-xs text-mc-cyan">Mission Risk Predictor // Manual Input</h2>
        <div className="h-px flex-1 mx-3 bg-gradient-to-r from-mc-cyan/40 to-transparent" />
      </div>

      <div className="mc-panel relative p-4">
        <span className="mc-corner mc-corner-tl" />
        <span className="mc-corner mc-corner-br" />

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 lg:grid-cols-[1.3fr_1fr]">
          {/* Input fields */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {FIELDS.map((f) => (
              <label key={f.key} className="flex flex-col gap-1">
                <span className="mc-label mc-mono text-[10px] text-mc-text-dim">
                  {f.label} <span className="text-mc-text-dim/70">({f.unit})</span>
                </span>
                <input
                  type="number"
                  step={f.step}
                  placeholder={f.placeholder}
                  value={form[f.key]}
                  onChange={handleChange(f.key)}
                  className="mc-mono rounded border border-mc-border bg-black/40 px-2.5 py-2 text-sm text-mc-text outline-none transition focus:border-mc-cyan focus:shadow-glow-cyan"
                />
              </label>
            ))}
            <div className="col-span-2 flex items-end sm:col-span-1">
              <button
                type="submit"
                disabled={loading}
                className="mc-label mc-mono w-full rounded border border-mc-cyan/60 bg-mc-cyan/10 px-4 py-2 text-xs font-semibold text-mc-cyan transition hover:bg-mc-cyan/20 hover:shadow-glow-cyan disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Computing…" : "Predict Mission Risk"}
              </button>
            </div>
          </div>

          {/* Output */}
          <div className="flex flex-col justify-center">
            {error && (
              <p className="mc-mono rounded border border-mc-red/40 bg-mc-red/10 px-3 py-2 text-xs text-mc-red">
                {error}
              </p>
            )}
            {!error && !result && (
              <div className="flex h-full flex-col items-center justify-center rounded border border-dashed border-mc-border px-3 py-6 text-center">
                <p className="mc-mono text-xs text-mc-text-dim">
                  Awaiting input. Submit telemetry parameters to compute risk.
                </p>
              </div>
            )}
            {result && style && (
              <div className={`flex flex-col gap-2 rounded border ${style.border} ${style.bg} ${style.glow} p-3`}>
                <div className="flex items-center justify-between">
                  <span className="mc-label mc-mono text-[10px] text-mc-text-dim">Risk Level</span>
                  {source && (
                    <span className="mc-mono text-[10px] text-mc-text-dim">
                      {source === "live" ? "MODEL: LIVE" : "MODEL: SIMULATED"}
                    </span>
                  )}
                </div>
                <p className={`mc-display text-2xl font-bold tracking-wide ${style.text}`}>
                  {result.risk_level}
                </p>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/40">
                    <div
                      className={`h-full rounded-full ${
                        result.risk_level === "CRITICAL"
                          ? "bg-mc-red"
                          : result.risk_level === "ELEVATED"
                          ? "bg-mc-amber"
                          : "bg-mc-green"
                      }`}
                      style={{ width: `${result.confidence}%` }}
                    />
                  </div>
                  <span className="mc-mono text-xs text-mc-text-dim">
                    Confidence {result.confidence}%
                  </span>
                </div>
                <p className="mt-1 text-sm leading-snug text-mc-text">{result.recommended_action}</p>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
