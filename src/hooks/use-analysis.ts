// ============================================================================
// InvestMind AI — useAnalysis Hook
// ============================================================================

"use client";

import { useState, useCallback, useRef } from "react";
import type { InvestmentState, AgentStatus } from "@/types";
import { AGENT_NAMES } from "@/lib/constants";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface AgentProgress {
  status: AgentStatus;
  message: string;
  score?: number;
  startedAt?: number;
  completedAt?: number;
}

interface AnalysisState {
  data: InvestmentState | null;
  isLoading: boolean;
  isComplete: boolean;
  error: string | null;
  agentProgress: Record<string, AgentProgress>;
  resolvedCompany: { name: string; ticker: string } | null;
  elapsedTime: number;
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useAnalysis() {
  const [state, setState] = useState<AnalysisState>({
    data: null,
    isLoading: false,
    isComplete: false,
    error: null,
    agentProgress: {},
    resolvedCompany: null,
    elapsedTime: 0,
  });

  const abortControllerRef = useRef<AbortController | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);

  const reset = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setState({
      data: null,
      isLoading: false,
      isComplete: false,
      error: null,
      agentProgress: {},
      resolvedCompany: null,
      elapsedTime: 0,
    });
  }, []);

  const analyze = useCallback(async (company: string) => {
    // Reset previous state
    reset();

    // Initialize agent progress
    const initialProgress: Record<string, AgentProgress> = {};
    const agentNames = [
      AGENT_NAMES.COMPANY,
      AGENT_NAMES.FINANCIAL,
      AGENT_NAMES.NEWS,
      AGENT_NAMES.COMPETITOR,
      AGENT_NAMES.RISK,
      AGENT_NAMES.COMMITTEE,
    ];
    for (const name of agentNames) {
      initialProgress[name] = {
        status: "pending" as AgentStatus,
        message: "Waiting...",
      };
    }

    setState((prev) => ({
      ...prev,
      isLoading: true,
      isComplete: false,
      error: null,
      agentProgress: initialProgress,
    }));

    // Start elapsed timer
    startTimeRef.current = Date.now();
    timerRef.current = setInterval(() => {
      setState((prev) => ({
        ...prev,
        elapsedTime: Math.floor((Date.now() - startTimeRef.current) / 1000),
      }));
    }, 1000);

    // Create abort controller
    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ company }),
        signal: abortController.signal,
      });

      if (!response.ok) {
        throw new Error(`Analysis failed: ${response.statusText}`);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response stream");

      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        // Parse SSE events from buffer
        const events = buffer.split("\n\n");
        buffer = events.pop() || ""; // Keep incomplete event in buffer

        for (const eventStr of events) {
          if (!eventStr.trim()) continue;

          const lines = eventStr.split("\n");
          let eventType = "";
          let eventData = "";

          for (const line of lines) {
            if (line.startsWith("event: ")) {
              eventType = line.slice(7);
            } else if (line.startsWith("data: ")) {
              eventData = line.slice(6);
            }
          }

          if (!eventType || !eventData) continue;

          try {
            const parsed = JSON.parse(eventData);
            handleSSEEvent(eventType, parsed, setState);
          } catch {
            console.warn("Failed to parse SSE event:", eventData);
          }
        }
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return; // User cancelled
      }
      setState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : "Analysis failed",
        isLoading: false,
      }));
    } finally {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  }, [reset]);

  const status = state.error ? "error" : state.isComplete ? "complete" : state.isLoading ? "analyzing" : "idle";
  
  const agents = state.agentProgress;
  const totalAgents = Object.keys(agents).length;
  const completedAgents = Object.values(agents).filter(a => a.status === "complete").length;
  const progress = totalAgents === 0 ? 0 : (completedAgents / totalAgents) * 100;

  return {
    ...state,
    analyze,
    reset,
    state: {
      data: state.data,
      status,
      agents,
      progress,
      error: state.error,
    },
    startAnalysis: analyze,
    stopAnalysis: reset,
  };
}

// ---------------------------------------------------------------------------
// SSE Event Handler
// ---------------------------------------------------------------------------

function handleSSEEvent(
  type: string,
  data: Record<string, unknown>,
  setState: React.Dispatch<React.SetStateAction<AnalysisState>>
) {
  const agent = data.agent as string | undefined;

  switch (type) {
    case "agent_start":
      if (agent && agent !== "supervisor") {
        setState((prev) => ({
          ...prev,
          agentProgress: {
            ...prev.agentProgress,
            [agent]: {
              status: "running" as AgentStatus,
              message: (data.message as string) || "Analyzing...",
              startedAt: Date.now(),
            },
          },
        }));
      }
      break;

    case "agent_complete":
      if (agent === "supervisor") {
        // Supervisor resolved company
        const resolvedData = data.data as { companyName?: string; ticker?: string } | undefined;
        if (resolvedData) {
          setState((prev) => ({
            ...prev,
            resolvedCompany: {
              name: resolvedData.companyName || "",
              ticker: resolvedData.ticker || "",
            },
          }));
        }
      } else if (agent) {
        setState((prev) => ({
          ...prev,
          agentProgress: {
            ...prev.agentProgress,
            [agent]: {
              status: "complete" as AgentStatus,
              message: (data.message as string) || "Complete",
              score: data.score as number | undefined,
              completedAt: Date.now(),
            },
          },
        }));
      }
      break;

    case "agent_error":
      if (agent) {
        setState((prev) => ({
          ...prev,
          agentProgress: {
            ...prev.agentProgress,
            [agent]: {
              status: "error" as AgentStatus,
              message: (data.message as string) || "Error occurred",
            },
          },
        }));
      }
      break;

    case "agent_progress":
      // General progress update
      break;

    case "report_ready":
      setState((prev) => ({
        ...prev,
        data: data.data as InvestmentState,
        isLoading: false,
        isComplete: true,
      }));
      break;

    case "error":
      setState((prev) => ({
        ...prev,
        error: (data.message as string) || "Analysis failed",
        isLoading: false,
      }));
      break;
  }
}
