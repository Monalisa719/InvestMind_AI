// ============================================================================
// InvestMind AI — Main Analysis SSE Endpoint
// ============================================================================

import { NextRequest } from "next/server";
import { buildInvestmentGraph } from "@/agents/graph";
import { AgentStatus } from "@/types";
import { AGENT_NAMES } from "@/lib/constants";
import type { InvestmentStateType } from "@/agents/state";
import { saveInvestmentSnapshot } from "@/services/mongodb";

// ---------------------------------------------------------------------------
// SSE Helper
// ---------------------------------------------------------------------------

function createSSEMessage(event: string, data: unknown): string {
  return `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
}

// ---------------------------------------------------------------------------
// POST /api/analyze
// ---------------------------------------------------------------------------

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const company = body.company?.trim();

    if (!company) {
      return new Response(
        JSON.stringify({ error: "Company name is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Create SSE stream
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        const send = (event: string, data: unknown) => {
          try {
            controller.enqueue(
              encoder.encode(createSSEMessage(event, data))
            );
          } catch {
            // Stream may have been closed
          }
        };

        try {
          send("agent_start", {
            agent: "supervisor",
            message: `Starting analysis for "${company}"...`,
            timestamp: new Date().toISOString(),
          });

          const graph = buildInvestmentGraph();

          const initialState: Partial<InvestmentStateType> = {
            query: company,
            startedAt: new Date().toISOString(),
          };
          let finalState: Partial<InvestmentStateType> = { ...initialState };

          // Track which agents have been reported
          const reportedAgents = new Set<string>();

          const graphStream = await graph.stream(initialState, {
            streamMode: "updates",
          });

          for await (const update of graphStream) {
            for (const [nodeName, nodeOutput] of Object.entries(update)) {
              const output = nodeOutput as Partial<InvestmentStateType>;
              finalState = {
                ...finalState,
                ...output,
                agentStatuses: {
                  ...finalState.agentStatuses,
                  ...output.agentStatuses,
                },
                errors: {
                  ...finalState.errors,
                  ...output.errors,
                },
              };

              // Map node names to agent names
              const nodeToAgent: Record<string, string> = {
                supervisor_init: "supervisor",
                company_research: AGENT_NAMES.COMPANY,
                financial_analysis: AGENT_NAMES.FINANCIAL,
                news_sentiment: AGENT_NAMES.NEWS,
                competitor_analysis: AGENT_NAMES.COMPETITOR,
                risk_assessment: AGENT_NAMES.RISK,
                supervisor_aggregate: "supervisor_aggregate",
                investment_committee: AGENT_NAMES.COMMITTEE,
              };

              const agentName = nodeToAgent[nodeName];

              if (nodeName === "supervisor_init") {
                // Report initialization
                send("agent_complete", {
                  agent: "supervisor",
                  message: `Resolved to ${output.companyName} (${output.ticker})`,
                  data: {
                    companyName: output.companyName,
                    ticker: output.ticker,
                  },
                  timestamp: new Date().toISOString(),
                });

                // Report all research agents starting
                for (const name of Object.values(AGENT_NAMES)) {
                  if (name !== AGENT_NAMES.SUPERVISOR && name !== AGENT_NAMES.COMMITTEE) {
                    send("agent_start", {
                      agent: name,
                      message: `Starting ${name} analysis...`,
                      timestamp: new Date().toISOString(),
                    });
                  }
                }
              } else if (nodeName === "supervisor_aggregate") {
                send("agent_progress", {
                  agent: "supervisor",
                  message: "All research complete. Convening Investment Committee...",
                  timestamp: new Date().toISOString(),
                });
                send("agent_start", {
                  agent: AGENT_NAMES.COMMITTEE,
                  message: "Investment Committee is deliberating...",
                  timestamp: new Date().toISOString(),
                });
              } else if (agentName && !reportedAgents.has(agentName)) {
                const statuses = output.agentStatuses || {};
                const status = statuses[agentName];

                if (status === AgentStatus.COMPLETED) {
                  reportedAgents.add(agentName);

                  // Determine what score to send
                  let score: number | undefined;
                  if (agentName === AGENT_NAMES.COMPANY) score = output.companyData?.score;
                  else if (agentName === AGENT_NAMES.FINANCIAL) score = output.financialData?.score;
                  else if (agentName === AGENT_NAMES.NEWS) score = output.newsData?.score;
                  else if (agentName === AGENT_NAMES.COMPETITOR) score = output.competitorData?.score;
                  else if (agentName === AGENT_NAMES.RISK) score = output.riskData?.score;

                  send("agent_complete", {
                    agent: agentName,
                    message: `${agentName} analysis complete`,
                    score,
                    timestamp: new Date().toISOString(),
                  });
                } else if (status === AgentStatus.ERROR) {
                  reportedAgents.add(agentName);
                  send("agent_error", {
                    agent: agentName,
                    message: output.errors?.[agentName] || "Agent encountered an error",
                    timestamp: new Date().toISOString(),
                  });
                }
              }
            }
          }

          send("report_ready", {
            message: "Investment analysis complete",
            data: finalState,
            timestamp: new Date().toISOString(),
          });

          try {
            await saveInvestmentSnapshot(finalState);
          } catch (error) {
            console.error("[MongoDB] Failed to save investment snapshot:", error);
          }
        } catch (error) {
          send("error", {
            message: error instanceof Error ? error.message : "Analysis failed",
            timestamp: new Date().toISOString(),
          });
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "Internal server error",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

// Increase timeout for Vercel
export const maxDuration = 120;
