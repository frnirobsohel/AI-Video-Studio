import path from "path";
import fs from "fs";
import { execFileSync } from "child_process";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill } from "@remotion/renderer";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_DIR = path.join(ROOT, "previews", "render_sweep");
fs.mkdirSync(OUT_DIR, { recursive: true });

const storyboard = JSON.parse(fs.readFileSync(path.join(ROOT, "storyboard", "storyboard.json"), "utf8"));
const FRAMES = process.argv[2]
  ? process.argv[2].split(",").map((x) => parseInt(x.trim(), 10))
  : storyboard.map((b) => Math.round(b.from + (b.to - b.from) * 0.65));

console.log(`Bundling Remotion app for ${FRAMES.length} beat mid-frames + Thumbnail...`);
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src", "index.ts") });
const comp = await selectComposition({
  serveUrl,
  id: "MainVideo",
  browserExecutable: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
console.log(`Selected ${comp.id}: ${comp.width}x${comp.height} @ ${comp.fps}fps (${comp.durationInFrames}f)`);

const rendered = [];
for (let i = 0; i < FRAMES.length; i++) {
  const f = Math.min(comp.durationInFrames - 1, Math.max(0, FRAMES[i]));
  const out = path.join(OUT_DIR, `beat_${String(i + 1).padStart(2, "0")}_f${String(f).padStart(4, "0")}.jpg`);
  await renderStill({
    composition: comp,
    serveUrl,
    output: out,
    frame: f,
    imageFormat: "jpeg",
    jpegQuality: 85,
    browserExecutable: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  });
  rendered.push(out);
  console.log(`Rendered beat ${i + 1}/${FRAMES.length} (frame ${f})`);
}

// Render 6-up xstack contact sheets covering 100% of beats
for (let sheetIdx = 0; sheetIdx < Math.ceil(rendered.length / 6); sheetIdx++) {
  const slice = rendered.slice(sheetIdx * 6, sheetIdx * 6 + 6);
  if (slice.length < 2) continue;
  const args = ["-y"];
  for (const img of slice) args.push("-i", img);
  const grid = path.join(OUT_DIR, `ssd_sheet_${sheetIdx + 1}.jpg`);
  const layout =
    slice.length === 6
      ? "0_0|w0_0|w0+w1_0|0_h0|w0_h0|w0+w1_h0"
      : slice.length === 5
        ? "0_0|w0_0|w0+w1_0|0_h0|w0_h0"
        : slice.length === 4
          ? "0_0|w0_0|0_h0|w0_h0"
          : slice.length === 3
            ? "0_0|w0_0|w0+w1_0"
            : "0_0|w0_0";
  args.push("-filter_complex", `xstack=inputs=${slice.length}:layout=${layout},scale=1920:-1`, grid);
  execFileSync("ffmpeg", args, { stdio: "pipe" });
  console.log(`Contact sheet written: ${grid}`);
}

// Also render SsdThumbnail <Still> preview right now!
const thumbComp = await selectComposition({
  serveUrl,
  id: "SsdThumbnail",
  browserExecutable: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const thumbOut = path.join(ROOT, "out", "SSD_vs_HDD_Thumbnail_Preview.png");
await renderStill({
  composition: thumbComp,
  serveUrl,
  output: thumbOut,
  imageFormat: "png",
  browserExecutable: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
console.log(`Thumbnail preview rendered: ${thumbOut}`);
