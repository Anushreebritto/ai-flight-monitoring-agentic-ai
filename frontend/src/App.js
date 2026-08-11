import React, { useMemo } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StatusCardsRow from "./components/StatusCardsRow";
import MissionOverview from "./components/MissionOverview";
import TelemetryCharts from "./components/TelemetryCharts";
import RiskPredictorPanel from "./components/RiskPredictorPanel";
import AgentActivityPanel from "./components/AgentActivityPanel";
import MissionEventLog from "./components/MissionEventLog";
import useTelemetry from "./hooks/useTelemetry";
import MissionTimeline from "./components/MissionTimeline";

export default function App() {
  console.log("ENV:", process.env.REACT_APP_API_URL);
  const { snapshot, history, eventLog, connection } = useTelemetry();

  const missionPhase = useMemo(() => {
  const phase = snapshot?.telemetry?.mission_phase;

  const phaseLabels = {
    LAUNCH: "LAUNCH — NOMINAL OPS",
    ASCENT: "ASCENT — NOMINAL OPS",
    ORBIT: "ORBIT — NOMINAL OPS",
    DESCENT: "DESCENT — NOMINAL OPS",
    LANDING: "LANDING — NOMINAL OPS",
  };

  return phaseLabels[phase] || "LAUNCH — NOMINAL OPS";
}, [snapshot]);

  return (
    <div className="mc-backdrop min-h-screen text-mc-text">
      <Header connection={connection} missionPhase={missionPhase} />

      <main className="mx-auto flex max-w-[1600px] flex-col gap-6 px-4 py-5 sm:px-6 lg:px-8">
        <StatusCardsRow
  telemetry={{
    ...snapshot?.telemetry,
    risk_level: snapshot?.ml_prediction?.risk_level,
    risk_score: snapshot?.ml_prediction?.risk_score,
  }}

/>
<MissionTimeline
    phase={snapshot?.telemetry?.mission_phase || "LAUNCH"}
/>

        <MissionOverview snapshot={snapshot} />

        <TelemetryCharts history={history} />

        <RiskPredictorPanel />

        <AgentActivityPanel snapshot={snapshot} />

        <MissionEventLog events={eventLog} />
      </main>

      <Footer connection={connection} />
    </div>
  );
}
