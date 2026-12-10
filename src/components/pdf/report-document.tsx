// ============================================================================
// InvestMind AI — React-PDF Report Document
// ============================================================================

import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";
import type { InvestmentState } from "@/types";
import { Recommendation } from "@/types";

// Register fonts
Font.register({
  family: "Helvetica",
  fonts: [
    { src: "https://fonts.gstatic.com/s/helvetica/v0/placeholder.ttf", fontWeight: "normal" },
  ],
});

// Styling
const styles = StyleSheet.create({
  page: {
    padding: 40,
    backgroundColor: "#ffffff",
    fontFamily: "Helvetica",
    fontSize: 10,
    color: "#1e293b",
    lineHeight: 1.5,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
    paddingBottom: 8,
    marginBottom: 20,
  },
  headerLeft: {
    fontSize: 8,
    color: "#64748b",
    fontWeight: "bold",
  },
  headerRight: {
    fontSize: 8,
    color: "#64748b",
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    paddingTop: 8,
    fontSize: 8,
    color: "#94a3b8",
  },
  // Cover Page
  cover: {
    padding: 60,
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#0f172a",
    color: "#ffffff",
  },
  coverBrand: {
    fontSize: 14,
    color: "#6366f1",
    marginBottom: 20,
    letterSpacing: 2,
  },
  coverTitle: {
    fontSize: 32,
    marginBottom: 8,
    color: "#ffffff",
  },
  coverSubtitle: {
    fontSize: 18,
    color: "#94a3b8",
    marginBottom: 40,
  },
  coverMeta: {
    marginTop: 40,
    borderTopWidth: 1,
    borderTopColor: "#334155",
    paddingTop: 20,
  },
  coverMetaRow: {
    flexDirection: "row",
    marginBottom: 8,
  },
  coverMetaLabel: {
    width: 120,
    color: "#94a3b8",
  },
  coverMetaValue: {
    color: "#f8fafc",
  },
  coverBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    fontSize: 14,
    color: "#ffffff",
    marginTop: 15,
  },
  // Document Structure
  title: {
    fontSize: 20,
    marginBottom: 15,
    color: "#0f172a",
    borderBottomWidth: 2,
    borderBottomColor: "#6366f1",
    paddingBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    marginTop: 15,
    marginBottom: 8,
    color: "#1e293b",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
    paddingBottom: 3,
  },
  paragraph: {
    marginBottom: 10,
    textAlign: "justify",
  },
  list: {
    marginBottom: 10,
  },
  listItem: {
    flexDirection: "row",
    marginBottom: 4,
  },
  listBullet: {
    width: 12,
    color: "#6366f1",
  },
  listContent: {
    flex: 1,
  },
  // Table styles
  table: {
    width: "auto",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRightWidth: 0,
    borderBottomWidth: 0,
    marginVertical: 15,
  },
  tableRow: {
    margin: "auto",
    flexDirection: "row",
  },
  tableColHeader: {
    width: "25%",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderLeftWidth: 0,
    borderTopWidth: 0,
    backgroundColor: "#f8fafc",
    padding: 6,
  },
  tableCol: {
    width: "25%",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderLeftWidth: 0,
    borderTopWidth: 0,
    padding: 6,
  },
  tableCellHeader: {
    fontSize: 9,
    color: "#0f172a",
  },
  tableCell: {
    fontSize: 8,
    color: "#334155",
  },
  // Quadrants (SWOT)
  grid2x2: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginVertical: 10,
  },
  gridBox: {
    width: "48%",
    margin: "1%",
    padding: 10,
    borderRadius: 4,
    borderWidth: 1,
  },
  gridBoxTitle: {
    fontSize: 10,
    marginBottom: 5,
  },
  gridBoxContent: {
    fontSize: 8,
    lineHeight: 1.4,
  },
});

interface ReportDocumentProps {
  state: InvestmentState;
}

export function InvestmentReportDocument({ state }: ReportDocumentProps) {
  const {
    companyName,
    ticker,
    companyData,
    financialData,
    newsData,
    competitorData,
    riskData,
    committeeData,
    completedAt,
  } = state;

  if (!companyData || !financialData || !newsData || !competitorData || !riskData || !committeeData) {
    return (
      <Document>
        <Page size="A4" style={styles.page}>
          <Text>Report is not fully loaded. Missing agent data sections.</Text>
        </Page>
      </Document>
    );
  }

  // Set recommendation color
  let recColor = "#f59e0b"; // HOLD
  if (committeeData.recommendation === Recommendation.STRONG_INVEST) recColor = "#10b981";
  if (committeeData.recommendation === Recommendation.INVEST) recColor = "#22c55e";
  if (committeeData.recommendation === Recommendation.PASS) recColor = "#ef4444";

  const dateStr = completedAt
    ? new Date(completedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });

  return (
    <Document>
      {/* Cover Page */}
      <Page size="A4" style={styles.cover}>
        <Text style={styles.coverBrand}>INVESTMIND AI</Text>
        <Text style={styles.coverTitle}>{companyName}</Text>
        <Text style={styles.coverSubtitle}>
          Multi-Agent Investment Research & Recommendation Report
        </Text>

        <View style={styles.coverMeta}>
          <View style={styles.coverMetaRow}>
            <Text style={styles.coverMetaLabel}>Ticker Symbol:</Text>
            <Text style={styles.coverMetaValue}>{ticker}</Text>
          </View>
          <View style={styles.coverMetaRow}>
            <Text style={styles.coverMetaLabel}>Industry:</Text>
            <Text style={styles.coverMetaValue}>{companyData.industry}</Text>
          </View>
          <View style={styles.coverMetaRow}>
            <Text style={styles.coverMetaLabel}>Sector:</Text>
            <Text style={styles.coverMetaValue}>{companyData.sector}</Text>
          </View>
          <View style={styles.coverMetaRow}>
            <Text style={styles.coverMetaLabel}>Date Generated:</Text>
            <Text style={styles.coverMetaValue}>{dateStr}</Text>
          </View>
          <View style={styles.coverMetaRow}>
            <Text style={styles.coverMetaLabel}>Recommendation:</Text>
            <View style={[styles.coverBadge, { backgroundColor: recColor }]}>
              <Text>{committeeData.recommendation}</Text>
            </View>
          </View>
        </View>
      </Page>

      {/* Page 2: Executive Summary & Recommendation details */}
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.headerLeft}>InvestMind AI | {companyName} ({ticker})</Text>
          <Text style={styles.headerRight}>Executive Summary</Text>
        </View>

        <Text style={styles.title}>Executive Summary</Text>

        <Text style={styles.subtitle}>Investment Thesis</Text>
        <Text style={styles.paragraph}>{committeeData.investmentThesis}</Text>

        <Text style={styles.subtitle}>Committee Scores</Text>
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginVertical: 10 }}>
          <View>
            <Text style={{ fontSize: 8, color: "#64748b" }}>Overall Investment Score</Text>
            <Text style={{ fontSize: 16, color: recColor, fontWeight: "bold" }}>
              {committeeData.investmentScore}/100
            </Text>
          </View>
          <View>
            <Text style={{ fontSize: 8, color: "#64748b" }}>Decision Confidence</Text>
            <Text style={{ fontSize: 16, color: "#6366f1", fontWeight: "bold" }}>
              {committeeData.confidenceScore}%
            </Text>
          </View>
          <View>
            <Text style={{ fontSize: 8, color: "#64748b" }}>Synthesized Risk Level</Text>
            <Text style={{ fontSize: 16, color: "#ef4444", fontWeight: "bold" }}>
              {committeeData.riskLevel}
            </Text>
          </View>
        </View>

        <Text style={styles.subtitle}>SWOT Analysis</Text>
        <View style={styles.grid2x2}>
          <View style={[styles.gridBox, { backgroundColor: "#f0fdf4", borderColor: "#bbf7d0" }]}>
            <Text style={[styles.gridBoxTitle, { color: "#16a34a" }]}>Strengths</Text>
            <View style={styles.list}>
              {committeeData.swot.strengths.slice(0, 4).map((s, i) => (
                <View key={i} style={styles.listItem}>
                  <Text style={[styles.listBullet, { color: "#16a34a" }]}>•</Text>
                  <Text style={styles.gridBoxContent}>{s}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={[styles.gridBox, { backgroundColor: "#fffbeb", borderColor: "#fde68a" }]}>
            <Text style={[styles.gridBoxTitle, { color: "#d97706" }]}>Weaknesses</Text>
            <View style={styles.list}>
              {committeeData.swot.weaknesses.slice(0, 4).map((w, i) => (
                <View key={i} style={styles.listItem}>
                  <Text style={[styles.listBullet, { color: "#d97706" }]}>•</Text>
                  <Text style={styles.gridBoxContent}>{w}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={[styles.gridBox, { backgroundColor: "#eef2ff", borderColor: "#c7d2fe" }]}>
            <Text style={[styles.gridBoxTitle, { color: "#4f46e5" }]}>Opportunities</Text>
            <View style={styles.list}>
              {committeeData.swot.opportunities.slice(0, 4).map((o, i) => (
                <View key={i} style={styles.listItem}>
                  <Text style={[styles.listBullet, { color: "#4f46e5" }]}>•</Text>
                  <Text style={styles.gridBoxContent}>{o}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={[styles.gridBox, { backgroundColor: "#fef2f2", borderColor: "#fecaca" }]}>
            <Text style={[styles.gridBoxTitle, { color: "#dc2626" }]}>Threats</Text>
            <View style={styles.list}>
              {committeeData.swot.threats.slice(0, 4).map((t, i) => (
                <View key={i} style={styles.listItem}>
                  <Text style={[styles.listBullet, { color: "#dc2626" }]}>•</Text>
                  <Text style={styles.gridBoxContent}>{t}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Text>Confidential Report | Generated by InvestMind AI</Text>
          <Text>Page 2</Text>
        </View>
      </Page>

      {/* Page 3: Company Overview & Competitor Analysis */}
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.headerLeft}>InvestMind AI | {companyName} ({ticker})</Text>
          <Text style={styles.headerRight}>Company & Competitors</Text>
        </View>

        <Text style={styles.title}>Company Fundamentals</Text>
        <Text style={styles.paragraph}>{companyData.description}</Text>

        <Text style={styles.subtitle}>Business Model & Economic Moat</Text>
        <Text style={styles.paragraph}>{companyData.businessModel}</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: "bold" }}>Competitive Advantage: </Text>
          {companyData.competitiveAdvantage}
        </Text>

        <Text style={styles.subtitle}>Growth Opportunities</Text>
        <View style={styles.list}>
          {companyData.growthOpportunities.map((op, i) => (
            <View key={i} style={styles.listItem}>
              <Text style={styles.listBullet}>✓</Text>
              <Text style={styles.listContent}>{op}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.title}>Competitor Analysis</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: "bold" }}>Industry Positioning: </Text>
          {competitorData.industryPosition}
        </Text>

        <Text style={styles.subtitle}>Key Competitors</Text>
        <View style={styles.table}>
          <View style={styles.tableRow}>
            <View style={styles.tableColHeader}><Text style={styles.tableCellHeader}>Competitor</Text></View>
            <View style={styles.tableColHeader}><Text style={styles.tableCellHeader}>Market Cap</Text></View>
            <View style={styles.tableColHeader}><Text style={styles.tableCellHeader}>Revenue</Text></View>
            <View style={styles.tableColHeader}><Text style={styles.tableCellHeader}>Revenue Growth</Text></View>
          </View>
          {competitorData.competitors.map((comp, idx) => (
            <View key={idx} style={styles.tableRow}>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>{comp.name} ({comp.ticker})</Text>
              </View>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>{comp.marketCap}</Text>
              </View>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>{comp.revenue}</Text>
              </View>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>{comp.revenueGrowth}%</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <Text>Confidential Report | Generated by InvestMind AI</Text>
          <Text>Page 3</Text>
        </View>
      </Page>

      {/* Page 4: Financial Analysis & Valuation */}
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.headerLeft}>InvestMind AI | {companyName} ({ticker})</Text>
          <Text style={styles.headerRight}>Financial Analysis</Text>
        </View>

        <Text style={styles.title}>Financial Performance</Text>
        <Text style={styles.paragraph}>
          Historical financial metrics demonstrate a revenue growth rate of {financialData.revenueGrowth}% and a net profit growth rate of {financialData.profitGrowth}% over the observed quarters. The company generates a free cash flow of approximately {financialData.freeCashFlow} with an EBITDA of {financialData.ebitda}.
        </Text>

        <Text style={styles.subtitle}>Key Financial Metrics</Text>
        <View style={styles.table}>
          <View style={styles.tableRow}>
            <View style={styles.tableColHeader}><Text style={styles.tableCellHeader}>Metric</Text></View>
            <View style={styles.tableColHeader}><Text style={styles.tableCellHeader}>Value</Text></View>
            <View style={{ width: "50%", borderStyle: "solid", borderWidth: 1, borderColor: "#e2e8f0", borderLeftWidth: 0, borderTopWidth: 0, backgroundColor: "#f8fafc", padding: 6 }}>
              <Text style={styles.tableCellHeader}>Implication</Text>
            </View>
          </View>
          {financialData.metrics.slice(0, 6).map((m, idx) => (
            <View key={idx} style={styles.tableRow}>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>{m.label}</Text>
              </View>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>{m.value}</Text>
              </View>
              <View style={{ width: "50%", borderStyle: "solid", borderWidth: 1, borderColor: "#e2e8f0", borderLeftWidth: 0, borderTopWidth: 0, padding: 6 }}>
                <Text style={styles.tableCell}>{m.description}</Text>
              </View>
            </View>
          ))}
        </View>

        <Text style={styles.subtitle}>Historical Performance Trend</Text>
        <View style={styles.table}>
          <View style={styles.tableRow}>
            <View style={styles.tableColHeader}><Text style={styles.tableCellHeader}>Year</Text></View>
            <View style={styles.tableColHeader}><Text style={styles.tableCellHeader}>Annual Revenue</Text></View>
            <View style={styles.tableColHeader}><Text style={styles.tableCellHeader}>Annual Profit</Text></View>
          </View>
          {financialData.revenueHistory.map((h, idx) => (
            <View key={idx} style={styles.tableRow}>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>{h.year}</Text>
              </View>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>{h.label || `${(h.value / 1e9).toFixed(1)}B`}</Text>
              </View>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>
                  {financialData.profitHistory[idx]?.label || 
                   `${(financialData.profitHistory[idx]?.value / 1e9).toFixed(1)}B`}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <Text>Confidential Report | Generated by InvestMind AI</Text>
          <Text>Page 4</Text>
        </View>
      </Page>

      {/* Page 5: Risk Assessment & News Sentiment */}
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.headerLeft}>InvestMind AI | {companyName} ({ticker})</Text>
          <Text style={styles.headerRight}>Risk & Sentiment</Text>
        </View>

        <Text style={styles.title}>Risk Assessment</Text>
        <Text style={styles.paragraph}>
          The risk assessment agent evaluated six core categories. The company has a overall risk level of {riskData.overallRiskLevel}. Below is the category breakdown (scores rated 1-10, with 10 being extreme risk).
        </Text>

        <View style={styles.table}>
          <View style={styles.tableRow}>
            <View style={styles.tableColHeader}><Text style={styles.tableCellHeader}>Risk Category</Text></View>
            <View style={styles.tableColHeader}><Text style={styles.tableCellHeader}>Score</Text></View>
            <View style={{ width: "50%", borderStyle: "solid", borderWidth: 1, borderColor: "#e2e8f0", borderLeftWidth: 0, borderTopWidth: 0, backgroundColor: "#f8fafc", padding: 6 }}>
              <Text style={styles.tableCellHeader}>Description</Text>
            </View>
          </View>
          {[
            riskData.marketRisk,
            riskData.financialRisk,
            riskData.industryRisk,
            riskData.regulatoryRisk,
            riskData.valuationRisk,
            riskData.competitionRisk,
          ].map((r, idx) => (
            <View key={idx} style={styles.tableRow}>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>{r.name}</Text>
              </View>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>{r.score}/10</Text>
              </View>
              <View style={{ width: "50%", borderStyle: "solid", borderWidth: 1, borderColor: "#e2e8f0", borderLeftWidth: 0, borderTopWidth: 0, padding: 6 }}>
                <Text style={styles.tableCell}>{r.description}</Text>
              </View>
            </View>
          ))}
        </View>

        <Text style={styles.subtitle}>Top Critical Risk Factors</Text>
        <View style={styles.list}>
          {riskData.riskFactors.slice(0, 3).map((f, i) => (
            <View key={i} style={styles.listItem}>
              <Text style={[styles.listBullet, { color: "#ef4444" }]}>•</Text>
              <Text style={styles.listContent}>{f}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.subtitle}>Mitigating Factors</Text>
        <View style={styles.list}>
          {riskData.mitigatingFactors.slice(0, 3).map((f, i) => (
            <View key={i} style={styles.listItem}>
              <Text style={[styles.listBullet, { color: "#10b981" }]}>✓</Text>
              <Text style={styles.listContent}>{f}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.title}>News & Sentiment Analysis</Text>
        <Text style={styles.paragraph}>
          Market sentiment is evaluated as {newsData.overallSentiment}. Sentiment distribution: Positive ({newsData.sentimentDistribution.positive}%), Neutral ({newsData.sentimentDistribution.neutral}%), Negative ({newsData.sentimentDistribution.negative}%).
        </Text>

        <Text style={styles.subtitle}>Major News Headlines Analyzed</Text>
        <View style={styles.list}>
          {newsData.majorNews.slice(0, 4).map((headline, i) => (
            <View key={i} style={styles.listItem}>
              <Text style={styles.listBullet}>-</Text>
              <Text style={styles.listContent}>{headline}</Text>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <Text>Confidential Report | Generated by InvestMind AI</Text>
          <Text>Page 5</Text>
        </View>
      </Page>

      {/* Page 6: Committee Discussion & Recommendations */}
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.headerLeft}>InvestMind AI | {companyName} ({ticker})</Text>
          <Text style={styles.headerRight}>Investment Committee</Text>
        </View>

        <Text style={styles.title}>Investment Committee Consensus</Text>
        <Text style={styles.paragraph}>
          The Investment Committee convened to review all agent outputs. The committee consists of simulated avatars representing four distinct investment paradigms.
        </Text>

        <Text style={styles.subtitle}>Committee Voting & Views</Text>
        {committeeData.personas.map((p, idx) => (
          <View key={idx} style={{ marginBottom: 15, padding: 10, backgroundColor: "#f8fafc", borderRadius: 4 }}>
            <Text style={{ fontWeight: "bold", fontSize: 11, color: "#0f172a" }}>
              {p.name} ({p.title}) — VOTE: {p.vote} (Confidence: {p.confidence}%)
            </Text>
            <Text style={{ fontStyle: "italic", marginTop: 4, color: "#475569" }}>
              &ldquo;{p.reasoning}&rdquo;
            </Text>
          </View>
        ))}

        <Text style={styles.subtitle}>Detailed Bull/Bear Analysis</Text>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <View style={{ width: "48%" }}>
            <Text style={{ fontWeight: "bold", color: "#16a34a", marginBottom: 5 }}>Bull Case Details</Text>
            <View style={styles.list}>
              {committeeData.bullCase.slice(0, 4).map((b, i) => (
                <View key={i} style={styles.listItem}>
                  <Text style={[styles.listBullet, { color: "#16a34a" }]}>•</Text>
                  <Text style={{ fontSize: 8, color: "#334155" }}>{b}</Text>
                </View>
              ))}
            </View>
          </View>
          <View style={{ width: "48%" }}>
            <Text style={{ fontWeight: "bold", color: "#dc2626", marginBottom: 5 }}>Bear Case Details</Text>
            <View style={styles.list}>
              {committeeData.bearCase.slice(0, 4).map((b, i) => (
                <View key={i} style={styles.listItem}>
                  <Text style={[styles.listBullet, { color: "#dc2626" }]}>•</Text>
                  <Text style={{ fontSize: 8, color: "#334155" }}>{b}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Text>Confidential Report | Generated by InvestMind AI</Text>
          <Text>Page 6</Text>
        </View>
      </Page>
    </Document>
  );
}
