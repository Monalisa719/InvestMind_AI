// ============================================================================
// InvestMind AI — Company Search Endpoint
// ============================================================================

import { NextRequest, NextResponse } from "next/server";
import * as finnhub from "@/services/financial/finnhub";
import type { SearchResult } from "@/types";

// ---------------------------------------------------------------------------
// GET /api/search?q=<query>
// ---------------------------------------------------------------------------

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("q")?.trim();

  if (!query || query.length < 1) {
    return NextResponse.json({ results: [] });
  }

  try {
    const searchResult = await finnhub.searchSymbol(query);

    if (!searchResult || !searchResult.result) {
      return NextResponse.json({ results: [] });
    }

    // Filter and map results
    const results: SearchResult[] = searchResult.result
      .filter((r) => r.type && (r.type === "Common Stock" || r.type === "EQS") && r.description)
      .slice(0, 8)
      .map((r) => {
        let region = "US";
        if (r.symbol.endsWith(".NS")) region = "NSE (India)";
        else if (r.symbol.endsWith(".BO")) region = "BSE (India)";
        else if (r.symbol.endsWith(".L")) region = "LSE (UK)";
        else if (r.symbol.endsWith(".TO")) region = "TSX (Canada)";
        else if (r.symbol.includes(".")) region = "Intl";
        
        return {
          symbol: r.symbol,
          name: r.description,
          type: r.type,
          region,
        };
      });

    return NextResponse.json({ results });
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json({ results: [] });
  }
}
