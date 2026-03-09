import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

let db: any;
let pool: any;

if (process.env.DATABASE_URL) {
  try {
    pool = new Pool({ 
      connectionString: process.env.DATABASE_URL,
      connectionTimeoutMillis: 5000 
    });
    db = drizzle(pool, { schema });
    console.log("✅ Database pool initialized.");
  } catch (error) {
    console.error("❌ Failed to initialize database pool:", error);
  }
} else {
  console.warn("⚠️ DATABASE_URL is missing. Database features will be limited.");
}

export { pool, db };