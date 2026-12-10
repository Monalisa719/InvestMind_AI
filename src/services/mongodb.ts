import { MongoClient, type Db } from "mongodb";
import type { InvestmentStateType } from "@/agents/state";

const uri = process.env.MONGODB_URI;
const databaseName = process.env.MONGODB_DATABASE || "investmind";
const collectionName = process.env.MONGODB_COLLECTION || "stock_snapshots";

let client: MongoClient | null = null;
let database: Db | null = null;

async function getDatabase(): Promise<Db | null> {
  if (!uri) return null;
  if (database) return database;

  client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 3000,
  });
  await client.connect();
  database = client.db(databaseName);
  return database;
}

export async function saveInvestmentSnapshot(
  state: Partial<InvestmentStateType>
): Promise<void> {
  if (!state.ticker) {
    throw new Error("Cannot save MongoDB snapshot without a ticker.");
  }

  const db = await getDatabase();
  if (!db) {
    console.warn("[MongoDB] MONGODB_URI is not configured; snapshot not saved.");
    return;
  }

  await db.collection(collectionName).updateOne(
    { ticker: state.ticker },
    {
      $set: {
        ticker: state.ticker,
        companyName: state.companyName,
        query: state.query,
        companyData: state.companyData ?? null,
        financialData: state.financialData ?? null,
        newsData: state.newsData ?? null,
        competitorData: state.competitorData ?? null,
        riskData: state.riskData ?? null,
        committeeData: state.committeeData ?? null,
        agentStatuses: state.agentStatuses ?? {},
        errors: state.errors ?? {},
        updatedAt: new Date(),
      },
      $setOnInsert: {
        createdAt: new Date(),
      },
    },
    { upsert: true }
  );
}
