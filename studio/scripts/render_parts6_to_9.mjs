import path from "path";
import fs from "fs";
import { execFileSync, spawnSync } from "child_process";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderMedia, renderStill } from "@remotion/renderer";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_VIDEOS = path.resolve(ROOT, "..", "output", "videos");
const OUT_THUMBS = path.resolve(ROOT, "..", "output", "thumbnails");
const CHUNKS_ROOT = path.join(ROOT, "out", "parts6_to_9_chunks");
const TMP_DIR = path.join(ROOT, ".render_tmp");

fs.mkdirSync(OUT_VIDEOS, { recursive: true });
fs.mkdirSync(OUT_THUMBS, { recursive: true });
fs.mkdirSync(CHUNKS_ROOT, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });
process.env.TEMP = TMP_DIR;
process.env.TMP = TMP_DIR;

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const EPISODES = [
  {
    id: "Part06-SilentDiscipline",
    thumbId: "Thumb06",
    tag: "part06",
    videoName: "আপনার লক্ষ্য গোপন রাখুন, পর্ব ০৬ কেউ না দেখলেও কাজ করো.mp4",
    thumbBase: "Silent_Discipline_Part6_Thumbnail",
  },
  {
    id: "Part07-ProtectNewbornDream",
    thumbId: "Thumb07",
    tag: "part07",
    videoName: "আপনার লক্ষ্য গোপন রাখুন, পর্ব ০৭ স্বপ্নকে শিশুর মতো রক্ষা করো.mp4",
    thumbBase: "Protect_Newborn_Dream_Part7_Thumbnail",
  },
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
];

const isFresh = process.argv.includes("--fresh");
console.log("Bundling unified Remotion studio once for all 4 production renders...");
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src", "index.ts") });

const CHUNK_SIZE = 2000;

for (const ep of EPISODES) {
  console.log(`\n=============================================================`);
  console.log(`STARTING PRODUCTION RENDER: ${ep.id}`);
  console.log(`=============================================================`);

  const epDir = path.join(CHUNKS_ROOT, ep.tag);
  fs.mkdirSync(epDir, { recursive: true });
  const audioRawWav = path.join(epDir, `${ep.tag}_audio_raw.wav`);
  const finalMp4 = path.join(OUT_VIDEOS, ep.videoName);

  if (isFresh) {
    for (const f of fs.readdirSync(epDir)) fs.unlinkSync(path.join(epDir, f));
  }

  const comp = await selectComposition({ serveUrl, id: ep.id, browserExecutable: CHROME });
  console.log(`Composition: ${comp.width}x${comp.height} @ ${comp.fps}fps (${comp.durationInFrames}f = ${(comp.durationInFrames / comp.fps).toFixed(2)}s)`);

  // 1. Render muted H.264 CRF 16 yuv420p video chunks (resumable)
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
      concurrency: 4,
      frameRange: ch.range,
      outputLocation: outChunk,
      browserExecutable: CHROME,
      onProgress: ({ renderedFrames, encodedFrames, progress }) => {
        const now = Date.now();
        if (now - lastLog > 20000 || progress === 1) {
          lastLog = now;
          console.log(`[${ep.tag} chunk ${ch.id}] ${(progress * 100).toFixed(1)}% (rendered=${renderedFrames}, encoded=${encodedFrames})`);
        }
      },
    });
  }

  // 2. Render fresh 48kHz uncompressed PCM audio mix directly from Remotion (voice + bgm_cinema_pad_long + SFX)
  if (isFresh || !fs.existsSync(audioRawWav) || fs.statSync(audioRawWav).size < 1000000) {
    console.log(`[${ep.tag}] Rendering 48kHz PCM audio mix (VO + BGM cinema pad + SFX)...`);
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
  const concatList = path.join(epDir, "concat.txt");
  fs.writeFileSync(concatList, partFiles.map((f) => `file '${f.replace(/\\/g, "/")}'`).join("\n"), "utf8");

  console.log(`[${ep.tag}] Muxing final broadcast MP4 -> ${ep.videoName}`);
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
      finalMp4,
    ],
    { stdio: "inherit" }
  );

  // 4. Render 1280x720 high-res PNG + optimized JPG thumbnail
  const tComp = await selectComposition({ serveUrl, id: ep.thumbId, browserExecutable: CHROME });
  const tPng = path.join(OUT_THUMBS, `${ep.thumbBase}.png`);
  const tJpg = path.join(OUT_THUMBS, `${ep.thumbBase}.jpg`);
  await renderStill({ composition: tComp, serveUrl, frame: 0, output: tPng, imageFormat: "png", browserExecutable: CHROME });
  execFileSync("ffmpeg", ["-y", "-hide_banner", "-v", "error", "-i", tPng, "-q:v", "2", tJpg]);

  // 5. Post-render FFprobe & Audio Loudness / Speaker-Safety Audit
  const probeJson = JSON.parse(execFileSync("ffprobe", [
    "-v", "error", "-print_format", "json", "-show_format", "-show_streams", finalMp4,
  ], { encoding: "utf8" }));
  const vs = probeJson.streams.find((s) => s.codec_type === "video");
  const as = probeJson.streams.find((s) => s.codec_type === "audio");
  const sizeMB = (parseInt(probeJson.format.size, 10) / (1024 * 1024)).toFixed(2);

  const fullStr = spawnSync("ffmpeg", ["-hide_banner", "-i", finalMp4, "-vn", "-af", "volumedetect", "-f", "null", "-"], { encoding: "utf8" }).stderr;
  const subStr = spawnSync("ffmpeg", ["-hide_banner", "-i", finalMp4, "-vn", "-af", "lowpass=f=85,volumedetect", "-f", "null", "-"], { encoding: "utf8" }).stderr;
  const lufsStr = spawnSync("ffmpeg", ["-hide_banner", "-i", finalMp4, "-vn", "-af", "ebur128=framelog=quiet", "-f", "null", "-"], { encoding: "utf8" }).stderr;

  const mean = fullStr.match(/mean_volume:\s*([-\d.]+ dB)/)?.[1];
  const max = fullStr.match(/max_volume:\s*([-\d.]+ dB)/)?.[1];
  const sub85 = subStr.match(/mean_volume:\s*([-\d.]+ dB)/)?.[1];
  const lufs = lufsStr.match(/\bI:\s*([-\d.]+ LUFS)/)?.[1];

  console.log(`[VERIFIED ${ep.tag}] ${vs.width}x${vs.height} @ ${vs.r_frame_rate}fps | ${vs.nb_frames}f | dur=${parseFloat(probeJson.format.duration).toFixed(2)}s | size=${sizeMB}MB`);
  console.log(`[VERIFIED ${ep.tag} AUDIO] ${as.codec_name} ${as.sample_rate}Hz ${as.channels}ch | mean=${mean} | max=${max} | <85Hz=${sub85} | ${lufs}`);
  console.log(`[VERIFIED ${ep.tag} THUMBS] ${path.basename(tPng)} + ${path.basename(tJpg)}`);
}

console.log("\nALL 4 PRODUCTION VIDEOS (PARTS 06-09) + 8 THUMBNAIL FILES EXPORTED & VERIFIED!");
