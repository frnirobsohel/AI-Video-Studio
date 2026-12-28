import path from "path";
import fs from "fs";
import { execFileSync } from "child_process";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill } from "@remotion/renderer";

const ROOT = "C:/Users/SOHEL/Desktop/AI-Video-Studio/studio";
const OUT_DIR = path.join(ROOT, "previews", "part07_user_secs");
fs.mkdirSync(OUT_DIR, { recursive: true });
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src", "index.ts") });
const comp = await selectComposition({ serveUrl, id: "Part07-ProtectNewbornDream", browserExecutable: CHROME });

// EXACT seconds requested by user: 8s, 12s, 32s, 35s, 37s, 53s, 54.5s (Beat 16), 58s, 84s (1:24)
const secs = [8.0, 12.0, 32.0, 35.0, 37.0, 53.0, 54.5, 58.0, 84.0];
for (let i = 0; i < secs.length; i++) {
  await renderStill({
    composition: comp,
    serveUrl,
    frame: Math.round(secs[i] * 30),
    output: path.join(OUT_DIR, `u_${i + 1}.png`),
    imageFormat: "png",
    browserExecutable: CHROME,
  });
}

execFileSync("ffmpeg", [
  "-y", "-hide_banner", "-v", "error",
  "-i", path.join(OUT_DIR, "u_%d.png"),
  "-vf", "scale=480:-1,tile=3x3:padding=8:color=0x0b1020",
  "-frames:v", "1", "-q:v", "2",
  path.join(OUT_DIR, "part07_exact_user_timestamps.jpg"),
]);

console.log("EXACT USER TIMESTAMPS SHEET READY!");
