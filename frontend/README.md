# AI-Powered Flight Controller Assistance System (AFCAS)

A NASA Mission Control–style dashboard for real-time flight telemetry, multi-agent AI monitoring, and mission risk prediction.

## Stack
- React 18 (functional components + hooks)
- Tailwind CSS (custom mission-control design tokens)
- Recharts (live telemetry plots)
- Axios (API integration)

## Getting started

```bash
npm install
npm start
```

The app runs at `http://localhost:3000`.

To build for production:

```bash
npm run build
```

## Backend integration

The dashboard expects a backend running at `http://127.0.0.1:8000` with two endpoints:

**GET /telemetry**
```json
{
  "telemetry": {
    "altitude": 408000,
    "velocity": 7660,
    "fuel": 72.5,
    "temperature": 21.3,
    "battery": 88.1,
    "risk_score": 24.0,
    "risk_level": "NOMINAL",
    "timestamp": "2026-06-17T12:00:00Z"
  },
  "alerts": [{ "level": "WARNING", "message": "..." }],
  "anomaly": { "detected": false, "type": null, "severity": "NONE" },
  "ml_prediction": { "next_anomaly_probability": 0.12, "trend": "STABLE", "horizon_minutes": 15 },
  "decision": { "action": "Maintain current trajectory.", "confidence": 0.91 }
}
```

**POST /predict**
Request:
```json
{ "altitude": 408000, "velocity": 7660, "fuel": 72.5, "temperature": 21.3, "battery": 88.1 }
```
Response:
```json
{ "risk_level": "NOMINAL", "confidence": 91.2, "recommended_action": "Continue standard monitoring." }
```

### Graceful fallback

If the backend at `127.0.0.1:8000` is unreachable, `src/services/api.js` automatically falls back to an onboard simulation engine so the dashboard remains fully interactive and populated with realistic telemetry. The header status beacon and footer indicate whether data is `LIVE` or `SIMULATED`.

## Project structure

```
src/
  App.js                       Top-level layout assembly
  index.js / index.css         Entry point + global mission-control theme primitives
  hooks/
    useTelemetry.js            Polls /telemetry, builds chart history + event log
    useUtcClock.js             Live UTC mission clock
  services/
    api.js                     Axios client + simulated fallback for both endpoints
  components/
    Header.js                  Logo, mission name, phase, UTC clock, status beacon
    StatusCardsRow.js           Altitude / Velocity / Fuel / Temp / Battery / Risk cards
    StatusCard.js               Reusable status card primitive
    MissionOverview.js          Decision / ML / Anomaly / Monitoring agent summary
    TelemetryCharts.js          Recharts line charts (Altitude, Velocity, Fuel, Temp)
    RiskPredictorPanel.js       Manual input form -> POST /predict
    AgentActivityPanel.js       Per-agent status, output, timestamp
    MissionEventLog.js          Terminal-style scrollable event log
    Footer.js                   System status bar
```

## Design notes

- Color system: deep space background (`#0B0F1A`), NASA blue accents (`#0B3D91`), cyan telemetry highlights (`#2DE2E6`), with amber/red reserved strictly for caution/critical states.
- Panels use glassmorphism (translucent gradient + blur) with corner brackets, evoking targeting reticles / HUD framing common in real mission control software.
- Typography: Orbitron for display/headers, Inter for body copy, JetBrains Mono for all telemetry values, labels, and the event log — numeric data is never set in a humanist sans.
- Fully responsive: status cards and panels reflow from a 6-column wall-display layout down to a 2-column / single-column mobile layout.
