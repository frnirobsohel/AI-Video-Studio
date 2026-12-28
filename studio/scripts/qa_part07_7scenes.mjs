import path from "path";
import fs from "fs";
import { execFileSync } from "child_process";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill } from "@remotion/renderer";

const tag = process.argv[2] || "pass1";
const ROOT = "C:/Users/SOHEL/Desktop/AI-Video-Studio/studio";
const OUT_DIR = path.join(ROOT, "previews", `part07_7scenes_${tag}`);
fs.mkdirSync(OUT_DIR, { recursive: true });
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const sb = JSON.parse(fs.readFileSync(path.join(ROOT, "storyboard", "storyboard_part07.json"), "utf8"));
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src", "index.ts") });
const comp = await selectComposition({ serveUrl, id: "Part07-ProtectNewbornDream", browserExecutable: CHROME });

// Strictly the 7 target beats: 03 (8s), 04 (12s), 10 (32s), 11 (35-37s), 15 (53s), 17 (58s), 22 (1:24)
const beatIds = [3, 4, 10, 11, 15, 17, 22];
let idx = 1;
for (const id of beatIds) {
  const b = sb.find((x) => x.id === id);
  const dur = b.to - b.from;
  const pts = [
    b.from + Math.min(5, Math.floor(dur * 0.12)),
    b.from + Math.floor(dur * 0.50),
    Math.max(b.from + 1, b.to - 4),
  ];
  for (const f of pts) {
    await renderStill({
      composition: comp,
      serveUrl,
      frame: f,
      output: path.join(OUT_DIR, `s_${String(idx).padStart(2, "0")}.png`),
      imageFormat: "png",
      browserExecutable: CHROME,
    });
    idx++;
  }
}

// Sheet A: Beats 03, 04, 10, 11 (12 frames = 3x4)
execFileSync("ffmpeg", [
  "-y", "-hide_banner", "-v", "error",
  "-i", path.join(OUT_DIR, "s_%02d.png"),
  "-vf", "select='between(n,0,11)',scale=420:-1,tile=3x4:padding=8:color=0x0b1020",
  "-frames:v", "1", "-q:v", "2",
  path.join(OUT_DIR, `7scenes_${tag}_sheetA_03_04_10_11.jpg`),
]);
// Sheet B: Beats 15, 17, 22 (9 frames = 3x3)
execFileSync("ffmpeg", [
  "-y", "-hide_banner", "-v", "error",
  "-i", path.join(OUT_DIR, "s_%02d.png"),
  "-vf", "select='between(n,12,20)',scale=420:-1,tile=3x3:padding=8:color=0x0b1020",
  "-frames:v", "1", "-q:v", "2",
  path.join(OUT_DIR, `7scenes_${tag}_sheetB_15_17_22.jpg`),
]);

console.log(`7-SCENE SME SHEETS (${tag}) READY!`);
