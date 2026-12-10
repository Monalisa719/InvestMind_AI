import { API_CONFIG } from "@/lib/constants";
import { apiCache } from "./financial/cache";

// ---------------------------------------------------------------------------
// Types & Interfaces
// ---------------------------------------------------------------------------

export interface NormalizedNewsArticle {
  title: string;
  summary: string;
  url: string;
  source: string;
  publishedAt: string;
}

interface NewsAPIResponse {
  status: string;
  articles: Array<{
    title: string;
    description: string;
    url: string;
    source: { name: string };
    publishedAt: string;
  }>;
}

interface FinnhubNewsResponse {
  headline: string;
  summary: string;
  url: string;
  source: string;
  datetime: number;
}

// ---------------------------------------------------------------------------
// Helper: Fetch with Timeout & Retry
// ---------------------------------------------------------------------------

async function fetchWithRetry(url: string, options: RequestInit = {}, retries = 2, timeoutMs = 5000): Promise<Response> {
  let lastError: Error | null = null;
  
  for (let i = 0; i <= retries; i++) {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeoutMs);
    
    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });
      clearTimeout(id);
      
      if (!response.ok) {
        if (response.status === 429) {
          throw new Error(`Rate limit exceeded (${response.status})`);
        }
        throw new Error(`HTTP Error: ${response.status}`);
      }
      return response;
    } catch (error) {
      clearTimeout(id);
      lastError = error instanceof Error ? error : new Error(String(error));
      
      // Delay before retry, using exponential backoff
      if (i < retries) {
        await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
      }
    }
  }
  throw lastError;
}

// ---------------------------------------------------------------------------
// Providers
// ---------------------------------------------------------------------------

async function fetchFromNewsAPI(companyName: string): Promise<NormalizedNewsArticle[]> {
  const apiKey = process.env.NEWS_API_KEY;
  if (!apiKey) throw new Error("NEWS_API_KEY not configured");

  const now = new Date();
  const fromDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
  const toDate = now.toISOString().split("T")[0];

  const params = new URLSearchParams({
    q: `"${companyName}" AND (stock OR shares OR investment)`,
    from: fromDate,
    to: toDate,
    sortBy: "publishedAt",
    language: "en",
    pageSize: "20",
    apiKey,
  });

  const response = await fetchWithRetry(`https://newsapi.org/v2/everything?${params.toString()}`);
  const data = (await response.json()) as NewsAPIResponse;
  
  if (data.status !== "ok") throw new Error("NewsAPI returned non-ok status");

  return data.articles
    .filter(a => a.title && a.title !== "[Removed]" && a.description)
    .map(a => ({
      title: a.title,
      summary: a.description,
      url: a.url,
      source: a.source.name,
      publishedAt: a.publishedAt,
    }));
}

async function fetchFromFinnhub(symbol: string): Promise<NormalizedNewsArticle[]> {
  const apiKey = process.env.FINNHUB_API_KEY;
  if (!apiKey) throw new Error("FINNHUB_API_KEY not configured");

  const now = new Date();
  const fromDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
  const toDate = now.toISOString().split("T")[0];

  const params = new URLSearchParams({
    symbol,
    from: fromDate,
    to: toDate,
    token: apiKey,
  });

  const response = await fetchWithRetry(`https://finnhub.io/api/v1/company-news?${params.toString()}`);
  const data = (await response.json()) as FinnhubNewsResponse[];

  return data
    .filter(a => a.headline && a.summary)
    .map(a => ({
      title: a.headline,
      summary: a.summary,
      url: a.url,
      source: a.source,
      publishedAt: new Date(a.datetime * 1000).toISOString(),
    }));
}

// ---------------------------------------------------------------------------
// Unified Export
// ---------------------------------------------------------------------------

export async function fetchCompanyNews(symbol: string, companyName: string): Promise<NormalizedNewsArticle[]> {
  const cacheKey = `unified_news:${symbol}`;
  const cached = apiCache.get<NormalizedNewsArticle[]>(cacheKey);
  if (cached) return cached;

  // Fallback Chain: NewsAPI -> Finnhub
  const providers = [
    { name: "NewsAPI", fetcher: () => fetchFromNewsAPI(companyName) },
    { name: "Finnhub", fetcher: () => fetchFromFinnhub(symbol) },
  ];

  let lastError: Error | null = null;

  for (const provider of providers) {
    console.log(`[News Service] Trying ${provider.name}...`);
    try {
      const articles = await provider.fetcher();
      if (articles && articles.length > 0) {
        console.log(`[News Service] ✔ ${provider.name} Success`);
        apiCache.set(cacheKey, articles, API_CONFIG.NEWS_CACHE_TTL_MS);
        return articles;
      }
      console.warn(`[News Service] ✖ ${provider.name} returned empty array.`);
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      console.warn(`[News Service] ✖ ${provider.name} Failed: ${lastError.message}`);
    }
  }

  console.error(`[News Service] All providers failed. Last error: ${lastError?.message}`);
  return []; // Return empty array so the agent can still process
}
