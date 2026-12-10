"use client";

import { motion } from "framer-motion";
import { Search, Database, Bot, Users, FileText } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Search & Trigger",
    description: "Enter a company ticker. The Supervisor Agent initiates the workflow and spins up a dedicated research session.",
    icon: <Search className="w-6 h-6 text-indigo-400" />
  },
  {
    id: 2,
    title: "Data Collection",
    description: "Real-time market data, financial statements, and recent news are fetched instantly via secure financial APIs.",
    icon: <Database className="w-6 h-6 text-blue-400" />
  },
  {
    id: 3,
    title: "AI Analysis",
    description: "Specialized AI agents process the data in parallel, running quantitative DCF models and parsing sentiment.",
    icon: <Bot className="w-6 h-6 text-violet-400" />
  },
  {
    id: 4,
    title: "Committee Vote",
    description: "Virtual personas (e.g., Warren Buffett, Cathie Wood) debate the findings and cast weighted votes.",
    icon: <Users className="w-6 h-6 text-emerald-400" />
  },
  {
    id: 5,
    title: "Final Report",
    description: "A comprehensive, explainable research report is generated with a definitive BUY, HOLD, or PASS rating.",
    icon: <FileText className="w-6 h-6 text-orange-400" />
  }
];

export function Timeline() {
  return (
    <section id="how-it-works" className="py-24 relative z-10 w-full max-w-5xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4">How It Works</h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          A fully autonomous LangGraph state machine orchestrates the research lifecycle from start to finish.
        </p>
      </div>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/50 to-transparent -translate-x-1/2 hidden md:block" />

        <div className="space-y-12 md:space-y-24">
          {steps.map((step, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16 ${isEven ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Content */}
                <div className={`w-full md:w-1/2 ${isEven ? 'md:text-left' : 'md:text-right'}`}>
                  <div className="glass-panel p-8 rounded-3xl border border-white/5 hover:border-primary/20 transition-colors duration-300">
                    <h3 className="text-2xl font-bold mb-3 flex items-center gap-3">
                      <span className="text-primary font-mono text-sm bg-primary/10 px-2 py-1 rounded-md">0{step.id}</span>
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Center Icon */}
                <div className="relative z-10 hidden md:flex items-center justify-center w-16 h-16 rounded-full bg-background border border-primary/30 shadow-[0_0_20px_rgba(124,58,237,0.2)]">
                  {step.icon}
                </div>

                {/* Empty Space for alignment */}
                <div className="w-full md:w-1/2 hidden md:block" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
