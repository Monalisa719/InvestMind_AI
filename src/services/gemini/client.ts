// ============================================================================
// InvestMind AI — Multi-Provider AI Client
// ============================================================================

import { ChatGroq } from "@langchain/groq";

// ---------------------------------------------------------------------------
// Model Instances (Pool for Fallback)
// ---------------------------------------------------------------------------

let groqModel: ChatGroq | null = null;

function initProviders() {
  if (process.env.GROQ_API_KEY && !groqModel) {
    groqModel = new ChatGroq({
      model: process.env.GROQ_MODEL || "openai/gpt-oss-20b",
      temperature: 0.3,
      maxTokens: 8192,
      maxRetries: 0,
    });
  }
}

async function invokeWithRetry(
  provider: ChatGroq,
  systemPrompt: string,
  userMessage: string
): Promise<string> {
  let lastError: Error | null = null;
  const maxAttempts = 2; // Retry same provider 2 times as requested
  const baseDelay = 500;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await provider.invoke([
        ["system", systemPrompt],
        ["human", userMessage],
      ]);

      return typeof response.content === "string"
        ? response.content
        : JSON.stringify(response.content);
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      
      if (attempt < maxAttempts) {
        const delay = baseDelay * attempt; // e.g. 500ms then 1000ms
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError;
}

// ---------------------------------------------------------------------------
// Generic Agent Invocation
// ---------------------------------------------------------------------------

export async function invokeAgent(
  systemPrompt: string,
  userMessage: string
): Promise<string> {
  initProviders();

  let lastError: Error | null = null;

  // Add initial random jitter (0 to 3 seconds) so parallel agents don't hit at the exact same millisecond
  const initialJitter = Math.random() * 3000;
  await new Promise((resolve) => setTimeout(resolve, initialJitter));

  if (!groqModel) {
    throw new Error("GROQ_API_KEY is not configured.");
  }

  console.log("[AI] Sending request directly to Groq...");
  try {
    const response = await invokeWithRetry(groqModel, systemPrompt, userMessage);
    console.log("[AI] Groq succeeded.");
    return response;
  } catch (error) {
    lastError = error instanceof Error ? error : new Error(String(error));
    throw new Error(`Groq invocation failed: ${lastError.message}`);
  }
}

// ---------------------------------------------------------------------------
// Structured Output (JSON) Invocation
// ---------------------------------------------------------------------------

export async function invokeAgentJSON<T>(
  systemPrompt: string,
  userMessage: string
): Promise<T> {
  const fullSystemPrompt = `${systemPrompt}

CRITICAL INSTRUCTION: You MUST respond with valid JSON only. No markdown code fences, no explanatory text before or after the JSON. Start your response with { and end with }.`;

  let lastError: Error | null = null;
  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const rawResponse = await invokeAgent(fullSystemPrompt, userMessage);

      // Strip markdown code fences if present
      let cleaned = rawResponse.trim();
      if (cleaned.startsWith("\`\`\`json")) {
        cleaned = cleaned.slice(7);
      } else if (cleaned.startsWith("\`\`\`")) {
        cleaned = cleaned.slice(3);
      }
      if (cleaned.endsWith("\`\`\`")) {
        cleaned = cleaned.slice(0, -3);
      }
      cleaned = cleaned.trim();

      // Sanitize common LLM JSON issues:
      // 1. Replace single-quoted string values with double-quoted ones
      //    Matches: 'some value' used as a JSON string value
      cleaned = cleaned.replace(/:\s*'([^']*)'/g, ': "$1"');
      // 2. Remove trailing commas before } or ]
      cleaned = cleaned.replace(/,\s*([}\]])/g, '$1');

      return JSON.parse(cleaned) as T;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      console.warn(`[AI JSON] Attempt ${attempt}/${maxAttempts} failed to parse JSON: ${lastError.message}`);

      const isRateLimitError = lastError.message.includes("429") ||
        lastError.message.toLowerCase().includes("rate limit");
      if (isRateLimitError && attempt < maxAttempts) {
        const delayMs = Number(process.env.GROQ_RETRY_DELAY_MS || 35_000);
        console.warn(`[AI JSON] Groq rate limit detected. Retrying in ${Math.round(delayMs / 1000)} seconds...`);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }

  throw new Error(`Failed to get valid JSON after ${maxAttempts} attempts. Last error: ${lastError?.message}`);
}
