import { writeFileSync } from "fs";
import { join } from "path";

const OUTPUT_DIR = join(process.cwd(), "output");

export interface SubtitleLine {
  startMs: number;
  endMs: number;
  text: string;
}

/**
 * Generate SRT subtitle file for video
 * Format: SRT is widely compatible with FFmpeg
 */
export function generateSubtitles(
  script: string,
  videoId: number,
  duration: number = 18000 // milliseconds
): string {
  const srtPath = join(OUTPUT_DIR, `subtitle_${String(videoId).padStart(3, "0")}.srt`);

  // Split script into lines and distribute across duration
  const lines = script
    .split("\n")
    .filter(l => l.trim().length > 0)
    .slice(0, 5); // Limit to 5 subtitle lines

  const subtitleLines: SubtitleLine[] = [];
  const timePerLine = duration / (lines.length + 1);

  lines.forEach((line, idx) => {
    const startMs = Math.floor(timePerLine * idx);
    const endMs = Math.floor(timePerLine * (idx + 1));
    subtitleLines.push({
      startMs,
      endMs,
      text: line.trim().substring(0, 80), // Limit to 80 chars per line
    });
  });

  // Generate SRT format
  const srtContent = subtitleLines
    .map((sub, idx) => {
      const start = formatSRTTime(sub.startMs);
      const end = formatSRTTime(sub.endMs);
      return `${idx + 1}\n${start} --> ${end}\n${sub.text}\n`;
    })
    .join("\n");

  writeFileSync(srtPath, srtContent);
  return srtPath;
}

/**
 * Format time as HH:MM:SS,mmm for SRT
 */
function formatSRTTime(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const milliseconds = ms % 1000;

  return (
    String(hours).padStart(2, "0") +
    ":" +
    String(minutes).padStart(2, "0") +
    ":" +
    String(seconds).padStart(2, "0") +
    "," +
    String(milliseconds).padStart(3, "0")
  );
}

/**
 * Get subtitle file path
 */
export function getSubtitlePath(videoId: number): string {
  return join(OUTPUT_DIR, `subtitle_${String(videoId).padStart(3, "0")}.srt`);
}
