import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { z } from "zod";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useVideos() {
  return useQuery({
    queryKey: [api.videos.list.path],
    queryFn: async () => {
      const res = await fetch(api.videos.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch videos");
      const data = await res.json();
      return parseWithLogging(api.videos.list.responses[200], data, "videos.list");
    },
    refetchInterval: 3000, // Poll every 3 seconds for pipeline updates
  });
}

export function useGenerateVideos() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (count: number = 100) => {
      const res = await fetch(api.videos.generate.path, {
        method: api.videos.generate.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ count }),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to start generation");
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.videos.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.analytics.get.path] });
    },
  });
}

export function useUploadQueueMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const res = await fetch(api.videos.uploadQueue.path, {
        method: api.videos.uploadQueue.method,
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to start upload");
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.videos.getQueue.path] });
      queryClient.invalidateQueries({ queryKey: [api.videos.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.analytics.get.path] });
    },
  });
}

export function useQueue() {
  return useQuery({
    queryKey: [api.videos.getQueue.path],
    queryFn: async () => {
      const res = await fetch(api.videos.getQueue.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch queue");
      const data = await res.json();
      return parseWithLogging(api.videos.getQueue.responses[200], data, "videos.getQueue");
    },
    refetchInterval: 3000,
  });
}
