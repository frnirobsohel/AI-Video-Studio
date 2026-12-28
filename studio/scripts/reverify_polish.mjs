import path from "path";
import fs from "fs";
import { execFileSync } from "child_process";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill } from "@remotion/renderer";

const ROOT = "C:/Users/SOHEL/Desktop/AI-Video-Studio/studio";
const SWEEP_DIR = path.join(ROOT, "previews", "parts6_to_9_qa");
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src", "index.ts") });

for (const [id, out] of [
  ["Thumb07", "part07_thumb_preview.png"],
  ["Thumb08", "part08_thumb_preview.png"],
  ["Thumb09", "part09_thumb_preview.png"],
]) {
  const comp = await selectComposition({ serveUrl, id, browserExecutable: CHROME });
  await renderStill({ composition: comp, serveUrl, frame: 0, output: path.join(SWEEP_DIR, out), imageFormat: "png", browserExecutable: CHROME });
  console.log("Re-rendered:", out);
}

// Re-render Part 9 beat #28 (frame f8 in QA sheet) and rebuild part09_qa_sheet.jpg
const sb09 = JSON.parse(fs.readFileSync(path.join(ROOT, "storyboard", "storyboard_part09.json"), "utf8"));
const comp09 = await selectComposition({ serveUrl, id: "Part09-SelfTalkSilence", browserExecutable: CHROME });
const b28 = sb09[Math.floor(sb09.length * 0.87)];
const mid28 = Math.round(b28.from + (b28.to - b28.from) * 0.65);
await renderStill({ composition: comp09, serveUrl, frame: mid28, output: path.join(SWEEP_DIR, "part09_f8.png"), imageFormat: "png", browserExecutable: CHROME });

const frameFiles = Array.from({ length: 9 }, (_, i) => path.join(SWEEP_DIR, `part09_f${i + 1}.png`));
const inputs = frameFiles.flatMap((f) => ["-i", f]);
const scales = frameFiles.map((_, i) => `[${i}:v]scale=360:640[v${i}]`).join(";");
const stackInputs = frameFiles.map((_, i) => `[v${i}]`).join("");
execFileSync("ffmpeg", [
  "-y", "-hide_banner", "-v", "error", ...inputs,
  "-filter_complex", `${scales};${stackInputs}xstack=inputs=9:layout=0_0|w0_0|w0+w1_0|0_h0|w0_h0|w0+w1_h0|0_h0+h3|w0_h0+h3|w0+w1_h0+h3[out]`,
  "-map", "[out]", "-q:v", "2", path.join(SWEEP_DIR, "part09_qa_sheet.jpg"),
]);
console.log("Re-rendered: part09_f8.png & part09_qa_sheet.jpg");
