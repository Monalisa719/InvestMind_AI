"use client";

import { motion } from "framer-motion";
import { Building2, Newspaper, ShieldAlert, Users2, BarChart4 } from "lucide-react";
import { FadeIn, StaggerContainer as FadeInStagger } from "@/components/animations/fade-in";

const agents = [
  {
    title: "Finance Agent",
    description: "Calculates DCF models, parses 10-K SEC filings, and evaluates profitability metrics.",
    icon: <BarChart4 className="w-8 h-8 text-blue-500" />,
    color: "from-blue-500/20 to-transparent",
    border: "group-hover:border-blue-500/50"
  },
  {
    title: "News Agent",
    description: "Scrapes the web for real-time market sentiment, analyzing millions of news articles instantly.",
    icon: <Newspaper className="w-8 h-8 text-indigo-500" />,
    color: "from-indigo-500/20 to-transparent",
    border: "group-hover:border-indigo-500/50"
  },
  {
    title: "Risk Agent",
    description: "Assesses systemic market risks, debt ratios, and macroeconomic headwinds.",
    icon: <ShieldAlert className="w-8 h-8 text-rose-500" />,
    color: "from-rose-500/20 to-transparent",
    border: "group-hover:border-rose-500/50"
  },
  {
    title: "Competitor Agent",
    description: "Identifies industry peers and ranks the company against market alternatives.",
    icon: <Building2 className="w-8 h-8 text-amber-500" />,
    color: "from-amber-500/20 to-transparent",
    border: "group-hover:border-amber-500/50"
  },
  {
    title: "Committee Agent",
    description: "Synthesizes data and simulates a roundtable vote using distinct investment personas.",
    icon: <Users2 className="w-8 h-8 text-emerald-500" />,
    color: "from-emerald-500/20 to-transparent",
    border: "group-hover:border-emerald-500/50"
  }
];

export function AgentShowcase() {
  return (
    <section id="agents" className="py-24 relative z-10 w-full max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4">Meet Your AI Analysts</h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Five specialized LangChain agents work in parallel to audit the company from every angle.
        </p>
      </div>

      <FadeInStagger>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent, index) => (
            <FadeIn key={agent.title} delay={index * 0.1} className={index === 4 ? "lg:col-span-2 lg:col-start-2" : ""}>
              <div className={`group relative overflow-hidden glass-panel p-8 rounded-3xl border border-white/5 transition-all duration-500 hover:-translate-y-2 ${agent.border}`}>
                <div className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-b ${agent.color} opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative z-10">
                  <div className="mb-6 p-4 bg-background/50 backdrop-blur-sm rounded-2xl inline-block border border-white/5">
                    {agent.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{agent.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {agent.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </FadeInStagger>
    </section>
  );
}
