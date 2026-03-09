export class RetryEngine {
  async executeWithRetry<T>(
    task: () => Promise<T>, 
    maxRetries: number = 3, 
    delayMs: number = 1000
  ): Promise<T> {
    let lastError: any;
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await task();
      } catch (err) {
        lastError = err;
        console.warn(`Task failed (attempt ${i + 1}/${maxRetries}). Retrying in ${delayMs}ms...`);
        await new Promise(resolve => setTimeout(resolve, delayMs));
      }
    }
    throw lastError;
  }
}

export const retryEngine = new RetryEngine();