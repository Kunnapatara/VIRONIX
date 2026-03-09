import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  console.error("❌ DATABASE_URL is missing. Please ensure it is set in your environment variables.");
}

// Initialize the pool with a timeout to prevent hanging on connection failure
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 5000,
  max: 10, // Maximum number of clients in the pool
});

export const db = drizzle(pool, { schema });

/**
 * Tests the database connection and logs the result.
 * This helps diagnose ECONNREFUSED errors early.
 */
export async function testConnection() {
  try {
    const client = await pool.connect();
    console.log("✅ Database connection established successfully.");
    client.release();
    return true;
  } catch (err) {
    const error = err as Error;
    if (error.message.includes("ECONNREFUSED")) {
      console.error("❌ Database connection refused at " + process.env.DATABASE_URL);
      console.error("👉 Ensure your PostgreSQL server is running and accessible.");
    } else {
      console.error("❌ Database connection error:", error.message);
    }
    return false;
  }
}