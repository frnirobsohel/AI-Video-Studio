import path from "path";
import fs from "fs";
import { execFileSync } from "child_process";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill } from "@remotion/renderer";

const ROOT = "C:/Users/SOHEL/Desktop/AI-Video-Studio/studio";
const OUT_DIR = path.join(ROOT, "previews", "part07_round5");
fs.mkdirSync(OUT_DIR, { recursive: true });
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src", "index.ts") });
const comp = await selectComposition({ serveUrl, id: "Part07-ProtectNewbornDream", browserExecutable: CHROME });

// Row 1: Beat 01 Start/Mid/End (3-plane parallax + lightning)
// Row 2: Beat 19 (hug_plan), Beat 28 (walk_forward), Beat 11 (megaphone lock)
// Row 3: Beat 29 Start/Mid/End (exact alternating wide-left -> pass -> wide-right stride)
const frames = [4, 68, 145, 2065, 3295, 1104, 3356, 3378, 3401];
for (let i = 0; i < frames.length; i++) {
  await renderStill({
    composition: comp,
    serveUrl,
    frame: frames[i],
    output: path.join(OUT_DIR, `r5_${i + 1}.png`),
    imageFormat: "png",
    browserExecutable: CHROME,
  });
}

execFileSync("ffmpeg", [
  "-y", "-hide_banner", "-v", "error",
  "-i", path.join(OUT_DIR, "r5_%d.png"),
  "-vf", "scale=480:-1,tile=3x3:padding=8:color=0x0b1020",
  "-frames:v", "1", "-q:v", "2",
  path.join(OUT_DIR, "part07_round5_10of10.jpg"),
]);

console.log("PART 07 ROUND 5 10/10 VERIFICATION SHEET READY!");
