import { trendScanner } from "./trend_scanner";
import { hookGenerator } from "./hook_generator";
import { scriptGenerator } from "./script_generator";
import { viralScoreEngine } from "./viral_score_engine";
import { subtitleEngine } from "./subtitle_engine";
import { retryEngine } from "./retry_engine";
import { renderVideoFFmpeg } from "../video_renderer";
import { generateNarration } from "../tts_engine";
import { storage } from "../storage";

export class VideoPipeline {
  async processVideo(videoId: number): Promise<void> {
    await retryEngine.executeWithRetry(async () => {
      // 1. Scan Trends
      const trends = await trendScanner.getTrendingTopics();
      const topTrend = trends[0];

      // 2. Generate Hook
      const hook = hookGenerator.generateHook(topTrend.topic);

      // 3. Generate Loop-Optimized Script
      const scriptData = scriptGenerator.generateScript(hook, topTrend.topic);

      // 4. Calculate Viral Score with Loopability
      const scoreResult = viralScoreEngine.calculateScore(
        scriptData.fullScript, 
        scriptData.hook, 
        scriptData.puzzle, 
        scriptData.commentBait,
        topTrend.relevance
      );

      if (scoreResult.score < 85) {
        throw new Error("Viral score too low, discarding video");
      }

      // 5. Create Video Record
      const video = await storage.createVideo({
        title: `Viral Loop: ${topTrend.topic} #${videoId}`,
        script: scriptData.fullScript,
        viralScore: scoreResult.score,
        status: "rendering",
        hookUsed: scriptData.hook,
        puzzleUsed: scriptData.puzzle,
        commentBaitUsed: scriptData.commentBait,
      });

      // 6. Narration (TTS)
      await generateNarration(scriptData.fullScript, video.id!);

      // 7. Subtitles
      subtitleEngine.generateSRT(scriptData.fullScript, video.id!);

      // 8. Render Video with Seamless Loop Transition
      // We pass a flag or ensure the renderer handles the loop logic
      const videoPath = await renderVideoFFmpeg({
        title: video.title,
        script: scriptData.fullScript,
        hook: scriptData.hook,
        puzzle: scriptData.puzzle,
        commentBait: scriptData.commentBait
      }, video.id!);

      // Note: In a real production environment, we would use FFmpeg to 
      // crossfade the last 0.5s with the first 0.5s for a perfect loop.
      // For now, the script-level loop provides the core functionality.

      await storage.updateVideoStatus(video.id!, "ready", videoPath);
    });
  }
}

export const videoPipeline = new VideoPipeline();