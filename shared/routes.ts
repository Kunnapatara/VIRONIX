"use client";

import { z } from "zod";
import { insertVideoSchema, insertTrendSchema, videos, trends } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  videos: {
    list: {
      method: 'GET' as const,
      path: '/api/videos' as const,
      responses: {
        200: z.array(z.custom<typeof videos.$inferSelect>()),
      },
    },
    generate: {
      method: 'POST' as const,
      path: '/api/videos/generate' as const,
      input: z.object({
        count: z.number().min(1).max(100).default(100),
      }).optional(),
      responses: {
        200: z.object({ message: z.string() }),
      },
    },
    uploadQueue: {
      method: 'POST' as const,
      path: '/api/videos/upload' as const,
      responses: {
        200: z.object({ message: z.string() }),
      },
    },
    getQueue: {
      method: 'GET' as const,
      path: '/api/queue' as const,
      responses: {
        200: z.array(z.custom<typeof videos.$inferSelect>()),
      }
    }
  },
  analytics: {
    get: {
      method: 'GET' as const,
      path: '/api/analytics' as const,
      responses: {
        200: z.object({
          totalVideos: z.number(),
          bestViralScore: z.number(),
          videosReady: z.number(),
          videosUploaded: z.number(),
          uploadQueue: z.number(),
        }),
      },
    },
    viralAnalysis: {
      method: 'GET' as const,
      path: '/api/analytics/viral-trends' as const,
      responses: {
        200: z.object({
          topTrends: z.array(z.object({
            name: z.string(),
            viralScore: z.number(),
            views: z.number(),
            likes: z.number(),
            engagementRatio: z.number(),
          })),
          insights: z.object({
            avgViews: z.number(),
            avgLikes: z.number(),
            avgEngagementRatio: z.number(),
          })
        }),
      },
    },
    opportunities: {
      method: 'GET' as const,
      path: '/api/analytics/opportunities' as const,
      responses: {
        200: z.array(z.object({
          name: z.string(),
          opportunityScore: z.number(),
          viewsGrowth: z.number(),
          videoCount: z.number(),
          competition: z.enum(["LOW", "MEDIUM", "HIGH"]),
        })),
      },
    }
  },
  trends: {
    list: {
      method: 'GET' as const,
      path: '/api/trends' as const,
      responses: {
        200: z.array(z.custom<typeof trends.$inferSelect>()),
      },
    },
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}