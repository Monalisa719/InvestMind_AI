// ============================================================================
// InvestMind AI — Risk Assessment Agent
// ============================================================================

import { AgentStatus, RiskLevel, type RiskData } from "@/types";
import { AGENT_NAMES } from "@/lib/constants";
import { invokeAgentJSON } from "@/services/gemini/client";
import type { InvestmentStateType } from "../state";

// ---------------------------------------------------------------------------
// System Prompt
// ---------------------------------------------------------------------------

const SYSTEM_PROMPT = `You are a senior risk analyst specializing in equity investments. Assess all dimensions of investment risk.

You MUST respond with a JSON object matching this exact structure:
{
  "marketRisk": {
    "name": "Market Risk",
    "score": 0,
    "description": "string - assessment of market-level risks",
    "factors": ["specific market risk factors"]
  },
  "financialRisk": {
    "name": "Financial Risk",
    "score": 0,
    "description": "string",
    "factors": ["specific financial risk factors"]
  },
  "industryRisk": {
    "name": "Industry Risk",
    "score": 0,
    "description": "string",
    "factors": ["specific industry risk factors"]
  },
  "regulatoryRisk": {
    "name": "Regulatory Risk",
    "score": 0,
    "description": "string",
    "factors": ["specific regulatory risk factors"]
  },
  "valuationRisk": {
    "name": "Valuation Risk",
    "score": 0,
    "description": "string",
    "factors": ["specific valuation risk factors"]
  },
  "competitionRisk": {
    "name": "Competition Risk",
    "score": 0,
    "description": "string",
    "factors": ["specific competition risk factors"]
  },
  "overallRiskLevel": "Low|Medium|High|Very High",
  "riskFactors": ["top risk factors overall"],
  "mitigatingFactors": ["factors that reduce risk"],
  "score": 0
}

For each risk dimension score: 1 (minimal risk) to 10 (extreme risk).

For "overallRiskLevel": Based on average of dimension scores:
- 1-3: "Low"
- 4-5: "Medium"  
- 6-7: "High"
- 8-10: "Very High"

For "score": Overall risk score 0-100 (INVERTED: higher = LESS risky, i.e., more favorable):
- 80-100: Very low risk (excellent risk profile)
- 60-79: Low-moderate risk
- 40-59: Moderate risk
- 20-39: High risk
- 0-19: Very high risk

Provide thorough, specific risk analysis based on the company's actual situation.`;

// ---------------------------------------------------------------------------
// Risk Assessment Node
// ---------------------------------------------------------------------------

export async function riskAssessmentAgent(
  state: InvestmentStateType
): Promise<Partial<InvestmentStateType>> {
  console.log(`[Risk Agent] Assessing risk for: ${state.companyName}`);

  try {
    // Aggregate available data for context
    const contextData = {
      company: state.companyData
        ? {
            name: state.companyData.name,
            industry: state.companyData.industry,
            sector: state.companyData.sector,
            marketCap: state.companyData.marketCap,
            businessModel: state.companyData.businessModel,
            competitiveAdvantage: state.companyData.competitiveAdvantage,
          }
        : null,
      financials: state.financialData
        ? {
            peRatio: state.financialData.peRatio,
            debtToEquity: state.financialData.debtToEquity,
            revenueGrowth: state.financialData.revenueGrowth,
            operatingMargin: state.financialData.operatingMargin,
            freeCashFlow: state.financialData.freeCashFlow,
            roe: state.financialData.roe,
          }
        : null,
      sentiment: state.newsData
        ? {
            overallSentiment: state.newsData.overallSentiment,
            sentimentDistribution: state.newsData.sentimentDistribution,
            majorNews: state.newsData.majorNews,
          }
        : null,
      competitors: state.competitorData
        ? {
            industryPosition: state.competitorData.industryPosition,
            competitiveAdvantages: state.competitorData.competitiveAdvantages,
            competitorCount: state.competitorData.competitors.length,
          }
        : null,
    };

    const userMessage = `Assess investment risk for ${state.companyName} (${state.ticker}).

Available analysis data from other agents:
${JSON.stringify(contextData, null, 2)}

Provide a comprehensive risk assessment covering all six risk dimensions. Consider current market conditions, industry trends, and company-specific factors.`;

    const riskData = await invokeAgentJSON<RiskData>(SYSTEM_PROMPT, userMessage);

    // Validate and normalize risk level
    const validLevels = Object.values(RiskLevel);
    if (!validLevels.includes(riskData.overallRiskLevel as RiskLevel)) {
      const avgScore =
        (riskData.marketRisk.score +
          riskData.financialRisk.score +
          riskData.industryRisk.score +
          riskData.regulatoryRisk.score +
          riskData.valuationRisk.score +
          riskData.competitionRisk.score) /
        6;

      if (avgScore <= 3) riskData.overallRiskLevel = RiskLevel.LOW;
      else if (avgScore <= 5) riskData.overallRiskLevel = RiskLevel.MEDIUM;
      else if (avgScore <= 7) riskData.overallRiskLevel = RiskLevel.HIGH;
      else riskData.overallRiskLevel = RiskLevel.VERY_HIGH;
    }

    return {
      riskData,
      agentStatuses: {
        [AGENT_NAMES.RISK]: AgentStatus.COMPLETED,
      },
    };
  } catch (error) {
    console.error("[Risk Agent] Error:", error);
    return {
      agentStatuses: {
        [AGENT_NAMES.RISK]: AgentStatus.ERROR,
      },
      errors: {
        [AGENT_NAMES.RISK]:
          error instanceof Error ? error.message : "Unknown error",
      },
    };
  }
}
