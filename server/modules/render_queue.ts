import { videoPipeline } from "./video_pipeline";
import { log } from "../index";

class RenderQueue {
  private queue: number[] = [];
  private activeWorkers: number = 0;
  private maxWorkers: number = 4;

  add(videoId: number) {
    this.queue.push(videoId);
    log(`[RenderQueue] Added video ${videoId} to queue. Queue size: ${this.queue.length}`);
    this.processNext();
  }

  private async processNext() {
    if (this.activeWorkers >= this.maxWorkers || this.queue.length === 0) {
      return;
    }

    const videoId = this.queue.shift();
    if (videoId === undefined) return;

    this.activeWorkers++;
    log(`[RenderQueue] Starting worker for video ${videoId}. Active workers: ${this.activeWorkers}`);

    try {
      await videoPipeline.processVideo(videoId);
      log(`[RenderQueue] Finished video ${videoId}.`);
    } catch (error) {
      log(`[RenderQueue] Error processing video ${videoId}: ${error}`);
    } finally {
      this.activeWorkers--;
      this.processNext();
    }
  }

  getStats() {
    return {
      queueSize: this.queue.length,
      activeWorkers: this.activeWorkers,
      maxWorkers: this.maxWorkers
    };
  }
}

export const renderQueue = new RenderQueue();