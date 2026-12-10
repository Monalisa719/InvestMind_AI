# InvestMind AI

### **Multi-Agent AI Investment Research & Decision Platform**

InvestMind AI is an institutional-grade, multi-agent AI research platform designed to automate comprehensive equity research. It deploys an autonomous pipeline of specialized AI agents orchestrated via a **StateGraph** workflow, executing deep fundamental audits, quantitative financial analysis, market sentiment parsing, and competitor profiling to deliver weighted investment ratings with explainable rationale.

> Supports **global equities** — NSE, BSE, NASDAQ, NYSE, and more.

---

## 📌 Architecture Overview

InvestMind AI uses a parallel-execution multi-agent model to minimize latency and aggregate diverse viewpoints before issuing a final recommendation.

```mermaid
graph TD
    U[User Input: Company Name] --> API["/api/analyze (SSE Stream)"]
    API --> SUP["Supervisor Agent"]
    SUP -->|Parallel Fan-Out| CO["Company Research Agent"]
    SUP -->|Parallel Fan-Out| FIN["Financial Analyst Agent"]
    SUP -->|Parallel Fan-Out| NEWS["News Sentiment Agent"]
    SUP -->|Parallel Fan-Out| COMP["Competitor Analysis Agent"]
    SUP -->|Parallel Fan-Out| RISK["Risk Assessment Agent"]
    CO --> AGG["Supervisor Aggregator"]
    FIN --> AGG
    NEWS --> AGG
    COMP --> AGG
    RISK --> AGG
    AGG --> IC["Investment Committee Agent"]
    IC --> REPORT["Final Report + PDF"]
    REPORT --> DASH["Dashboard UI"]
```

---

## 🚀 Key Features

- **Stateful Agent Orchestration**: Powered by LangGraph.js and LangChain.js. Runs five specialized research nodes in parallel.
- **Groq AI Engine**: Sends analysis requests directly to Groq using the configured `GROQ_API_KEY`.
- **Global Stock Support**: Resolves Indian (NSE/BSE), US (NASDAQ/NYSE), and international tickers via Finnhub search + Yahoo Finance quote fallback.
- **Vibrant Interactive Dashboard**: Built with Next.js 16 (Turbopack), React 19, and TailwindCSS v4. Supports **Light and Dark mode** with glassmorphism components and smooth animations.
- **Structured Financial Modeling**: Time-series charts, profitability ratios, debt metrics, P/E analysis, and dual-axis price/volume widgets via Recharts.
- **Robust Multi-Source Data Pipeline**: Integrates Alpha Vantage, Finnhub, and Yahoo Finance for corporate data, financial statements, and real-time quotes.
- **Intelligent News Fallback System**: Parses news via NewsAPI with automatic failover to Finnhub. Ranks sentiment as positive, neutral, or negative.
- **Mock Investment Committee**: Simulates consensus votes from 4 distinct investment personas:
  - **Warren Buffett** (Value Moat)
  - **Peter Lynch** (GARP Growth)
  - **Ray Dalio** (Macro Risk-Parity)
  - **Cathie Wood** (Disruptive Tech Scaling)
- **PDF Report Compiler**: Generates downloadable PDF reports with cover pages, financial tables, SWOT matrices, and committee arguments.
- **Smart Search Autocomplete**: Real-time company search with instant click-to-analyze suggestions.

---

## 🛠️ Technology Stack

| Layer                    | Technology                                                                 |
| ------------------------ | -------------------------------------------------------------------------- |
| **Frontend Framework**   | Next.js 16 (App Router, Turbopack), React 19, TypeScript                   |
| **Styling & UI**         | TailwindCSS v4, shadcn/ui, Framer Motion, `next-themes`                   |
| **Orchestration**        | `@langchain/langgraph`, `@langchain/core`                                 |
| **AI LLM Engine**        | `@langchain/openai`, `@langchain/groq`, `@langchain/google-genai`         |
| **Charts**               | Recharts (Area, Bar, Pie, Radar, Composed)                                |
| **PDF Generation**       | `@react-pdf/renderer`, `html-to-image`, `jsPDF`                          |
| **Financial APIs**       | Alpha Vantage, Finnhub, Yahoo Finance (fallback)                         |
| **News APIs**            | NewsAPI.org, MarketAux                                                    |

---

## ⚙️ Setup Instructions

### 1. Prerequisites

- Node.js v18+ and npm installed
- API keys for at least one AI provider and one financial data provider

### 2. Clone and Install Dependencies

```bash
git clone https://github.com/your-username/investmind-ai.git
cd investmind-ai
npm install
```

### 3. Configure Environment Variables

Copy the example file and fill in your API keys:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your keys:

```ini
# --- Financial APIs (Required) ---
FINNHUB_API_KEY=your_finnhub_api_key
ALPHA_VANTAGE_API_KEY=your_alpha_vantage_api_key

# --- News APIs ---
NEWS_API_KEY=your_newsapi_key
MARKETAUX_API_KEY=your_marketaux_key

# --- AI LLM Providers (at least one required) ---
# Primary: OpenAI
# OPENAI_API_KEY=your_openai_key

# Secondary: Groq (free tier available)
GROQ_API_KEY=your_groq_api_key

# Tertiary: Google Gemini (free tier available)
GOOGLE_API_KEY=your_google_api_key
# Optional: Multiple keys for rotation
# GOOGLE_API_KEYS=key1,key2,key3

# Optional: OpenRouter
# OPENROUTER_API_KEY=your_openrouter_key
```

> **Tip**: You can get free API keys from [Finnhub](https://finnhub.io/), [Alpha Vantage](https://www.alphavantage.co/), [Groq](https://console.groq.com/), and [Google AI Studio](https://aistudio.google.com/).

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### 5. Optional Local MongoDB Persistence

The application can save the latest completed analysis for each ticker to MongoDB. Start a local MongoDB server, then configure:

```ini
MONGODB_URI=mongodb://127.0.0.1:27017
MONGODB_DATABASE=investmind
MONGODB_COLLECTION=stock_snapshots
```

After an analysis completes, the `stock_snapshots` collection stores the company, financial, news, competitor, risk, committee, agent status, and error data. MongoDB is optional; the application continues when it is unavailable.

To collect current market data for the 25 configured technology companies sequentially:

```bash
npm run collect:stocks
```

The collector stores one upserted document per ticker in `investmind.tech_stock_data`. It uses Finnhub for profiles, quotes, metrics, and company news, and Alpha Vantage for company overview data. Configure `COLLECTOR_DELAY_MS` to respect provider rate limits.

### 7. Build for Production

```bash
npm run build
npm start
```

---

## 🚢 Deployment (Vercel)

The easiest way to deploy InvestMind AI is on **Vercel**:

### Option A: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy (follow the prompts)
vercel

# For production deployment
vercel --prod
```

### Option B: Deploy via GitHub Integration

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **"Add New Project"** → Import your GitHub repo
4. Vercel will auto-detect Next.js — no build configuration needed
5. Add your environment variables in **Settings → Environment Variables**:
   - `FINNHUB_API_KEY`
   - `ALPHA_VANTAGE_API_KEY`
   - `NEWS_API_KEY`
   - `GROQ_API_KEY`
   - `GOOGLE_API_KEY`
   - (and any other keys from your `.env.local`)
6. Click **Deploy**

### Important Notes for Deployment

- The `maxDuration` for the `/api/analyze` route is set to **120 seconds**. On Vercel's free (Hobby) plan, the serverless function timeout is **60 seconds**. You may need to upgrade to the **Pro plan** ($20/month) for the 120s timeout, or the analysis may time out for complex queries.
- All environment variables from `.env.local` must be added to your Vercel project settings.
- NewsAPI free tier **does not work in production** (only localhost). Consider using MarketAux or Finnhub news as alternatives in production.

---

## 📈 System Design Choices & Tradeoffs

- **API Cascading Fallbacks**: Both the AI LLM engine and news services implement intelligent waterfalls. If one provider rate-limits or times out, the system instantly switches to the next.
- **Yahoo Finance Quote Fallback**: Finnhub's free tier doesn't support non-US stocks. The system automatically falls back to Yahoo Finance for real-time quotes on global equities (NSE, BSE, etc.).
- **Resilient Finance Agent**: Even if the LLM analysis fails (e.g., invalid JSON from the model), the agent still returns real price data and historical charts from API sources.
- **Client-Side PDF Compilation**: PDF generation runs on the client using `html-to-image` + `jsPDF` to avoid serverless bundle conflicts.
- **SSE Streaming**: Progress is streamed via Server-Sent Events for lightweight, unidirectional updates that work seamlessly on serverless hosts.
- **Aggressive LRU Cache**: In-memory caching wraps financial data queries to prevent API limit exhaustion on free tiers.

---

## 🔮 Future Enhancements

1. **Persistent Historical DB**: Connect PostgreSQL via Prisma to save analyses and build comparative portfolios.
2. **Additional Agent Roles**: Deploy Macroeconomic and Technical Analysis agents for chart patterns and interest rate analysis.
3. **Advanced PDF Layouts**: Custom font embedding and higher-density tabular styles.
4. **User Authentication**: Save and track investment decisions over time.
5. **Portfolio Tracker**: Monitor multiple stocks with real-time alerts.

---

## 📄 License

This project is for educational and research purposes.
