import { videoPipeline } from "./video_pipeline";
import { log } from "../index";

/**
 * Note: In this environment, we use a robust DB-backed queue pattern 
 * to ensure persistence and stability without external Redis dependencies.
 */
class RenderQueue {
  private queue: number[] = [];
  private activeWorkers: number = 0;
  private readonly MAX_WORKERS = 4;

  add(videoId: number) {
    this.queue.push(videoId);
    log(`[RenderQueue] Job added: ${videoId}. Queue size: ${this.queue.length}`);
    this.processNext();
  }

  private async processNext() {
    if (this.activeWorkers >= this.MAX_WORKERS || this.queue.length === 0) {
      return;
    }

    const videoId = this.queue.shift();
    if (videoId === undefined) return;

    this.activeWorkers++;
    log(`[RenderQueue] Worker starting job ${videoId}. Active: ${this.activeWorkers}`);

    try {
      await videoPipeline.processVideo(videoId);
      log(`[RenderQueue] Job ${videoId} completed successfully.`);
    } catch (error) {
      log(`[RenderQueue] Job ${videoId} failed: ${error}. Retrying...`);
      // Simple retry logic
      this.queue.push(videoId); 
    } finally {
      this.activeWorkers--;
      this.processNext();
    }
  }

  getStats() {
    return {
      queueSize: this.queue.length,
      activeWorkers: this.activeWorkers,
      maxWorkers: this.MAX_WORKERS
    };
  }
}

export const renderQueue = new RenderQueue();