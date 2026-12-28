import path from "path";
import fs from "fs";
import { execFileSync, spawnSync } from "child_process";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderMedia, renderStill } from "@remotion/renderer";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_VIDEOS = path.resolve(ROOT, "..", "output", "videos");
const OUT_THUMBS = path.resolve(ROOT, "..", "output", "thumbnails");
const CHUNKS_ROOT = path.join(ROOT, "out", "parts08_to_14_qa_final_chunks");
const VERIFY_DIR = path.join(ROOT, "previews", "parts08_to_14_final_mp4_verify");
const TMP_DIR = path.join(ROOT, ".render_tmp");

fs.mkdirSync(OUT_VIDEOS, { recursive: true });
fs.mkdirSync(OUT_THUMBS, { recursive: true });
fs.mkdirSync(CHUNKS_ROOT, { recursive: true });
fs.mkdirSync(VERIFY_DIR, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });
process.env.TEMP = TMP_DIR;
process.env.TMP = TMP_DIR;

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const EPISODES = [
  {
    id: "Part08-WriteGoalsDaily",
    thumbId: "Thumb08",
    tag: "part08",
    videoName: "আপনার লক্ষ্য গোপন রাখুন, পর্ব ০৮ প্রতিদিন লক্ষ্য লিখে রাখো.mp4",
    thumbBase: "Write_Goals_Daily_Part8_Thumbnail",
  },
  {
    id: "Part09-SelfTalkSilence",
    thumbId: "Thumb09",
    tag: "part09",
    videoName: "আপনার লক্ষ্য গোপন রাখুন, পর্ব ০৯ নিজের সাথে কথা ও নীরবতা.mp4",
    thumbBase: "Self_Talk_Silence_Part9_Thumbnail",
  },
  {
    id: "Part10-InvisibleProgress",
    thumbId: "Thumb10",
    tag: "part10",
    videoName: "আপনার লক্ষ্য গোপন রাখুন, পর্ব ১০ কেউ না দেখলেও শিকড় গড়ছে ভেতরে.mp4",
    thumbBase: "Invisible_Progress_Part10_Thumbnail",
  },
  {
    id: "Part11-NoApprovalNeeded",
    thumbId: "Thumb11",
    tag: "part11",
    videoName: "আপনার লক্ষ্য গোপন রাখুন, পর্ব ১১ সবার স্বীকৃতির অপেক্ষা বন্ধ করো.mp4",
    thumbBase: "No_Approval_Needed_Part11_Thumbnail",
  },
  {
    id: "Part12-StopComparing",
    thumbId: "Thumb12",
    tag: "part12",
    videoName: "আপনার লক্ষ্য গোপন রাখুন, পর্ব ১২ অন্যের সাথে তুলনা বন্ধ করো.mp4",
    thumbBase: "Stop_Comparing_Part12_Thumbnail",
  },
  {
    id: "Part13-PersonalCommitment",
    thumbId: "Thumb13",
    tag: "part13",
    videoName: "আপনার লক্ষ্য গোপন রাখুন, পর্ব ১৩ স্বপ্নকে নিজের সাথে অঙ্গীকার বানাও.mp4",
    thumbBase: "Personal_Commitment_Part13_Thumbnail",
  },
  {
    id: "Part14-WorkSpeaksFinale",
    thumbId: "Thumb14",
    tag: "part14",
    videoName: "আপনার লক্ষ্য গোপন রাখুন, শেষ পর্ব (১৪) কাজই তোমার হয়ে কথা বলবে.mp4",
    thumbBase: "Work_Speaks_Finale_Part14_Thumbnail",
  },
];

const isFresh = process.argv.includes("--fresh");
const CHUNK_SIZE = 2000;
const telemetry = [];
const verifyFrames = [];

console.log("Bundling unified Remotion studio once for all 7 final broadcast renders (Parts 08-14)...");
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src", "index.ts") });

for (const ep of EPISODES) {
  console.log(`\n=============================================================`);
  console.log(`STARTING FINAL BROADCAST RENDER: ${ep.id}`);
  console.log(`=============================================================`);

  const epDir = path.join(CHUNKS_ROOT, ep.tag);
  fs.mkdirSync(epDir, { recursive: true });
  const audioRawWav = path.join(epDir, `${ep.tag}_audio_raw.wav`);
  const stagedMp4 = path.join(epDir, `${ep.tag}_staged.mp4`);
  let finalMp4 = path.join(OUT_VIDEOS, ep.videoName);

  if (isFresh) {
    for (const f of fs.readdirSync(epDir)) fs.unlinkSync(path.join(epDir, f));
  }

  const comp = await selectComposition({ serveUrl, id: ep.id, browserExecutable: CHROME });
  console.log(`Composition: ${comp.width}x${comp.height} @ ${comp.fps}fps (${comp.durationInFrames}f = ${(comp.durationInFrames / comp.fps).toFixed(2)}s)`);

  // 1. Render muted H.264 High CRF 16 yuv420p video chunks (resumable)
  const chunks = [];
  for (let start = 0, id = 1; start < comp.durationInFrames; start += CHUNK_SIZE + 1, id++) {
    const end = Math.min(comp.durationInFrames - 1, start + CHUNK_SIZE);
    chunks.push({ id, range: [start, end] });
  }

  const partFiles = [];
  for (const ch of chunks) {
    const outChunk = path.join(epDir, `chunk_${ch.id}.mp4`);
    partFiles.push(outChunk);
    if (!isFresh && fs.existsSync(outChunk) && fs.statSync(outChunk).size > 500000) {
      console.log(`[${ep.tag}] Reusing existing chunk ${ch.id}/${chunks.length}`);
      continue;
    }
    console.log(`[${ep.tag}] Rendering video chunk ${ch.id}/${chunks.length} (frames ${ch.range[0]}..${ch.range[1]})...`);
    let lastLog = 0;
    await renderMedia({
      composition: comp,
      serveUrl,
      codec: "h264",
      crf: 16,
      pixelFormat: "yuv420p",
      muted: true,
      concurrency: 3,
      frameRange: ch.range,
      outputLocation: outChunk,
      browserExecutable: CHROME,
      onProgress: ({ renderedFrames, encodedFrames, progress }) => {
        const now = Date.now();
        if (now - lastLog > 25000 || progress === 1) {
          lastLog = now;
          console.log(`[${ep.tag} chunk ${ch.id}] ${(progress * 100).toFixed(1)}% (rendered=${renderedFrames}, encoded=${encodedFrames})`);
        }
      },
    });
  }

  // 2. Render fresh 48kHz uncompressed PCM audio mix directly from Remotion (VO + bgm_cinema_pad_long + SFX)
  if (isFresh || !fs.existsSync(audioRawWav) || fs.statSync(audioRawWav).size < 1000000) {
    console.log(`[${ep.tag}] Rendering 48kHz PCM audio mix (VO + BGM cinema pad + SFX)...`);
    await renderMedia({
      composition: comp,
      serveUrl,
      codec: "wav",
      muted: false,
      concurrency: 3,
      outputLocation: audioRawWav,
      browserExecutable: CHROME,
    });
  }

  // 3. Mux lossless video copy + speaker-safe broadcast mastered 256kbps AAC stereo + faststart
  const concatList = path.join(epDir, "concat.txt");
  fs.writeFileSync(concatList, partFiles.map((f) => `file '${f.replace(/\\/g, "/")}'`).join("\n"), "utf8");

  console.log(`[${ep.tag}] Muxing broadcast MP4 -> ${stagedMp4}`);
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
    console.log(`[${ep.tag}] Saved final MP4 -> ${finalMp4}`);
  } catch (err) {
    const fallbackName = ep.videoName.replace(/\.mp4$/i, " (Updated).mp4");
    finalMp4 = path.join(OUT_VIDEOS, fallbackName);
    fs.copyFileSync(stagedMp4, finalMp4);
    console.log(`[${ep.tag}] Original locked by player; saved cleanly -> ${finalMp4}`);
  }

  // 4. Render fresh 1280x720 high-res PNG + optimized JPG thumbnail
  const tComp = await selectComposition({ serveUrl, id: ep.thumbId, browserExecutable: CHROME });
  const tPng = path.join(OUT_THUMBS, `${ep.thumbBase}.png`);
  const tJpg = path.join(OUT_THUMBS, `${ep.thumbBase}.jpg`);
  await renderStill({ composition: tComp, serveUrl, frame: 0, output: tPng, imageFormat: "png", browserExecutable: CHROME });
  execFileSync("ffmpeg", ["-y", "-hide_banner", "-v", "error", "-i", tPng, "-q:v", "2", tJpg]);

  // 5. Post-render FFprobe + Loudness + Speaker-Safety + Black/Freeze Detection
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
  const blackStr = spawnSync("ffmpeg", ["-hide_banner", "-i", finalMp4, "-an", "-vf", "blackdetect=d=0.1:pix_th=0.08", "-f", "null", "-"], { encoding: "utf8" }).stderr;
  const freezeStr = spawnSync("ffmpeg", ["-hide_banner", "-i", finalMp4, "-an", "-vf", "freezedetect=n=0.001:d=2.5", "-f", "null", "-"], { encoding: "utf8" }).stderr;

  const row = {
    tag: ep.tag,
    id: ep.id,
    videoPath: finalMp4,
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
    blackEvents: (blackStr.match(/black_start:/g) || []).length,
    freezeEvents: (freezeStr.match(/freeze_start:/g) || []).length,
    thumbPng: path.basename(tPng),
    thumbJpg: path.basename(tJpg),
  };
  telemetry.push(row);
  fs.writeFileSync(path.join(CHUNKS_ROOT, "telemetry_p08_p14.json"), JSON.stringify(telemetry, null, 2), "utf8");

  // Extract 2 direct verification frames per episode (Mid + Outro)
  const midSec = ep.tag === "part08" ? 106.5 : durSec * 0.48;
  const outroSec = Math.max(1, durSec - 1.5);
  const fMid = path.join(VERIFY_DIR, `${ep.tag}_mid.png`);
  const fOut = path.join(VERIFY_DIR, `${ep.tag}_outro.png`);
  execFileSync("ffmpeg", ["-y", "-hide_banner", "-v", "error", "-ss", midSec.toFixed(2), "-i", finalMp4, "-frames:v", "1", fMid]);
  execFileSync("ffmpeg", ["-y", "-hide_banner", "-v", "error", "-ss", outroSec.toFixed(2), "-i", finalMp4, "-frames:v", "1", fOut]);
  verifyFrames.push(fMid, fOut);

  console.log(`[VERIFIED ${ep.tag}] ${row.dimensions} (${row.profile}/${row.pixFmt}) @ ${row.fps}fps | ${row.frames}f | ${row.durationSec}s | ${row.sizeMB}MB | ${row.lufs} | <85Hz=${row.sub85Mean} | black=${row.blackEvents} | freeze=${row.freezeEvents}`);
}

// Build combined direct-MP4 verification contact sheet (7 eps x 2 frames = 14 tiles = 7x2)
if (verifyFrames.length === 14) {
  const inputs = verifyFrames.map((f) => ["-i", f]).flat();
  const scales = verifyFrames.map((_, i) => `[${i}:v]scale=270:480[v${i}]`).join(";");
  const midIds = [0, 2, 4, 6, 8, 10, 12].map((i) => `[v${i}]`).join("");
  const outIds = [1, 3, 5, 7, 9, 11, 13].map((i) => `[v${i}]`).join("");
  execFileSync("ffmpeg", [
    "-y", "-hide_banner", "-v", "error",
    ...inputs,
    "-filter_complex", `${scales};${midIds}hstack=inputs=7[top];${outIds}hstack=inputs=7[bot];[top][bot]vstack=inputs=2`,
    "-q:v", "2",
    path.join(VERIFY_DIR, "parts08_to_14_mp4_verify_strip.jpg"),
  ]);
}

console.log("\n=== ALL 7 FINAL BROADCAST MP4S (PARTS 08-14) + 14 THUMBNAILS COMPLETE ===");
console.log(JSON.stringify(telemetry, null, 2));
