// ============================================================================
// InvestMind AI — Risk Radar Chart
// ============================================================================

"use client";

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { RiskData } from "@/types";
import { CHART_COLORS } from "@/lib/constants";

interface RiskRadarProps {
  data: RiskData;
}

export function RiskRadar({ data }: RiskRadarProps) {
  const radarData = [
    { subject: "Market", value: data.marketRisk.score, fullMark: 10 },
    { subject: "Financial", value: data.financialRisk.score, fullMark: 10 },
    { subject: "Industry", value: data.industryRisk.score, fullMark: 10 },
    { subject: "Regulatory", value: data.regulatoryRisk.score, fullMark: 10 },
    { subject: "Valuation", value: data.valuationRisk.score, fullMark: 10 },
    { subject: "Competition", value: data.competitionRisk.score, fullMark: 10 },
  ];

  return (
    <div className="h-full w-full min-h-[250px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid
            stroke="rgba(255,255,255,0.1)"
            gridType="polygon"
          />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: "#94a3b8", fontSize: 12 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 10]}
            tick={{ fill: "#64748b", fontSize: 10 }}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(15,23,42,0.95)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
              color: "#e2e8f0",
            }}
            formatter={(value: any) => [`${value}/10`, "Risk Score"]}
          />
          <Radar
            name="Risk"
            dataKey="value"
            stroke={CHART_COLORS.danger}
            fill={CHART_COLORS.danger}
            fillOpacity={0.2}
            strokeWidth={2}
            dot={{ fill: CHART_COLORS.danger, r: 4 }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
