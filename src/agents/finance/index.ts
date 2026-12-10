// ============================================================================
// InvestMind AI — Financial Analyst Agent
// ============================================================================

import { AgentStatus, type FinancialData } from "@/types";
import { AGENT_NAMES } from "@/lib/constants";
import { invokeAgentJSON } from "@/services/gemini/client";
import * as alphaVantage from "@/services/financial/alpha-vantage";
import * as finnhub from "@/services/financial/finnhub";
import type { InvestmentStateType } from "../state";

// ---------------------------------------------------------------------------
// System Prompt
// ---------------------------------------------------------------------------

const SYSTEM_PROMPT = `You are a senior quantitative financial analyst. Analyze company financials and produce a comprehensive financial assessment.

You MUST respond with a JSON object matching this exact structure:
{
  "revenueGrowth": 0,
  "profitGrowth": 0,
  "eps": 0,
  "peRatio": 0,
  "debtToEquity": 0,
  "freeCashFlow": "string - e.g. '$26.4B'",
  "roe": 0,
  "roa": 0,
  "operatingMargin": 0,
  "ebitda": "string - e.g. '$129.2B'",
  "metrics": [
    {
      "label": "string - metric name",
      "value": "string - formatted value",
      "numericValue": 0,
      "trend": "up|down|neutral",
      "description": "string - brief explanation of what this metric means"
    }
  ],
  "revenueHistory": [
    {"year": "2020", "value": 274500000000, "label": "$274.5B"}
  ],
  "profitHistory": [
    {"year": "2020", "value": 57411000000, "label": "$57.4B"}
  ],
  "historicalPrices": [],
  "score": 0
}

For "metrics", include at least 8 key financial metrics: Revenue, EPS, P/E Ratio, Debt/Equity, ROE, ROA, Operating Margin, Free Cash Flow.

For "revenueHistory" and "profitHistory", provide at least 4-5 years of data.

For "score": Rate financial health from 0-100 based on:
- Revenue growth trajectory (20 pts)
- Profitability and margins (20 pts)
- Balance sheet strength (20 pts)
- Cash flow generation (20 pts)
- Valuation reasonableness (20 pts)

Use the provided API data. If data is limited, use your knowledge to provide reasonable estimates.`;

// ---------------------------------------------------------------------------
// Financial Analyst Node
// ---------------------------------------------------------------------------

export async function financialAnalystAgent(
  state: InvestmentStateType
): Promise<Partial<InvestmentStateType>> {
  console.log(`[Finance Agent] Analyzing financials for: ${state.ticker}`);

  // Fetch all API data first — these should never be lost even if LLM fails
  let overview: Awaited<ReturnType<typeof alphaVantage.getCompanyOverview>> = null;
  let income: Awaited<ReturnType<typeof alphaVantage.getIncomeStatement>> = null;
  let balance: Awaited<ReturnType<typeof alphaVantage.getBalanceSheet>> = null;
  let cashFlow: Awaited<ReturnType<typeof alphaVantage.getCashFlow>> = null;
  let metrics: Awaited<ReturnType<typeof finnhub.getBasicFinancials>> = null;
  let timeSeries: Awaited<ReturnType<typeof alphaVantage.getTimeSeriesDaily>> = null;
  let quote: { c: number; d: number; dp: number; h: number; l: number; o: number; pc: number; t: number } | null = null;

  try {
    [overview, income, balance, cashFlow, metrics, timeSeries, quote] =
      await Promise.all([
        alphaVantage.getCompanyOverview(state.ticker),
        alphaVantage.getIncomeStatement(state.ticker),
        alphaVantage.getBalanceSheet(state.ticker),
        alphaVantage.getCashFlow(state.ticker),
        finnhub.getBasicFinancials(state.ticker),
        alphaVantage.getTimeSeriesDaily(state.ticker),
        (async () => {
          const q = await finnhub.getQuote(state.ticker);
          if (q && q.c !== 0) return q;
          // Fallback to Yahoo Finance for non-US stocks
          try {
            const yfRes = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(state.ticker)}?interval=1d&range=1d`);
            if (yfRes.ok) {
              const yfData = await yfRes.json();
              const result = yfData?.chart?.result?.[0];
              if (result?.meta && result.meta.regularMarketPrice) {
                console.log(`[Finance Agent] Yahoo Finance quote: ${result.meta.regularMarketPrice}`);
                return {
                  c: result.meta.regularMarketPrice,
                  d: result.meta.regularMarketPrice - (result.meta.chartPreviousClose || 0),
                  dp: result.meta.chartPreviousClose
                    ? ((result.meta.regularMarketPrice - result.meta.chartPreviousClose) / result.meta.chartPreviousClose) * 100
                    : 0,
                  h: result.meta.regularMarketDayHigh || 0,
                  l: result.meta.regularMarketDayLow || 0,
                  o: result.meta.chartPreviousClose || 0,
                  pc: result.meta.chartPreviousClose || 0,
                  t: result.meta.regularMarketTime || 0,
                };
              }
            }
          } catch (e) {
            console.warn("[Finance Agent] Yahoo Finance fallback failed:", e);
          }
          return q;
        })(),
      ]);
  } catch (fetchError) {
    console.warn("[Finance Agent] API data fetch partially failed:", fetchError);
  }

  // Build partial financial data from API sources (always available)
  const partialData: Partial<FinancialData> = {};

  // Parse historical stock prices from time series
  if (timeSeries?.["Time Series (Daily)"]) {
    const entries = Object.entries(timeSeries["Time Series (Daily)"]).slice(0, 90);
    partialData.historicalPrices = entries
      .map(([date, values]) => ({
        date,
        open: parseFloat(values["1. open"]),
        high: parseFloat(values["2. high"]),
        low: parseFloat(values["3. low"]),
        close: parseFloat(values["4. close"]),
        volume: parseInt(values["5. volume"]),
      }))
      .reverse();
  }

  if (quote && quote.c !== 0) {
    partialData.currentPrice = quote.c;
    partialData.priceChange = quote.d;
    partialData.priceChangePct = quote.dp;
  }

  // Now attempt LLM analysis
  try {
    const apiData = {
      overview: overview
        ? {
            eps: overview.EPS,
            peRatio: overview.PERatio,
            profitMargin: overview.ProfitMargin,
            operatingMargin: overview.OperatingMarginTTM,
            roe: overview.ReturnOnEquityTTM,
            roa: overview.ReturnOnAssetsTTM,
            revenueGrowthYOY: overview.QuarterlyRevenueGrowthYOY,
            earningsGrowthYOY: overview.QuarterlyEarningsGrowthYOY,
            ebitda: overview.EBITDA,
            revenueTTM: overview.RevenueTTM,
            grossProfitTTM: overview.GrossProfitTTM,
            dividendYield: overview.DividendYield,
            beta: overview.Beta,
            week52High: overview["52WeekHigh"],
            week52Low: overview["52WeekLow"],
            marketCap: overview.MarketCapitalization,
          }
        : null,
      incomeStatement: income?.annualReports?.slice(0, 5) || null,
      balanceSheet: balance?.annualReports?.slice(0, 5) || null,
      cashFlow: cashFlow?.annualReports?.slice(0, 5) || null,
      finnhubMetrics: metrics?.metric || null,
    };

    const userMessage = `Analyze the financials for ${state.companyName} (${state.ticker}).

Financial API data:
${JSON.stringify(apiData, null, 2)}

Provide comprehensive financial analysis with historical data. Use the actual API data where available, and supplement with your knowledge where data is missing.`;

    const financialData = await invokeAgentJSON<FinancialData>(
      SYSTEM_PROMPT,
      userMessage
    );

    // Merge API-sourced data on top of LLM analysis
    if (partialData.historicalPrices) {
      financialData.historicalPrices = partialData.historicalPrices;
    }
    if (partialData.currentPrice !== undefined) {
      financialData.currentPrice = partialData.currentPrice;
      financialData.priceChange = partialData.priceChange;
      financialData.priceChangePct = partialData.priceChangePct;
    }

    return {
      financialData,
      agentStatuses: {
        [AGENT_NAMES.FINANCIAL]: AgentStatus.COMPLETED,
      },
    };
  } catch (error) {
    console.error("[Finance Agent] LLM analysis failed:", error);

    // Even if the LLM fails, return whatever API data we have
    // so the dashboard can still show the price and charts
    const fallbackData: FinancialData = {
      revenueGrowth: 0,
      profitGrowth: 0,
      eps: 0,
      peRatio: 0,
      debtToEquity: 0,
      freeCashFlow: "N/A",
      roe: 0,
      roa: 0,
      operatingMargin: 0,
      ebitda: "N/A",
      metrics: [],
      revenueHistory: [],
      profitHistory: [],
      historicalPrices: partialData.historicalPrices || [],
      currentPrice: partialData.currentPrice,
      priceChange: partialData.priceChange,
      priceChangePct: partialData.priceChangePct,
      score: 0,
    };

    return {
      financialData: fallbackData,
      agentStatuses: {
        [AGENT_NAMES.FINANCIAL]: AgentStatus.COMPLETED,
      },
    };
  }
}
