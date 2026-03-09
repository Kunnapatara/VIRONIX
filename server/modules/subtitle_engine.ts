import { writeFileSync } from "fs";
import { join } from "path";

const OUTPUT_DIR = join(process.cwd(), "output");

export class SubtitleEngine {
  generateSRT(script: string, videoId: number, durationMs: number = 18000): string {
    const srtPath = join(OUTPUT_DIR, `subtitle_${String(videoId).padStart(3, "0")}.srt`);
    const lines = script.split("\n").filter(l => l.trim().length > 0).slice(0, 8);
    
    const timePerLine = durationMs / lines.length;
    let content = "";

    lines.forEach((line, idx) => {
      const start = this.formatTime(idx * timePerLine);
      const end = this.formatTime((idx + 1) * timePerLine);
      content += `${idx + 1}\n${start} --> ${end}\n${line.trim()}\n\n`;
    });

    writeFileSync(srtPath, content);
    return srtPath;
  }

  private formatTime(ms: number): string {
    const s = Math.floor(ms / 1000);
    const m = Math.floor(s / 60);
    const h = Math.floor(m / 60);
    const msPart = Math.floor(ms % 1000);
    return `${String(h).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')},${String(msPart).padStart(3, '0')}`;
  }
}

export const subtitleEngine = new SubtitleEngine();