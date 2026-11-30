"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Area,
  AreaChart,
} from "recharts";

interface ScorePoint {
  date: string;
  avgScore: number;
  sessions: number;
}

interface ScoreChartProps {
  data: ScorePoint[];
}

export function ScoreChart({ data }: ScoreChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-48 text-kumi-muted font-bold">
        No data yet — complete some tests!
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart
        data={data}
        margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
      >
        <defs>
          <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#4FC3F7" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#4FC3F7" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 11, fontWeight: 700, fill: "#6B7280" }}
          tickFormatter={(v: string) => v.slice(5)}
        />
        <YAxis
          domain={[0, 100]}
          tick={{ fontSize: 11, fontWeight: 700, fill: "#6B7280" }}
          tickFormatter={(v: number) => `${v}%`}
        />
        <Tooltip
          contentStyle={{
            borderRadius: "12px",
            border: "none",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          }}
          formatter={(v: number) => [`${v}%`, "Avg Score"]}
        />
        <Legend />
        <Area
          type="monotone"
          dataKey="avgScore"
          name="Avg Score"
          stroke="#0288D1"
          strokeWidth={3}
          fill="url(#scoreGrad)"
          dot={{ r: 4, fill: "#0288D1", strokeWidth: 2, stroke: "#fff" }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
