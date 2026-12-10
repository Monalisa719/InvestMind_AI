// ============================================================================
// InvestMind AI — Dashboard Component
// ============================================================================

"use client";

import { useAnalysis } from "@/hooks/use-analysis";
import { FadeIn, StaggerContainer as FadeInStagger } from "../animations/fade-in";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import { StockChart } from "../charts/stock-chart";
import { RevenueChart } from "../charts/revenue-chart";
import { ProfitChart } from "../charts/profit-chart";
import { CompetitorChart } from "../charts/competitor-chart";
import { SentimentChart } from "../charts/sentiment-chart";
import { RiskRadar } from "../charts/risk-radar";
import { ScoreGauge } from "../charts/score-gauge";
import { AnimatedCounter as Counter } from "../animations/counter";
import { Button } from "../ui/button";
import { Download, AlertTriangle, TrendingUp, TrendingDown, Target, Zap, Info, Building2 } from "lucide-react";
import { LoadingSkeleton } from "../animations/loading-skeleton";
import { toPng } from "html-to-image";
import jsPDF from "jspdf";
import { useState } from "react";
import { PulseDot } from "../animations/pulse-dot";

export function Dashboard({ 
  symbol, 
  analysisState 
}: { 
  symbol: string; 
  analysisState: ReturnType<typeof useAnalysis>["state"] 
}) {
  const [downloading, setDownloading] = useState(false);
  const { data, status, agents } = analysisState;

  if (status === "idle") return null;

  const isLoading = status === "analyzing";
  const isComplete = status === "complete";
  const hasError = status === "error";

  const downloadReport = async () => {
    setDownloading(true);
    try {
      const dashboardElement = document.getElementById("report-dashboard");
      if (!dashboardElement) return;

      const imgData = await toPng(dashboardElement, {
        backgroundColor: "#0a0a0f",
        pixelRatio: 2,
        filter: (node) => {
          // Skip external images (like the logo) to prevent CORS Event {} errors
          return (node as HTMLElement).tagName !== 'IMG';
        }
      });

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "px",
        format: "a4",
      });

      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${symbol}-InvestMind-Report.pdf`);
    } catch (error) {
      console.error("PDF generation failed:", error);
    } finally {
      setDownloading(false);
    }
  };

  const recommendationColor = 
    data?.committeeData?.recommendation === "INVEST" ? "text-emerald-500" : 
    data?.committeeData?.recommendation === "HOLD" ? "text-amber-500" : 
    "text-rose-500";
    
  const recommendationBg = 
    data?.committeeData?.recommendation === "INVEST" ? "bg-emerald-500/10 border-emerald-500/20" : 
    data?.committeeData?.recommendation === "HOLD" ? "bg-amber-500/10 border-amber-500/20" : 
    "bg-rose-500/10 border-rose-500/20";

  // Helpers for Header Data
  const historicalLast = data?.financialData?.historicalPrices?.length
    ? data.financialData.historicalPrices[data.financialData.historicalPrices.length - 1].close
    : 0;
  const historicalFirst = data?.financialData?.historicalPrices?.length
    ? data.financialData.historicalPrices[data.financialData.historicalPrices.length - 1].open
    : 0;
    
  const lastPrice = data?.financialData?.currentPrice || historicalLast;
  const priceChange = data?.financialData?.priceChange || (historicalLast - historicalFirst);
  const priceChangePct = data?.financialData?.priceChangePct || (historicalFirst ? (priceChange / historicalFirst) * 100 : 0);
  const isPositive = priceChange >= 0;

  return (
    <div className="w-full max-w-[1600px] mx-auto py-12 space-y-10" id="report-dashboard">
      
      {/* HEADER */}
      <FadeIn>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 glass-panel p-8 rounded-3xl">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                {(data?.companyData?.name || symbol || "?").charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                  {data?.companyData?.name || symbol}
                </h2>
                <Badge variant="outline" className="bg-slate-100 dark:bg-white/5 font-mono text-sm border-slate-200 dark:border-white/10 text-slate-900 dark:text-white">{data?.companyData?.ticker || symbol}</Badge>
                <Badge variant="outline" className="bg-slate-100 dark:bg-white/5 text-sm border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300">
                  {data?.companyData?.exchange || "NASDAQ/NYSE"}
                </Badge>
              </div>
              <div className="flex items-center gap-6 mt-3 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-semibold text-slate-900 dark:text-white">${lastPrice.toFixed(2)}</span>
                  <span className={`font-medium ${isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'} flex items-center`}>
                    {isPositive ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                    {isPositive ? '+' : ''}{priceChange.toFixed(2)} ({priceChangePct.toFixed(2)}%)
                  </span>
                </div>
                <div className="h-4 w-px bg-slate-300 dark:bg-white/10"></div>
                <div className="text-slate-500 dark:text-slate-400">
                  Market Cap: <span className="text-slate-900 dark:text-white font-medium">{data?.companyData?.marketCap || "N/A"}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex gap-3">
            <Button 
              variant="default" 
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/40 hover:-translate-y-0.5 transition-all duration-300 rounded-xl h-11 px-6" 
              disabled={!isComplete || downloading}
              onClick={downloadReport}
            >
              <Download className="w-4 h-4 mr-2" />
              {downloading ? "Generating PDF..." : "Export Report"}
            </Button>
          </div>
        </div>
      </FadeIn>

      {/* ROW 1: Verdict, Risk, Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Committee Verdict (HERO CARD) */}
        <div className="lg:col-span-5">
          <FadeIn delay={0.1} className="h-full">
            <Card className={`h-[500px] border-2 ${isComplete ? recommendationBg : 'glass-card'} overflow-hidden relative flex flex-col items-center justify-center text-center p-8 transition-all duration-500 hover:shadow-[0_0_40px_rgba(99,102,241,0.2)] hover:-translate-y-2`}>
              {isComplete && (
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-current to-transparent opacity-50" />
              )}
              
              <div className="absolute top-6 left-6 text-slate-500 dark:text-slate-400 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider">
                <Target className="w-4 h-4 text-primary" />
                Committee Verdict
              </div>

              {isLoading ? (
                <LoadingSkeleton type="score" />
              ) : (
                <>
                  <div className="relative">
                    {/* Glowing background behind score */}
                    <div className="absolute inset-0 bg-current opacity-5 blur-3xl rounded-full scale-150" style={{ color: recommendationColor.replace('text-', '') }}></div>
                    <h3 className={`text-6xl font-black tracking-tighter ${recommendationColor} drop-shadow-[0_0_15px_currentColor] mb-4 relative z-10`}>
                      {data?.committeeData?.recommendation || "N/A"}
                    </h3>
                  </div>
                  
                  <div className="w-64 h-64 mt-2 relative z-10">
                    <ScoreGauge score={data?.committeeData?.confidenceScore || 0} />
                  </div>
                  
                  <div className="flex items-center gap-4 mt-6 z-10">
                    <Badge variant="outline" className="bg-white/80 dark:bg-background/50 backdrop-blur-md py-2 px-4 text-base border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200">
                      <Zap className="w-4 h-4 mr-2 text-primary" />
                      Confidence: <Counter value={data?.committeeData?.confidenceScore || 0} suffix="%" className="ml-1 font-bold text-slate-900 dark:text-white" />
                    </Badge>
                    <Badge variant="outline" className="bg-white/80 dark:bg-background/50 backdrop-blur-md py-2 px-4 text-base border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200">
                      Score: <Counter value={data?.committeeData?.investmentScore || 0} className="ml-1 font-bold text-slate-900 dark:text-white" />/100
                    </Badge>
                  </div>
                </>
              )}
            </Card>
          </FadeIn>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-8">
          {/* Risk Assessment */}
          <FadeIn delay={0.2} className="flex-1">
            <Card className="glass-card h-full p-6">
              <CardHeader className="p-0 mb-4">
                <CardTitle className="flex items-center gap-2 text-xl">
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                  Risk Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 h-[280px]">
                {isLoading ? <LoadingSkeleton type="chart" /> : (data?.riskData ? <RiskRadar data={data.riskData} /> : null)}
              </CardContent>
            </Card>
          </FadeIn>

          {/* Executive Summary */}
          <FadeIn delay={0.3} className="flex-1">
            <Card className="glass-card h-full p-6">
              <CardHeader className="p-0 mb-4">
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Info className="w-5 h-5 text-indigo-400" />
                  Executive Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 h-[120px]">
                {isLoading ? (
                  <div className="space-y-4">
                    <LoadingSkeleton type="text" />
                    <LoadingSkeleton type="text" />
                  </div>
                ) : (
                  <ScrollArea className="h-full pr-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                    {data?.committeeData?.investmentThesis || "No summary available."}
                  </ScrollArea>
                )}
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </div>

      {/* ROW 2: Financials & Competitors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <FadeIn delay={0.4}>
          <Card className="glass-card p-6 h-[400px]">
            <CardHeader className="p-0 mb-6">
              <CardTitle className="flex items-center gap-2 text-xl text-slate-900 dark:text-white">
                <TrendingUp className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
                Financial Performance
              </CardTitle>
              <CardDescription className="text-slate-500 dark:text-slate-400">Revenue & Profit Trajectory (Past 5 Years)</CardDescription>
            </CardHeader>
            <CardContent className="p-0 h-[280px]">
              {isLoading ? <LoadingSkeleton type="chart" /> : <RevenueChart data={data?.financialData?.revenueHistory || []} />}
            </CardContent>
          </Card>
        </FadeIn>
        
        <FadeIn delay={0.5}>
          <Card className="glass-card p-6 h-[400px]">
            <CardHeader className="p-0 mb-6">
              <CardTitle className="text-xl text-slate-900 dark:text-white">Competitor Comparison</CardTitle>
              <CardDescription className="text-slate-500 dark:text-slate-400">Benchmarking vs Top Industry Peers</CardDescription>
            </CardHeader>
            <CardContent className="p-0 h-[280px]">
              {isLoading ? <LoadingSkeleton type="chart" /> : <CompetitorChart data={data?.competitorData?.revenueComparison || []} />}
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      {/* ROW 3: Sentiment & News */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <FadeIn delay={0.6}>
          <Card className="glass-card p-6 h-[400px]">
            <CardHeader className="p-0 mb-6">
              <CardTitle className="text-xl text-slate-900 dark:text-white">Market Sentiment</CardTitle>
              <CardDescription className="text-slate-500 dark:text-slate-400">Analysis of recent news and social media perception</CardDescription>
            </CardHeader>
            <CardContent className="p-0 h-[280px]">
              {isLoading ? <LoadingSkeleton type="chart" /> : <SentimentChart positive={data?.newsData?.sentimentDistribution.positive || 0} neutral={data?.newsData?.sentimentDistribution.neutral || 0} negative={data?.newsData?.sentimentDistribution.negative || 0} />}
            </CardContent>
          </Card>
        </FadeIn>
        
        <FadeIn delay={0.7}>
          <Card className="glass-card p-6 h-[400px]">
            <CardHeader className="p-0 mb-6">
              <CardTitle className="text-xl text-slate-900 dark:text-white">Major Catalysts & News</CardTitle>
              <CardDescription className="text-slate-500 dark:text-slate-400">Key recent events driving market perception</CardDescription>
            </CardHeader>
            <CardContent className="p-0 h-[280px]">
              {isLoading ? (
                <div className="space-y-4">
                  <LoadingSkeleton type="text" />
                  <LoadingSkeleton type="text" />
                  <LoadingSkeleton type="text" />
                </div>
              ) : (
                <ScrollArea className="h-full pr-4">
                  <ul className="space-y-4">
                    {data?.newsData?.majorNews?.map((news, i) => (
                      <li key={i} className="flex gap-3 text-sm text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-white/5 p-4 rounded-xl border border-slate-200 dark:border-white/5">
                        <span className="text-indigo-600 dark:text-indigo-400 mt-0.5">■</span>
                        {news}
                      </li>
                    )) || <p className="text-slate-500 italic">No major news catalysts identified.</p>}
                  </ul>
                </ScrollArea>
              )}
            </CardContent>
          </Card>
        </FadeIn>
      </div>
      
      {/* ROW 4: Detailed Thesis (Bull/Bear) */}
      <FadeIn delay={0.8}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="glass-card p-6 border-t-4 border-t-emerald-500/50">
            <CardHeader className="p-0 mb-4">
              <CardTitle className="text-xl text-emerald-400">The Bull Case</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {isLoading ? (
                <LoadingSkeleton type="text" />
              ) : (
                <ul className="space-y-3">
                  {data?.committeeData?.bullCase?.map((point, i) => (
                    <li key={i} className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                      <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-500 shrink-0 mt-0.5" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
          
          <Card className="glass-card p-6 border-t-4 border-t-rose-500/50">
            <CardHeader className="p-0 mb-4">
              <CardTitle className="text-xl text-rose-400">The Bear Case</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {isLoading ? (
                <LoadingSkeleton type="text" />
              ) : (
                <ul className="space-y-3">
                  {data?.committeeData?.bearCase?.map((point, i) => (
                    <li key={i} className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                      <TrendingDown className="w-4 h-4 text-rose-600 dark:text-rose-500 shrink-0 mt-0.5" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </FadeIn>

      <FadeIn delay={0.9}>
        <Card className="glass-card p-8">
          <CardHeader className="p-0 mb-6">
            <CardTitle className="text-2xl">Detailed Reasoning</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="space-y-4">
                <LoadingSkeleton type="text" />
                <LoadingSkeleton type="text" />
              </div>
            ) : (
              <div className="prose prose-slate dark:prose-invert max-w-none text-base leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                {data?.committeeData?.reasoning?.join("\n\n") || "Reasoning will be displayed here once analysis is complete."}
              </div>
            )}
          </CardContent>
        </Card>
      </FadeIn>

    </div>
  );
}
