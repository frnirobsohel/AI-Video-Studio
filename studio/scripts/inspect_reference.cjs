const fs = require("fs");
const path = require("path");
const { execFileSync, spawnSync } = require("child_process");

const STUDIO = path.resolve(__dirname, "..");
const REPO = path.resolve(STUDIO, "..");
const fileArg = process.argv[2];

if (!fileArg) {
  console.error("Usage: node scripts/inspect_reference.cjs <path-to-video-or-mp3>");
  process.exit(1);
}

const target = path.isAbsolute(fileArg) ? fileArg : path.resolve(REPO, fileArg);
if (!fs.existsSync(target)) {
  console.error(`File not found: ${target}`);
  process.exit(1);
}

const slug = path.basename(target, path.extname(target)).replace(/[^a-z0-9_-]/gi, "_");
const outDir = path.join(REPO, "reference", "_inspected", slug);
fs.mkdirSync(outDir, { recursive: true });

console.log(`Inspecting reference: ${target}`);
const probe = execFileSync(
  "ffprobe",
  [
    "-v",
    "error",
    "-show_entries",
    "format=duration,size,bit_rate",
    "-show_entries",
    "stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate",
    "-of",
    "default=noprint_wrappers=1",
    target,
  ],
  { encoding: "utf8" }
);
console.log(probe);

for (const [label, af] of [
  ["FULL_BAND_VOL", "volumedetect"],
  ["SUB_85HZ_VOL", "lowpass=f=85,volumedetect"],
]) {
  const res = spawnSync("ffmpeg", ["-hide_banner", "-i", target, "-vn", "-af", af, "-f", "null", "-"], { encoding: "utf8" });
  const lines = (res.stderr || "").split(/\r?\n/).filter((l) => /mean_volume|max_volume/.test(l));
  console.log(`${label}:`, lines.join(" | "));
}

if (!/\.(mp3|wav|m4a)$/i.test(target)) {
  const grid = path.join(outDir, "frames_grid.jpg");
  execFileSync(
    "ffmpeg",
    ["-y", "-hide_banner", "-loglevel", "error", "-i", target, "-vf", "fps=1/12,scale=640:360,tile=3x3", "-frames:v", "1", grid],
    { stdio: "inherit" }
  );
  const audioSample = path.join(outDir, "hook_0_35s.mp3");
  execFileSync("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-i", target, "-t", "35", "-vn", "-b:a", "128k", audioSample], { stdio: "inherit" });
  console.log(`Extracted contact sheet -> ${grid}`);
  console.log(`Extracted 35s hook audio -> ${audioSample}`);
}
