// ============================================================================
// InvestMind AI — News Sentiment Agent
// ============================================================================

import { AgentStatus, SentimentType, type NewsData } from "@/types";
import { AGENT_NAMES } from "@/lib/constants";
import { invokeAgentJSON } from "@/services/gemini/client";
import { fetchCompanyNews } from "@/services/news";
import type { InvestmentStateType } from "../state";

// ---------------------------------------------------------------------------
// System Prompt
// ---------------------------------------------------------------------------

const SYSTEM_PROMPT = `You are a senior financial news analyst and sentiment expert. Analyze news articles about a company and assess market sentiment.

You MUST respond with a JSON object matching this exact structure:
{
  "articles": [
    {
      "title": "string",
      "description": "string - 1-2 sentence summary",
      "source": "string",
      "url": "string",
      "publishedAt": "string - ISO date",
      "sentiment": "Positive|Neutral|Negative",
      "sentimentScore": 0.0,
      "impact": "high|medium|low"
    }
  ],
  "sentimentDistribution": {
    "positive": 0,
    "neutral": 0,
    "negative": 0
  },
  "overallSentiment": "Positive|Neutral|Negative",
  "majorNews": ["array of strings describing major news events impacting the company"],
  "score": 0
}

Sentiment scoring:
- sentimentScore: -1.0 (very negative) to 1.0 (very positive)
- impact: "high" for earnings, M&A, regulatory; "medium" for product launches, partnerships; "low" for routine coverage

For "sentimentDistribution": Express as percentages that sum to 100.

For "score": Rate overall news sentiment from 0-100:
- 80-100: Overwhelmingly positive coverage
- 60-79: Generally positive
- 40-59: Mixed/neutral
- 20-39: Generally negative
- 0-19: Overwhelmingly negative

Analyze each article carefully for financial impact sentiment, not just general positivity.`;

// ---------------------------------------------------------------------------
// News Sentiment Node
// ---------------------------------------------------------------------------

export async function newsSentimentAgent(
  state: InvestmentStateType
): Promise<Partial<InvestmentStateType>> {
  console.log(`[News Agent] Analyzing sentiment for: ${state.companyName}`);

  try {
    // Fetch unified news from our new fallback service
    const rawArticles = await fetchCompanyNews(state.ticker, state.companyName);

    const combinedArticles: Array<{ title: string; description: string; source: string; url: string; publishedAt: string }> = [];

    for (const article of rawArticles.slice(0, 15)) {
      combinedArticles.push({
        title: article.title,
        description: article.summary, // using summary from normalized format
        source: article.source,
        url: article.url,
        publishedAt: article.publishedAt,
      });
    }

    const userMessage = `Analyze the following news articles about ${state.companyName} (${state.ticker}) and assess market sentiment.

News articles:
${JSON.stringify(combinedArticles, null, 2)}

${combinedArticles.length === 0 ? "No recent news articles were found. Based on your knowledge of this company, provide a general sentiment assessment of recent developments and market perception." : "Analyze each article for financial impact and overall sentiment."}

Provide sentiment analysis for up to 10 most relevant articles, overall distribution, and major news events.`;

    const newsData = await invokeAgentJSON<NewsData>(SYSTEM_PROMPT, userMessage);

    // Validate sentiment distribution
    const total =
      newsData.sentimentDistribution.positive +
      newsData.sentimentDistribution.neutral +
      newsData.sentimentDistribution.negative;
    if (Math.abs(total - 100) > 5) {
      // Normalize
      const factor = 100 / total;
      newsData.sentimentDistribution.positive = Math.round(
        newsData.sentimentDistribution.positive * factor
      );
      newsData.sentimentDistribution.neutral = Math.round(
        newsData.sentimentDistribution.neutral * factor
      );
      newsData.sentimentDistribution.negative =
        100 -
        newsData.sentimentDistribution.positive -
        newsData.sentimentDistribution.neutral;
    }

    // Map string sentiment to enum
    if (typeof newsData.overallSentiment === "string") {
      const sentimentMap: Record<string, SentimentType> = {
        positive: SentimentType.POSITIVE,
        Positive: SentimentType.POSITIVE,
        neutral: SentimentType.NEUTRAL,
        Neutral: SentimentType.NEUTRAL,
        negative: SentimentType.NEGATIVE,
        Negative: SentimentType.NEGATIVE,
      };
      newsData.overallSentiment =
        sentimentMap[newsData.overallSentiment] || SentimentType.NEUTRAL;
    }

    return {
      newsData,
      agentStatuses: {
        [AGENT_NAMES.NEWS]: AgentStatus.COMPLETED,
      },
    };
  } catch (error) {
    console.error("[News Agent] Error:", error);
    return {
      agentStatuses: {
        [AGENT_NAMES.NEWS]: AgentStatus.ERROR,
      },
      errors: {
        [AGENT_NAMES.NEWS]:
          error instanceof Error ? error.message : "Unknown error",
      },
    };
  }
}
