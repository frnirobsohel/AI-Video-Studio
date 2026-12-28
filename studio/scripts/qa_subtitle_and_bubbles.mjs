import path from "path";
import fs from "fs";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { execSync } from "child_process";

const studioDir = process.cwd();
const outDir = path.join(studioDir, "previews", "subtitle_fix_verify");
fs.mkdirSync(outDir, { recursive: true });

const targets = [
  { id: "p08_f3195_user_crop", comp: "Part08-WriteGoalsDaily", frame: 3195 },
  { id: "p08_f2475_wide_bubble", comp: "Part08-WriteGoalsDaily", frame: 2475 },
  { id: "p08_f3531_outro", comp: "Part08-WriteGoalsDaily", frame: 3531 },
  { id: "p11_f1275_tight1", comp: "Part11-NoApprovalNeeded", frame: 1275 },
  { id: "p11_f1762_tight2", comp: "Part11-NoApprovalNeeded", frame: 1762 },
  { id: "p11_f2910_tight3", comp: "Part11-NoApprovalNeeded", frame: 2910 },
  { id: "p12_f1685_tight4", comp: "Part12-StopComparing", frame: 1685 },
  { id: "p13_f135_tight5", comp: "Part13-PersonalCommitment", frame: 135 },
  { id: "p14_f3321_finale", comp: "Part14-WorkSpeaksFinale", frame: 3321 },
];

console.log("Bundling Remotion once for 9 subtitle + StoryBubble verification stills...");
const bundleLocation = await bundle({
  entryPoint: path.join(studioDir, "src", "index.ts"),
  webpackOverride: (cfg) => cfg,
});

const compCache = new Map();
const rendered = [];
for (let i = 0; i < targets.length; i++) {
  const t = targets[i];
  if (!compCache.has(t.comp)) {
    compCache.set(t.comp, await selectComposition({ serveUrl: bundleLocation, id: t.comp }));
  }
  const composition = compCache.get(t.comp);
  const outPng = path.join(outDir, `${t.id}.png`);
  await renderStill({
    composition,
    serveUrl: bundleLocation,
    output: outPng,
    frame: t.frame,
    imageFormat: "png",
  });
  rendered.push(outPng);
  console.log(`[${i + 1}/${targets.length}] Rendered ${t.id} (${t.comp} f=${t.frame})`);
}

// Create 3x3 contact sheet
const inputs = rendered.map((p) => `-i "${p}"`).join(" ");
const scaleFilters = rendered.map((_, i) => `[${i}:v]scale=360:640[v${i}]`).join(";");
const stackInputs = rendered.map((_, i) => `[v${i}]`).join("");
const sheetPath = path.join(outDir, "subtitle_and_bubbles_sheet.jpg");
execSync(
  `ffmpeg -y ${inputs} -filter_complex "${scaleFilters};${stackInputs}xstack=inputs=9:layout=0_0|360_0|720_0|0_640|360_640|720_640|0_1280|360_1280|720_1280" -q:v 2 "${sheetPath}"`,
  { stdio: "ignore" }
);

// Also crop close-up of the exact subtitle box in p08_f3195_user_crop.png
const cropPath = path.join(outDir, "p08_f3195_subtitle_closeup.png");
execSync(
  `ffmpeg -y -i "${rendered[0]}" -vf "crop=1080:300:0:1440" "${cropPath}"`,
  { stdio: "ignore" }
);

console.log(`SUBTITLE & BUBBLE CHECK READY -> ${outDir}`);
