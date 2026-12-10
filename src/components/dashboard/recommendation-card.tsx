// ============================================================================
// InvestMind AI — Investment Recommendation Card
// ============================================================================

"use client";

import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/animations/counter";
import { ScoreGauge } from "@/components/charts/score-gauge";
import { FadeIn } from "@/components/animations/fade-in";
import { RECOMMENDATION_CONFIG, RISK_LEVEL_CONFIG } from "@/lib/constants";
import type { InvestmentCommitteeData } from "@/types";
import { Recommendation, RiskLevel } from "@/types";
import { Shield, Target, TrendingUp } from "lucide-react";

interface RecommendationCardProps {
  data: InvestmentCommitteeData;
}

export function RecommendationCard({ data }: RecommendationCardProps) {
  const recConfig = RECOMMENDATION_CONFIG[data.recommendation as Recommendation] || RECOMMENDATION_CONFIG[Recommendation.HOLD];
  const riskConfig = RISK_LEVEL_CONFIG[data.riskLevel as RiskLevel] || RISK_LEVEL_CONFIG[RiskLevel.MEDIUM];

  return (
    <FadeIn>
      <motion.div
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-800/40 p-6 lg:p-8"
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        {/* Background glow */}
        <div
          className="absolute -top-20 -right-20 h-60 w-60 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: recConfig.color }}
        />

        <div className="relative z-10">
          {/* Top row */}
          <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-start lg:justify-between">
            {/* Recommendation Badge */}
            <div className="text-center lg:text-left">
              <p className="text-sm font-medium text-slate-400 uppercase tracking-widest mb-3">
                AI Recommendation
              </p>
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r ${recConfig.bgGradient} px-6 py-3 text-2xl font-black text-white shadow-lg`}
                style={{
                  boxShadow: `0 8px 32px ${recConfig.color}40`,
                }}
              >
                <TrendingUp className="h-6 w-6" />
                {recConfig.label}
              </motion.div>
            </div>

            {/* Scores */}
            <div className="flex items-center gap-8">
              <ScoreGauge
                score={data.investmentScore}
                label="Investment Score"
                size="sm"
              />
              <ScoreGauge
                score={data.confidenceScore}
                label="Confidence"
                size="sm"
              />
            </div>
          </div>

          {/* Bottom row — Key metrics */}
          <div className="mt-6 grid grid-cols-3 gap-4 rounded-xl bg-white/5 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/15">
                <Target className="h-5 w-5 text-indigo-400" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Investment Score</p>
                <p className="text-lg font-bold text-white">
                  <AnimatedCounter value={data.investmentScore} suffix="/100" />
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/15">
                <TrendingUp className="h-5 w-5 text-violet-400" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Confidence</p>
                <p className="text-lg font-bold text-white">
                  <AnimatedCounter value={data.confidenceScore} suffix="%" />
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${riskConfig.bgColor}`}
              >
                <Shield className="h-5 w-5" style={{ color: riskConfig.color }} />
              </div>
              <div>
                <p className="text-xs text-slate-400">Risk Level</p>
                <p
                  className="text-lg font-bold"
                  style={{ color: riskConfig.color }}
                >
                  {data.riskLevel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </FadeIn>
  );
}
