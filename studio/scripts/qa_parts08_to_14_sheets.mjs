import path from "path";
import fs from "fs";
import { execFileSync } from "child_process";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill } from "@remotion/renderer";

const tag = process.argv[2] || "r1";
const filterArg = process.argv[3]; // optional comma-separated episode nums, e.g. "8,9,10"
const filterSet = filterArg ? new Set(filterArg.split(",").map((x) => parseInt(x.trim(), 10))) : null;

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_BASE = path.join(ROOT, "previews", `parts08_to_14_qa_${tag}`);
fs.mkdirSync(OUT_BASE, { recursive: true });
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const EPISODES = [
  { num: 8, id: "Part08-WriteGoalsDaily", thumbId: "Thumb08", sb: "storyboard_part08.json" },
  { num: 9, id: "Part09-SelfTalkSilence", thumbId: "Thumb09", sb: "storyboard_part09.json" },
  { num: 10, id: "Part10-InvisibleProgress", thumbId: "Thumb10", sb: "storyboard_part10.json" },
  { num: 11, id: "Part11-NoApprovalNeeded", thumbId: "Thumb11", sb: "storyboard_part11.json" },
  { num: 12, id: "Part12-StopComparing", thumbId: "Thumb12", sb: "storyboard_part12.json" },
  { num: 13, id: "Part13-PersonalCommitment", thumbId: "Thumb13", sb: "storyboard_part13.json" },
  { num: 14, id: "Part14-WorkSpeaksFinale", thumbId: "Thumb14", sb: "storyboard_part14.json" },
].filter((e) => !filterSet || filterSet.has(e.num));

console.log(`Bundling Remotion once for ${EPISODES.length} episodes (${tag})...`);
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src", "index.ts") });

const thumbFiles = [];
for (const ep of EPISODES) {
  const pTag = `p${String(ep.num).padStart(2, "0")}`;
  const epDir = path.join(OUT_BASE, pTag);
  fs.mkdirSync(epDir, { recursive: true });

  const sb = JSON.parse(fs.readFileSync(path.join(ROOT, "storyboard", ep.sb), "utf8"));
  const comp = await selectComposition({ serveUrl, id: ep.id, browserExecutable: CHROME });
  console.log(`[${pTag}] Rendering ${sb.length} peak stills + 4 SME motion strips + ${ep.thumbId}...`);

  // 1. All beats at 65% peak
  for (let i = 0; i < sb.length; i++) {
    const b = sb[i];
    const dur = b.to - b.from;
    const f = Math.min(b.to - 2, b.from + Math.round(dur * 0.65));
    await renderStill({
      composition: comp,
      serveUrl,
      frame: f,
      output: path.join(epDir, `b${String(i + 1).padStart(2, "0")}.png`),
      imageFormat: "png",
      browserExecutable: CHROME,
    });
  }

  // Tile beats A (1..15) and B (16..N)
  execFileSync("ffmpeg", [
    "-y", "-hide_banner", "-v", "error",
    "-i", path.join(epDir, "b%02d.png"),
    "-vf", "select='between(n,0,14)',scale=380:-1,tile=5x3:padding=8:color=0x0b1020",
    "-frames:v", "1", "-q:v", "2",
    path.join(OUT_BASE, `${pTag}_beats_01_15.jpg`),
  ]);

  const remCount = sb.length - 15;
  const rowsB = Math.ceil(remCount / 5);
  execFileSync("ffmpeg", [
    "-y", "-hide_banner", "-v", "error",
    "-i", path.join(epDir, "b%02d.png"),
    "-vf", `select='between(n,15,${sb.length - 1})',scale=380:-1,tile=5x${rowsB}:padding=8:color=0x0b1020`,
    "-frames:v", "1", "-q:v", "2",
    path.join(OUT_BASE, `${pTag}_beats_16_${sb.length}.jpg`),
  ]);

  // 2. SME (Start +5f, Mid 50%, End -4f) for 4 key beats: Hook (0), 33%, 66%, Pre-Outro (len-2)
  const smeIndices = [0, Math.floor(sb.length * 0.33), Math.floor(sb.length * 0.66), Math.max(0, sb.length - 2)];
  let sIdx = 1;
  for (const bi of smeIndices) {
    const b = sb[bi];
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
        output: path.join(epDir, `sme_${String(sIdx).padStart(2, "0")}.png`),
        imageFormat: "png",
        browserExecutable: CHROME,
      });
      sIdx++;
    }
  }
  execFileSync("ffmpeg", [
    "-y", "-hide_banner", "-v", "error",
    "-i", path.join(epDir, "sme_%02d.png"),
    "-vf", "scale=400:-1,tile=3x4:padding=8:color=0x0b1020",
    "-frames:v", "1", "-q:v", "2",
    path.join(OUT_BASE, `${pTag}_sme_key4.jpg`),
  ]);

  // 3. Thumbnail
  const tComp = await selectComposition({ serveUrl, id: ep.thumbId, browserExecutable: CHROME });
  const tOut = path.join(OUT_BASE, `thumb_${String(ep.num).padStart(2, "0")}.png`);
  await renderStill({ composition: tComp, serveUrl, frame: 0, output: tOut, imageFormat: "png", browserExecutable: CHROME });
  thumbFiles.push(tOut);
}

// Tile all rendered thumbnails into one clean sheet
if (thumbFiles.length > 0) {
  const thumbSeqDir = path.join(OUT_BASE, "_thumbs_seq");
  fs.mkdirSync(thumbSeqDir, { recursive: true });
  thumbFiles.forEach((f, idx) => fs.copyFileSync(f, path.join(thumbSeqDir, `t${String(idx + 1).padStart(2, "0")}.png`)));
  const rows = Math.ceil(thumbFiles.length / 2);
  execFileSync("ffmpeg", [
    "-y", "-hide_banner", "-v", "error",
    "-i", path.join(thumbSeqDir, "t%02d.png"),
    "-vf", `scale=640:-1,tile=2x${rows}:padding=10:color=0x0b1020`,
    "-frames:v", "1", "-q:v", "2",
    path.join(OUT_BASE, `thumbs_sheet_${tag}.jpg`),
  ]);
}

console.log(`ALL PARTS 08–14 QA SHEETS (${tag}) READY -> ${OUT_BASE}`);
