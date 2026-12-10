// ============================================================================
// InvestMind AI — LangGraph Workflow Compilation
// ============================================================================

import { StateGraph } from "@langchain/langgraph";
import { InvestmentStateAnnotation, type InvestmentStateType } from "./state";
import { supervisorInit, supervisorAggregate } from "./supervisor";
import { companyResearchAgent } from "./company";
import { financialAnalystAgent } from "./finance";
import { newsSentimentAgent } from "./news";
import { competitorAnalysisAgent } from "./competitor";
import { riskAssessmentAgent } from "./risk";
import { investmentCommitteeAgent } from "./committee";
import { AgentStatus } from "@/types";
import { AGENT_NAMES } from "@/lib/constants";

// ---------------------------------------------------------------------------
// Workflow Node Names
// ---------------------------------------------------------------------------

const NODES = {
  SUPERVISOR_INIT: "supervisor_init",
  COMPANY: "company_research",
  FINANCIAL: "financial_analysis",
  NEWS: "news_sentiment",
  COMPETITOR: "competitor_analysis",
  RISK: "risk_assessment",
  SUPERVISOR_AGGREGATE: "supervisor_aggregate",
  COMMITTEE: "investment_committee",
} as const;

// ---------------------------------------------------------------------------
// Build the LangGraph Workflow
// ---------------------------------------------------------------------------

export function buildInvestmentGraph() {
  const workflow = new StateGraph(InvestmentStateAnnotation)

    // -----------------------------------------------------------------------
    // Add all nodes
    // -----------------------------------------------------------------------
    .addNode(NODES.SUPERVISOR_INIT, supervisorInit)
    .addNode(NODES.COMPANY, async (state: InvestmentStateType) => {
      const updates: Partial<InvestmentStateType> = {
        agentStatuses: { [AGENT_NAMES.COMPANY]: AgentStatus.RUNNING },
      };
      const result = await companyResearchAgent({ ...state, ...updates });
      return result;
    })
    .addNode(NODES.FINANCIAL, async (state: InvestmentStateType) => {
      const updates: Partial<InvestmentStateType> = {
        agentStatuses: { [AGENT_NAMES.FINANCIAL]: AgentStatus.RUNNING },
      };
      const result = await financialAnalystAgent({ ...state, ...updates });
      return result;
    })
    .addNode(NODES.NEWS, async (state: InvestmentStateType) => {
      const updates: Partial<InvestmentStateType> = {
        agentStatuses: { [AGENT_NAMES.NEWS]: AgentStatus.RUNNING },
      };
      const result = await newsSentimentAgent({ ...state, ...updates });
      return result;
    })
    .addNode(NODES.COMPETITOR, async (state: InvestmentStateType) => {
      const updates: Partial<InvestmentStateType> = {
        agentStatuses: { [AGENT_NAMES.COMPETITOR]: AgentStatus.RUNNING },
      };
      const result = await competitorAnalysisAgent({ ...state, ...updates });
      return result;
    })
    .addNode(NODES.RISK, async (state: InvestmentStateType) => {
      const updates: Partial<InvestmentStateType> = {
        agentStatuses: { [AGENT_NAMES.RISK]: AgentStatus.RUNNING },
      };
      const result = await riskAssessmentAgent({ ...state, ...updates });
      return result;
    })
    .addNode(NODES.SUPERVISOR_AGGREGATE, supervisorAggregate)
    .addNode(NODES.COMMITTEE, investmentCommitteeAgent)

    // -----------------------------------------------------------------------
    // Define edges
    // -----------------------------------------------------------------------

    // Entry point → Supervisor Init
    .addEdge("__start__", NODES.SUPERVISOR_INIT)

    // Supervisor Init → Parallel fan-out to 5 agents
    .addEdge(NODES.SUPERVISOR_INIT, NODES.COMPANY)
    .addEdge(NODES.SUPERVISOR_INIT, NODES.FINANCIAL)
    .addEdge(NODES.SUPERVISOR_INIT, NODES.NEWS)
    .addEdge(NODES.SUPERVISOR_INIT, NODES.COMPETITOR)
    .addEdge(NODES.SUPERVISOR_INIT, NODES.RISK)

    // All 5 agents → Supervisor Aggregate (fan-in)
    .addEdge(NODES.COMPANY, NODES.SUPERVISOR_AGGREGATE)
    .addEdge(NODES.FINANCIAL, NODES.SUPERVISOR_AGGREGATE)
    .addEdge(NODES.NEWS, NODES.SUPERVISOR_AGGREGATE)
    .addEdge(NODES.COMPETITOR, NODES.SUPERVISOR_AGGREGATE)
    .addEdge(NODES.RISK, NODES.SUPERVISOR_AGGREGATE)

    // Supervisor Aggregate → Investment Committee
    .addEdge(NODES.SUPERVISOR_AGGREGATE, NODES.COMMITTEE)

    // Investment Committee → End
    .addEdge(NODES.COMMITTEE, "__end__");

  // Compile the graph
  return workflow.compile();
}

// ---------------------------------------------------------------------------
// Execute Analysis
// ---------------------------------------------------------------------------

export type StreamCallback = (event: {
  type: string;
  agent?: string;
  data?: unknown;
  message?: string;
}) => void;

export async function runInvestmentAnalysis(
  company: string,
  onEvent?: StreamCallback
): Promise<InvestmentStateType> {
  const graph = buildInvestmentGraph();

  const initialState: Partial<InvestmentStateType> = {
    query: company,
    startedAt: new Date().toISOString(),
  };

  // Stream events from the graph
  let finalState: InvestmentStateType | null = null;

  const stream = await graph.stream(initialState, {
    streamMode: "updates",
  });

  for await (const update of stream) {
    // Each update is a record of { nodeName: partialState }
    for (const [nodeName, nodeOutput] of Object.entries(update)) {
      const output = nodeOutput as Partial<InvestmentStateType>;

      // Emit events based on node
      if (onEvent) {
        if (nodeName === NODES.SUPERVISOR_INIT) {
          onEvent({
            type: "agent_start",
            agent: "supervisor",
            message: `Initialized analysis for ${(output as Partial<InvestmentStateType>).companyName || company}`,
          });
        } else if (nodeName === NODES.SUPERVISOR_AGGREGATE) {
          onEvent({
            type: "agent_progress",
            agent: "supervisor",
            message: "All research agents completed. Convening investment committee...",
          });
        } else if (nodeName === NODES.COMMITTEE) {
          onEvent({
            type: "agent_complete",
            agent: AGENT_NAMES.COMMITTEE,
            data: output.committeeData,
            message: "Investment committee has reached a decision",
          });
        } else {
          // Research agent completed
          const agentMap: Record<string, string> = {
            [NODES.COMPANY]: AGENT_NAMES.COMPANY,
            [NODES.FINANCIAL]: AGENT_NAMES.FINANCIAL,
            [NODES.NEWS]: AGENT_NAMES.NEWS,
            [NODES.COMPETITOR]: AGENT_NAMES.COMPETITOR,
            [NODES.RISK]: AGENT_NAMES.RISK,
          };
          const agentName = agentMap[nodeName];
          if (agentName) {
            const statuses = output.agentStatuses || {};
            const status = statuses[agentName];
            if (status === AgentStatus.COMPLETED) {
              onEvent({
                type: "agent_complete",
                agent: agentName,
                data: output,
                message: `${agentName} analysis complete`,
              });
            } else if (status === AgentStatus.ERROR) {
              onEvent({
                type: "agent_error",
                agent: agentName,
                message: output.errors?.[agentName] || "Unknown error",
              });
            }
          }
        }
      }
    }
  }

  // Get the final state
  finalState = await graph.invoke(initialState);

  return finalState;
}
