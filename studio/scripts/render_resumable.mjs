import path from "path";
import fs from "fs";
import { execFileSync, spawnSync } from "child_process";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderMedia } from "@remotion/renderer";

const ROOT = path.resolve(import.meta.dirname, "..");
const CHUNKS_DIR = path.join(ROOT, "out", "chunks");
const TMP_DIR = path.join(ROOT, ".render_tmp");
fs.mkdirSync(CHUNKS_DIR, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });
process.env.TEMP = TMP_DIR;
process.env.TMP = TMP_DIR;

const args = process.argv.slice(2);
const isFresh = args.includes("--fresh");
const outArg = args.find((a) => a.startsWith("--out="));
const outName = outArg ? outArg.slice("--out=".length) : "Documentary_Final.mp4";
const finalOut = path.join(ROOT, "out", outName);
const audioRawWav = path.join(ROOT, "out", "doc_audio_raw.wav");

if (isFresh) {
  console.log("--fresh enabled: clearing stale chunks and cached raw audio...");
  for (const f of fs.readdirSync(CHUNKS_DIR)) {
    if (/\.(mp4|txt)$/i.test(f)) fs.unlinkSync(path.join(CHUNKS_DIR, f));
  }
  if (fs.existsSync(audioRawWav)) fs.unlinkSync(audioRawWav);
  if (fs.existsSync(finalOut)) fs.unlinkSync(finalOut);
}

console.log("Bundling MainVideo for resumable documentary render...");
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src", "index.ts") });
const comp = await selectComposition({
  serveUrl,
  id: "MainVideo",
  browserExecutable: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
console.log(`Composition ${comp.id}: ${comp.width}x${comp.height} @ ${comp.fps}fps (${comp.durationInFrames}f)`);

const CHUNK_SIZE = 2400;
const CHUNKS = [];
for (let start = 0, id = 1; start < comp.durationInFrames; start += CHUNK_SIZE + 1, id++) {
  const end = Math.min(comp.durationInFrames - 1, start + CHUNK_SIZE);
  CHUNKS.push({ id, range: [start, end] });
}

const partFiles = [];
for (const ch of CHUNKS) {
  const outMp4 = path.join(CHUNKS_DIR, `part_${ch.id}.mp4`);
  partFiles.push(outMp4);
  if (fs.existsSync(outMp4) && fs.statSync(outMp4).size > 1000000) {
    console.log(`Skipping existing chunk ${ch.id} (${outMp4})`);
    continue;
  }
  console.log(`Rendering chunk ${ch.id}/${CHUNKS.length}: frames ${ch.range[0]}..${ch.range[1]}...`);
  let lastLog = 0;
  await renderMedia({
    composition: comp,
    serveUrl,
    codec: "h264",
    crf: 16,
    pixelFormat: "yuv420p",
    muted: true,
    concurrency: 4,
    frameRange: ch.range,
    outputLocation: outMp4,
    browserExecutable: "C:/Program Files/Google/Chrome/Application/chrome.exe",
    onProgress: ({ renderedFrames, encodedFrames, progress }) => {
      const now = Date.now();
      if (now - lastLog > 15000 || progress === 1) {
        lastLog = now;
        console.log(`[Chunk ${ch.id}] ${(progress * 100).toFixed(1)}% (rendered=${renderedFrames}, encoded=${encodedFrames})`);
      }
    },
  });
  console.log(`Completed chunk ${ch.id} -> ${path.basename(outMp4)}`);
}

if (!fs.existsSync(audioRawWav) || fs.statSync(audioRawWav).size < 1000000) {
  console.log("Rendering fresh 48kHz PCM audio mix directly from MainVideo...");
  await renderMedia({
    composition: comp,
    serveUrl,
    codec: "wav",
    muted: false,
    concurrency: 4,
    outputLocation: audioRawWav,
    browserExecutable: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  });
  console.log(`Completed audio render -> ${path.basename(audioRawWav)}`);
} else {
  console.log(`Reusing existing raw audio (${audioRawWav}) [pass --fresh to force rebuild]`);
}

const concatList = path.join(CHUNKS_DIR, "concat.txt");
fs.writeFileSync(
  concatList,
  partFiles.map((f) => `file '${f.replace(/\\/g, "/")}'`).join("\n"),
  "utf8"
);

console.log(`Muxing ${CHUNKS.length} video chunks + 85Hz speaker-safe mastered audio -> ${outName}...`);
execFileSync(
  "ffmpeg",
  [
    "-y",
    "-f",
    "concat",
    "-safe",
    "0",
    "-i",
    concatList,
    "-i",
    audioRawWav,
    "-map",
    "0:v:0",
    "-map",
    "1:a:0",
    "-c:v",
    "copy",
    "-af",
    "highpass=f=85,acompressor=threshold=-18dB:ratio=2.2:attack=15:release=140,loudnorm=I=-14.2:TP=-1.0:LRA=7,alimiter=limit=0.95",
    "-c:a",
    "aac",
    "-b:a",
    "256k",
    "-ar",
    "48000",
    "-movflags",
    "+faststart",
    "-shortest",
    finalOut,
  ],
  { stdio: "inherit" }
);

const probe = execFileSync(
  "ffprobe",
  [
    "-v",
    "error",
    "-show_entries",
    "format=duration,size",
    "-show_entries",
    "stream=codec_type,codec_name,width,height,nb_frames,r_frame_rate,sample_rate,channels,bit_rate",
    "-of",
    "default=noprint_wrappers=1",
    finalOut,
  ],
  { encoding: "utf8" }
);
console.log("FINAL_FFPROBE:\n" + probe);

for (const [label, af] of [
  ["FULL_BAND_AUDIO", "volumedetect"],
  ["SUB_85HZ_RUMBLE", "lowpass=f=85,volumedetect"],
  ["EBU_R128_LUFS", "ebur128=framelog=quiet"],
]) {
  const res = spawnSync("ffmpeg", ["-hide_banner", "-i", finalOut, "-vn", "-af", af, "-f", "null", "-"], { encoding: "utf8" });
  const lines = (res.stderr || "")
    .split(/\r?\n/)
    .filter((l) => /mean_volume|max_volume|\bI:\s*-|\bLRA:\s*/.test(l));
  console.log(`${label}:`, lines.join(" | "));
}
