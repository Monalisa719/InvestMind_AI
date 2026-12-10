// ============================================================================
// InvestMind AI — Features Section
// ============================================================================

"use client";

import { motion } from "framer-motion";
import { Building2, TrendingUp, Newspaper, Users, ShieldAlert, Award, FileText, Moon } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/animations/fade-in";

const FEATURES_DATA = [
  {
    icon: <Building2 className="h-6 w-6 text-indigo-400" />,
    title: "Company Fundamentals Research",
    description: "Deep dive into business models, product segments, economic moats, growth runways, and execution capabilities.",
  },
  {
    icon: <TrendingUp className="h-6 w-6 text-emerald-400" />,
    title: "Quantitative Financial Analysis",
    description: "Automatic calculation of growth margins, balance sheet health, P/E, debt ratios, free cash flows, and time-series charts.",
  },
  {
    icon: <Newspaper className="h-6 w-6 text-amber-400" />,
    title: "Real-Time News Sentiment",
    description: "Fetches and runs LLM sentiment evaluations on global articles to map market consensus, news momentum, and news impact.",
  },
  {
    icon: <Users className="h-6 w-6 text-purple-400" />,
    title: "Competitor Market Maps",
    description: "Identifies top peers dynamically, estimates market shares, and charts comparative metrics to trace industry dominance.",
  },
  {
    icon: <ShieldAlert className="h-6 w-6 text-rose-400" />,
    title: "Multi-Dimension Risk Audits",
    description: "Rigorous evaluation of valuation risks, market risk, macro-industry risks, regulatory changes, and competitive pressures.",
  },
  {
    icon: <Award className="h-6 w-6 text-cyan-400" />,
    title: "Investment Committee Persona Sim",
    description: "Deliberates using modeled investor personas (Buffett, Lynch, Dalio, Wood) to generate weighted ratings and votes.",
  },
  {
    icon: <FileText className="h-6 w-6 text-indigo-400" />,
    title: "One-Click PDF Reports",
    description: "Generates dynamic cover page, SWOT matrix, tabular analytics, and consensus views as institutional-grade PDFs.",
  },
  {
    icon: <Moon className="h-6 w-6 text-indigo-400" />,
    title: "Premium SaaS Layout",
    description: "Engineered in light and dark mode, responsive on desktop, tablet, and mobile, utilizing micro-animations.",
  },
];

export function Features() {
  return (
    <section className="py-20 border-t border-white/5 relative bg-slate-950/20">
      <div className="container max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black text-white sm:text-4xl mb-4">
            A Complete Investment Intelligence Suite
          </h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            Experience multi-agent LLM systems that compile raw quantitative metrics and qualitative indicators into single, actionable consensus recommendations.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-8">
          {FEATURES_DATA.map((feat, idx) => (
            <StaggerItem key={idx}>
              <motion.div
                className="glass-card rounded-2xl p-6 h-full flex flex-col items-start hover:border-indigo-500/20 hover:shadow-[0_0_25px_rgba(99,102,241,0.05)]"
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="p-3 bg-white/5 rounded-xl mb-5 flex-shrink-0">
                  {feat.icon}
                </div>
                <h3 className="text-base font-semibold text-white mb-2">
                  {feat.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {feat.description}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
