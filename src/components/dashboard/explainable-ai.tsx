// ============================================================================
// InvestMind AI — Explainable AI Section
// ============================================================================

"use client";

import { motion } from "framer-motion";
import { Check, X, Lightbulb } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/fade-in";
import type { InvestmentCommitteeData } from "@/types";

interface ExplainableAIProps {
  data: InvestmentCommitteeData;
}

export function ExplainableAI({ data }: ExplainableAIProps) {
  return (
    <FadeIn delay={0.2}>
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-5">
          <Lightbulb className="h-5 w-5 text-amber-400" />
          <h3 className="text-lg font-semibold text-white">
            Why did AI recommend this?
          </h3>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Positive Factors */}
          <div>
            <p className="text-sm font-medium text-emerald-400 mb-3 uppercase tracking-wider">
              Positive Factors
            </p>
            <StaggerContainer className="space-y-2" staggerDelay={0.05}>
              {data.keyFactors.positive.map((factor, i) => (
                <StaggerItem key={i}>
                  <motion.div
                    className="flex items-start gap-2 rounded-lg bg-emerald-500/5 px-3 py-2 border border-emerald-500/10"
                    whileHover={{ x: 4 }}
                  >
                    <Check className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-300">{factor}</span>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Negative Factors */}
          <div>
            <p className="text-sm font-medium text-red-400 mb-3 uppercase tracking-wider">
              Risk Factors
            </p>
            <StaggerContainer className="space-y-2" staggerDelay={0.05}>
              {data.keyFactors.negative.map((factor, i) => (
                <StaggerItem key={i}>
                  <motion.div
                    className="flex items-start gap-2 rounded-lg bg-red-500/5 px-3 py-2 border border-red-500/10"
                    whileHover={{ x: 4 }}
                  >
                    <X className="h-4 w-4 text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-300">{factor}</span>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>

        {/* Detailed Reasoning */}
        {data.reasoning && data.reasoning.length > 0 && (
          <div className="mt-6 pt-5 border-t border-white/5">
            <p className="text-sm font-medium text-slate-400 mb-3">
              Detailed Reasoning
            </p>
            <ul className="space-y-2">
              {data.reasoning.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className="flex items-start gap-2 text-sm text-slate-300"
                >
                  <span className="text-indigo-400 font-semibold flex-shrink-0">{i + 1}.</span>
                  {point}
                </motion.li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </FadeIn>
  );
}
