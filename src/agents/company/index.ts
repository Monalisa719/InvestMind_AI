// ============================================================================
// InvestMind AI — Company Research Agent
// ============================================================================

import { AgentStatus, type CompanyData } from "@/types";
import { AGENT_NAMES, API_CONFIG } from "@/lib/constants";
import { invokeAgentJSON } from "@/services/gemini/client";
import * as alphaVantage from "@/services/financial/alpha-vantage";
import * as finnhub from "@/services/financial/finnhub";
import type { InvestmentStateType } from "../state";

// ---------------------------------------------------------------------------
// System Prompt
// ---------------------------------------------------------------------------

const SYSTEM_PROMPT = `You are an expert equity research analyst specializing in company fundamental analysis.
Given raw company data from financial APIs, produce a comprehensive company research report.

You MUST respond with a JSON object matching this exact structure:
{
  "name": "string - Full company name",
  "ticker": "string - Stock ticker symbol",
  "industry": "string - Industry classification",
  "sector": "string - Sector classification",
  "marketCap": "string - Human-readable market cap (e.g., '$2.87T')",
  "marketCapValue": 0,
  "founder": "string - Company founder(s)",
  "headquarters": "string - HQ location",
  "description": "string - 2-3 sentence company description",
  "businessModel": "string - Description of how the company makes money",
  "competitiveAdvantage": "string - Key competitive moat/advantage",
  "productsServices": ["array of main products/services"],
  "growthOpportunities": ["array of growth opportunities"],
  "employees": "string - Number of employees",
  "website": "string - Company website URL",
  "logoUrl": "",
  "exchange": "string - Stock exchange (e.g., NASDAQ, NYSE, NSE, BSE)",
  "score": 0
}

For the "score" field: Rate the company's overall quality from 0-100 based on:
- Market leadership and brand strength (20 pts)
- Business model durability (20 pts)  
- Competitive moat (20 pts)
- Growth potential (20 pts)
- Management and execution (20 pts)

Be factual and precise. Use real, accurate information about the company.`;

// ---------------------------------------------------------------------------
// Company Research Node
// ---------------------------------------------------------------------------

export async function companyResearchAgent(
  state: InvestmentStateType
): Promise<Partial<InvestmentStateType>> {
  console.log(`[Company Agent] Researching: ${state.companyName} (${state.ticker})`);

  try {
    // Fetch data from APIs in parallel
    const [overview, profile] = await Promise.all([
      alphaVantage.getCompanyOverview(state.ticker),
      finnhub.getCompanyProfile(state.ticker),
    ]);

    // Build context for LLM
    const apiData = {
      alphaVantage: overview
        ? {
            name: overview.Name,
            description: overview.Description,
            sector: overview.Sector,
            industry: overview.Industry,
            marketCap: overview.MarketCapitalization,
            employees: overview.FullTimeEmployees,
            address: overview.Address,
            eps: overview.EPS,
            peRatio: overview.PERatio,
            dividendYield: overview.DividendYield,
            profitMargin: overview.ProfitMargin,
            revenueGrowthYOY: overview.QuarterlyRevenueGrowthYOY,
          }
        : null,
      finnhub: profile
        ? {
            name: profile.name,
            country: profile.country,
            exchange: profile.exchange,
            industry: profile.finnhubIndustry,
            ipo: profile.ipo,
            logo: profile.logo,
            marketCap: profile.marketCapitalization,
            weburl: profile.weburl,
          }
        : null,
    };

    const userMessage = `Analyze this company: ${state.companyName} (ticker: ${state.ticker})

API data available:
${JSON.stringify(apiData, null, 2)}

If API data is limited, use your training knowledge about this company to fill in details. 
Always provide accurate, factual information.`;

    const companyData = await invokeAgentJSON<CompanyData>(SYSTEM_PROMPT, userMessage);

    // Override logo with Clearbit if available
    companyData.logoUrl =
      profile?.logo ||
      `${API_CONFIG.CLEARBIT_LOGO_BASE}/${companyData.website?.replace(/^https?:\/\//, "")}`;
    companyData.ticker = state.ticker;
    if (profile?.exchange) {
      companyData.exchange = profile.exchange;
    }

    return {
      companyData,
      agentStatuses: {
        [AGENT_NAMES.COMPANY]: AgentStatus.COMPLETED,
      },
    };
  } catch (error) {
    console.error("[Company Agent] Error:", error);
    return {
      agentStatuses: {
        [AGENT_NAMES.COMPANY]: AgentStatus.ERROR,
      },
      errors: {
        [AGENT_NAMES.COMPANY]:
          error instanceof Error ? error.message : "Unknown error",
      },
    };
  }
}
