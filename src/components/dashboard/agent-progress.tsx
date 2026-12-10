// ============================================================================
// InvestMind AI — Agent Progress Panel
// ============================================================================

"use client";

import { motion } from "framer-motion";
import {
  Building2,
  TrendingUp,
  Newspaper,
  Users,
  ShieldAlert,
  Award,
  Check,
  X,
  Loader2,
  Clock,
} from "lucide-react";
import { PulseDot } from "@/components/animations/pulse-dot";
import { AGENT_DISPLAY_INFO } from "@/lib/constants";
import type { AgentStatus } from "@/types";

interface AgentProgressProps {
  agentProgress: Record<string, { status: AgentStatus; message: string; score?: number }>;
  elapsedTime: number;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  Building2: <Building2 className="h-5 w-5" />,
  TrendingUp: <TrendingUp className="h-5 w-5" />,
  Newspaper: <Newspaper className="h-5 w-5" />,
  Users: <Users className="h-5 w-5" />,
  ShieldAlert: <ShieldAlert className="h-5 w-5" />,
  Award: <Award className="h-5 w-5" />,
};

function getStatusColor(status: AgentStatus): string {
  switch (status) {
    case "complete":
      return "#10b981";
    case "running":
      return "#6366f1";
    case "error":
      return "#ef4444";
    default:
      return "#475569";
  }
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
}

export function AgentProgress({ agentProgress, elapsedTime }: AgentProgressProps) {
  const agents = Object.entries(AGENT_DISPLAY_INFO);
  const completedCount = Object.values(agentProgress).filter(
    (a) => a.status === "complete"
  ).length;
  const totalAgents = agents.length;
  const progressPercent = (completedCount / totalAgents) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl mx-auto my-12"
    >
      <div className="glass-panel p-8 rounded-3xl border border-white/10 bg-[rgba(12,15,25,0.8)] backdrop-blur-[24px] shadow-2xl relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-6 relative z-10">
          <div>
            <h3 className="text-2xl font-semibold text-white tracking-tight flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              Multi-Agent Collaboration Network
            </h3>
            <p className="text-slate-400 mt-2">Live observability of parallel AI research tasks</p>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-slate-300 mb-1">
              {Math.round(progressPercent)}% Complete
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
              <Clock className="h-3 w-3" />
              {formatTime(elapsedTime)}
            </div>
          </div>
        </div>

        <div className="space-y-6 relative z-10">
          {agents.map(([key, info], index) => {
            const progress = agentProgress[key];
            const status = progress?.status || "pending";
            const isRunning = status === "running";
            const isComplete = status === "complete";
            const isError = status === "error";

            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span style={{ color: info.color }} className="opacity-80 group-hover:opacity-100 transition-opacity">
                      {ICON_MAP[info.icon]}
                    </span>
                    <span className="text-slate-200 font-medium tracking-wide">
                      {info.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {isRunning && <PulseDot color="#6366f1" size={6} isActive={true} />}
                    <span className={`text-xs font-mono uppercase tracking-wider ${
                      isRunning ? "text-indigo-400" :
                      isComplete ? "text-emerald-400" :
                      isError ? "text-rose-400" :
                      "text-slate-600"
                    }`}>
                      {status}
                    </span>
                  </div>
                </div>
                
                {/* Visual Progress Bar (The █████████ effect) */}
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden relative">
                  <motion.div
                    className="absolute top-0 left-0 h-full rounded-full"
                    style={{
                      backgroundColor: isComplete ? "#10b981" : isError ? "#ef4444" : "#6366f1",
                      boxShadow: isComplete ? "0 0 10px rgba(16,185,129,0.5)" : isRunning ? "0 0 10px rgba(99,102,241,0.5)" : "none",
                    }}
                    initial={{ width: "0%" }}
                    animate={{ 
                      width: isComplete ? "100%" : isError ? "100%" : isRunning ? ["10%", "85%"] : "0%"
                    }}
                    transition={{
                      duration: isRunning ? 15 : 0.5,
                      ease: isRunning ? "easeOut" : "easeInOut",
                    }}
                  />
                  {isRunning && (
                    <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]" style={{ transform: "translateX(-100%)" }} />
                  )}
                </div>
                
                {isError && (
                  <p className="text-xs text-rose-400 mt-2 font-mono break-words bg-rose-500/10 p-2 rounded border border-rose-500/20">
                    {progress?.message}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
