// ============================================================================
// InvestMind AI — Financial Metrics Grid
// ============================================================================

"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import type { FinancialMetric } from "@/types";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/fade-in";

interface FinancialMetricsProps {
  metrics: FinancialMetric[];
}

function getTrendIcon(trend: string) {
  switch (trend) {
    case "up":
      return <TrendingUp className="h-4 w-4 text-emerald-400" />;
    case "down":
      return <TrendingDown className="h-4 w-4 text-red-400" />;
    default:
      return <Minus className="h-4 w-4 text-slate-400" />;
  }
}

function getTrendColor(trend: string): string {
  switch (trend) {
    case "up":
      return "text-emerald-400";
    case "down":
      return "text-red-400";
    default:
      return "text-slate-400";
  }
}

export function FinancialMetrics({ metrics }: FinancialMetricsProps) {
  return (
    <FadeIn delay={0.1}>
      <StaggerContainer className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {metrics.slice(0, 8).map((metric) => (
          <StaggerItem key={metric.label}>
            <motion.div
              className="glass-card group rounded-xl p-4 cursor-default"
              whileHover={{ scale: 1.02, y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  {metric.label}
                </p>
                {getTrendIcon(metric.trend)}
              </div>
              <div className="mt-2 flex items-baseline gap-1">
                <p className={`text-xl font-bold ${getTrendColor(metric.trend)}`}>
                  {metric.value}
                </p>
              </div>
              <p className="mt-1 text-[11px] text-slate-500 line-clamp-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {metric.description}
              </p>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </FadeIn>
  );
}
