import { pgTable, text, serial, integer, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const videos = pgTable("videos", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  script: text("script").notNull(), // Now stores Hook + Loop
  dialogueJson: text("dialogue_json"), // Stores the structured dialogue
  viralScore: integer("viral_score").notNull(),
  status: text("status").notNull().default("pending"), // pending, rendering, ready, uploading, uploaded, failed
  videoUrl: text("video_url"),
  hookUsed: text("hook_used"),
  puzzleUsed: text("puzzle_used"),
  commentBaitUsed: text("comment_bait_used"),
  
  // New Metadata Fields
  viralPattern: text("viral_pattern"),
  retentionPrediction: integer("retention_prediction"),
  loopStrength: integer("loop_strength"),
  trendTopic: text("trend_topic"),
  
  createdAt: timestamp("created_at").defaultNow(),
});

export const trends = pgTable("trends", {
  id: serial("id").primaryKey(),
  hook: text("hook").notNull(),
  puzzleStyle: text("puzzle_style").notNull(),
  captionFormat: text("caption_format").notNull(),
  score: integer("score").notNull().default(90),
  createdAt: timestamp("created_at").defaultNow(),
});

export const analytics = pgTable("analytics", {
  id: serial("id").primaryKey(),
  videoId: integer("video_id").references(() => videos.id),
  views: integer("views").notNull().default(0),
  likes: integer("likes").notNull().default(0),
  shares: integer("shares").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const viralTopics = pgTable('viral_topics', {
  id: serial('id').primaryKey(),
  topic: text('topic').notNull(),
  keywords: text('keywords').array(),
  source: text('source'),
  viralScore: integer('viral_score'),
  usedCount: integer('used_count').default(0),
  status: text('status').default('new'),
  createdAt: timestamp('created_at').defaultNow()
});

export const insertVideoSchema = createInsertSchema(videos).omit({ id: true, createdAt: true });
export const insertTrendSchema = createInsertSchema(trends).omit({ id: true, createdAt: true });
export const insertAnalyticsSchema = createInsertSchema(analytics).omit({ id: true, createdAt: true });
export const insertViralTopicSchema = createInsertSchema(viralTopics).omit({ id: true, createdAt: true });

export type Video = typeof videos.$inferSelect;
export type InsertVideo = z.infer<typeof insertVideoSchema>;

export type Trend = typeof trends.$inferSelect;
export type InsertTrend = z.infer<typeof insertTrendSchema>;

export type Analytics = typeof analytics.$inferSelect;
export type InsertAnalytics = z.infer<typeof insertAnalyticsSchema>;

export type ViralTopic = typeof viralTopics.$inferSelect;
export type NewViralTopic = z.infer<typeof insertViralTopicSchema>;

export type VideoResponse = Video;
export type TrendResponse = Trend;

export interface AnalyticsResponse {
  totalVideos: number;
  bestViralScore: number;
  videosReady: number;
  videosUploaded: number;
  uploadQueue: number;
  averageScore: number;
}