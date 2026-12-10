"use client";

import Link from "next/link";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.5 5.5 0 0 0-1.5-3.8 5.5 5.5 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.4 13.4 0 0 0-7 0C7.7 2.2 6.5 2.6 6.5 2.6a5.5 5.5 0 0 0-.1 3.8A5.5 5.5 0 0 0 5 10.2c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
  </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

export function Footer() {
  return (
    <footer className="border-t border-white/5 dark:border-white/10 bg-white/50 dark:bg-background/50 backdrop-blur-md mt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <span className="font-bold text-xl tracking-tight mb-4 inline-block">InvestMind AI</span>
            <p className="text-muted-foreground text-sm max-w-sm mb-6">
              The autonomous multi-agent quantitative analyst. Institutional-grade research powered by specialized AI agents.
            </p>
            <div className="flex items-center gap-4 text-muted-foreground">
              <Link href="https://github.com/AbhishekDubey8528/-InsideIIM" target="_blank" className="hover:text-foreground transition-colors">
                <GithubIcon className="w-5 h-5" />
              </Link>
              <Link href="#" className="hover:text-foreground transition-colors">
                <TwitterIcon className="w-5 h-5" />
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><button onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-foreground transition-colors">Features</button></li>
              <li><button onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-foreground transition-colors">How it Works</button></li>
              <li><button onClick={() => document.getElementById("agents")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-foreground transition-colors">Agents</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} InvestMind AI. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex items-center gap-2">
            <span>Built with</span>
            <span className="font-medium text-foreground">Next.js</span>
            <span>&middot;</span>
            <span className="font-medium text-foreground">TailwindCSS</span>
            <span>&middot;</span>
            <span className="font-medium text-foreground">LangGraph</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
