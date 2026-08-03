import React from "react";

export default function Footer({ connection }) {
  return (
    <footer className="border-t border-mc-border bg-mc-bg-deep/90 px-4 py-2.5 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-mc-text-dim">
        <p className="mc-mono">
          AFCAS BUILD 1.0.0 — AI-Powered Flight Controller Assistance System
        </p>
        <div className="flex items-center gap-4">
          <span className="mc-mono">
            DATA SOURCE:{" "}
            <span className={connection === "LIVE" ? "text-mc-green" : "text-mc-cyan"}>
              {connection === "LIVE" ? "127.0.0.1:8000" : "ONBOARD SIMULATION"}
            </span>
          </span>
          <span className="mc-mono">FLIGHT CONTROLLER CONSOLE — RESTRICTED ACCESS</span>
        </div>
      </div>
    </footer>
  );
}
