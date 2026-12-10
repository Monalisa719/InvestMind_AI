"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.5 5.5 0 0 0-1.5-3.8 5.5 5.5 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.4 13.4 0 0 0-7 0C7.7 2.2 6.5 2.6 6.5 2.6a5.5 5.5 0 0 0-.1 3.8A5.5 5.5 0 0 0 5 10.2c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
  </svg>
);

export function Navbar() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-[100] border-b border-white/5 dark:border-white/10 bg-white/70 dark:bg-background/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-background/60"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">InvestMind AI</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-400">
          <button onClick={() => scrollTo("features")} className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Features
          </button>
          <button onClick={() => scrollTo("how-it-works")} className="hover:text-slate-900 dark:hover:text-white transition-colors">
            How it Works
          </button>
          <button onClick={() => scrollTo("agents")} className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Agents
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="https://github.com/AbhishekDubey8528/-InsideIIM"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            aria-label="GitHub Repository"
          >
            <GithubIcon className="w-5 h-5" />
          </Link>
          <div className="h-4 w-px bg-border" />
          <ThemeToggle />
        </div>
      </div>
    </motion.header>
  );
}
