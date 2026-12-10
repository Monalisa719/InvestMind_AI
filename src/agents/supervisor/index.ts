// ============================================================================
// InvestMind AI — Supervisor Agent
// ============================================================================

import { AgentStatus } from "@/types";
import { AGENT_NAMES } from "@/lib/constants";
import type { InvestmentStateType } from "../state";
import * as finnhub from "@/services/financial/finnhub";

// ---------------------------------------------------------------------------
// Supervisor Init Node
// ---------------------------------------------------------------------------

export async function supervisorInit(
  state: InvestmentStateType
): Promise<Partial<InvestmentStateType>> {
  console.log(`[Supervisor] Initializing analysis for: "${state.query}"`);

  const query = state.query.trim();
  if (!query) {
    throw new Error("No company name provided");
  }

  // Attempt to resolve ticker via Finnhub search
  let ticker = query.toUpperCase();
  let companyName = query;

  try {
    const searchResult = await finnhub.searchSymbol(query);
    if (searchResult && searchResult.result.length > 0) {
      // Find the best match (prefer US stocks)
      const usMatch = searchResult.result.find(
        (r) => r.type === "Common Stock" && !r.symbol.includes(".")
      );
      const bestMatch = usMatch || searchResult.result[0];
      ticker = bestMatch.symbol;
      companyName = bestMatch.description || query;
    }
  } catch (error) {
    console.warn("[Supervisor] Ticker resolution failed, using query as-is:", error);
  }

  // Initialize all agent statuses
  const agentStatuses: Record<string, AgentStatus> = {
    [AGENT_NAMES.COMPANY]: AgentStatus.PENDING,
    [AGENT_NAMES.FINANCIAL]: AgentStatus.PENDING,
    [AGENT_NAMES.NEWS]: AgentStatus.PENDING,
    [AGENT_NAMES.COMPETITOR]: AgentStatus.PENDING,
    [AGENT_NAMES.RISK]: AgentStatus.PENDING,
    [AGENT_NAMES.COMMITTEE]: AgentStatus.PENDING,
  };

  return {
    ticker,
    companyName,
    agentStatuses,
    startedAt: new Date().toISOString(),
  };
}

// ---------------------------------------------------------------------------
// Supervisor Aggregate Node
// ---------------------------------------------------------------------------

export async function supervisorAggregate(
  state: InvestmentStateType
): Promise<Partial<InvestmentStateType>> {
  console.log("[Supervisor] Aggregating all agent results...");

  // Log status summary
  const statuses = state.agentStatuses;
  const completed = Object.values(statuses).filter(
    (s) => s === AgentStatus.COMPLETED
  ).length;
  const total = Object.keys(statuses).length - 1; // Exclude committee
  console.log(`[Supervisor] ${completed}/${total} agents completed`);

  // Mark committee as running
  return {
    agentStatuses: {
      [AGENT_NAMES.COMMITTEE]: AgentStatus.RUNNING,
    },
  };
}
