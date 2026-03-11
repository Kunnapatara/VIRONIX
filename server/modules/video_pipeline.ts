import { trendScanner } from "./trend_scanner";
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
      // 1. Scan Trends
      const trends = await trendScanner.getTrendingTopics();
      const topTrend = trends[0];

      // 2. Select Viral Pattern
      const pattern = VIRAL_PATTERNS[randomInt(0, VIRAL_PATTERNS.length)];

      // 3. Generate Vironix Script (Deadpan Logic)
      const vironixScript = vironixScriptEngine.generateVironixScript();
      
      // Problem 1 Fix: script stores Hook + Loop, dialogueJson stores the full dialogue
      const scriptForStorage = vironixScriptEngine.formatForStorage(vironixScript);
      const dialogueJson = JSON.stringify(vironixScript.dialogue);

      // 4. Create Video Record
      const video = await storage.createVideo({
        title: `${pattern.name}: ${topTrend.topic} #${videoId}`,
        script: scriptForStorage,
        dialogueJson: dialogueJson,
        viralScore: vironixScript.viralScore,
        status: "rendering",
        hookUsed: vironixScript.hook,
        puzzleUsed: "Deadpan Logic",
        commentBaitUsed: "Wrong Answer Bait",
        viralPattern: "Vironix Logic Loop",
        retentionPrediction: 95,
        loopStrength: 98,
        trendTopic: topTrend.topic
      });

      // 5. Narration (TTS) - Use full dialogue for narration
      const fullTextForTTS = `${vironixScript.hook} ${vironixScript.dialogue.map(d => d.line).join(" ")} ${vironixScript.loopEnding}`;
      await generateNarration(fullTextForTTS, video.id!);

      // 6. Subtitles
      subtitleEngine.generateSRT(fullTextForTTS, video.id!);

      // 7. Render Video
      const videoPath = await renderVideoFFmpeg({
        title: video.title,
        script: fullTextForTTS,
        hook: vironixScript.hook,
        puzzle: "Logic Conflict",
        commentBait: "Comment your answer!"
      }, video.id!);

      await storage.updateVideoStatus(video.id!, "ready", videoPath);
    });
  }
}

export const videoPipeline = new VideoPipeline();