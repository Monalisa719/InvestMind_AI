// ============================================================================
// InvestMind AI — Hero Section
// ============================================================================

"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldAlert, Cpu } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-radial-glow pointer-events-none" />
      
      {/* Floating abstract decorative elements */}
      <motion.div 
        className="absolute top-[25%] left-[15%] hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/5 backdrop-blur-md shadow-2xl"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles className="h-4 w-4 text-indigo-400" />
        <span className="text-xs font-semibold text-indigo-200">Gemini 2.5 Pro Powered</span>
      </motion.div>

      <motion.div 
        className="absolute bottom-[30%] right-[12%] hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 backdrop-blur-md shadow-2xl"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Cpu className="h-4 w-4 text-emerald-400" />
        <span className="text-xs font-semibold text-emerald-200">Multi-Agent Systems</span>
      </motion.div>

      <div className="container max-w-5xl mx-auto px-6 relative z-10 text-center">
        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl mb-6 shadow-inner"
        >
          <Sparkles className="h-4 w-4 text-indigo-400 animate-pulse" />
          <span className="text-xs font-bold tracking-wider text-slate-300 uppercase">
            Introducing InvestMind AI
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-black tracking-tight text-white mb-6 leading-[1.1]"
        >
          Institutional-Grade <br />
          <span className="gradient-text animate-gradient-flow bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500">
            Multi-Agent AI
          </span> Research
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Deploy a team of 7 specialized AI agents to execute deep company overview, financial ratios analysis, news sentiments, competitor comparison, and risk audits.
        </motion.p>

        {/* CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/dashboard">
            <button className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-4 text-base font-bold text-white shadow-xl shadow-indigo-600/20 hover:from-indigo-500 hover:to-violet-500 hover:shadow-indigo-500/30 transition-all">
              Launch Platform <ArrowRight className="h-4 w-4" />
            </button>
          </Link>
          <a href="#how-it-works">
            <button className="w-full sm:w-auto rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all px-8 py-4 text-base font-semibold text-white">
              How Agents Work
            </button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
