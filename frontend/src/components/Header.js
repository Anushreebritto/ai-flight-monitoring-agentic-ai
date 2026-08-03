import React from "react";
import useUtcClock from "../hooks/useUtcClock";

function StatusBeacon({ connection }) {
  const isLive = connection === "LIVE";
  const isConnecting = connection === "CONNECTING";
  const color = isConnecting ? "bg-mc-amber" : isLive ? "bg-mc-green" : "bg-mc-cyan";
  const glow = isConnecting ? "shadow-glow-amber" : isLive ? "shadow-glow-green" : "shadow-glow-cyan";
  const label = isConnecting ? "LINK ACQUIRING" : isLive ? "LIVE TELEMETRY" : "SIMULATED FEED";

  return (
    <div className="flex items-center gap-2 rounded border border-mc-border bg-black/30 px-3 py-1.5">
      <span className={`status-dot ${color} ${glow} animate-pulseGlow`} />
      <span className="mc-label mc-mono text-[11px] text-mc-text-dim">{label}</span>
    </div>
  );
}

export default function Header({ connection, missionPhase }) {
  const { time, date, doy } = useUtcClock();

  return (
    <header className="relative border-b border-mc-border bg-mc-bg-deep/90 backdrop-blur-sm">
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-mc-cyan/50 to-transparent" />
      <div className="mx-auto flex w-full flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo + mission identity */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-nasa-blue-light bg-nasa-blue shadow-glow-blue">
            <svg viewBox="0 0 48 48" className="h-7 w-7" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="21" stroke="#E6EDF7" strokeWidth="1.5" opacity="0.5" />
              <path
                d="M24 6c-7 6-10 12-10 18s3 12 10 18c7-6 10-12 10-18s-3-12-10-18z"
                stroke="#2DE2E6"
                strokeWidth="1.6"
                fill="none"
              />
              <ellipse cx="24" cy="24" rx="18" ry="6" stroke="#E6EDF7" strokeWidth="1.4" fill="none" />
              <circle cx="24" cy="24" r="3" fill="#2DE2E6" />
            </svg>
          </div>
          <div>
            <p className="mc-label mc-mono text-[10px] text-mc-cyan">AFCAS // FLIGHT OPS</p>
            <h1 className="mc-display text-lg font-bold tracking-wide text-mc-text sm:text-xl">
              AI-Powered Flight Controller Assistance System
            </h1>
          </div>
        </div>

        {/* Mission phase */}
        <div className="flex items-center gap-3 rounded-md border border-mc-border bg-mc-panel-light/60 px-4 py-2">
          <span className="mc-label mc-mono text-[10px] text-mc-text-dim">MISSION PHASE</span>
          <span className="mc-mono text-sm font-semibold text-mc-amber">{missionPhase}</span>
        </div>

        {/* UTC clock */}
        <div className="flex items-center gap-4 rounded-md border border-mc-border bg-black/40 px-4 py-2">
          <div className="text-right">
            <p className="mc-label mc-mono text-[10px] text-mc-text-dim">UTC MET CLOCK</p>
            <p className="mc-mono mc-tabular text-xl font-bold text-mc-cyan">{time}</p>
          </div>
          <div className="h-8 w-px bg-mc-border" />
          <div className="text-left">
            <p className="mc-mono text-[11px] text-mc-text-dim">{date}</p>
            <p className="mc-mono text-[11px] text-mc-text-dim">DOY {doy}</p>
          </div>
        </div>

        <StatusBeacon connection={connection} />
      </div>
    </header>
  );
}
