// ============================================================================
// InvestMind AI — Investment Committee Agent
// ============================================================================

import {
  AgentStatus,
  Recommendation,
  RiskLevel,
  type InvestmentCommitteeData,
} from "@/types";
import { AGENT_NAMES, COMMITTEE_PERSONAS } from "@/lib/constants";
import { invokeAgentJSON } from "@/services/gemini/client";
import type { InvestmentStateType } from "../state";

// ---------------------------------------------------------------------------
// System Prompt
// ---------------------------------------------------------------------------

const SYSTEM_PROMPT = `You are simulating an elite Investment Committee consisting of four legendary investors. Each persona must evaluate the investment independently based on their investment philosophy.

THE COMMITTEE MEMBERS:

1. **Warren Buffett** (Value Investor): Focus on intrinsic value, economic moats, long-term compounding. Buy wonderful companies at fair prices. Concerned with management quality, competitive advantages, and margin of safety.

2. **Peter Lynch** (Growth at Reasonable Price): Invest in what you know. Look for PEG ratios, understand the business, find "ten-baggers". Focus on earnings growth relative to price.

3. **Ray Dalio** (Macro Strategist): Consider macroeconomic environment, cycle positioning, risk parity. Diversification is key. Think about debt cycles and economic machine.

4. **Cathie Wood** (Disruptive Innovation): Focus on 5+ year disruption thesis. Exponential growth potential, total addressable market expansion, paradigm shifts. Higher risk tolerance.

You MUST respond with a JSON object matching this exact structure:
{
  "personas": [
    {
      "name": "Warren Buffett",
      "title": "Value Investor",
      "philosophy": "string - brief philosophy statement",
      "avatarEmoji": "🎩",
      "vote": "STRONG_INVEST|INVEST|HOLD|PASS",
      "confidence": 0,
      "reasoning": "string - 2-3 sentence reasoning in their voice/style",
      "keyPoints": ["array of 3-4 key evaluation points"]
    }
  ],
  "investmentScore": 0,
  "confidenceScore": 0,
  "recommendation": "STRONG_INVEST|INVEST|HOLD|PASS",
  "riskLevel": "Low|Medium|High|Very High",
  "investmentThesis": "string - 2-3 paragraph investment thesis",
  "bullCase": ["array of 4-5 bull case arguments"],
  "bearCase": ["array of 4-5 bear case arguments"],
  "swot": {
    "strengths": ["3-5 strengths"],
    "weaknesses": ["3-5 weaknesses"],
    "opportunities": ["3-5 opportunities"],
    "threats": ["3-5 threats"]
  },
  "reasoning": ["array of 5-7 key reasoning points for the final recommendation"],
  "keyFactors": {
    "positive": ["array of positive factors"],
    "negative": ["array of negative factors"]
  }
}

SCORING RULES:
- "investmentScore": 0-100, weighted average considering all agent scores and committee deliberation
- "confidenceScore": 0-100, how confident the committee is in the recommendation
- "recommendation": Based on investment score:
  - 80-100: "STRONG_INVEST"
  - 65-79: "INVEST"
  - 45-64: "HOLD"
  - 0-44: "PASS"

Each persona MUST have unique, authentic reasoning reflecting their real investment philosophy.
The overall recommendation should reflect a consensus view while noting any dissent.`;

// ---------------------------------------------------------------------------
// Investment Committee Node
// ---------------------------------------------------------------------------

export async function investmentCommitteeAgent(
  state: InvestmentStateType
): Promise<Partial<InvestmentStateType>> {
  console.log(`[Committee Agent] Convening investment committee for: ${state.companyName}`);

  try {
    // Compile all agent data for committee review
    const agentScores = {
      companyScore: state.companyData?.score ?? "N/A",
      financialScore: state.financialData?.score ?? "N/A",
      sentimentScore: state.newsData?.score ?? "N/A",
      competitiveScore: state.competitorData?.score ?? "N/A",
      riskScore: state.riskData?.score ?? "N/A",
    };

    const comprehensiveData = {
      company: state.companyData
        ? {
            name: state.companyData.name,
            industry: state.companyData.industry,
            sector: state.companyData.sector,
            marketCap: state.companyData.marketCap,
            businessModel: state.companyData.businessModel,
            competitiveAdvantage: state.companyData.competitiveAdvantage,
            growthOpportunities: state.companyData.growthOpportunities,
            score: state.companyData.score,
          }
        : null,
      financials: state.financialData
        ? {
            revenueGrowth: state.financialData.revenueGrowth,
            profitGrowth: state.financialData.profitGrowth,
            peRatio: state.financialData.peRatio,
            debtToEquity: state.financialData.debtToEquity,
            roe: state.financialData.roe,
            operatingMargin: state.financialData.operatingMargin,
            freeCashFlow: state.financialData.freeCashFlow,
            ebitda: state.financialData.ebitda,
            score: state.financialData.score,
          }
        : null,
      sentiment: state.newsData
        ? {
            overallSentiment: state.newsData.overallSentiment,
            distribution: state.newsData.sentimentDistribution,
            majorNews: state.newsData.majorNews,
            score: state.newsData.score,
          }
        : null,
      competitors: state.competitorData
        ? {
            industryPosition: state.competitorData.industryPosition,
            advantages: state.competitorData.competitiveAdvantages,
            disadvantages: state.competitorData.competitiveDisadvantages,
            topCompetitors: state.competitorData.competitors.map((c) => c.name),
            score: state.competitorData.score,
          }
        : null,
      risk: state.riskData
        ? {
            overallLevel: state.riskData.overallRiskLevel,
            riskFactors: state.riskData.riskFactors,
            mitigatingFactors: state.riskData.mitigatingFactors,
            dimensions: {
              market: state.riskData.marketRisk.score,
              financial: state.riskData.financialRisk.score,
              industry: state.riskData.industryRisk.score,
              regulatory: state.riskData.regulatoryRisk.score,
              valuation: state.riskData.valuationRisk.score,
              competition: state.riskData.competitionRisk.score,
            },
            score: state.riskData.score,
          }
        : null,
    };

    const userMessage = `The Investment Committee is convening to evaluate ${state.companyName} (${state.ticker}).

AGENT SCORES SUMMARY:
${JSON.stringify(agentScores, null, 2)}

COMPREHENSIVE ANALYSIS DATA:
${JSON.stringify(comprehensiveData, null, 2)}

Committee personas: ${COMMITTEE_PERSONAS.map((p) => p.name).join(", ")}

Each committee member must evaluate this investment from their unique perspective and provide their individual vote.
Then synthesize all views into a final committee recommendation with investment thesis, bull/bear cases, and SWOT analysis.`;

    const committeeData = await invokeAgentJSON<InvestmentCommitteeData>(
      SYSTEM_PROMPT,
      userMessage
    );

    // Validate recommendation enum
    const validRecs = Object.values(Recommendation);
    if (!validRecs.includes(committeeData.recommendation as Recommendation)) {
      // Map based on score
      if (committeeData.investmentScore >= 80) {
        committeeData.recommendation = Recommendation.STRONG_INVEST;
      } else if (committeeData.investmentScore >= 65) {
        committeeData.recommendation = Recommendation.INVEST;
      } else if (committeeData.investmentScore >= 45) {
        committeeData.recommendation = Recommendation.HOLD;
      } else {
        committeeData.recommendation = Recommendation.PASS;
      }
    }

    // Validate risk level
    const validLevels = Object.values(RiskLevel);
    if (!validLevels.includes(committeeData.riskLevel as RiskLevel)) {
      committeeData.riskLevel =
        state.riskData?.overallRiskLevel || RiskLevel.MEDIUM;
    }

    // Ensure personas have correct emojis
    const emojiMap: Record<string, string> = {
      "Warren Buffett": "🎩",
      "Peter Lynch": "📊",
      "Ray Dalio": "🌍",
      "Cathie Wood": "🚀",
    };
    committeeData.personas.forEach((p) => {
      if (emojiMap[p.name]) p.avatarEmoji = emojiMap[p.name];
    });

    return {
      committeeData,
      agentStatuses: {
        [AGENT_NAMES.COMMITTEE]: AgentStatus.COMPLETED,
      },
      completedAt: new Date().toISOString(),
    };
  } catch (error) {
    console.error("[Committee Agent] Error:", error);
    return {
      agentStatuses: {
        [AGENT_NAMES.COMMITTEE]: AgentStatus.ERROR,
      },
      errors: {
        [AGENT_NAMES.COMMITTEE]:
          error instanceof Error ? error.message : "Unknown error",
      },
      completedAt: new Date().toISOString(),
    };
  }
}
