// ============================================================================
// InvestMind AI — Agent Status Panel Component
// ============================================================================

"use client";

import { useAnalysis } from "@/hooks/use-analysis";
import { FadeIn, StaggerContainer as FadeInStagger } from "../animations/fade-in";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, CircleDashed, Loader2, AlertCircle } from "lucide-react";

export function AgentStatusPanel({ 
  analysisState 
}: { 
  analysisState: ReturnType<typeof useAnalysis>["state"] 
}) {
  const { agents, status } = analysisState;

  if (status === "idle") return null;

  return (
    <div className="w-full max-w-2xl mx-auto mt-12 mb-24 px-4">
      <FadeIn>
        <div className="glass-panel p-8 rounded-3xl relative overflow-hidden bg-white/80 dark:bg-slate-950/60">
          {/* subtle animated background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-32 bg-primary/20 blur-[60px] rounded-[100%] opacity-50" />
          
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-slate-900 dark:text-white">
              {status === "complete" ? (
                <>
                  <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                  <span>Analysis Complete</span>
                </>
              ) : status === "error" ? (
                <>
                  <AlertCircle className="w-6 h-6 text-rose-500" />
                  <span>Analysis Failed</span>
                </>
              ) : (
                <>
                  <Loader2 className="w-6 h-6 text-primary animate-spin" />
                  <span>Agents Investigating...</span>
                </>
              )}
            </h3>

            <div className="space-y-4">
              <FadeInStagger>
                {Object.entries(agents).map(([agentId, agentState], index) => {
                  const isComplete = agentState.status === "complete";
                  const isRunning = agentState.status === "running";
                  const isError = agentState.status === "error";
                  const isPending = agentState.status === "pending";

                  return (
                    <FadeIn key={agentId} delay={index * 0.1}>
                      <div className="flex items-start gap-4">
                        <div className="mt-1">
                          {isComplete && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                          {isRunning && <Loader2 className="w-5 h-5 text-primary animate-spin" />}
                          {isPending && <CircleDashed className="w-5 h-5 text-slate-300 dark:text-slate-700" />}
                          {isError && <AlertCircle className="w-5 h-5 text-rose-500" />}
                        </div>
                        <div className="flex-1">
                          <h4 className={`font-medium text-base capitalize transition-colors duration-300 ${isComplete ? "text-slate-900 dark:text-white" : isRunning ? "text-primary font-semibold" : "text-slate-400 dark:text-slate-500"}`}>
                            {agentId.replace("Agent", " Agent")}
                          </h4>
                          <AnimatePresence>
                            {isRunning && agentState.message && (
                              <motion.p 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="text-sm text-slate-600 dark:text-slate-400 mt-1 font-mono tracking-tight"
                              >
                                {agentState.message}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </FadeIn>
                  );
                })}
              </FadeInStagger>
            </div>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
