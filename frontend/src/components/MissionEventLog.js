import React, { useEffect, useRef, useState } from "react";

const CATEGORY_STYLES = {
  ALERT: "text-mc-amber",
  ANOMALY: "text-mc-red",
  DECISION: "text-mc-cyan",
  PREDICTION: "text-nasa-blue-light",
};

const LEVEL_TAG = {
  CRITICAL: "text-mc-red",
  WARNING: "text-mc-amber",
  INFO: "text-mc-text-dim",
};

function formatTime(iso) {
  try {
    return new Date(iso).toLocaleTimeString("en-US", { hour12: false });
  } catch {
    return "--:--:--";
  }
}

export default function MissionEventLog({ events }) {
  const [autoScroll, setAutoScroll] = useState(true);
  const containerRef = useRef(null);

  useEffect(() => {
    if (autoScroll && containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  }, [events, autoScroll]);

  return (
    <section>
      <div className="mb-2 flex items-center justify-between">
        <h2 className="mc-label mc-mono text-xs text-mc-cyan">Mission Event Log // Terminal</h2>
        <div className="h-px flex-1 mx-3 bg-gradient-to-r from-mc-cyan/40 to-transparent" />
        <label className="mc-label mc-mono flex items-center gap-1.5 text-[10px] text-mc-text-dim">
          <input
            type="checkbox"
            checked={autoScroll}
            onChange={(e) => setAutoScroll(e.target.checked)}
            className="h-3 w-3 accent-mc-cyan"
          />
          AUTO-SCROLL
        </label>
      </div>

      <div className="mc-panel relative overflow-hidden p-0">
        <span className="mc-corner mc-corner-tl" />
        <span className="mc-corner mc-corner-br" />
        <div className="flex items-center justify-between border-b border-mc-border bg-black/30 px-3 py-1.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-mc-red/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-mc-amber/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-mc-green/70" />
          </div>
          <span className="mc-mono text-[10px] text-mc-text-dim">EVENT_STREAM.LOG</span>
        </div>
        <div
          ref={containerRef}
          className="h-64 overflow-y-auto bg-black/50 px-3 py-2 font-mono text-[12px] leading-relaxed"
        >
          {events.length === 0 ? (
            <p className="text-mc-text-dim">
              <span className="text-mc-cyan">[SYS]</span> Awaiting first telemetry packet
              <span className="mc-caret" />
            </p>
          ) : (
            events.map((ev) => (
              <div key={ev.id} className="flex gap-2 whitespace-pre-wrap py-0.5">
                <span className="text-mc-text-dim">{formatTime(ev.time)}</span>
                <span className={`font-semibold ${CATEGORY_STYLES[ev.category] || "text-mc-text"}`}>
                  [{ev.category}]
                </span>
                <span className={LEVEL_TAG[ev.level] || "text-mc-text"}>{ev.message}</span>
              </div>
            ))
          )}
          {events.length > 0 && (
            <div className="flex gap-2 py-0.5 text-mc-cyan">
              <span className="text-mc-text-dim">{formatTime(new Date().toISOString())}</span>
              <span>{">"}</span>
              <span className="mc-caret" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
