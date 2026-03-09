import { videoPipeline } from "./video_pipeline";

export class WorkerPool {
  private activeWorkers = 0;
  private maxWorkers = 4; // Parallel rendering limit

  async runBatch(count: number): Promise<void> {
    const tasks = Array.from({ length: count }, (_, i) => i + 1);
    
    for (const taskId of tasks) {
      while (this.activeWorkers >= this.maxWorkers) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

      this.activeWorkers++;
      this.processTask(taskId).finally(() => {
        this.activeWorkers--;
      });
    }
  }

  private async processTask(taskId: number): Promise<void> {
    try {
      console.log(`[WorkerPool] Starting task ${taskId}`);
      await videoPipeline.processVideo(taskId);
      console.log(`[WorkerPool] Completed task ${taskId}`);
    } catch (err) {
      console.error(`[WorkerPool] Task ${taskId} failed:`, err);
    }
  }
}

export const workerPool = new WorkerPool();