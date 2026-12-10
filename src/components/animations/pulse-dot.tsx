// ============================================================================
// InvestMind AI — Pulse Dot Status Indicator
// ============================================================================

"use client";

import { motion } from "framer-motion";

interface PulseDotProps {
  color?: string;
  size?: number;
  isActive?: boolean;
}

export function PulseDot({
  color = "#10b981",
  size = 8,
  isActive = true,
}: PulseDotProps) {
  return (
    <span className="relative inline-flex" style={{ width: size * 3, height: size * 3 }}>
      {isActive && (
        <motion.span
          className="absolute inline-flex h-full w-full rounded-full opacity-75"
          style={{ backgroundColor: color }}
          animate={{ scale: [1, 1.8, 1], opacity: [0.75, 0, 0.75] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <span
        className="relative inline-flex rounded-full"
        style={{
          backgroundColor: color,
          width: size,
          height: size,
          margin: "auto",
        }}
      />
    </span>
  );
}
