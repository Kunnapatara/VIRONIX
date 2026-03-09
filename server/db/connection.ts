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
 * Background task to initialize the database with retries.
 * This ensures the server starts even if the DB is offline.
 */
export async function startDatabaseLifecycle() {
  if (isInitialized) return;
  
  const retryDelay = 5000; // 5 seconds
  
  while (!isInitialized) {
    console.log(`[DB] connecting to postgres... (State: ${currentState})`);
    
    try {
      // Test connection
      const client = await pool.connect();
      console.log("[DB] connection successful");
      client.release();
      
      currentState = DbState.READY;

      // Run migrations
      const migrationsPath = path.resolve(process.cwd(), "migrations");
      if (fs.existsSync(migrationsPath)) {
        console.log("[DB] checking migrations...");
        await migrate(db, { migrationsFolder: migrationsPath });
        console.log("[DB] migrations applied/verified");
      } else {
        console.warn("[DB] ⚠️ migrations folder not found, skipping automatic migration.");
      }

      // Seed data
      await storage.seed();
      
      isInitialized = true;
      console.log("[DB] database lifecycle complete and ready");
      
    } catch (err) {
      const error = err as Error;
      currentState = DbState.RETRYING;
      
      console.error(`[DB] connection failed: ${error.message}`);
      console.log(`[DB] retrying in ${retryDelay / 1000}s...`);
      
      await new Promise(resolve => setTimeout(resolve, retryDelay));
    }
  }
}