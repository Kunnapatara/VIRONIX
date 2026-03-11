import { viralTopicEngine } from "./viral_topic_engine";
import { log } from "../index";

export function startTopicScheduler() {
  log("[TopicScheduler] Starting scheduler (2 hour interval)");
  
  // Initial refresh
  viralTopicEngine.refreshTopics().catch(err => {
    log(`[TopicScheduler] Initial refresh failed: ${err}`);
  });

  // Run every 2 hours
  setInterval(async () => {
    try {
      await viralTopicEngine.refreshTopics();
    } catch (error) {
      log(`[TopicScheduler] Refresh cycle failed: ${error}`);
    }
  }, 2 * 60 * 60 * 1000);
}