// ============================================================================
// InvestMind AI — Alpha Vantage API Service
// ============================================================================

import { API_CONFIG } from "@/lib/constants";
import { apiCache } from "./cache";

const API_KEY = process.env.ALPHA_VANTAGE_API_KEY || "";
const BASE_URL = API_CONFIG.ALPHA_VANTAGE_BASE;
const CACHE_TTL = API_CONFIG.CACHE_TTL_MS;

// ---------------------------------------------------------------------------
// Generic Fetch
// ---------------------------------------------------------------------------

async function fetchAlphaVantage(params: Record<string, string>): Promise<unknown> {
  const cacheKey = `av:${JSON.stringify(params)}`;
  const cached = apiCache.get(cacheKey);
  if (cached) return cached;

  const searchParams = new URLSearchParams({ ...params, apikey: API_KEY });
  const url = `${BASE_URL}?${searchParams.toString()}`;

  try {
    const response = await fetch(url, { next: { revalidate: 3600 } });
    if (!response.ok) {
      throw new Error(`Alpha Vantage API error: ${response.status}`);
    }

    const data = await response.json();

    // Check for API limit message
    if (data?.Note || data?.Information) {
      console.warn("Alpha Vantage rate limit hit:", data.Note || data.Information);
      return null;
    }

    apiCache.set(cacheKey, data, CACHE_TTL);
    return data;
  } catch (error) {
    console.error("Alpha Vantage fetch error:", error);
    return null;
  }
}

// ---------------------------------------------------------------------------
// Company Overview
// ---------------------------------------------------------------------------

export interface AVCompanyOverview {
  Symbol: string;
  Name: string;
  Description: string;
  Exchange: string;
  Currency: string;
  Country: string;
  Sector: string;
  Industry: string;
  Address: string;
  MarketCapitalization: string;
  EBITDA: string;
  PERatio: string;
  PEGRatio: string;
  BookValue: string;
  DividendPerShare: string;
  DividendYield: string;
  EPS: string;
  RevenuePerShareTTM: string;
  ProfitMargin: string;
  OperatingMarginTTM: string;
  ReturnOnAssetsTTM: string;
  ReturnOnEquityTTM: string;
  RevenueTTM: string;
  GrossProfitTTM: string;
  DilutedEPSTTM: string;
  QuarterlyEarningsGrowthYOY: string;
  QuarterlyRevenueGrowthYOY: string;
  AnalystTargetPrice: string;
  AnalystRatingStrongBuy: string;
  AnalystRatingBuy: string;
  AnalystRatingHold: string;
  AnalystRatingSell: string;
  AnalystRatingStrongSell: string;
  TrailingPE: string;
  ForwardPE: string;
  PriceToSalesRatioTTM: string;
  PriceToBookRatio: string;
  EVToRevenue: string;
  EVToEBITDA: string;
  Beta: string;
  ["52WeekHigh"]: string;
  ["52WeekLow"]: string;
  ["50DayMovingAverage"]: string;
  ["200DayMovingAverage"]: string;
  SharesOutstanding: string;
  FullTimeEmployees: string;
}

export async function getCompanyOverview(
  symbol: string
): Promise<AVCompanyOverview | null> {
  const data = await fetchAlphaVantage({
    function: "OVERVIEW",
    symbol,
  });
  if (!data || typeof data !== "object" || !("Symbol" in (data as Record<string, unknown>))) return null;
  return data as AVCompanyOverview;
}

// ---------------------------------------------------------------------------
// Income Statement
// ---------------------------------------------------------------------------

export interface AVIncomeStatement {
  annualReports: Array<{
    fiscalDateEnding: string;
    totalRevenue: string;
    grossProfit: string;
    operatingIncome: string;
    netIncome: string;
    ebitda: string;
    operatingExpenses: string;
  }>;
}

export async function getIncomeStatement(
  symbol: string
): Promise<AVIncomeStatement | null> {
  const data = await fetchAlphaVantage({
    function: "INCOME_STATEMENT",
    symbol,
  });
  if (!data || typeof data !== "object" || !("annualReports" in (data as Record<string, unknown>))) return null;
  return data as AVIncomeStatement;
}

// ---------------------------------------------------------------------------
// Balance Sheet
// ---------------------------------------------------------------------------

export interface AVBalanceSheet {
  annualReports: Array<{
    fiscalDateEnding: string;
    totalAssets: string;
    totalLiabilities: string;
    totalShareholderEquity: string;
    longTermDebt: string;
    shortTermDebt: string;
    cashAndCashEquivalentsAtCarryingValue: string;
  }>;
}

export async function getBalanceSheet(
  symbol: string
): Promise<AVBalanceSheet | null> {
  const data = await fetchAlphaVantage({
    function: "BALANCE_SHEET",
    symbol,
  });
  if (!data || typeof data !== "object" || !("annualReports" in (data as Record<string, unknown>))) return null;
  return data as AVBalanceSheet;
}

// ---------------------------------------------------------------------------
// Cash Flow
// ---------------------------------------------------------------------------

export interface AVCashFlow {
  annualReports: Array<{
    fiscalDateEnding: string;
    operatingCashflow: string;
    capitalExpenditures: string;
    changeInCashAndCashEquivalents: string;
  }>;
}

export async function getCashFlow(
  symbol: string
): Promise<AVCashFlow | null> {
  const data = await fetchAlphaVantage({
    function: "CASH_FLOW",
    symbol,
  });
  if (!data || typeof data !== "object" || !("annualReports" in (data as Record<string, unknown>))) return null;
  return data as AVCashFlow;
}

// ---------------------------------------------------------------------------
// Daily Time Series
// ---------------------------------------------------------------------------

export interface AVTimeSeriesDaily {
  "Time Series (Daily)": Record<
    string,
    {
      "1. open": string;
      "2. high": string;
      "3. low": string;
      "4. close": string;
      "5. volume": string;
    }
  >;
}

export async function getTimeSeriesDaily(
  symbol: string
): Promise<AVTimeSeriesDaily | null> {
  const data = await fetchAlphaVantage({
    function: "TIME_SERIES_DAILY",
    symbol,
    outputsize: "compact",
  });
  if (!data || typeof data !== "object" || !("Time Series (Daily)" in (data as Record<string, unknown>))) return null;
  return data as AVTimeSeriesDaily;
}

// ---------------------------------------------------------------------------
// Symbol Search
// ---------------------------------------------------------------------------

export interface AVSearchResult {
  bestMatches: Array<{
    "1. symbol": string;
    "2. name": string;
    "3. type": string;
    "4. region": string;
    "8. currency": string;
  }>;
}

export async function searchSymbol(
  keywords: string
): Promise<AVSearchResult | null> {
  const data = await fetchAlphaVantage({
    function: "SYMBOL_SEARCH",
    keywords,
  });
  if (!data || typeof data !== "object" || !("bestMatches" in (data as Record<string, unknown>))) return null;
  return data as AVSearchResult;
}
