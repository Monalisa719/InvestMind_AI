// ============================================================================
// InvestMind AI — Company Header
// ============================================================================

"use client";

import { motion } from "framer-motion";
import { Building2, Globe, MapPin, Users as UsersIcon, ExternalLink } from "lucide-react";
import { ScoreGauge } from "@/components/charts/score-gauge";
import type { CompanyData } from "@/types";
import { FadeIn } from "@/components/animations/fade-in";

interface CompanyHeaderProps {
  data: CompanyData;
}

export function CompanyHeader({ data }: CompanyHeaderProps) {
  return (
    <FadeIn>
      <div className="glass-card rounded-2xl p-6 lg:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          {/* Left: Company Info */}
          <div className="flex items-start gap-5">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 dark:bg-white/10 overflow-hidden flex-shrink-0"
            >
              {data.logoUrl ? (
                <img
                  src={data.logoUrl}
                  alt={data.name}
                  className="h-12 w-12 object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                    (e.target as HTMLImageElement).parentElement!.innerHTML =
                      '<div class="text-2xl font-bold text-indigo-600 dark:text-indigo-400">' +
                      data.name.charAt(0) +
                      "</div>";
                  }}
                />
              ) : (
                <Building2 className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
              )}
            </motion.div>

            {/* Details */}
            <div className="min-w-0">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white lg:text-3xl">
                  {data.name}
                </h1>
                <span className="rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 px-3 py-1 text-sm font-mono font-semibold dark:text-indigo-300">
                  {data.ticker}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 line-clamp-2 max-w-2xl">
                {data.description}
              </p>
              {/* Tags */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Tag icon={<Building2 className="h-3 w-3" />} text={data.industry} />
                <Tag icon={<Globe className="h-3 w-3" />} text={data.sector} />
                <Tag icon={<MapPin className="h-3 w-3" />} text={data.headquarters} />
                {data.employees && (
                  <Tag icon={<UsersIcon className="h-3 w-3" />} text={`${data.employees} employees`} />
                )}
                {data.marketCap && (
                  <Tag
                    text={`Market Cap: ${data.marketCap}`}
                    variant="primary"
                  />
                )}
              </div>
              {data.website && (
                <a
                  href={data.website.startsWith("http") ? data.website : `https://${data.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                >
                  {data.website} <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>

          {/* Right: Score Gauge */}
          <div className="flex-shrink-0">
            <ScoreGauge score={data.score} label="Company Score" size="md" />
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

// ---------------------------------------------------------------------------
// Tag Component
// ---------------------------------------------------------------------------

function Tag({
  text,
  icon,
  variant = "default",
}: {
  text: string;
  icon?: React.ReactNode;
  variant?: "default" | "primary";
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ${
        variant === "primary"
          ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
          : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
      }`}
    >
      {icon}
      {text}
    </span>
  );
}
