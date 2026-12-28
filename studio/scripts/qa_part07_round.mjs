import path from "path";
import fs from "fs";
import { execFileSync } from "child_process";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill } from "@remotion/renderer";

const round = process.argv[2] || "1";
const ROOT = "C:/Users/SOHEL/Desktop/AI-Video-Studio/studio";
const OUT_DIR = path.join(ROOT, "previews", `part07_round${round}`);
fs.mkdirSync(OUT_DIR, { recursive: true });
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const sb = JSON.parse(fs.readFileSync(path.join(ROOT, "storyboard", "storyboard_part07.json"), "utf8"));
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src", "index.ts") });
const comp = await selectComposition({ serveUrl, id: "Part07-ProtectNewbornDream", browserExecutable: CHROME });

// 1. All 30 beats at 65% peak
for (const b of sb) {
  const dur = b.to - b.from;
  const f = Math.min(b.to - 2, b.from + Math.round(dur * 0.65));
  await renderStill({
    composition: comp,
    serveUrl,
    frame: f,
    output: path.join(OUT_DIR, `b${String(b.id).padStart(2, "0")}.png`),
    imageFormat: "png",
    browserExecutable: CHROME,
  });
}

// 2. Start (+3f), Mid (50%), End (-2f) across 8 key motion/transition beats (24 frames -> 2 sheets of 4x3)
const smeBeats = [1, 2, 6, 12, 17, 23, 29, 30];
let smeIdx = 1;
for (const id of smeBeats) {
  const b = sb.find((x) => x.id === id);
  const dur = b.to - b.from;
  const pts = [
    b.from + Math.min(4, Math.floor(dur * 0.12)),
    b.from + Math.floor(dur * 0.50),
    Math.max(b.from + 1, b.to - 3),
  ];
  for (const f of pts) {
    await renderStill({
      composition: comp,
      serveUrl,
      frame: f,
      output: path.join(OUT_DIR, `sme_${String(smeIdx).padStart(2, "0")}.png`),
      imageFormat: "png",
      browserExecutable: CHROME,
    });
    smeIdx++;
  }
}

// Assemble contact sheets
execFileSync("ffmpeg", [
  "-y", "-hide_banner", "-v", "error",
  "-i", path.join(OUT_DIR, "b%02d.png"),
  "-vf", "select='between(n,0,14)',scale=400:-1,tile=5x3:padding=8:color=0x0b1020",
  "-frames:v", "1", "-q:v", "2",
  path.join(OUT_DIR, `round${round}_beats_01_15.jpg`),
]);
execFileSync("ffmpeg", [
  "-y", "-hide_banner", "-v", "error",
  "-i", path.join(OUT_DIR, "b%02d.png"),
  "-vf", "select='between(n,15,29)',scale=400:-1,tile=5x3:padding=8:color=0x0b1020",
  "-frames:v", "1", "-q:v", "2",
  path.join(OUT_DIR, `round${round}_beats_16_30.jpg`),
]);
execFileSync("ffmpeg", [
  "-y", "-hide_banner", "-v", "error",
  "-i", path.join(OUT_DIR, "sme_%02d.png"),
  "-vf", "select='between(n,0,11)',scale=420:-1,tile=3x4:padding=8:color=0x0b1020",
  "-frames:v", "1", "-q:v", "2",
  path.join(OUT_DIR, `round${round}_sme_01_02_06_12.jpg`),
]);
execFileSync("ffmpeg", [
  "-y", "-hide_banner", "-v", "error",
  "-i", path.join(OUT_DIR, "sme_%02d.png"),
  "-vf", "select='between(n,12,23)',scale=420:-1,tile=3x4:padding=8:color=0x0b1020",
  "-frames:v", "1", "-q:v", "2",
  path.join(OUT_DIR, `round${round}_sme_17_23_29_30.jpg`),
]);

// Also render Thumb07
const tComp = await selectComposition({ serveUrl, id: "Thumb07", browserExecutable: CHROME });
await renderStill({
  composition: tComp,
  serveUrl,
  frame: 0,
  output: path.join(OUT_DIR, `round${round}_thumb07.png`),
  imageFormat: "png",
  browserExecutable: CHROME,
});

console.log(`PART 07 ROUND ${round} QA SHEETS + SME TRANSITIONS + THUMB07 READY!`);
