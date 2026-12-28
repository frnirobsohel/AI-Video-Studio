import path from "path";
import fs from "fs";
import { execFileSync } from "child_process";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill } from "@remotion/renderer";

const ROOT = "C:/Users/SOHEL/Desktop/AI-Video-Studio/studio";
const OUT_DIR = path.join(ROOT, "previews", "part07_round4");
fs.mkdirSync(OUT_DIR, { recursive: true });
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src", "index.ts") });
const comp = await selectComposition({ serveUrl, id: "Part07-ProtectNewbornDream", browserExecutable: CHROME });

// Exact timestamps: Beat 01 (2.2s), 8s, 12s, 32s, 36s (35-37s), 52s (53s beat), 59.4s (58s beat post-card2), 84s (1:24), 112.9s (Beat 29 walk)
const targets = [
  { name: "f01", sec: 2.2 },
  { name: "f02", sec: 8.5 },
  { name: "f03", sec: 12.8 },
  { name: "f04", sec: 32.5 },
  { name: "f05", sec: 36.8 },
  { name: "f06", sec: 52.0 },
  { name: "f07", sec: 59.6 },
  { name: "f08", sec: 84.0 },
  { name: "f09", sec: 112.9 },
];

for (const tg of targets) {
  await renderStill({
    composition: comp,
    serveUrl,
    frame: Math.round(tg.sec * 30),
    output: path.join(OUT_DIR, `${tg.name}.png`),
    imageFormat: "png",
    browserExecutable: CHROME,
  });
}

execFileSync("ffmpeg", [
  "-y", "-hide_banner", "-v", "error",
  "-i", path.join(OUT_DIR, "f%02d.png"),
  "-vf", "scale=480:-1,tile=3x3:padding=8:color=0x0b1020",
  "-frames:v", "1", "-q:v", "2",
  path.join(OUT_DIR, "part07_round4_9fixes.jpg"),
]);

console.log("PART 07 ROUND 4 VERIFICATION SHEET READY!");
