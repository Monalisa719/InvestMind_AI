// ============================================================================
// InvestMind AI — Historical Stock Price Chart
// ============================================================================

"use client";

import {
  ComposedChart,
  Area,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { StockPricePoint } from "@/types";
import { CHART_COLORS } from "@/lib/constants";

interface StockChartProps {
  data: StockPricePoint[];
}

export function StockChart({ data }: StockChartProps) {
  if (!data || data.length === 0) return null;

  const formattedData = data.map((point) => ({
    ...point,
    date: new Date(point.date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
  }));

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={formattedData}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="stockGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={CHART_COLORS.info} stopOpacity={0.3} />
              <stop offset="95%" stopColor={CHART_COLORS.info} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
          <XAxis
            dataKey="date"
            tick={{ fill: "#94a3b8", fontSize: 10 }}
            axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
            interval={Math.floor(formattedData.length / 6)}
          />
          <YAxis
            yAxisId="price"
            orientation="left"
            tick={{ fill: "#94a3b8", fontSize: 12 }}
            axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
            tickFormatter={(v) => `$${v.toFixed(0)}`}
            width={55}
          />
          <YAxis
            yAxisId="volume"
            orientation="right"
            tick={{ fill: "#64748b", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) =>
              v >= 1e6 ? `${(v / 1e6).toFixed(0)}M` : `${(v / 1e3).toFixed(0)}K`
            }
            width={45}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(15,23,42,0.95)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
              color: "#e2e8f0",
              boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
            }}
            formatter={(value: any, name: any) => {
              const valNum = Number(value);
              if (name === "volume") return [`${(valNum / 1e6).toFixed(1)}M`, "Volume"];
              return [`$${valNum.toFixed(2)}`, String(name).charAt(0).toUpperCase() + String(name).slice(1)];
            }}
          />
          <Bar
            yAxisId="volume"
            dataKey="volume"
            fill="rgba(99,102,241,0.15)"
            radius={[2, 2, 0, 0]}
            maxBarSize={6}
          />
          <Area
            yAxisId="price"
            type="monotone"
            dataKey="close"
            stroke={CHART_COLORS.info}
            strokeWidth={2}
            fill="url(#stockGradient)"
            dot={false}
            activeDot={{ r: 5, fill: CHART_COLORS.info }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
