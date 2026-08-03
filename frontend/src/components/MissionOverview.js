import React from "react";

function levelBadge(level) {
  const map = {
    CRITICAL: "bg-mc-red/15 text-mc-red border-mc-red/40",
    HIGH: "bg-mc-red/15 text-mc-red border-mc-red/40",
    WARNING: "bg-mc-amber/15 text-mc-amber border-mc-amber/40",
    MEDIUM: "bg-mc-amber/15 text-mc-amber border-mc-amber/40",
    NONE: "bg-mc-green/15 text-mc-green border-mc-green/40",
    LOW: "bg-mc-green/15 text-mc-green border-mc-green/40",
    STABLE: "bg-mc-green/15 text-mc-green border-mc-green/40",
    DEGRADING: "bg-mc-amber/15 text-mc-amber border-mc-amber/40",
  };

  return map[level] || "bg-mc-cyan/15 text-mc-cyan border-mc-cyan/40";
}

function OverviewBlock({ title, accent, children }) {
  return (
    <div className="mc-panel relative flex flex-col gap-2 p-4">
      <span className="mc-corner mc-corner-tl" />
      <span className="mc-corner mc-corner-br" />

      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${accent}`} />
        <h3 className="mc-label mc-mono text-[11px] text-mc-text-dim">
          {title}
        </h3>
      </div>

      {children}
    </div>
  );
}

export default function MissionOverview({ snapshot }) {
  const decision = snapshot?.decision || {};
  const ml = snapshot?.ml_prediction || {};
  const anomaly = snapshot?.anomaly || {};
  const alerts = snapshot?.alerts || [];
  const advisor = snapshot?.advisor || {};
  const explanation = snapshot?.ai_explanation || {};
  const statistics = snapshot?.statistics || {};

  return (
    <section>
      <div className="mb-2 flex items-center justify-between">
        <h2 className="mc-label mc-mono text-xs text-mc-cyan">
          Mission Overview // Multi-Agent Summary
        </h2>

        <div className="h-px flex-1 mx-3 bg-gradient-to-r from-mc-cyan/40 to-transparent" />
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-6">

        {/* Decision Agent */}
        <OverviewBlock
          title="Decision Agent"
          accent="bg-mc-cyan shadow-glow-cyan"
        >
          <p className="text-lg font-semibold leading-tight break-words text-mc-text">
  {typeof decision === "string"
    ? decision.replaceAll("_", " ")
    : (decision.action || "Awaiting decision...").replaceAll("_", " ")}
</p>
          {decision.summary && (
            <p className="mt-3 text-sm leading-relaxed text-mc-text-dim">
  {decision.summary}
</p>
          )}

          {decision.confidence !== undefined && (
            <span className="mt-1 self-start rounded border border-mc-cyan/40 bg-mc-cyan/10 px-2 py-0.5 text-[11px] text-mc-cyan">
              Confidence {(decision.confidence * 100).toFixed(0)}%
            </span>
          )}
        </OverviewBlock>

        {/* ML Prediction */}
<OverviewBlock
  title="ML Prediction Agent"
  accent="bg-nasa-blue-light"
>
  <p className="text-sm leading-snug text-mc-text">
    Risk:
    <span className="ml-2 font-semibold text-mc-amber">
      {ml.risk || "N/A"}
    </span>
  </p>

  <p className="text-sm leading-snug text-mc-text">
    Confidence:
    <span className="ml-2 font-semibold text-mc-cyan">
      {ml.confidence !== undefined
        ? `${ml.confidence}%`
        : "N/A"}
    </span>
  </p>
</OverviewBlock>

{/* Explainable AI */}
<OverviewBlock
  title="Explainable AI Agent"
  accent="bg-mc-cyan"
>
  <p className="text-sm text-mc-text">
    Overall Risk:
    <span className="ml-2 font-semibold text-mc-amber">
      {explanation.risk || "N/A"}
    </span>
  </p>

  <div className="mt-3 flex flex-col gap-2">
    {(explanation.reasons || []).map((reason, index) => (
      <div
        key={index}
        className="rounded-md border border-mc-cyan/30 bg-mc-cyan/10 p-2"
      >
        <div className="text-sm font-semibold text-mc-cyan">
          {reason.feature}
        </div>

        <div className="text-xs text-mc-text-dim">
          {reason.value}
        </div>

        <div className="mt-1 text-xs text-mc-amber">
          Impact: {reason.impact}
        </div>
      </div>
    ))}
  </div>
</OverviewBlock>

{/* Mission Statistics */}
<OverviewBlock
  title="Mission Statistics"
  accent="bg-mc-green"
>
  <div className="space-y-2 text-sm">

    <div className="flex justify-between">
      <span>📡 Telemetry Packets</span>
      <span className="font-semibold text-mc-cyan">
        {statistics.telemetry_packets ?? 0}
      </span>
    </div>

    <div className="flex justify-between">
      <span>⚠ Alerts Generated</span>
      <span className="font-semibold text-mc-amber">
        {statistics.alerts_generated ?? 0}
      </span>
    </div>

    <div className="flex justify-between">
      <span>🚨 Anomalies</span>
      <span className="font-semibold text-mc-red">
        {statistics.anomalies_detected ?? 0}
      </span>
    </div>

    <div className="flex justify-between">
      <span>🤖 AI Decisions</span>
      <span className="font-semibold text-mc-green">
        {statistics.ai_decisions ?? 0}
      </span>
    </div>

  </div>
</OverviewBlock>

        {/* Anomaly */}
        <OverviewBlock
          title="Anomaly Detection Agent"
          accent={anomaly.detected ? "bg-mc-red" : "bg-mc-green"}
        >
          <p className="text-sm leading-snug text-mc-text">
            {anomaly.detected
              ? `Anomaly: ${(anomaly.type || "UNKNOWN").replace(/_/g, " ")}`
              : "No anomalies detected"}
          </p>

          <span
            className={`mt-1 self-start rounded border px-2 py-0.5 text-[11px] ${levelBadge(
              anomaly.severity
            )}`}
          >
            Severity: {anomaly.severity || "NONE"}
          </span>
        </OverviewBlock>

        {/* Monitoring */}
<OverviewBlock
  title="Monitoring Agent Alerts"
  accent={alerts.length ? "bg-mc-amber" : "bg-mc-green"}
>
  {alerts.length === 0 ? (
    <p className="text-sm text-mc-text-dim">
      ✅ All systems nominal.
    </p>
  ) : (
    <ul className="flex flex-col gap-2">
      {alerts.map((alert, index) => {
  const isCritical =
    alert.includes("CRITICAL") ||
    alert.includes("FAILURE");

  return (
    <li
      key={index}
      className={`rounded-md border px-3 py-2 text-sm font-medium ${
        isCritical
          ? "border-red-500/40 bg-red-500/10 text-red-300"
          : "border-yellow-500/40 bg-yellow-500/10 text-yellow-300"
      }`}
    >
      {isCritical ? "🔴" : "🟡"}{" "}
      {alert.replace(/_/g, " ")}
    </li>
  );
})}
    </ul>
  )}
</OverviewBlock>

      {/* Mission Advisor */}
<OverviewBlock
  title="Mission Advisor Agent"
  accent="bg-mc-cyan shadow-glow-cyan"
>
  <div className="space-y-3">

    <div className="rounded-md border border-mc-cyan/30 bg-mc-cyan/10 p-3">

      <h4 className="mb-2 text-sm font-semibold text-mc-cyan">
        {advisor.title || "Awaiting Advisor..."}
      </h4>

      <p className="mb-3 text-sm leading-relaxed text-mc-text">
        {advisor.assessment || "No assessment available."}
      </p>

      <div className="rounded-md border border-mc-amber/30 bg-mc-amber/10 p-2">
        <p className="text-[11px] font-semibold uppercase text-mc-amber">
          Recommendation
        </p>

        <p className="mt-1 text-sm text-mc-text">
          {(advisor.recommendation || "No recommendation")
            .replaceAll("_", " ")}
        </p>
      </div>

      <div className="mt-2 rounded-md border border-mc-green/30 bg-mc-green/10 p-2">
        <p className="text-[11px] font-semibold uppercase text-mc-green">
          Guidance
        </p>

        <p className="mt-1 text-sm leading-relaxed text-mc-text">
          {advisor.guidance || "No guidance available."}
        </p>
      </div>

    </div>

  </div>
</OverviewBlock>
      </div>
    </section>
  );
}