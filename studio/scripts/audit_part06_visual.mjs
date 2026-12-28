import path from "path";
import fs from "fs";
import { execFileSync } from "child_process";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill } from "@remotion/renderer";

const ROOT = "C:/Users/SOHEL/Desktop/AI-Video-Studio/studio";
const OUT_DIR = path.join(ROOT, "previews", "part06_audit");
fs.mkdirSync(OUT_DIR, { recursive: true });
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const sb = JSON.parse(fs.readFileSync(path.join(ROOT, "storyboard", "storyboard_part06.json"), "utf8"));
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src", "index.ts") });
const comp = await selectComposition({ serveUrl, id: "Part06-SilentDiscipline", browserExecutable: CHROME });

const frames = [];
for (const b of sb) {
  const dur = b.to - b.from;
  // Pick 65% into each beat so staggered animations & word-synced pops are visible
  const f = Math.min(b.to - 2, b.from + Math.round(dur * 0.65));
  const outPng = path.join(OUT_DIR, `b${String(b.id).padStart(2, "0")}.png`);
  await renderStill({
    composition: comp,
    serveUrl,
    frame: f,
    output: outPng,
    imageFormat: "png",
    browserExecutable: CHROME,
  });
  frames.push(outPng);
}

// Assemble into two crystal-clear 4x4 contact sheets (beats 1-16 and beats 17-29)
execFileSync("ffmpeg", [
  "-y", "-hide_banner", "-v", "error",
  "-i", path.join(OUT_DIR, "b%02d.png"),
  "-vf", "select='between(n,0,15)',scale=420:-1,tile=4x4:padding=8:color=0x0b1020",
  "-frames:v", "1", "-q:v", "2",
  path.join(OUT_DIR, "part06_beats_01_16.jpg"),
]);
execFileSync("ffmpeg", [
  "-y", "-hide_banner", "-v", "error",
  "-i", path.join(OUT_DIR, "b%02d.png"),
  "-vf", "select='between(n,16,28)',scale=420:-1,tile=4x4:padding=8:color=0x0b1020",
  "-frames:v", "1", "-q:v", "2",
  path.join(OUT_DIR, "part06_beats_17_29.jpg"),
]);

// Also render Thumb06 for visual inspection
const tComp = await selectComposition({ serveUrl, id: "Thumb06", browserExecutable: CHROME });
await renderStill({
  composition: tComp,
  serveUrl,
  frame: 0,
  output: path.join(OUT_DIR, "thumb06_audit.png"),
  imageFormat: "png",
  browserExecutable: CHROME,
});

console.log("PART 06 ALL-29 VISUAL AUDIT SHEETS + THUMB06 READY!");
