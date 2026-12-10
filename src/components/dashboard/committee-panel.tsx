// ============================================================================
// InvestMind AI — Investment Committee Panel
// ============================================================================

"use client";

import { motion } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/fade-in";
import { RECOMMENDATION_CONFIG } from "@/lib/constants";
import type { CommitteePersona } from "@/types";
import { Recommendation } from "@/types";

interface CommitteePanelProps {
  personas: CommitteePersona[];
}

export function CommitteePanel({ personas }: CommitteePanelProps) {
  return (
    <FadeIn delay={0.15}>
      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white mb-5">
          Investment Committee Votes
        </h3>

        <StaggerContainer className="grid gap-4 sm:grid-cols-2">
          {personas.map((persona) => {
            const voteConfig =
              RECOMMENDATION_CONFIG[persona.vote as Recommendation] ||
              RECOMMENDATION_CONFIG[Recommendation.HOLD];

            return (
              <StaggerItem key={persona.name}>
                <motion.div
                  className="rounded-xl border border-white/5 bg-white/[0.02] p-5 transition-all hover:border-white/10 hover:bg-white/[0.04]"
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{persona.avatarEmoji}</span>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {persona.name}
                        </p>
                        <p className="text-xs text-slate-500">{persona.title}</p>
                      </div>
                    </div>
                    <span
                      className="rounded-lg px-2.5 py-1 text-xs font-bold"
                      style={{
                        backgroundColor: `${voteConfig.color}20`,
                        color: voteConfig.color,
                      }}
                    >
                      {voteConfig.label}
                    </span>
                  </div>

                  {/* Confidence */}
                  <div className="mb-3">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-slate-500">Confidence</span>
                      <span className="text-white font-medium">{persona.confidence}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: voteConfig.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${persona.confidence}%` }}
                        transition={{ duration: 1, delay: 0.3 }}
                      />
                    </div>
                  </div>

                  {/* Reasoning */}
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    &ldquo;{persona.reasoning}&rdquo;
                  </p>

                  {/* Key Points */}
                  {persona.keyPoints && persona.keyPoints.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {persona.keyPoints.slice(0, 3).map((point, i) => (
                        <span
                          key={i}
                          className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-slate-400"
                        >
                          {point}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </FadeIn>
  );
}
