// ============================================================================
// InvestMind AI — Loading Skeleton Components
// ============================================================================

"use client";

import { motion } from "framer-motion";

interface SkeletonProps {
  className?: string;
  style?: React.CSSProperties;
}

export function Skeleton({ className = "", style }: SkeletonProps) {
  return (
    <motion.div
      className={`relative overflow-hidden rounded-lg bg-white/5 ${className}`}
      style={style}
      initial={{ opacity: 0.5 }}
      animate={{ opacity: [0.5, 0.8, 0.5] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </motion.div>
  );
}

export function LoadingSkeleton({ type }: { type: "chart" | "score" | "text" }) {
  if (type === "chart") {
    return (
      <div className="w-full h-full flex flex-col justify-end space-y-2 pt-8">
        <Skeleton className="w-full h-4/5" />
      </div>
    );
  }

  if (type === "score") {
    return (
      <div className="flex flex-col items-center justify-center space-y-4">
        <Skeleton className="w-24 h-24 rounded-full" />
        <Skeleton className="w-32 h-6" />
      </div>
    );
  }

  if (type === "text") {
    return (
      <div className="space-y-3 w-full">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[90%]" />
        <Skeleton className="h-4 w-[80%]" />
        <Skeleton className="h-4 w-[60%]" />
      </div>
    );
  }

  return <Skeleton className="h-10 w-full" />;
}
