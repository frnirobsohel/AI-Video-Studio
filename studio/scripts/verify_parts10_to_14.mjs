import path from "path";
import fs from "fs";
import { execFileSync } from "child_process";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill } from "@remotion/renderer";

const ROOT = path.resolve(import.meta.dirname, "..");
const SWEEP_DIR = path.join(ROOT, "previews", "parts10_to_14_qa");
fs.mkdirSync(SWEEP_DIR, { recursive: true });

const EPISODES = [
  { id: "Part10-InvisibleProgress", thumb: "Thumb10", sb: "storyboard_part10.json", tag: "part10" },
  { id: "Part11-NoApprovalNeeded", thumb: "Thumb11", sb: "storyboard_part11.json", tag: "part11" },
  { id: "Part12-StopComparing", thumb: "Thumb12", sb: "storyboard_part12.json", tag: "part12" },
  { id: "Part13-PersonalCommitment", thumb: "Thumb13", sb: "storyboard_part13.json", tag: "part13" },
  { id: "Part14-WorkSpeaksFinale", thumb: "Thumb14", sb: "storyboard_part14.json", tag: "part14" },
];

console.log("Bundling unified studio for Parts 10-14 visual QA...");
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src", "index.ts") });
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

for (const ep of EPISODES) {
  const sb = JSON.parse(fs.readFileSync(path.join(ROOT, "storyboard", ep.sb), "utf8"));
  const comp = await selectComposition({ serveUrl, id: ep.id, browserExecutable: CHROME });
  console.log(`\n=== ${ep.id}: ${comp.width}x${comp.height} @ ${comp.fps}fps (${comp.durationInFrames}f, ${sb.length} beats) ===`);

  const indices = Array.from(new Set([
    0,
    Math.floor(sb.length * 0.12),
    Math.floor(sb.length * 0.25),
    Math.floor(sb.length * 0.38),
    Math.floor(sb.length * 0.50),
    Math.floor(sb.length * 0.63),
    Math.floor(sb.length * 0.76),
    Math.floor(sb.length * 0.88),
    sb.length - 1,
  ])).slice(0, 9);

  const frameFiles = [];
  for (let i = 0; i < indices.length; i++) {
    const b = sb[indices[i]];
    const mid = b.from === 0 ? 0 : Math.min(comp.durationInFrames - 1, Math.round(b.from + (b.to - b.from) * 0.65));
    const png = path.join(SWEEP_DIR, `${ep.tag}_f${i + 1}.png`);
    await renderStill({ composition: comp, serveUrl, frame: mid, output: png, imageFormat: "png", browserExecutable: CHROME });
    frameFiles.push(png);
  }

  const sheet = path.join(SWEEP_DIR, `${ep.tag}_qa_sheet.jpg`);
  const inputs = frameFiles.flatMap((f) => ["-i", f]);
  const scales = frameFiles.map((_, i) => `[${i}:v]scale=360:640[v${i}]`).join(";");
  const stackInputs = frameFiles.map((_, i) => `[v${i}]`).join("");
  execFileSync("ffmpeg", [
    "-y", "-hide_banner", "-v", "error", ...inputs,
    "-filter_complex", `${scales};${stackInputs}xstack=inputs=9:layout=0_0|w0_0|w0+w1_0|0_h0|w0_h0|w0+w1_h0|0_h0+h3|w0_h0+h3|w0+w1_h0+h3[out]`,
    "-map", "[out]", "-q:v", "2", sheet,
  ]);
  console.log(`QA Sheet written: ${sheet}`);

  const tComp = await selectComposition({ serveUrl, id: ep.thumb, browserExecutable: CHROME });
  const tOut = path.join(SWEEP_DIR, `${ep.tag}_thumb_preview.png`);
  await renderStill({ composition: tComp, serveUrl, frame: 0, output: tOut, imageFormat: "png", browserExecutable: CHROME });
  console.log(`Thumbnail written: ${tOut}`);
}

console.log("\nALL 5 EPISODE QA SHEETS + 5 THUMBNAILS RENDERED SUCCESSFULLY!");
