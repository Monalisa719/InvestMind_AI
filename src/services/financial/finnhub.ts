// ============================================================================
// InvestMind AI — Finnhub API Service
// ============================================================================

import { API_CONFIG } from "@/lib/constants";
import { apiCache } from "./cache";

const API_KEY = process.env.FINNHUB_API_KEY || "";
const BASE_URL = API_CONFIG.FINNHUB_BASE;
const CACHE_TTL = API_CONFIG.CACHE_TTL_MS;

// ---------------------------------------------------------------------------
// Generic Fetch
// ---------------------------------------------------------------------------

async function fetchFinnhub<T>(endpoint: string, params: Record<string, string> = {}): Promise<T | null> {
  const cacheKey = `fh:${endpoint}:${JSON.stringify(params)}`;
  const cached = apiCache.get<T>(cacheKey);
  if (cached) return cached;

  const searchParams = new URLSearchParams({ ...params, token: API_KEY });
  const url = `${BASE_URL}${endpoint}?${searchParams.toString()}`;

  try {
    const response = await fetch(url, { next: { revalidate: 3600 } });
    if (!response.ok) {
      throw new Error(`Finnhub API error: ${response.status}`);
    }

    const data = (await response.json()) as T;
    apiCache.set(cacheKey, data, CACHE_TTL);
    return data;
  } catch (error) {
    console.error(`Finnhub fetch error (${endpoint}):`, error);
    return null;
  }
}

// ---------------------------------------------------------------------------
// Company Profile
// ---------------------------------------------------------------------------

export interface FinnhubProfile {
  country: string;
  currency: string;
  estimateCurrency: string;
  exchange: string;
  finnhubIndustry: string;
  ipo: string;
  logo: string;
  marketCapitalization: number;
  name: string;
  phone: string;
  shareOutstanding: number;
  ticker: string;
  weburl: string;
}

export async function getCompanyProfile(symbol: string): Promise<FinnhubProfile | null> {
  return fetchFinnhub<FinnhubProfile>("/stock/profile2", { symbol });
}

// ---------------------------------------------------------------------------
// Quote
// ---------------------------------------------------------------------------

export interface FinnhubQuote {
  c: number; // Current price
  d: number; // Change
  dp: number; // Percent change
  h: number; // High price of the day
  l: number; // Low price of the day
  o: number; // Open price of the day
  pc: number; // Previous close price
  t: number; // Timestamp
}

export async function getQuote(symbol: string): Promise<FinnhubQuote | null> {
  return fetchFinnhub<FinnhubQuote>("/quote", { symbol });
}

// ---------------------------------------------------------------------------
// Peers
// ---------------------------------------------------------------------------

export async function getPeers(symbol: string): Promise<string[] | null> {
  return fetchFinnhub<string[]>("/stock/peers", { symbol });
}

// ---------------------------------------------------------------------------
// Company News
// ---------------------------------------------------------------------------

export interface FinnhubNews {
  category: string;
  datetime: number;
  headline: string;
  id: number;
  image: string;
  related: string;
  source: string;
  summary: string;
  url: string;
}

export async function getCompanyNews(
  symbol: string,
  fromDate?: string,
  toDate?: string
): Promise<FinnhubNews[] | null> {
  const now = new Date();
  const from = fromDate || new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
  const to = toDate || now.toISOString().split("T")[0];

  return fetchFinnhub<FinnhubNews[]>("/company-news", {
    symbol,
    from,
    to,
  });
}

// ---------------------------------------------------------------------------
// Basic Financials
// ---------------------------------------------------------------------------

export interface FinnhubBasicFinancials {
  metric: {
    "10DayAverageTradingVolume"?: number;
    "52WeekHigh"?: number;
    "52WeekLow"?: number;
    "52WeekPriceReturnDaily"?: number;
    beta?: number;
    bookValuePerShareAnnual?: number;
    currentRatioAnnual?: number;
    dividendPerShareAnnual?: number;
    epsAnnual?: number;
    epsGrowth3Y?: number;
    epsGrowth5Y?: number;
    epsGrowthTTMYoy?: number;
    freeCashFlowPerShareTTM?: number;
    grossMarginAnnual?: number;
    grossMarginTTM?: number;
    netProfitMarginAnnual?: number;
    netProfitMarginTTM?: number;
    operatingMarginAnnual?: number;
    operatingMarginTTM?: number;
    peAnnual?: number;
    peBasicExclExtraTTM?: number;
    peTTM?: number;
    pfcfShareTTM?: number;
    priceRelativeToS500p1W?: number;
    psTTM?: number;
    revenueGrowth3Y?: number;
    revenueGrowth5Y?: number;
    revenueGrowthTTMYoy?: number;
    roaRfy?: number;
    roaeTTM?: number;
    roeTTM?: number;
    totalDebtToEquityAnnual?: number;
    totalDebtToEquityQuarterly?: number;
  };
  series: Record<string, unknown>;
}

export async function getBasicFinancials(
  symbol: string
): Promise<FinnhubBasicFinancials | null> {
  return fetchFinnhub<FinnhubBasicFinancials>("/stock/metric", {
    symbol,
    metric: "all",
  });
}

// ---------------------------------------------------------------------------
// Recommendation Trends
// ---------------------------------------------------------------------------

export interface FinnhubRecommendation {
  buy: number;
  hold: number;
  period: string;
  sell: number;
  strongBuy: number;
  strongSell: number;
  symbol: string;
}

export async function getRecommendationTrends(
  symbol: string
): Promise<FinnhubRecommendation[] | null> {
  return fetchFinnhub<FinnhubRecommendation[]>("/stock/recommendation", { symbol });
}

// ---------------------------------------------------------------------------
// Symbol Search
// ---------------------------------------------------------------------------

export interface FinnhubSearchResult {
  count: number;
  result: Array<{
    description: string;
    displaySymbol: string;
    symbol: string;
    type: string;
  }>;
}

export async function searchSymbol(query: string): Promise<FinnhubSearchResult | null> {
  const safeQuery = query.length > 20 ? query.substring(0, 20) : query;
  return fetchFinnhub<FinnhubSearchResult>("/search", { q: safeQuery });
}
