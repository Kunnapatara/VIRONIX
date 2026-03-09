import { execSync, spawn } from "child_process";
import { writeFileSync, unlinkSync } from "fs";
import { join } from "path";
import { randomInt } from "crypto";

const OUTPUT_DIR = join(process.cwd(), "output");

interface VideoConfig {
  title: string;
  script: string;
  hook: string;
  puzzle: string;
  commentBait: string;
}

/**
 * Render a real .mp4 video using FFmpeg
 * Creates a vertical 1080x1920 video with:
 * - Solid color background (cycling through vibrant neo-brutalist colors)
 * - Text overlays for script, hook, puzzle
 * - Duration: 15-20 seconds
 */
export async function renderVideoFFmpeg(config: VideoConfig, videoId: number): Promise<string> {
  const videoPath = join(OUTPUT_DIR, `video_${String(videoId).padStart(3, "0")}.mp4`);
  const duration = 18; // seconds

  // Pick a vibrant color
  const colors = ["#ff5c00", "#00d2ff", "#ffe600", "#ff0055", "#00ff88"];
  const bgColor = colors[videoId % colors.length];
  const textColor = "#ffffff";

  // Create a simple text file for FFmpeg drawtext
  const drawtext = [
    `text='${escapeFFmpegText(config.hook)}'`,
    `fontsize=48`,
    `fontcolor=${textColor}`,
    `y=h/4`,
    `x=(w-text_w)/2`,
    `fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf`,
  ].join(":");

  const drawtext2 = [
    `text='${escapeFFmpegText(config.script)}'`,
    `fontsize=32`,
    `fontcolor=${textColor}`,
    `y=h/2-100`,
    `x=(w-text_w)/2`,
    `fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf`,
  ].join(":");

  const drawtext3 = [
    `text='${escapeFFmpegText(config.commentBait)}'`,
    `fontsize=36`,
    `fontcolor=${textColor}`,
    `y=h-200`,
    `x=(w-text_w)/2`,
    `fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf`,
  ].join(":");

  // Build FFmpeg command
  const ffmpegCmd = [
    `-f`, `lavfi`,
    `-i`, `color=${bgColor}:s=1080x1920:d=${duration}`,
    `-vf`,
    `drawtext=${drawtext},drawtext=${drawtext2},drawtext=${drawtext3}`,
    `-c:v`, `libx264`,
    `-preset`, `medium`,
    `-crf`, `23`,
    `-pix_fmt`, `yuv420p`,
    `-y`,
    videoPath,
  ];

  return new Promise((resolve, reject) => {
    const ffmpeg = spawn("ffmpeg", ffmpegCmd, {
      stdio: ["pipe", "pipe", "pipe"],
    });

    let stderr = "";
    ffmpeg.stderr.on("data", (data) => {
      stderr += data.toString();
    });

    ffmpeg.on("close", (code) => {
      if (code === 0) {
        resolve(videoPath);
      } else {
        reject(new Error(`FFmpeg error: ${stderr}`));
      }
    });

    ffmpeg.on("error", (err) => {
      reject(err);
    });
  });
}

function escapeFFmpegText(text: string): string {
  // Remove problematic characters and limit length
  return text
    .substring(0, 100)
    .replace(/'/g, "\\'")
    .replace(/\n/g, " ")
    .replace(/"/g, '\\"');
}

export function getVideoPath(videoId: number): string {
  return join(OUTPUT_DIR, `video_${String(videoId).padStart(3, "0")}.mp4`);
}
