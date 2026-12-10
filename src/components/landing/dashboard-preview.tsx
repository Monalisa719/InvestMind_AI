"use client";

import { motion } from "framer-motion";
import { TrendingUp, ShieldCheck, Activity, Target } from "lucide-react";

export function DashboardPreview() {
  return (
    <div className="w-full max-w-4xl mx-auto mt-12 mb-24 relative z-30 perspective-1000">
      <motion.div 
        initial={{ opacity: 0, rotateX: 10, y: 40 }}
        animate={{ opacity: 1, rotateX: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="glass-panel p-6 md:p-8 rounded-3xl border border-white/10 shadow-[0_40px_100px_-20px_rgba(124,58,237,0.2)] bg-background/50 backdrop-blur-2xl"
      >
        {/* Top Header */}
        <div className="flex justify-between items-center mb-8 border-b border-border/50 pb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
              <span className="text-xl font-black text-blue-500 tracking-tighter">AAPL</span>
            </div>
            <div>
              <h3 className="font-bold text-xl">Apple Inc.</h3>
              <p className="text-sm text-muted-foreground">Technology • Consumer Electronics</p>
            </div>
          </div>
          <div className="text-right">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-500 px-4 py-1.5 rounded-full font-bold border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
              <TrendingUp className="w-4 h-4" />
              STRONG BUY
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="p-5 rounded-2xl bg-secondary/30 border border-border flex flex-col gap-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">AI Confidence</span>
            </div>
            <div className="text-3xl font-black tracking-tight">94<span className="text-xl text-muted-foreground">%</span></div>
            <div className="w-full h-1.5 bg-background rounded-full overflow-hidden mt-2">
              <div className="h-full bg-primary w-[94%] rounded-full shadow-[0_0_10px_rgba(124,58,237,0.5)]" />
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-secondary/30 border border-border flex flex-col gap-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Target className="w-4 h-4 text-emerald-500" />
              <span className="text-sm font-medium">Fair Value (DCF)</span>
            </div>
            <div className="text-3xl font-black tracking-tight">$215.50</div>
            <p className="text-sm text-emerald-500 font-medium">+12.4% Upside</p>
          </div>

          <div className="p-5 rounded-2xl bg-secondary/30 border border-border flex flex-col gap-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Activity className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-medium">Risk Score</span>
            </div>
            <div className="text-3xl font-black tracking-tight">Low</div>
            <p className="text-sm text-muted-foreground font-medium">Solid Balance Sheet</p>
          </div>
        </div>

        {/* Fake Text */}
        <div className="space-y-3 opacity-60">
          <div className="h-4 bg-secondary rounded-full w-full max-w-[90%]" />
          <div className="h-4 bg-secondary rounded-full w-full max-w-[85%]" />
          <div className="h-4 bg-secondary rounded-full w-full max-w-[60%]" />
        </div>
      </motion.div>
    </div>
  );
}
