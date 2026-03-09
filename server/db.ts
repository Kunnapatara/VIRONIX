import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  console.error("[INIT] ❌ DATABASE_URL is missing from environment variables.");
}

// Initialize the pool with a timeout to prevent hanging
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 5000,
  max: 10,
});

export const db = drizzle(pool, { schema });