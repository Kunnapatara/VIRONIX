import { trendScanner } from "./trend_scanner";
import { hookGenerator } from "./hook_generator";
import { scriptGenerator } from "./script_generator";
import { viralScoreEngine } from "./viral_score_engine";
import { subtitleEngine } from "./subtitle_engine";
import { retryEngine } from "./retry_engine";
import { loopEngine } from "./loop_engine";
import { retentionPredictor } from "./retention_predictor";
import { VIRAL_PATTERNS } from "./viral_patterns";
import { renderVideoFFmpeg } from "../video_renderer";
import { generateNarration } from "../tts_engine";
import { storage } from "../storage";
import { randomInt } from "crypto";

export class VideoPipeline {
  async processVideo(videoId: number): Promise<void> {
    await retryEngine.executeWithRetry(async () => {
      // 1. Scan Trends
      const trends = await trendScanner.getTrendingTopics();
      const topTrend = trends[0];

      // 2. Select Viral Pattern
      const pattern = VIRAL_PATTERNS[randomInt(0, VIRAL_PATTERNS.length)];

      let finalScore = 0;
      let attempts = 0;
      let scriptData: any;
      let loopData: any;
      let retentionData: any;
      let scoreResult: any;

      // Regeneration Loop (Max 5 attempts to reach score 90)
      while (finalScore < 90 && attempts < 5) {
        attempts++;
        
        // 3. Generate Hook based on pattern
        const hook = pattern.hook_template.replace("{topic}", topTrend.topic);

        // 4. Generate Script
        scriptData = scriptGenerator.generateScript(hook, topTrend.topic);

        // 5. Loop Engine
        loopData = loopEngine.generateLoopEnding(scriptData.fullScript, hook);
        
        // Append loop trigger to script
        scriptData.fullScript = `${scriptData.fullScript}\n\n${loopData.loop_trigger}`;

        // 6. Retention Predictor
        retentionData = retentionPredictor.predictRetention(scriptData.fullScript, hook);

        // 7. Viral Score Engine Upgrade
        scoreResult = viralScoreEngine.calculateScore(
          scriptData.fullScript,
          hook,
          scriptData.puzzle,
          scriptData.commentBait,
          topTrend.relevance,
          loopData.loop_strength,
          retentionData.watch_probability
        );

        finalScore = scoreResult.score;
      }

      if (finalScore < 85) {
        throw new Error("Viral score too low after multiple attempts, discarding video");
      }

      // 8. Create Video Record with Metadata
      const video = await storage.createVideo({
        title: `${pattern.name}: ${topTrend.topic} #${videoId}`,
        script: scriptData.fullScript,
        viralScore: finalScore,
        status: "rendering",
        hookUsed: scriptData.hook,
        puzzleUsed: scriptData.puzzle,
        commentBaitUsed: scriptData.commentBait,
        viralPattern: pattern.name,
        retentionPrediction: retentionData.watch_probability,
        loopStrength: loopData.loop_strength,
        trendTopic: topTrend.topic
      });

      // 9. Narration (TTS)
      await generateNarration(scriptData.fullScript, video.id!);

      // 10. Subtitles
      subtitleEngine.generateSRT(scriptData.fullScript, video.id!);

      // 11. Render Video
      const videoPath = await renderVideoFFmpeg({
        title: video.title,
        script: scriptData.fullScript,
        hook: scriptData.hook,
        puzzle: scriptData.puzzle,
        commentBait: scriptData.commentBait
      }, video.id!);

      await storage.updateVideoStatus(video.id!, "ready", videoPath);
    });
  }
}

export const videoPipeline = new VideoPipeline();