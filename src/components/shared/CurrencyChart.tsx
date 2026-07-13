import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

// Mock data reflecting the chart's timeline and fluctuations
const data = [
  { date: "Apr 14", value: 0.854 },
  { date: "Apr 16", value: 0.858 },
  { date: "Apr 18", value: 0.848 },
  { date: "Apr 20", value: 0.856 },
  { date: "Apr 22", value: 0.846 },
  { date: "Apr 24", value: 0.843 },
  { date: "Apr 26", value: 0.851 },
  { date: "Apr 28", value: 0.842 },
  { date: "May 02", value: 0.848 },
  { date: "May 06", value: 0.86 },
  { date: "May 10", value: 0.849 },
  { date: "May 12", value: 0.862 },
  { date: "May 14", value: 0.859 },
];

export default function CurrencyChart() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 5, left: -20, bottom: 0 }}
        >
          <defs>
            {/* Vertical Gradient Fill */}
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d4ff3b" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#d4ff3b" stopOpacity={0.0} />
            </linearGradient>

            {/* Glow Filter Effect for the Line */}
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Subtle Horizontal Grid Lines */}
          <CartesianGrid
            vertical={false}
            stroke="#262626"
            strokeDasharray="3 3"
          />

          {/* X Axis Setup */}
          <XAxis
            dataKey="date"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#737373", fontSize: 12 }}
            dy={10}
            // Only show specific ticks to match your clean look
            ticks={["Apr 14", "Apr 28", "May 14"]}
          />

          {/* Y Axis Setup */}
          <YAxis
            domain={[0.84, 0.865]}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#737373", fontSize: 12 }}
            dx={-10}
            ticks={[0.8421, 0.8516, 0.8612]}
          />

          {/* The Area / Line itself */}
          <Area
            type="monotone"
            dataKey="value"
            stroke="#d4ff3b"
            strokeWidth={2.5}
            fillOpacity={1}
            fill="url(#chartGradient)"
            filter="url(#glow)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
