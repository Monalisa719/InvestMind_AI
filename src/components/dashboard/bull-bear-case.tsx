// ============================================================================
// InvestMind AI — Bull / Bear Case Component
// ============================================================================

"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/animations/fade-in";
import { TrendingUp, TrendingDown } from "lucide-react";

interface BullBearCaseProps {
  bullCase: string[];
  bearCase: string[];
}

export function BullBearCase({ bullCase, bearCase }: BullBearCaseProps) {
  return (
    <FadeIn delay={0.25}>
      <div className="grid gap-4 md:grid-cols-2">
        {/* Bull Case */}
        <motion.div
          className="rounded-2xl border border-emerald-500/15 bg-emerald-500/[0.03] p-6"
          whileHover={{ y: -2 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15">
              <TrendingUp className="h-4 w-4 text-emerald-400" />
            </div>
            <h3 className="text-base font-semibold text-emerald-400">Bull Case</h3>
          </div>
          <ul className="space-y-2.5">
            {bullCase.map((point, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                className="flex items-start gap-2 text-sm text-slate-300"
              >
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                {point}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Bear Case */}
        <motion.div
          className="rounded-2xl border border-red-500/15 bg-red-500/[0.03] p-6"
          whileHover={{ y: -2 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/15">
              <TrendingDown className="h-4 w-4 text-red-400" />
            </div>
            <h3 className="text-base font-semibold text-red-400">Bear Case</h3>
          </div>
          <ul className="space-y-2.5">
            {bearCase.map((point, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                className="flex items-start gap-2 text-sm text-slate-300"
              >
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-red-400 flex-shrink-0" />
                {point}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </FadeIn>
  );
}
