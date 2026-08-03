import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const CHART_COLORS = {
  altitude: "#2DE2E6",
  velocity: "#1E58C7",
  fuel: "#3DDC84",
  temperature: "#FFB454",
};

function MiniChart({ title, dataKey, unit, data, color }) {
  const latest = data.length ? data[data.length - 1][dataKey] : 0;

  return (
    <div className="mc-panel relative flex flex-col p-3">
      <span className="mc-corner mc-corner-tl" />
      <span className="mc-corner mc-corner-br" />
      <div className="mb-1 flex items-center justify-between">
        <h3 className="mc-label mc-mono text-[11px] text-mc-text-dim">{title}</h3>
        <span className="mc-mono text-sm font-semibold" style={{ color }}>
          {latest?.toLocaleString(undefined, { maximumFractionDigits: 1 })} {unit}
        </span>
      </div>
      <div className="h-40 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 4, right: 8, left: -22, bottom: 0 }}>
            <CartesianGrid stroke="#1E2A45" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="time"
              tick={{ fill: "#7C8AA8", fontSize: 10 }}
              tickLine={false}
              axisLine={{ stroke: "#1E2A45" }}
              minTickGap={30}
            />
            <YAxis
              tick={{ fill: "#7C8AA8", fontSize: 10 }}
              tickLine={false}
              axisLine={{ stroke: "#1E2A45" }}
              width={48}
              domain={["auto", "auto"]}
            />
            <Tooltip
              contentStyle={{
                background: "#0F1626",
                border: "1px solid #1E2A45",
                borderRadius: 4,
                fontSize: 12,
                fontFamily: "JetBrains Mono, monospace",
              }}
              labelStyle={{ color: "#7C8AA8" }}
              itemStyle={{ color }}
            />
            <Line
              type="monotone"
              dataKey={dataKey}
              stroke={color}
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default function TelemetryCharts({ history }) {
  return (
    <section>
      <div className="mb-2 flex items-center justify-between">
        <h2 className="mc-label mc-mono text-xs text-mc-cyan">Live Telemetry // Real-Time Plots</h2>
        <div className="h-px flex-1 mx-3 bg-gradient-to-r from-mc-cyan/40 to-transparent" />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <MiniChart title="Altitude vs Time" dataKey="altitude" unit="m" data={history} color={CHART_COLORS.altitude} />
        <MiniChart title="Velocity vs Time" dataKey="velocity" unit="m/s" data={history} color={CHART_COLORS.velocity} />
        <MiniChart title="Fuel vs Time" dataKey="fuel" unit="%" data={history} color={CHART_COLORS.fuel} />
        <MiniChart
          title="Temperature vs Time"
          dataKey="temperature"
          unit="°C"
          data={history}
          color={CHART_COLORS.temperature}
        />
      </div>
    </section>
  );
}
