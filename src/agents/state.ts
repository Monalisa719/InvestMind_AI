// ============================================================================
// InvestMind AI — LangGraph State Definition
// ============================================================================

import { Annotation } from "@langchain/langgraph";
import {
  AgentStatus,
  type CompanyData,
  type FinancialData,
  type NewsData,
  type CompetitorData,
  type RiskData,
  type InvestmentCommitteeData,
} from "@/types";

// ---------------------------------------------------------------------------
// LangGraph State Annotation
// ---------------------------------------------------------------------------

export const InvestmentStateAnnotation = Annotation.Root({
  // Input
  query: Annotation<string>({ reducer: (_, b) => b, default: () => "" }),
  ticker: Annotation<string>({ reducer: (_, b) => b, default: () => "" }),
  companyName: Annotation<string>({ reducer: (_, b) => b, default: () => "" }),

  // Agent outputs
  companyData: Annotation<CompanyData | null>({
    reducer: (_, b) => b,
    default: () => null,
  }),
  financialData: Annotation<FinancialData | null>({
    reducer: (_, b) => b,
    default: () => null,
  }),
  newsData: Annotation<NewsData | null>({
    reducer: (_, b) => b,
    default: () => null,
  }),
  competitorData: Annotation<CompetitorData | null>({
    reducer: (_, b) => b,
    default: () => null,
  }),
  riskData: Annotation<RiskData | null>({
    reducer: (_, b) => b,
    default: () => null,
  }),
  committeeData: Annotation<InvestmentCommitteeData | null>({
    reducer: (_, b) => b,
    default: () => null,
  }),

  // Metadata
  agentStatuses: Annotation<Record<string, AgentStatus>>({
    reducer: (a, b) => ({ ...a, ...b }),
    default: () => ({}),
  }),
  errors: Annotation<Record<string, string>>({
    reducer: (a, b) => ({ ...a, ...b }),
    default: () => ({}),
  }),
  startedAt: Annotation<string>({
    reducer: (_, b) => b,
    default: () => new Date().toISOString(),
  }),
  completedAt: Annotation<string | null>({
    reducer: (_, b) => b,
    default: () => null,
  }),
});

export type InvestmentStateType = typeof InvestmentStateAnnotation.State;
