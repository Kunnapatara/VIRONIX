import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import pg from "pg";
import * as schema from "@shared/schema";
import path from "path";
import fs from "fs";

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

/**
 * Initializes the database: connects, runs migrations, and verifies schema.
 */
export async function setupDatabase() {
  console.log("[DB] connecting to postgres...");
  try {
    const client = await pool.connect();
    console.log("[DB] connection successful");
    client.release();

    // Run migrations if the folder exists
    const migrationsPath = path.resolve(process.cwd(), "migrations");
    if (fs.existsSync(migrationsPath)) {
      console.log("[DB] applying migrations...");
      await migrate(db, { migrationsFolder: migrationsPath });
      console.log("[DB] migrations applied");
    } else {
      console.warn("[DB] ⚠️ migrations folder not found, skipping automatic migration.");
      console.warn("[DB] 👉 Run 'npm run db:push' to sync schema manually if needed.");
    }
    
    return true;
  } catch (err) {
    const error = err as Error;
    if (error.message.includes("ECONNREFUSED")) {
      console.error("[DB] ❌ connection refused. Is PostgreSQL running?");
    } else {
      console.error("[DB] ❌ database initialization failed:", error.message);
    }
    return false;
  }
}

export async function testConnection() {
  try {
    const client = await pool.connect();
    client.release();
    return true;
  } catch {
    return false;
  }
}