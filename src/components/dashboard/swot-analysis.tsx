// ============================================================================
// InvestMind AI — SWOT Analysis Grid
// ============================================================================

"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/animations/fade-in";
import { Zap, AlertTriangle, TrendingUp, Shield } from "lucide-react";

interface SWOTProps {
  swot: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
}

const QUADRANTS = [
  {
    key: "strengths" as const,
    title: "Strengths",
    icon: <Zap className="h-4 w-4" />,
    color: "#10b981",
    bgColor: "bg-emerald-500/5",
    borderColor: "border-emerald-500/20",
  },
  {
    key: "weaknesses" as const,
    title: "Weaknesses",
    icon: <AlertTriangle className="h-4 w-4" />,
    color: "#f59e0b",
    bgColor: "bg-amber-500/5",
    borderColor: "border-amber-500/20",
  },
  {
    key: "opportunities" as const,
    title: "Opportunities",
    icon: <TrendingUp className="h-4 w-4" />,
    color: "#6366f1",
    bgColor: "bg-indigo-500/5",
    borderColor: "border-indigo-500/20",
  },
  {
    key: "threats" as const,
    title: "Threats",
    icon: <Shield className="h-4 w-4" />,
    color: "#ef4444",
    bgColor: "bg-red-500/5",
    borderColor: "border-red-500/20",
  },
];

export function SWOTAnalysis({ swot }: SWOTProps) {
  return (
    <FadeIn delay={0.2}>
      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white mb-5">SWOT Analysis</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {QUADRANTS.map((quadrant, idx) => (
            <motion.div
              key={quadrant.key}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className={`rounded-xl border ${quadrant.borderColor} ${quadrant.bgColor} p-4`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span style={{ color: quadrant.color }}>{quadrant.icon}</span>
                <h4 className="text-sm font-semibold" style={{ color: quadrant.color }}>
                  {quadrant.title}
                </h4>
              </div>
              <ul className="space-y-1.5">
                {swot[quadrant.key].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs text-slate-300"
                  >
                    <span
                      className="mt-1.5 h-1 w-1 rounded-full flex-shrink-0"
                      style={{ backgroundColor: quadrant.color }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </FadeIn>
  );
}
