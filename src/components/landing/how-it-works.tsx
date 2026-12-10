// ============================================================================
// InvestMind AI — How It Works Section
// ============================================================================

"use client";

import { motion } from "framer-motion";
import { Search, Compass, Award } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";

const STEPS = [
  {
    icon: <Search className="h-6 w-6 text-indigo-400" />,
    step: "01",
    title: "Input Ticker or Company Name",
    description: "Type in any company. The Supervisor Agent resolves the matching symbol, fetches raw API financial reports, quotes, news feeds, and competitor lists.",
  },
  {
    icon: <Compass className="h-6 w-6 text-violet-400" />,
    step: "02",
    title: "Parallel Agent Analysis",
    description: "Five specialized agents execute in parallel. They audit growth statistics, news mentions, competitor shares, and risk levels to score each domain out of 100.",
  },
  {
    icon: <Award className="h-6 w-6 text-emerald-400" />,
    step: "03",
    title: "Consensus Deliberation & Report",
    description: "The Investment Committee Agent convenes, votes based on 4 legendary investor philosophies, outputs a SWOT matrix, and outputs the final PDF report.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 relative overflow-hidden">
      <div className="container max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black text-white sm:text-4xl mb-4">
            How The Pipeline Works
          </h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            From single text input to professional multi-page institutional-grade reports using stateful parallel multi-agent workflows.
          </p>
        </div>

        {/* Steps Cards Grid */}
        <div className="grid gap-8 md:grid-cols-3 relative">
          {/* Connection line for desktop */}
          <div className="absolute top-[28%] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-indigo-500/10 via-violet-500/20 to-emerald-500/10 hidden md:block z-0" />

          {STEPS.map((step, idx) => (
            <FadeIn key={idx} delay={idx * 0.15}>
              <div className="relative z-10 flex flex-col items-center text-center p-6 bg-slate-900/10 hover:bg-slate-900/20 rounded-2xl border border-white/5 h-full">
                <div className="absolute top-4 right-5 text-4xl font-extrabold text-white/5 font-mono select-none">
                  {step.step}
                </div>
                <div className="p-4 bg-white/5 rounded-2xl mb-6 shadow-inner border border-white/5">
                  {step.icon}
                </div>
                <h3 className="text-base font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
