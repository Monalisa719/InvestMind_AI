// ============================================================================
// InvestMind AI — Core Type Definitions
// ============================================================================

// ---------------------------------------------------------------------------
// Enums
// ---------------------------------------------------------------------------

export enum Recommendation {
  STRONG_INVEST = "STRONG_INVEST",
  INVEST = "INVEST",
  HOLD = "HOLD",
  PASS = "PASS",
}

export enum RiskLevel {
  LOW = "Low",
  MEDIUM = "Medium",
  HIGH = "High",
  VERY_HIGH = "Very High",
}

export enum SentimentType {
  POSITIVE = "Positive",
  NEUTRAL = "Neutral",
  NEGATIVE = "Negative",
}

export enum AgentStatus {
  PENDING = "pending",
  RUNNING = "running",
  COMPLETED = "complete",
  ERROR = "error",
}

// ---------------------------------------------------------------------------
// Company Data
// ---------------------------------------------------------------------------

export interface CompanyData {
  name: string;
  ticker: string;
  industry: string;
  sector: string;
  marketCap: string;
  marketCapValue: number;
  founder: string;
  headquarters: string;
  description: string;
  businessModel: string;
  competitiveAdvantage: string;
  productsServices: string[];
  growthOpportunities: string[];
  employees: string;
  website: string;
  logoUrl: string;
  exchange?: string;
  score: number; // 0–100
}

// ---------------------------------------------------------------------------
// Financial Data
// ---------------------------------------------------------------------------

export interface FinancialMetric {
  label: string;
  value: string;
  numericValue: number;
  trend: "up" | "down" | "neutral";
  description: string;
}

export interface FinancialData {
  revenueGrowth: number;
  profitGrowth: number;
  eps: number;
  peRatio: number;
  debtToEquity: number;
  freeCashFlow: string;
  roe: number;
  roa: number;
  operatingMargin: number;
  ebitda: string;
  metrics: FinancialMetric[];
  revenueHistory: ChartDataPoint[];
  profitHistory: ChartDataPoint[];
  historicalPrices: StockPricePoint[];
  currentPrice?: number;
  priceChange?: number;
  priceChangePct?: number;
  score: number; // 0–100
}

export interface ChartDataPoint {
  year: string;
  value: number;
  label?: string;
}

export interface StockPricePoint {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

// ---------------------------------------------------------------------------
// News / Sentiment Data
// ---------------------------------------------------------------------------

export interface NewsArticle {
  title: string;
  description: string;
  source: string;
  url: string;
  publishedAt: string;
  sentiment: SentimentType;
  sentimentScore: number; // -1 to 1
  impact: "high" | "medium" | "low";
}

export interface NewsData {
  articles: NewsArticle[];
  sentimentDistribution: {
    positive: number;
    neutral: number;
    negative: number;
  };
  overallSentiment: SentimentType;
  majorNews: string[];
  score: number; // 0–100
}

// ---------------------------------------------------------------------------
// Competitor Data
// ---------------------------------------------------------------------------

export interface Competitor {
  name: string;
  ticker: string;
  marketCap: string;
  revenue: string;
  revenueGrowth: number;
  marketShare: number;
  strengths: string[];
  weaknesses: string[];
}

export interface CompetitorData {
  competitors: Competitor[];
  industryPosition: string;
  competitiveAdvantages: string[];
  competitiveDisadvantages: string[];
  marketShareComparison: ChartDataPoint[];
  revenueComparison: ChartDataPoint[];
  score: number; // 0–100
}

// ---------------------------------------------------------------------------
// Risk Data
// ---------------------------------------------------------------------------

export interface RiskDimension {
  name: string;
  score: number; // 1–10, higher = riskier
  description: string;
  factors: string[];
}

export interface RiskData {
  marketRisk: RiskDimension;
  financialRisk: RiskDimension;
  industryRisk: RiskDimension;
  regulatoryRisk: RiskDimension;
  valuationRisk: RiskDimension;
  competitionRisk: RiskDimension;
  overallRiskLevel: RiskLevel;
  riskFactors: string[];
  mitigatingFactors: string[];
  score: number; // 0–100 (inverted: higher = LESS risky)
}

// ---------------------------------------------------------------------------
// Investment Committee
// ---------------------------------------------------------------------------

export interface CommitteePersona {
  name: string;
  title: string;
  philosophy: string;
  avatarEmoji: string;
  vote: Recommendation;
  confidence: number;
  reasoning: string;
  keyPoints: string[];
}

export interface InvestmentCommitteeData {
  personas: CommitteePersona[];
  investmentScore: number; // 0–100
  confidenceScore: number; // 0–100
  recommendation: Recommendation;
  riskLevel: RiskLevel;
  investmentThesis: string;
  bullCase: string[];
  bearCase: string[];
  swot: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  reasoning: string[];
  keyFactors: {
    positive: string[];
    negative: string[];
  };
}

// ---------------------------------------------------------------------------
// Full Investment State (LangGraph state)
// ---------------------------------------------------------------------------

export interface InvestmentState {
  // Input
  query: string;
  ticker: string;
  companyName: string;

  // Agent outputs
  companyData: CompanyData | null;
  financialData: FinancialData | null;
  newsData: NewsData | null;
  competitorData: CompetitorData | null;
  riskData: RiskData | null;
  committeeData: InvestmentCommitteeData | null;

  // Metadata
  agentStatuses: Record<string, AgentStatus>;
  errors: Record<string, string>;
  startedAt: string;
  completedAt: string | null;
}

// ---------------------------------------------------------------------------
// SSE Event Types
// ---------------------------------------------------------------------------

export type SSEEventType =
  | "agent_start"
  | "agent_progress"
  | "agent_complete"
  | "agent_error"
  | "report_ready"
  | "error";

export interface SSEEvent {
  type: SSEEventType;
  agent?: string;
  data?: unknown;
  message?: string;
  timestamp: string;
}

// ---------------------------------------------------------------------------
// API Types
// ---------------------------------------------------------------------------

export interface AnalyzeRequest {
  company: string;
}

export interface SearchResult {
  symbol: string;
  name: string;
  type: string;
  region: string;
}
