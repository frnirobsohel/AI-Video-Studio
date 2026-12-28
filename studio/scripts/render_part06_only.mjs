import path from "path";
import fs from "fs";
import { execFileSync, spawnSync } from "child_process";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderMedia, renderStill } from "@remotion/renderer";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_VIDEOS = path.resolve(ROOT, "..", "output", "videos");
const OUT_THUMBS = path.resolve(ROOT, "..", "output", "thumbnails");
const EP_DIR = path.join(ROOT, "out", "part06_production_chunks");
const VERIFY_DIR = path.join(ROOT, "previews", "part06_final_verify");
const TMP_DIR = path.join(ROOT, ".render_tmp");

fs.mkdirSync(OUT_VIDEOS, { recursive: true });
fs.mkdirSync(OUT_THUMBS, { recursive: true });
fs.mkdirSync(EP_DIR, { recursive: true });
fs.mkdirSync(VERIFY_DIR, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });
process.env.TEMP = TMP_DIR;
process.env.TMP = TMP_DIR;

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const EP = {
  id: "Part06-SilentDiscipline",
  thumbId: "Thumb06",
  tag: "part06",
  videoName: "আপনার লক্ষ্য গোপন রাখুন, পর্ব ০৬ কেউ না দেখলেও কাজ করো.mp4",
  thumbBase: "Silent_Discipline_Part6_Thumbnail",
};

const isFresh = process.argv.includes("--fresh");
if (isFresh) {
  for (const f of fs.readdirSync(EP_DIR)) fs.unlinkSync(path.join(EP_DIR, f));
}

console.log("Bundling Remotion studio for Part 06 broadcast render...");
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src", "index.ts") });
const comp = await selectComposition({ serveUrl, id: EP.id, browserExecutable: CHROME });
console.log(`Composition: ${comp.width}x${comp.height} @ ${comp.fps}fps (${comp.durationInFrames}f = ${(comp.durationInFrames / comp.fps).toFixed(2)}s)`);

// 1. Render muted H.264 High CRF 16 yuv420p video chunks (2000-frame resumable)
const CHUNK_SIZE = 2000;
const chunks = [];
for (let start = 0, id = 1; start < comp.durationInFrames; start += CHUNK_SIZE + 1, id++) {
  const end = Math.min(comp.durationInFrames - 1, start + CHUNK_SIZE);
  chunks.push({ id, range: [start, end] });
}

const partFiles = [];
for (const ch of chunks) {
  const outChunk = path.join(EP_DIR, `chunk_${ch.id}.mp4`);
  partFiles.push(outChunk);
  if (!isFresh && fs.existsSync(outChunk) && fs.statSync(outChunk).size > 500000) {
    console.log(`[part06] Reusing existing chunk ${ch.id}/${chunks.length}`);
    continue;
  }
  console.log(`[part06] Rendering video chunk ${ch.id}/${chunks.length} (frames ${ch.range[0]}..${ch.range[1]})...`);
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
    outputLocation: outChunk,
    browserExecutable: CHROME,
    onProgress: ({ renderedFrames, encodedFrames, progress }) => {
      const now = Date.now();
      if (now - lastLog > 15000 || progress === 1) {
        lastLog = now;
        console.log(`[part06 chunk ${ch.id}] ${(progress * 100).toFixed(1)}% (rendered=${renderedFrames}, encoded=${encodedFrames})`);
      }
    },
  });
}

// 2. Render fresh 48kHz uncompressed PCM audio mix directly from Remotion (VO + bgm_cinema_pad_long + SFX)
const audioRawWav = path.join(EP_DIR, "part06_audio_raw.wav");
if (isFresh || !fs.existsSync(audioRawWav) || fs.statSync(audioRawWav).size < 1000000) {
  console.log("[part06] Rendering 48kHz PCM audio mix (VO + BGM cinema pad + SFX)...");
  await renderMedia({
    composition: comp,
    serveUrl,
    codec: "wav",
    muted: false,
    concurrency: 4,
    outputLocation: audioRawWav,
    browserExecutable: CHROME,
  });
}

// 3. Mux lossless video copy + speaker-safe broadcast mastered 256kbps AAC stereo + faststart
const concatList = path.join(EP_DIR, "concat.txt");
fs.writeFileSync(concatList, partFiles.map((f) => `file '${f.replace(/\\/g, "/")}'`).join("\n"), "utf8");
const stagedMp4 = path.join(EP_DIR, "part06_staged.mp4");
let finalMp4 = path.join(OUT_VIDEOS, EP.videoName);

console.log(`[part06] Muxing broadcast MP4 -> ${stagedMp4}`);
execFileSync(
  "ffmpeg",
  [
    "-y", "-hide_banner", "-v", "error",
    "-f", "concat", "-safe", "0", "-i", concatList,
    "-i", audioRawWav,
    "-map", "0:v:0", "-map", "1:a:0",
    "-c:v", "copy",
    "-af", "highpass=f=85,acompressor=threshold=-18dB:ratio=2.2:attack=15:release=140,loudnorm=I=-14.2:TP=-1.0:LRA=7,alimiter=limit=0.95",
    "-c:a", "aac", "-b:a", "256k", "-ar", "48000", "-ac", "2",
    "-movflags", "+faststart",
    "-shortest",
    stagedMp4,
  ],
  { stdio: "inherit" }
);

try {
  fs.copyFileSync(stagedMp4, finalMp4);
  console.log(`[part06] Updated final MP4 -> ${finalMp4}`);
} catch (err) {
  const fallbackName = EP.videoName.replace(/\.mp4$/i, " (Updated).mp4");
  finalMp4 = path.join(OUT_VIDEOS, fallbackName);
  fs.copyFileSync(stagedMp4, finalMp4);
  console.log(`[part06] Original file locked by player; saved cleanly -> ${finalMp4}`);
}

// 4. Render fresh 1280x720 high-res PNG + optimized JPG thumbnail
const tComp = await selectComposition({ serveUrl, id: EP.thumbId, browserExecutable: CHROME });
const tPng = path.join(OUT_THUMBS, `${EP.thumbBase}.png`);
const tJpg = path.join(OUT_THUMBS, `${EP.thumbBase}.jpg`);
await renderStill({ composition: tComp, serveUrl, frame: 0, output: tPng, imageFormat: "png", browserExecutable: CHROME });
execFileSync("ffmpeg", ["-y", "-hide_banner", "-v", "error", "-i", tPng, "-q:v", "2", tJpg]);

// 5. Post-render FFprobe + Loudness + Speaker-Safety Audit + 6-Frame Direct MP4 Visual Strip
const probeJson = JSON.parse(execFileSync("ffprobe", [
  "-v", "error", "-print_format", "json", "-show_format", "-show_streams", finalMp4,
], { encoding: "utf8" }));
const vs = probeJson.streams.find((s) => s.codec_type === "video");
const as = probeJson.streams.find((s) => s.codec_type === "audio");
const sizeMB = (parseInt(probeJson.format.size, 10) / (1024 * 1024)).toFixed(2);
const durSec = parseFloat(probeJson.format.duration);

const fullStr = spawnSync("ffmpeg", ["-hide_banner", "-i", finalMp4, "-vn", "-af", "volumedetect", "-f", "null", "-"], { encoding: "utf8" }).stderr;
const subStr = spawnSync("ffmpeg", ["-hide_banner", "-i", finalMp4, "-vn", "-af", "lowpass=f=85,volumedetect", "-f", "null", "-"], { encoding: "utf8" }).stderr;
const lufsStr = spawnSync("ffmpeg", ["-hide_banner", "-i", finalMp4, "-vn", "-af", "ebur128=framelog=quiet", "-f", "null", "-"], { encoding: "utf8" }).stderr;

const telemetry = {
  id: EP.id,
  videoPath: finalMp4,
  thumbPng: tPng,
  thumbJpg: tJpg,
  dimensions: `${vs.width}x${vs.height}`,
  profile: vs.profile,
  pixFmt: vs.pix_fmt,
  fps: vs.r_frame_rate,
  frames: vs.nb_frames,
  durationSec: durSec.toFixed(2),
  sizeMB,
  audioCodec: `${as.codec_name} ${as.sample_rate}Hz ${as.channels}ch`,
  audioBitrateKbps: as.bit_rate ? Math.round(parseInt(as.bit_rate, 10) / 1000) : null,
  lufs: lufsStr.match(/\bI:\s*([-\d.]+ LUFS)/)?.[1],
  meanVol: fullStr.match(/mean_volume:\s*([-\d.]+ dB)/)?.[1],
  maxVol: fullStr.match(/max_volume:\s*([-\d.]+ dB)/)?.[1],
  sub85Mean: subStr.match(/mean_volume:\s*([-\d.]+ dB)/)?.[1],
};

// Extract 6 timestamps directly from final MP4 (hook, beat 3, beat 9, beat 15, beat 21, outro)
const sampleSecs = [0.6, 9.5, 30.2, 52.0, 75.5, Math.max(1, durSec - 1.5)];
sampleSecs.forEach((sec, i) => {
  execFileSync("ffmpeg", [
    "-y", "-hide_banner", "-v", "error",
    "-ss", sec.toFixed(2), "-i", finalMp4,
    "-frames:v", "1",
    path.join(VERIFY_DIR, `mp4_${i + 1}.png`),
  ]);
});
execFileSync("ffmpeg", [
  "-y", "-hide_banner", "-v", "error",
  "-i", path.join(VERIFY_DIR, "mp4_%d.png"),
  "-vf", "scale=480:-1,tile=3x2:padding=8:color=0x0b1020",
  "-frames:v", "1", "-q:v", "2",
  path.join(VERIFY_DIR, "part06_mp4_verify_strip.jpg"),
]);

fs.writeFileSync(path.join(EP_DIR, "telemetry_part06.json"), JSON.stringify(telemetry, null, 2), "utf8");
console.log("\n=== PART 06 FINAL BROADCAST TELEMETRY ===");
console.log(JSON.stringify(telemetry, null, 2));
