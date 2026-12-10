// ============================================================================
// InvestMind AI — Dashboard Page
// ============================================================================

"use client";

import { useAnalysis } from "@/hooks/use-analysis";
import { SearchBar } from "@/components/dashboard/search-bar";
import { AgentProgress } from "@/components/dashboard/agent-progress";
import { CompanyHeader } from "@/components/dashboard/company-header";
import { FinancialMetrics } from "@/components/dashboard/financial-metrics";
import { RecommendationCard } from "@/components/dashboard/recommendation-card";
import { ExplainableAI } from "@/components/dashboard/explainable-ai";
import { CommitteePanel } from "@/components/dashboard/committee-panel";
import { SWOTAnalysis } from "@/components/dashboard/swot-analysis";
import { BullBearCase } from "@/components/dashboard/bull-bear-case";

// Import charts
import { RevenueChart } from "@/components/charts/revenue-chart";
import { ProfitChart } from "@/components/charts/profit-chart";
import { SentimentChart } from "@/components/charts/sentiment-chart";
import { CompetitorChart } from "@/components/charts/competitor-chart";
import { RiskRadar } from "@/components/charts/risk-radar";
import { StockChart } from "@/components/charts/stock-chart";

// Import dynamic PDF button
import { PDFDownloadButton } from "@/components/pdf/download-button";

import { Sparkles, Moon, Sun, ArrowLeft, RefreshCw, Calendar, TrendingUp, AlertCircle, Building2, Newspaper, ShieldAlert, Users } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/animations/fade-in";

const PRESET_TICKERS = ["Apple", "Tesla", "Microsoft", "Nvidia", "Amazon"];

export default function DashboardPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const {
    data,
    isLoading,
    isComplete,
    error,
    agentProgress,
    resolvedCompany,
    elapsedTime,
    analyze,
    reset,
  } = useAnalysis();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handlePresetClick = (ticker: string) => {
    analyze(ticker);
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Dashboard Header */}
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/85 backdrop-blur-md">
        <div className="container max-w-6xl mx-auto flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors">
              <ArrowLeft className="h-3 w-3" /> Back
            </Link>
            <div className="h-4 w-[1px] bg-white/10" />
            <Link href="/" className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-400" />
              <span className="font-black text-white text-base">InvestMind AI</span>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="rounded-lg p-2 hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            )}
            {isComplete && (
              <button
                onClick={reset}
                className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white hover:bg-white/10"
              >
                <RefreshCw className="h-3 w-3" /> New Analysis
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="container max-w-6xl mx-auto px-6 py-10">
        <AnimatePresence mode="wait">
          {/* Initial Search view */}
          {!isLoading && !isComplete && !error && (
            <motion.div
              key="search-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-3xl mx-auto text-center py-20"
            >
              <h2 className="text-3xl font-black text-white mb-3">
                Research Any Asset Instantly
              </h2>
              <p className="text-sm text-slate-400 max-w-md mx-auto mb-8">
                Type the name of any publicly traded company. Our multi-agent framework will initiate audits, financial ratings, and news summaries.
              </p>

              <SearchBar onAnalyze={analyze} isLoading={isLoading} />

              {/* Preset buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                <span className="text-xs text-slate-500 mr-2">Suggestions:</span>
                {PRESET_TICKERS.map((ticker) => (
                  <button
                    key={ticker}
                    onClick={() => handlePresetClick(ticker)}
                    className="rounded-lg border border-white/5 bg-white/[0.02] hover:bg-white/5 px-3.5 py-1.5 text-xs text-slate-300 hover:text-white transition-colors"
                  >
                    {ticker}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Running Analysis Progress view */}
          {isLoading && (
            <motion.div
              key="progress-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-10"
            >
              {resolvedCompany && (
                <div className="text-center mb-8">
                  <h2 className="text-xl font-bold text-white">
                    Analyzing {resolvedCompany.name}
                  </h2>
                  <span className="mt-1.5 inline-block rounded-md bg-indigo-500/20 px-2.5 py-0.5 text-xs font-mono font-semibold text-indigo-300">
                    {resolvedCompany.ticker}
                  </span>
                </div>
              )}
              <AgentProgress agentProgress={agentProgress} elapsedTime={elapsedTime} />
            </motion.div>
          )}

          {/* Error view */}
          {error && (
            <motion.div
              key="error-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-md mx-auto text-center py-20"
            >
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h2 className="text-lg font-bold text-white mb-2">Analysis Failed</h2>
              <p className="text-sm text-slate-400 mb-6">{error}</p>
              <button
                onClick={reset}
                className="rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 text-sm font-semibold shadow-lg shadow-indigo-600/20"
              >
                Try Again
              </button>
            </motion.div>
          )}

          {/* Results layout view */}
          {isComplete && data && (
            <motion.div
              key="results-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              {/* Header section with PDF report download */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-white/5 pb-6">
                <div>
                  <h2 className="text-xl font-extrabold text-white">Research Dossier Compiled</h2>
                  <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Analyzed on {new Date(data.completedAt || "").toLocaleDateString()}</span>
                  </div>
                </div>
                <PDFDownloadButton state={data} />
              </div>

              {/* Company summary card */}
              {data.companyData && <CompanyHeader data={data.companyData} />}

              {/* Split row: Recommendation gauge and Explainable Factors */}
              <div className="grid gap-6 md:grid-cols-3">
                <div className="md:col-span-2">
                  {data.committeeData && <RecommendationCard data={data.committeeData} />}
                </div>
                <div>
                  {data.committeeData && <ExplainableAI data={data.committeeData} />}
                </div>
              </div>

              {/* Tab views selection */}
              <div className="border-b border-white/5">
                <div className="flex items-center gap-2 overflow-x-auto py-2">
                  <TabButton
                    active={activeTab === "overview"}
                    onClick={() => setActiveTab("overview")}
                    icon={<Building2 className="h-4 w-4" />}
                    label="Overview"
                  />
                  <TabButton
                    active={activeTab === "financials"}
                    onClick={() => setActiveTab("financials")}
                    icon={<TrendingUp className="h-4 w-4" />}
                    label="Financials"
                  />
                  <TabButton
                    active={activeTab === "competitors"}
                    onClick={() => setActiveTab("competitors")}
                    icon={<Users className="h-4 w-4" />}
                    label="Competitors"
                  />
                  <TabButton
                    active={activeTab === "sentiment"}
                    onClick={() => setActiveTab("sentiment")}
                    icon={<Newspaper className="h-4 w-4" />}
                    label="Sentiment"
                  />
                  <TabButton
                    active={activeTab === "risks"}
                    onClick={() => setActiveTab("risks")}
                    icon={<ShieldAlert className="h-4 w-4" />}
                    label="Risks"
                  />
                </div>
              </div>

              {/* Tab contents */}
              <div className="pt-2">
                <AnimatePresence mode="wait">
                  {activeTab === "overview" && (
                    <motion.div
                      key="tab-overview"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="space-y-6"
                    >
                      {/* SWOT and Committee */}
                      {data.committeeData && (
                        <>
                          <BullBearCase
                            bullCase={data.committeeData.bullCase}
                            bearCase={data.committeeData.bearCase}
                          />
                          <SWOTAnalysis swot={data.committeeData.swot} />
                          <CommitteePanel personas={data.committeeData.personas} />
                        </>
                      )}
                    </motion.div>
                  )}

                  {activeTab === "financials" && (
                    <motion.div
                      key="tab-financials"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      {data.financialData && (
                        <>
                          <FinancialMetrics metrics={data.financialData.metrics} />

                          {/* Historical Stock Price composed chart */}
                          <div className="glass-card rounded-2xl p-6">
                            <h3 className="text-base font-semibold text-white mb-4">Historical Performance</h3>
                            <StockChart data={data.financialData.historicalPrices} />
                          </div>

                          {/* Revenues and profits */}
                          <div className="grid gap-6 md:grid-cols-2">
                            <div className="glass-card rounded-2xl p-6">
                              <h3 className="text-base font-semibold text-white mb-4">Annual Revenue</h3>
                              <RevenueChart data={data.financialData.revenueHistory} />
                            </div>
                            <div className="glass-card rounded-2xl p-6">
                              <h3 className="text-base font-semibold text-white mb-4">Annual Net Income</h3>
                              <ProfitChart data={data.financialData.profitHistory} />
                            </div>
                          </div>
                        </>
                      )}
                    </motion.div>
                  )}

                  {activeTab === "competitors" && (
                    <motion.div
                      key="tab-competitors"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      {data.competitorData && (
                        <>
                          <div className="grid gap-6 md:grid-cols-2">
                            {/* Market Map bar chart */}
                            <div className="glass-card rounded-2xl p-6">
                              <h3 className="text-base font-semibold text-white mb-4">Peer Revenue Comparison</h3>
                              <CompetitorChart data={data.competitorData.revenueComparison} />
                            </div>

                            {/* Industry advantages list */}
                            <div className="glass-card rounded-2xl p-6 flex flex-col justify-between">
                              <div>
                                <h3 className="text-base font-semibold text-white mb-3">Competitive Positioning</h3>
                                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                                  {data.competitorData.industryPosition}
                                </p>
                              </div>
                              <div className="space-y-2">
                                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Strengths vs Peers</p>
                                {data.competitorData.competitiveAdvantages.slice(0, 3).map((adv, i) => (
                                  <div key={i} className="flex items-center gap-2 text-xs text-emerald-400">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                    <span>{adv}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Table details */}
                          <div className="glass-card rounded-2xl p-6 overflow-hidden">
                            <h3 className="text-base font-semibold text-white mb-4">Competitor Breakdown</h3>
                            <div className="overflow-x-auto">
                              <table className="w-full text-left text-sm border-collapse">
                                <thead>
                                  <tr className="border-b border-white/5 text-slate-400">
                                    <th className="pb-3 font-semibold">Competitor</th>
                                    <th className="pb-3 font-semibold">Market Cap</th>
                                    <th className="pb-3 font-semibold">Revenue</th>
                                    <th className="pb-3 font-semibold">Revenue Growth</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5 text-slate-300">
                                  {data.competitorData.competitors.map((peer, i) => (
                                    <tr key={i} className="hover:bg-white/[0.01] transition-colors">
                                      <td className="py-3.5 font-medium text-white">
                                        {peer.name} <span className="text-xs text-slate-500 font-mono">({peer.ticker})</span>
                                      </td>
                                      <td className="py-3.5">{peer.marketCap}</td>
                                      <td className="py-3.5">{peer.revenue}</td>
                                      <td className="py-3.5 text-emerald-400">+{peer.revenueGrowth}%</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </>
                      )}
                    </motion.div>
                  )}

                  {activeTab === "sentiment" && (
                    <motion.div
                      key="tab-sentiment"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      {data.newsData && (
                        <>
                          <div className="grid gap-6 md:grid-cols-3">
                            {/* Donut chart sentiment */}
                            <div className="glass-card rounded-2xl p-6 md:col-span-1">
                              <h3 className="text-base font-semibold text-white mb-2">Sentiment Breakdown</h3>
                              <SentimentChart
                                positive={data.newsData.sentimentDistribution.positive}
                                neutral={data.newsData.sentimentDistribution.neutral}
                                negative={data.newsData.sentimentDistribution.negative}
                              />
                            </div>

                            {/* Headlines highlights */}
                            <div className="glass-card rounded-2xl p-6 md:col-span-2">
                              <h3 className="text-base font-semibold text-white mb-4">Core Media Bulletins</h3>
                              <ul className="space-y-3">
                                {data.newsData.majorNews.map((headline, idx) => (
                                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                                    <span>{headline}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {/* Articles list */}
                          <div className="glass-card rounded-2xl p-6">
                            <h3 className="text-base font-semibold text-white mb-4">Recent Press Coverage</h3>
                            <div className="space-y-4">
                              {data.newsData.articles.slice(0, 5).map((article, i) => (
                                <div key={i} className="border-b border-white/5 pb-4 last:border-b-0 last:pb-0">
                                  <div className="flex items-start justify-between gap-4">
                                    <h4 className="text-sm font-semibold text-white hover:text-indigo-400 transition-colors">
                                      <a href={article.url} target="_blank" rel="noopener noreferrer">
                                        {article.title}
                                      </a>
                                    </h4>
                                    <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                      article.sentiment === "Positive"
                                        ? "bg-emerald-500/10 text-emerald-400"
                                        : article.sentiment === "Negative"
                                        ? "bg-red-500/10 text-red-400"
                                        : "bg-white/5 text-slate-400"
                                    }`}>
                                      {article.sentiment}
                                    </span>
                                  </div>
                                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">{article.description}</p>
                                  <div className="flex items-center gap-3 text-[10px] text-slate-500 mt-2">
                                    <span>{article.source}</span>
                                    <span>•</span>
                                    <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </>
                      )}
                    </motion.div>
                  )}

                  {activeTab === "risks" && (
                    <motion.div
                      key="tab-risks"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      {data.riskData && (
                        <>
                          <div className="grid gap-6 md:grid-cols-3">
                            {/* Radar chart */}
                            <div className="glass-card rounded-2xl p-6 md:col-span-1">
                              <h3 className="text-base font-semibold text-white mb-4">Risk Profile Audit</h3>
                              <RiskRadar data={data.riskData} />
                            </div>

                            {/* Risk audit breakdown list */}
                            <div className="glass-card rounded-2xl p-6 md:col-span-2 flex flex-col justify-between">
                              <div>
                                <h3 className="text-base font-semibold text-white mb-4">Top Vulnerabilities</h3>
                                <ul className="space-y-3">
                                  {data.riskData.riskFactors.map((fact, i) => (
                                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-400 flex-shrink-0" />
                                      <span>{fact}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div className="border-t border-white/5 pt-4 mt-4">
                                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Mitigating Safeguards</h4>
                                <ul className="space-y-1.5">
                                  {data.riskData.mitigatingFactors.slice(0, 2).map((mit, i) => (
                                    <li key={i} className="flex items-center gap-2 text-xs text-emerald-400">
                                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                      <span>{mit}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>

                          {/* Detail metrics */}
                          <div className="glass-card rounded-2xl p-6">
                            <h3 className="text-base font-semibold text-white mb-4">Risk Dimensions Detail</h3>
                            <div className="space-y-4">
                              {[
                                data.riskData.marketRisk,
                                data.riskData.financialRisk,
                                data.riskData.industryRisk,
                                data.riskData.regulatoryRisk,
                                data.riskData.valuationRisk,
                                data.riskData.competitionRisk,
                              ].map((r, i) => (
                                <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-4 last:border-b-0 last:pb-0">
                                  <div className="max-w-xl">
                                    <h4 className="text-sm font-semibold text-white">{r.name}</h4>
                                    <p className="text-xs text-slate-400 mt-0.5">{r.description}</p>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs text-slate-500">Risk Factor</span>
                                    <span className={`text-sm font-bold font-mono px-2 py-0.5 rounded ${
                                      r.score >= 7
                                        ? "bg-red-500/10 text-red-400"
                                        : r.score >= 4
                                        ? "bg-amber-500/10 text-amber-400"
                                        : "bg-emerald-500/10 text-emerald-400"
                                    }`}>
                                      {r.score}/10
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Tab Button Component
// ---------------------------------------------------------------------------

function TabButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all ${
        active
          ? "bg-white/10 text-white border border-white/10 shadow"
          : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
