"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface CounterProps {
  value: number;
  suffix?: string;
  label: string;
}

function Counter({ value, suffix = "", label }: CounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const incrementTime = duration / end;

      // Fast incrementing timer
      const timer = setInterval(() => {
        start += Math.ceil(end / 40);
        if (start > end) start = end;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, Math.max(incrementTime, 30));
      
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-6 text-center">
      <motion.h4 
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="text-4xl md:text-5xl font-black tracking-tighter text-foreground mb-2"
      >
        {count}{suffix}
      </motion.h4>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-muted-foreground font-medium"
      >
        {label}
      </motion.p>
    </div>
  );
}

export function Statistics() {
  return (
    <div className="w-full max-w-5xl mx-auto py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x divide-border/50">
        <Counter value={15} suffix="K+" label="Analyses Run" />
        <Counter value={95} suffix="%" label="Predictive Accuracy" />
        <Counter value={5} suffix="" label="Specialized AI Agents" />
        <Counter value={24} suffix="/7" label="Market Coverage" />
      </div>
    </div>
  );
}
