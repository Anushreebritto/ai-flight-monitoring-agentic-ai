import React from "react";

const STATE_STYLES = {
  nominal: { ring: "border-mc-border", glow: "", text: "text-mc-cyan", bar: "bg-mc-cyan" },
  caution: { ring: "border-mc-amber/50", glow: "shadow-glow-amber", text: "text-mc-amber", bar: "bg-mc-amber" },
  critical: { ring: "border-mc-red/60", glow: "shadow-glow-red", text: "text-mc-red", bar: "bg-mc-red" },
};

export default function StatusCard({ label, value, unit, icon, pct, state = "nominal", sublabel }) {
  const style = STATE_STYLES[state] || STATE_STYLES.nominal;

  return (
    <div className={`mc-panel relative overflow-hidden p-3 sm:p-4 ${style.ring} ${style.glow}`}>
      <span className="mc-corner mc-corner-tl" />
      <span className="mc-corner mc-corner-br" />
      <div className="flex items-center justify-between">
        <p className="mc-label mc-mono text-[10px] text-mc-text-dim">{label}</p>
        <span className={`${style.text} opacity-80`}>{icon}</span>
      </div>
      <div className="mt-2 flex items-baseline gap-1.5">
        <span className={`mc-mono mc-tabular text-2xl font-bold sm:text-3xl ${style.text}`}>
          {value}
        </span>
        <span className="mc-mono text-xs text-mc-text-dim">{unit}</span>
      </div>
      {typeof pct === "number" && (
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-black/40">
          <div
            className={`h-full rounded-full ${style.bar} transition-all duration-700`}
            style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
          />
        </div>
      )}
      {sublabel && <p className="mt-1.5 text-[10px] text-mc-text-dim">{sublabel}</p>}
    </div>
  );
}
