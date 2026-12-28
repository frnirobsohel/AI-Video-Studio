import path from "path";
import fs from "fs";
import { execFileSync } from "child_process";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill } from "@remotion/renderer";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "previews", "final_10of10_polish");
fs.mkdirSync(OUT, { recursive: true });
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const sb = (n) => JSON.parse(fs.readFileSync(path.join(ROOT, "storyboard", `storyboard_part${String(n).padStart(2, "0")}.json`), "utf8"));
const pick = (n, beatNum, ratio = 0.65) => {
  const b = sb(n)[beatNum - 1];
  return Math.min(b.to - 2, b.from + Math.round((b.to - b.from) * ratio));
};

// Every single polished beat + all Outro CTAs + key neighbor transitions
const SHOTS = [
  // Sheet A: Parts 08–12 polished scenes + P08/P10/P12 Outros (9 tiles = 3x3)
  { comp: "Part08-WriteGoalsDaily", frame: pick(8, 25, 0.72), label: "p08_b25" },
  { comp: "Part08-WriteGoalsDaily", frame: pick(8, 30, 0.72), label: "p08_b30_outro" },
  { comp: "Part10-InvisibleProgress", frame: pick(10, 9, 0.96), label: "p10_b09_end" },
  { comp: "Part10-InvisibleProgress", frame: pick(10, 25, 0.72), label: "p10_b25_outro" },
  { comp: "Part11-NoApprovalNeeded", frame: pick(11, 16, 0.65), label: "p11_b16" },
  { comp: "Part11-NoApprovalNeeded", frame: pick(11, 25, 0.72), label: "p11_b25_outro" },
  { comp: "Part12-StopComparing", frame: pick(12, 15, 0.88), label: "p12_b15_end" },
  { comp: "Part12-StopComparing", frame: pick(12, 21, 0.82), label: "p12_b21_flame" },
  { comp: "Part12-StopComparing", frame: pick(12, 24, 0.72), label: "p12_b24_outro" },

  // Sheet B: Parts 13–14 polished scenes + P13/P14 Outros (9 tiles = 3x3)
  { comp: "Part13-PersonalCommitment", frame: pick(13, 1, 0.42), label: "p13_b01_clap" },
  { comp: "Part13-PersonalCommitment", frame: pick(13, 11, 0.65), label: "p13_b11_clapx" },
  { comp: "Part13-PersonalCommitment", frame: pick(13, 17, 0.65), label: "p13_b17_bust" },
  { comp: "Part13-PersonalCommitment", frame: pick(13, 21, 0.72), label: "p13_b21_outro" },
  { comp: "Part14-WorkSpeaksFinale", frame: pick(14, 8, 0.65), label: "p14_b08_oath" },
  { comp: "Part14-WorkSpeaksFinale", frame: pick(14, 9, 0.25), label: "p14_b09a_diary" },
  { comp: "Part14-WorkSpeaksFinale", frame: pick(14, 23, 0.70), label: "p14_b23_laurel" },
  { comp: "Part14-WorkSpeaksFinale", frame: pick(14, 24, 0.85), label: "p14_b24_climax" },
  { comp: "Part14-WorkSpeaksFinale", frame: pick(14, 25, 0.72), label: "p14_b25_outro" },
];

console.log("Bundling Remotion once for 18 targeted 10/10 polish stills + Thumb13...");
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src", "index.ts") });

const compCache = new Map();
for (let i = 0; i < SHOTS.length; i++) {
  const s = SHOTS[i];
  if (!compCache.has(s.comp)) {
    compCache.set(s.comp, await selectComposition({ serveUrl, id: s.comp, browserExecutable: CHROME }));
  }
  await renderStill({
    composition: compCache.get(s.comp),
    serveUrl,
    frame: s.frame,
    output: path.join(OUT, `f_${String(i + 1).padStart(2, "0")}.png`),
    imageFormat: "png",
    browserExecutable: CHROME,
  });
  console.log(`[${i + 1}/${SHOTS.length}] Rendered ${s.label} (${s.comp} f=${s.frame})`);
}

// Tile Sheet A (0..8 = 3x3) and Sheet B (9..17 = 3x3)
execFileSync("ffmpeg", [
  "-y", "-hide_banner", "-v", "error",
  "-i", path.join(OUT, "f_%02d.png"),
  "-vf", "select='between(n,0,8)',scale=420:-1,tile=3x3:padding=8:color=0x0b1020",
  "-frames:v", "1", "-q:v", "2",
  path.join(OUT, "polish_sheetA_p08_to_p12.jpg"),
]);
execFileSync("ffmpeg", [
  "-y", "-hide_banner", "-v", "error",
  "-i", path.join(OUT, "f_%02d.png"),
  "-vf", "select='between(n,9,17)',scale=420:-1,tile=3x3:padding=8:color=0x0b1020",
  "-frames:v", "1", "-q:v", "2",
  path.join(OUT, "polish_sheetB_p13_to_p14.jpg"),
]);

// Render updated Thumb13
const tComp = await selectComposition({ serveUrl, id: "Thumb13", browserExecutable: CHROME });
await renderStill({
  composition: tComp,
  serveUrl,
  frame: 0,
  output: path.join(OUT, "thumb_13_polished.png"),
  imageFormat: "png",
  browserExecutable: CHROME,
});

console.log(`FINAL 10/10 POLISH SHEETS READY -> ${OUT}`);
