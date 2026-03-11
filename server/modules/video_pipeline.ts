import { viralTopicEngine } from "./viral_topic_engine";
import { vironixScriptEngine, VironixScript } from "./vironix_script_engine";
import { viralScoreEngine } from "./viral_score_engine";
import { subtitleEngine } from "./subtitle_engine";
import { retryEngine } from "./retry_engine";
import { VIRAL_PATTERNS } from "./viral_patterns";
import { renderVideoFFmpeg } from "../video_renderer";
import { generateNarration } from "../tts_engine";
import { storage } from "../storage";
import { socialPublisher } from "./social_publisher";
import { analyticsCollector } from "./analytics_collector";
import { randomInt } from "crypto";
import { log } from "../index";

export class VideoPipeline {
  async processVideo(videoId: number): Promise<void> {
    await retryEngine.executeWithRetry(async () => {
      log(`[Pipeline] Starting autonomous cycle for video ${videoId}`);
      
      // Stage 1 — Topic Selection (10%)
      const topic = await viralTopicEngine.getBestTopic() || "Can fish drown?";
      await storage.updateVideoProgress(videoId, 10);
      await storage.updateVideoMetadata(videoId, { trendTopic: topic });

      // Stage 2 & 3 — Script Generation & Viral Score Evaluation (20%)
      let vironixScript: VironixScript;
      let viralScore = 0;
      let attempts = 0;

      do {
        vironixScript = vironixScriptEngine.generateVironixScript(topic);
        const fullScript = vironixScriptEngine.formatForStorage(vironixScript);
        const analysis = viralScoreEngine.calculateScore(fullScript, 90);
        viralScore = analysis.score;
        attempts++;
        log(`[Pipeline] Script attempt ${attempts} for video ${videoId}, score: ${viralScore}`);
      } while (viralScore < 90 && attempts < 10);

      const pattern = VIRAL_PATTERNS[randomInt(0, VIRAL_PATTERNS.length)];
      const scriptForStorage = vironixScriptEngine.formatForStorage(vironixScript);
      const dialogueJson = JSON.stringify(vironixScript.dialogue);

      await storage.updateVideoMetadata(videoId, {
        title: `${pattern.name}: ${topic}`,
        script: scriptForStorage,
        dialogueJson: dialogueJson,
        viralScore: viralScore,
        hookUsed: vironixScript.hook,
        viralPattern: pattern.name,
        loopStrength: 95,
        retentionPrediction: 92,
        status: "rendering"
      });
      await storage.updateVideoProgress(videoId, 20);

      // Stage 4 — Narration (TTS) (40%)
      const fullTextForTTS = `${vironixScript.hook} ${vironixScript.dialogue.map(d => d.line).join(" ")} ${vironixScript.loopEnding}`;
      await generateNarration(fullTextForTTS, videoId);
      await storage.updateVideoProgress(videoId, 40);

      // Stage 5 — Subtitle Generation (60%)
      subtitleEngine.generateSRT(fullTextForTTS, videoId);
      await storage.updateVideoProgress(videoId, 60);

      // Stage 6 — Video Rendering (FFmpeg) (80%)
      await storage.updateVideoProgress(videoId, 80);
      const videoPath = await renderVideoFFmpeg({
        title: `${pattern.name}: ${topic}`,
        script: fullTextForTTS,
        hook: vironixScript.hook,
        puzzle: "Logic Conflict",
        commentBait: "Comment your answer!"
      }, videoId);

      // Stage 7 — Finalize (100%)
      await storage.updateVideoStatus(videoId, "ready", videoPath);
      log(`[Pipeline] Video ${videoId} is ready for publishing.`);

      // Autonomous Publishing & Analytics
      await socialPublisher.publishVideo(videoId);
      await analyticsCollector.collectMetrics(videoId);
      
    }, 3, 2000);
  }

  async createInitialRecord(batchIndex: number): Promise<number> {
    const video = await storage.createVideo({
      title: `Queued Video #${batchIndex}...`,
      script: "Pending...",
      viralScore: 0,
      status: "pending",
      renderProgress: 0
    });
    return video.id;
  }
}

export const videoPipeline = new VideoPipeline();