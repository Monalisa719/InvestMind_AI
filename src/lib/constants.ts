// ============================================================================
// InvestMind AI — Application Constants
// ============================================================================

import { Recommendation, RiskLevel } from "@/types";

// ---------------------------------------------------------------------------
// Agent Definitions
// ---------------------------------------------------------------------------

export const AGENT_NAMES = {
  SUPERVISOR: "supervisor",
  COMPANY: "company",
  FINANCIAL: "financial",
  NEWS: "news",
  COMPETITOR: "competitor",
  RISK: "risk",
  COMMITTEE: "committee",
} as const;

export const AGENT_DISPLAY_INFO: Record<
  string,
  { label: string; description: string; icon: string; color: string }
> = {
  [AGENT_NAMES.COMPANY]: {
    label: "Company Research",
    description: "Researching company fundamentals...",
    icon: "Building2",
    color: "#6366f1",
  },
  [AGENT_NAMES.FINANCIAL]: {
    label: "Financial Analysis",
    description: "Analyzing financial metrics...",
    icon: "TrendingUp",
    color: "#10b981",
  },
  [AGENT_NAMES.NEWS]: {
    label: "News & Sentiment",
    description: "Reading latest news...",
    icon: "Newspaper",
    color: "#f59e0b",
  },
  [AGENT_NAMES.COMPETITOR]: {
    label: "Competitor Analysis",
    description: "Analyzing competitors...",
    icon: "Users",
    color: "#8b5cf6",
  },
  [AGENT_NAMES.RISK]: {
    label: "Risk Assessment",
    description: "Calculating risk factors...",
    icon: "ShieldAlert",
    color: "#ef4444",
  },
  [AGENT_NAMES.COMMITTEE]: {
    label: "Investment Committee",
    description: "Generating investment decision...",
    icon: "Award",
    color: "#06b6d4",
  },
};

// ---------------------------------------------------------------------------
// Recommendation Colors & Labels
// ---------------------------------------------------------------------------

export const RECOMMENDATION_CONFIG: Record<
  Recommendation,
  { label: string; color: string; bgGradient: string; textColor: string }
> = {
  [Recommendation.STRONG_INVEST]: {
    label: "STRONG INVEST",
    color: "#10b981",
    bgGradient: "from-emerald-500 to-green-600",
    textColor: "text-emerald-400",
  },
  [Recommendation.INVEST]: {
    label: "INVEST",
    color: "#22c55e",
    bgGradient: "from-green-500 to-emerald-600",
    textColor: "text-green-400",
  },
  [Recommendation.HOLD]: {
    label: "HOLD",
    color: "#f59e0b",
    bgGradient: "from-amber-500 to-yellow-600",
    textColor: "text-amber-400",
  },
  [Recommendation.PASS]: {
    label: "PASS",
    color: "#ef4444",
    bgGradient: "from-red-500 to-rose-600",
    textColor: "text-red-400",
  },
};

// ---------------------------------------------------------------------------
// Risk Level Colors
// ---------------------------------------------------------------------------

export const RISK_LEVEL_CONFIG: Record<
  RiskLevel,
  { color: string; bgColor: string }
> = {
  [RiskLevel.LOW]: { color: "#10b981", bgColor: "bg-emerald-500/20" },
  [RiskLevel.MEDIUM]: { color: "#f59e0b", bgColor: "bg-amber-500/20" },
  [RiskLevel.HIGH]: { color: "#ef4444", bgColor: "bg-red-500/20" },
  [RiskLevel.VERY_HIGH]: { color: "#dc2626", bgColor: "bg-red-600/20" },
};

// ---------------------------------------------------------------------------
// Committee Personas
// ---------------------------------------------------------------------------

export const COMMITTEE_PERSONAS = [
  {
    name: "Warren Buffett",
    title: "Value Investor",
    philosophy:
      "Focus on intrinsic value, economic moats, and long-term compounding. Buy wonderful companies at fair prices.",
    avatarEmoji: "🎩",
  },
  {
    name: "Peter Lynch",
    title: "Growth at Reasonable Price",
    philosophy:
      "Invest in what you know. Look for companies with strong earnings growth trading at reasonable valuations.",
    avatarEmoji: "📊",
  },
  {
    name: "Ray Dalio",
    title: "Macro Strategist",
    philosophy:
      "Understand the macro environment, manage risk through diversification, and focus on economic cycles.",
    avatarEmoji: "🌍",
  },
  {
    name: "Cathie Wood",
    title: "Disruptive Innovation",
    philosophy:
      "Invest in disruptive innovation with a 5+ year time horizon. Focus on exponential growth potential.",
    avatarEmoji: "🚀",
  },
];

// ---------------------------------------------------------------------------
// Chart Colors
// ---------------------------------------------------------------------------

export const CHART_COLORS = {
  primary: "#6366f1",
  secondary: "#8b5cf6",
  success: "#10b981",
  warning: "#f59e0b",
  danger: "#ef4444",
  info: "#06b6d4",
  positive: "#22c55e",
  neutral: "#94a3b8",
  negative: "#ef4444",
  gradient: {
    start: "#6366f1",
    end: "#8b5cf6",
  },
};

// ---------------------------------------------------------------------------
// Score Thresholds
// ---------------------------------------------------------------------------

export const SCORE_THRESHOLDS = {
  EXCELLENT: 80,
  GOOD: 65,
  FAIR: 50,
  POOR: 35,
};

export function getScoreColor(score: number): string {
  if (score >= SCORE_THRESHOLDS.EXCELLENT) return "#10b981";
  if (score >= SCORE_THRESHOLDS.GOOD) return "#22c55e";
  if (score >= SCORE_THRESHOLDS.FAIR) return "#f59e0b";
  if (score >= SCORE_THRESHOLDS.POOR) return "#f97316";
  return "#ef4444";
}

export function getScoreLabel(score: number): string {
  if (score >= SCORE_THRESHOLDS.EXCELLENT) return "Excellent";
  if (score >= SCORE_THRESHOLDS.GOOD) return "Good";
  if (score >= SCORE_THRESHOLDS.FAIR) return "Fair";
  if (score >= SCORE_THRESHOLDS.POOR) return "Poor";
  return "Weak";
}

// ---------------------------------------------------------------------------
// API Configuration
// ---------------------------------------------------------------------------

export const API_CONFIG = {
  ALPHA_VANTAGE_BASE: "https://www.alphavantage.co/query",
  FINNHUB_BASE: "https://finnhub.io/api/v1",
  NEWSAPI_BASE: "https://newsapi.org/v2",
  CLEARBIT_LOGO_BASE: "https://logo.clearbit.com",
  CACHE_TTL_MS: 60 * 60 * 1000, // 1 hour
  NEWS_CACHE_TTL_MS: 15 * 60 * 1000, // 15 minutes
};
