// ============================================================================
// InvestMind AI — Competitor Analysis Agent
// ============================================================================

import { AgentStatus, type CompetitorData } from "@/types";
import { AGENT_NAMES } from "@/lib/constants";
import { invokeAgentJSON } from "@/services/gemini/client";
import * as finnhub from "@/services/financial/finnhub";
import type { InvestmentStateType } from "../state";

// ---------------------------------------------------------------------------
// System Prompt
// ---------------------------------------------------------------------------

const SYSTEM_PROMPT = `You are a competitive intelligence analyst specializing in equity research. Analyze a company's competitive landscape.

You MUST respond with a JSON object matching this exact structure:
{
  "competitors": [
    {
      "name": "string",
      "ticker": "string",
      "marketCap": "string - e.g. '$1.2T'",
      "revenue": "string - e.g. '$85.5B'",
      "revenueGrowth": 0,
      "marketShare": 0,
      "strengths": ["array of strengths"],
      "weaknesses": ["array of weaknesses"]
    }
  ],
  "industryPosition": "string - description of target company's position",
  "competitiveAdvantages": ["array of competitive advantages"],
  "competitiveDisadvantages": ["array of competitive disadvantages"],
  "marketShareComparison": [
    {"year": "CompanyName", "value": 25, "label": "25%"}
  ],
  "revenueComparison": [
    {"year": "CompanyName", "value": 274500000000, "label": "$274.5B"}
  ],
  "score": 0
}

For "competitors": List 3-5 top competitors with details.
For "marketShareComparison": Include target company + competitors.
For "revenueComparison": Include target company + competitors.

For "score": Rate competitive advantage from 0-100:
- Market leadership strength (25 pts)
- Barriers to entry/moat (25 pts)
- Growth vs. competitors (25 pts)
- Unique differentiators (25 pts)

Use accurate market data and industry knowledge.`;

// ---------------------------------------------------------------------------
// Competitor Analysis Node
// ---------------------------------------------------------------------------

export async function competitorAnalysisAgent(
  state: InvestmentStateType
): Promise<Partial<InvestmentStateType>> {
  console.log(`[Competitor Agent] Analyzing competitors for: ${state.ticker}`);

  try {
    // Get peer companies from Finnhub
    const peers = await finnhub.getPeers(state.ticker);

    // Fetch profiles for top peers
    const peerProfiles: Array<{
      symbol: string;
      name: string;
      industry: string;
      marketCap: number;
    }> = [];

    if (peers && peers.length > 0) {
      const topPeers = peers.filter((p) => p !== state.ticker).slice(0, 5);
      const profilePromises = topPeers.map(async (symbol) => {
        try {
          const profile = await finnhub.getCompanyProfile(symbol);
          if (profile) {
            return {
              symbol,
              name: profile.name,
              industry: profile.finnhubIndustry,
              marketCap: profile.marketCapitalization,
            };
          }
        } catch {
          // Skip failed lookups
        }
        return null;
      });

      const results = await Promise.all(profilePromises);
      peerProfiles.push(
        ...results.filter(
          (r): r is NonNullable<typeof r> => r !== null
        )
      );
    }

    const userMessage = `Analyze the competitive landscape for ${state.companyName} (${state.ticker}).

Peer companies from Finnhub:
${JSON.stringify(peerProfiles, null, 2)}

${peers ? `Raw peer tickers: ${peers.join(", ")}` : "No peer data available from API."}

Provide a comprehensive competitive analysis including market share estimates, revenue comparisons, and competitive positioning. Use your knowledge to supplement API data.`;

    const competitorData = await invokeAgentJSON<CompetitorData>(
      SYSTEM_PROMPT,
      userMessage
    );

    return {
      competitorData,
      agentStatuses: {
        [AGENT_NAMES.COMPETITOR]: AgentStatus.COMPLETED,
      },
    };
  } catch (error) {
    console.error("[Competitor Agent] Error:", error);
    return {
      agentStatuses: {
        [AGENT_NAMES.COMPETITOR]: AgentStatus.ERROR,
      },
      errors: {
        [AGENT_NAMES.COMPETITOR]:
          error instanceof Error ? error.message : "Unknown error",
      },
    };
  }
}
