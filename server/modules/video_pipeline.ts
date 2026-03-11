import { viralTopicEngine } from "./viral_topic_engine";
import { vironixScriptEngine } from "./vironix_script_engine";
import { subtitleEngine } from "./subtitle_engine";
import { retryEngine } from "./retry_engine";
import { VIRAL_PATTERNS } from "./viral_patterns";
import { renderVideoFFmpeg } from "../video_renderer";
import { generateNarration } from "../tts_engine";
import { storage } from "../storage";
import { randomInt } from "crypto";

export class VideoPipeline {
  async processVideo(videoId: number): Promise<void> {
    await retryEngine.executeWithRetry(async () => {
      // 1. Get Best Topic from Engine
      const topic = await viralTopicEngine.getBestTopic() || "Can fish drown?";
      await storage.updateVideoProgress(videoId, 10);

      // 2. Select Viral Pattern
      const pattern = VIRAL_PATTERNS[randomInt(0, VIRAL_PATTERNS.length)];

      // 3. Generate Vironix Script (Deadpan Logic)
      const vironixScript = vironixScriptEngine.generateVironixScript(topic);
      
      const scriptForStorage = vironixScriptEngine.formatForStorage(vironixScript);
      const dialogueJson = JSON.stringify(vironixScript.dialogue);

      // Update record with generated content
      await storage.updateVideoProgress(videoId, 20);

      // 4. Narration (TTS)
      const fullTextForTTS = `${vironixScript.hook} ${vironixScript.dialogue.map(d => d.line).join(" ")} ${vironixScript.loopEnding}`;
      await generateNarration(fullTextForTTS, videoId);
      await storage.updateVideoProgress(videoId, 40);

      // 5. Subtitles
      subtitleEngine.generateSRT(fullTextForTTS, videoId);
      await storage.updateVideoProgress(videoId, 60);

      // 6. Render Video
      await storage.updateVideoProgress(videoId, 80);
      const videoPath = await renderVideoFFmpeg({
        title: `${pattern.name}: ${topic}`,
        script: fullTextForTTS,
        hook: vironixScript.hook,
        puzzle: "Logic Conflict",
        commentBait: "Comment your answer!"
      }, videoId);

      // 7. Finalize
      await storage.updateVideoStatus(videoId, "ready", videoPath);
    });
  }

  async createInitialRecord(videoId: number): Promise<number> {
    const video = await storage.createVideo({
      title: `Generating Video #${videoId}...`,
      script: "Pending...",
      viralScore: 0,
      status: "rendering",
      renderProgress: 0
    });
    return video.id;
  }
}

export const videoPipeline = new VideoPipeline();