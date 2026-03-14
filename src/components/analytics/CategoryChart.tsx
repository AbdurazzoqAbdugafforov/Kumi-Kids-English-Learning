"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface CategoryPoint {
  category: string;
  avgScore: number;
  sessions: number;
}

const COLORS = [
  "#FFD93D",
  "#4FC3F7",
  "#69F0AE",
  "#FF6B6B",
  "#CE93D8",
  "#FFA726",
];

interface CategoryChartProps {
  data: CategoryPoint[];
}

export function CategoryChart({ data }: CategoryChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-48 text-kumi-muted font-bold">
        No data yet — complete some tests!
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart
        data={data}
        margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis
          dataKey="category"
          tick={{ fontSize: 11, fontWeight: 700, fill: "#6B7280" }}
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
        <Bar
          dataKey="avgScore"
          name="Avg Score"
          radius={[8, 8, 0, 0]}
          maxBarSize={60}
        >
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
