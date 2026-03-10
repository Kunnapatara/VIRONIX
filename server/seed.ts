import { storage } from "./storage";
import { db } from "./db";
import { trends, videos, analytics } from "@shared/schema";
import { sql } from "drizzle-orm";

export async function seed() {
  try {
    console.log("[SEED] Starting database seed...");

    // Check if tables exist
    const tables = ['trends', 'videos', 'analytics'];
    for (const table of tables) {
      const tableCheck = await db.execute(sql`
        SELECT EXISTS (
          SELECT FROM information_schema.tables 
          WHERE table_schema = 'public' 
          AND table_name = ${table}
        );
      `);
      
      if (!tableCheck.rows[0]?.exists) {
        console.warn(`[SEED] ⚠️ Table '${table}' does not exist. Skipping seed for this table.`);
        continue;
      }

      // Seed Trends
      if (table === 'trends') {
        const existingTrends = await storage.getTrends();
        if (existingTrends.length === 0) {
          console.log("[SEED] Seeding default trends...");
          await db.insert(trends).values([
            { hook: "talking cats", puzzleStyle: "logic", captionFormat: "bold", score: 95 },
            { hook: "funny cat reaction", puzzleStyle: "reaction", captionFormat: "clean", score: 92 },
            { hook: "cat mystery puzzle", puzzleStyle: "mystery", captionFormat: "dynamic", score: 90 }
          ]);
        }
      }

      // Seed Videos & Analytics
      if (table === 'videos') {
        const existingVideos = await storage.getVideos();
        if (existingVideos.length === 0) {
          console.log("[SEED] Seeding demo video and analytics...");
          const [video] = await db.insert(videos).values({
            title: "Demo Viral Cat",
            script: "Wait... this cat is lying!",
            viralScore: 98,
            status: "ready",
            trendTopic: "talking cats",
            viralPattern: "Puzzle Loop"
          }).returning();

          await db.insert(analytics).values({
            videoId: video.id,
            views: 1500,
            likes: 450,
            shares: 120
          });
        }
      }
    }

    console.log("[SEED] Seed process complete");
  } catch (error) {
    console.error("[SEED] ❌ Seed failed:", error instanceof Error ? error.message : error);
  }
}