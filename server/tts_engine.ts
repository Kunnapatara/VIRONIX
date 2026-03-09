import { spawn } from "child_process";
import { writeFileSync, unlinkSync } from "fs";
import { join } from "path";

const OUTPUT_DIR = join(process.cwd(), "output");

/**
 * Text-to-Speech Engine
 * Uses espeak for TTS (lightweight, built-in)
 * Generates MP3 audio from script text
 */
export async function generateNarration(
  text: string,
  videoId: number,
  speed: number = 150,
  pitch: number = 50
): Promise<string> {
  const audioPath = join(OUTPUT_DIR, `audio_${String(videoId).padStart(3, "0")}.wav`);
  
  // Clean text for TTS
  const cleanText = text
    .replace(/\[.*?\]/g, "") // Remove brackets
    .replace(/\n/g, " ") // Replace newlines with spaces
    .substring(0, 500); // Limit to 500 chars

  return new Promise((resolve, reject) => {
    // Use espeak for TTS (should be available)
    const espeak = spawn("espeak", [
      "-w",
      audioPath,
      "-s",
      String(speed),
      "-p",
      String(pitch),
      "-v",
      "en",
      cleanText,
    ]);

    let stderr = "";
    espeak.stderr.on("data", (data) => {
      stderr += data.toString();
    });

    espeak.on("close", (code) => {
      if (code === 0) {
        resolve(audioPath);
      } else {
        reject(new Error(`espeak error: ${stderr}`));
      }
    });

    espeak.on("error", (err) => {
      reject(err);
    });
  });
}

/**
 * Get path for audio file
 */
export function getAudioPath(videoId: number): string {
  return join(OUTPUT_DIR, `audio_${String(videoId).padStart(3, "0")}.wav`);
}
