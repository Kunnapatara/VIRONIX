import { spawn } from "child_process";
import { join } from "path";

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
 */
export async function renderVideoFFmpeg(config: VideoConfig, videoId: number): Promise<string> {
  const videoPath = join(OUTPUT_DIR, `video_${String(videoId).padStart(3, "0")}.mp4`);
  const duration = 21; // Target 20-22 seconds as per Vironix rules

  // Pick a vibrant color
  const colors = ["#ff5c00", "#00d2ff", "#ffe600", "#ff0055", "#00ff88"];
  const bgColor = colors[videoId % colors.length];
  const textColor = "#ffffff";

  // Format script for display (limit lines)
  const scriptLines = config.script.split('\n').filter(l => l.trim()).slice(0, 6).join('\n');

  // Build FFmpeg command
  const ffmpegCmd = [
    `-f`, `lavfi`,
    `-i`, `color=${bgColor}:s=1080x1920:d=${duration}`,
    `-vf`,
    `drawtext=text='${escapeFFmpegText(config.hook)}':fontsize=64:fontcolor=${textColor}:y=h/6:x=(w-text_w)/2:fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf,` +
    `drawtext=text='${escapeFFmpegText(scriptLines)}':fontsize=42:fontcolor=${textColor}:y=h/2-100:x=(w-text_w)/2:fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf,` +
    `drawtext=text='${escapeFFmpegText(config.commentBait)}':fontsize=48:fontcolor=${textColor}:y=h-300:x=(w-text_w)/2:fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf`,
    `-c:v`, `libx264`,
    `-preset`, `ultrafast`,
    `-crf`, `28`,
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
  return text
    .replace(/'/g, "\\'")
    .replace(/\n/g, " ")
    .replace(/"/g, '\\"')
    .substring(0, 200);
}

export function getVideoPath(videoId: number): string {
  return join(OUTPUT_DIR, `video_${String(videoId).padStart(3, "0")}.mp4`);
}