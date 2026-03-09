import { pool, db } from "../db";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import path from "path";
import fs from "fs";
import { storage } from "../storage";

export enum DbState {
  CONNECTING = "CONNECTING",
  READY = "READY",
  FAILED = "FAILED",
  RETRYING = "RETRYING",
}

let currentState = DbState.CONNECTING;
let isInitialized = false;

export function getDbState() {
  return currentState;
}

/**
 * Safely logs the database configuration without exposing sensitive credentials.
 */
function logDbConfig() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error("[DB] ❌ DATABASE_URL is not defined in environment.");
    return;
  }
  
  try {
    // Handle both standard postgres:// and other formats
    const connectionUrl = url.startsWith('postgres://') || url.startsWith('postgresql://') 
      ? url 
      : `postgres://${url}`;
      
    const parsed = new URL(connectionUrl);
    console.log("[DB] configuration", {
      host: parsed.hostname,
      port: parsed.port || "5432",
      database: parsed.pathname.substring(1),
    });
  } catch (e) {
    console.warn("[DB] ⚠️ could not parse DATABASE_URL for logging. Ensure it is a valid connection string.");
  }
}

/**
 * Background task to initialize the database with retries.
 * This ensures the server starts even if the DB is offline.
 */
export async function startDatabaseLifecycle() {
  if (isInitialized) return;
  
  logDbConfig();
  
  const retryDelay = 5000; // 5 seconds
  
  while (!isInitialized) {
    console.log(`[DB] connecting to postgres... (State: ${currentState})`);
    
    try {
      // 1. Attempt to acquire a client from the pool
      const client = await pool.connect();
      
      // 2. Run a direct connection test query
      await client.query("SELECT 1;");
      
      console.log("[DB] connection successful");
      client.release();
      
      currentState = DbState.READY;

      // 3. Run migrations
      const migrationsPath = path.resolve(process.cwd(), "migrations");
      if (fs.existsSync(migrationsPath)) {
        console.log("[DB] checking migrations...");
        await migrate(db, { migrationsFolder: migrationsPath });
        console.log("[DB] migrations applied/verified");
      } else {
        console.warn("[DB] ⚠️ migrations folder not found, skipping automatic migration.");
      }

      // 4. Seed data
      await storage.seed();
      
      isInitialized = true;
      console.log("[DB] database lifecycle complete and ready");
      
    } catch (err: any) {
      currentState = DbState.RETRYING;
      
      // Structured error logging
      console.error("[DB] connection failed:", {
        message: err.message || "No error message provided",
        code: err.code || "No error code provided",
        stack: err.stack
      });

      // Helpful hints for common PostgreSQL failures
      if (err.code === 'ECONNREFUSED') {
        console.error("[DB] ❌ PostgreSQL server is not running or port is incorrect.");
      } else if (err.code === '3D000') {
        console.error("[DB] ❌ Database does not exist.");
      } else if (err.code === '28P01') {
        console.error("[DB] ❌ Invalid username or password.");
      } else if (err.code === 'ENOTFOUND') {
        console.error("[DB] ❌ Database host not found.");
      }
      
      console.log(`[DB] retrying connection in ${retryDelay / 1000} seconds...`);
      
      await new Promise(resolve => setTimeout(resolve, retryDelay));
    }
  }
}