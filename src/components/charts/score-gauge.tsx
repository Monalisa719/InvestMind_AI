// ============================================================================
// InvestMind AI — Investment Score Gauge
// ============================================================================

"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { AnimatedCounter } from "@/components/animations/counter";
import { getScoreColor, getScoreLabel } from "@/lib/constants";

interface ScoreGaugeProps {
  score: number;
  label?: string;
  size?: "sm" | "md" | "lg";
}

export function ScoreGauge({ score, label = "Investment Score", size = "md" }: ScoreGaugeProps) {
  const clampedScore = Math.max(0, Math.min(100, score));
  const remaining = 100 - clampedScore;
  const color = getScoreColor(clampedScore);
  const scoreLabel = getScoreLabel(clampedScore);

  const data = [
    { name: "Score", value: clampedScore },
    { name: "Remaining", value: remaining },
  ];

  const sizeConfig = {
    sm: { height: 140, innerR: 40, outerR: 55, fontSize: "text-2xl" },
    md: { height: 200, innerR: 60, outerR: 80, fontSize: "text-4xl" },
    lg: { height: 260, innerR: 75, outerR: 100, fontSize: "text-5xl" },
  };

  const config = sizeConfig[size];

  return (
    <div className="flex flex-col items-center">
      <div style={{ height: config.height, width: config.height }} className="relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              startAngle={225}
              endAngle={-45}
              innerRadius={config.innerR}
              outerRadius={config.outerR}
              paddingAngle={0}
              dataKey="value"
              stroke="none"
              cornerRadius={4}
            >
              <Cell fill={color} />
              <Cell fill="rgba(255,255,255,0.06)" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <AnimatedCounter
            value={clampedScore}
            className={`${config.fontSize} font-bold`}
            style={{ color } as React.CSSProperties & { style?: unknown }}
          />
          <span className="text-xs text-slate-400 mt-1">{scoreLabel}</span>
        </div>
      </div>
      <p className="text-sm text-slate-400 mt-2">{label}</p>
    </div>
  );
}
