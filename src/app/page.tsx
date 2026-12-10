// ============================================================================
// InvestMind AI — Main Page Application
// ============================================================================

"use client";

import { useAnalysis } from "@/hooks/use-analysis";
import { SearchBar } from "@/components/dashboard/search-bar";
import { AgentStatusPanel } from "@/components/dashboard/agent-status";
import { Dashboard } from "@/components/dashboard/dashboard";
import { FadeIn } from "@/components/animations/fade-in";
import { TrendingUp, Sparkles, Shield, Zap } from "lucide-react";
import { useState } from "react";
import { Statistics } from "@/components/landing/statistics";
import { DashboardPreview } from "@/components/landing/dashboard-preview";
import { Timeline } from "@/components/landing/timeline";
import { AgentShowcase } from "@/components/landing/agent-showcase";

export default function Home() {
  const [symbol, setSymbol] = useState("");
  const { state, startAnalysis, stopAnalysis } = useAnalysis();

  const handleSearch = (selectedSymbol: string) => {
    setSymbol(selectedSymbol);
    startAnalysis(selectedSymbol);
  };

  return (
    <main className="min-h-screen bg-background relative overflow-x-hidden flex flex-col items-center pt-32 pb-12">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 w-full h-[600px] overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/30 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[150px] mix-blend-screen" />
        <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay" />
      </div>

      {/* Hero Section */}
      <FadeIn className="w-full max-w-5xl mx-auto text-center px-4 relative z-50">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border text-sm font-semibold mb-8 backdrop-blur-md shadow-sm">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">InvestMind AI Beta</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-8 leading-[1.1] text-slate-900 dark:text-white">
          Decipher the Markets with <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 animate-pulse-glow drop-shadow-sm">
            Superintelligent AI
          </span>
        </h1>
        
        <p className="text-lg md:text-2xl text-slate-700 dark:text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
          The autonomous quantitative analyst. Enter a ticker to deploy a swarm of specialized AI agents that research, model, and evaluate investments instantly.
        </p>

        {/* Search Bar Container */}
        <div className="w-full max-w-3xl mx-auto mb-16">
          <SearchBar 
            onAnalyze={handleSearch} 
            isLoading={state.status === "analyzing"} 
          />
        </div>
      </FadeIn>

      {/* Landing Page Content (Hidden when analyzing/complete) */}
      {state.status === "idle" && (
        <div className="w-full flex flex-col items-center">
          
          <DashboardPreview />
          
          <div className="w-full border-y border-border/50 bg-secondary/20 backdrop-blur-sm">
            <Statistics />
          </div>

          <section id="features" className="py-24 w-full max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4 text-slate-900 dark:text-white">Enterprise Grade Analysis</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
                Built on LangGraph to deliver Wall Street caliber insights directly to your browser.
              </p>
            </div>
            
            <FadeIn delay={0.2} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <FeatureCard 
                icon={<Zap className="w-7 h-7 text-blue-500" />}
                title="Parallel Processing"
                description="5 AI agents scour financial statements, news, and competitor data concurrently for zero latency."
                gradient="from-blue-500/20 to-transparent"
              />
              <FeatureCard 
                icon={<TrendingUp className="w-7 h-7 text-emerald-500" />}
                title="Quantitative Modeling"
                description="Calculates fair value via DCF models, peer comparisons, and historical profitability metrics."
                gradient="from-emerald-500/20 to-transparent"
              />
              <FeatureCard 
                icon={<Shield className="w-7 h-7 text-primary" />}
                title="Explainable Verdicts"
                description="Every INVEST, HOLD, or PASS rating comes with clear, auditable reasoning and a confidence score."
                gradient="from-primary/20 to-transparent"
              />
            </FadeIn>
          </section>

          <Timeline />
          <AgentShowcase />
        </div>
      )}

      {/* App Content */}
      <div className="w-full z-20 flex flex-col items-center relative">
        {(state.status !== "idle") && (
          <AgentStatusPanel analysisState={state} />
        )}
        
        {(state.status === "analyzing" || state.status === "complete" || state.status === "error") && (
          <Dashboard symbol={symbol} analysisState={state} />
        )}
      </div>

    </main>
  );
}

function FeatureCard({ icon, title, description, gradient }: { icon: React.ReactNode, title: string, description: string, gradient: string }) {
  return (
    <div className="group relative overflow-hidden glass-card p-8 rounded-3xl border border-slate-200 dark:border-white/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(124,58,237,0.15)] bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl">
      <div className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-b ${gradient} opacity-20 dark:opacity-30 group-hover:opacity-100 transition-opacity duration-500`} />
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-white/10 flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-500">
          {icon}
        </div>
        <h3 className="text-xl font-bold mb-3 tracking-tight text-slate-900 dark:text-white">{title}</h3>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed flex-1">{description}</p>
      </div>
    </div>
  );
}
