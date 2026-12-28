const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const BROLL_DIR = path.join(ROOT, "public", "broll");
const OUT_STORYBOARD = path.join(ROOT, "storyboard", "storyboard.json");

const FPS = 30;
const TOTAL_SEC = 138.55;
const TOTAL_FRAMES = Math.round(TOTAL_SEC * FPS);

const allFiles = fs.readdirSync(BROLL_DIR).filter((f) => f.endsWith(".mp4"));
function findClip(prefix) {
  const match = allFiles.find((f) => f.startsWith(prefix));
  if (!match) throw new Error(`Clip not found for prefix: ${prefix}`);
  return `broll/${match}`;
}

// Strict chronological order matching trimmed 138.55s narration (every clip <= 7.95s < 8.0s)
const BEATS = [
  { start: 0.00, end: 7.50, clip: findClip("Boy_walking_with_mother") },
  { start: 7.50, end: 15.40, clip: findClip("Man_checking_wristwatch_in_office") },
  { start: 15.40, end: 23.30, clip: findClip("Elderly_woman_sitting_on_chair") },
  { start: 23.30, end: 31.20, clip: findClip("Elderly_woman_checking_phone") },
  { start: 31.20, end: 39.10, clip: findClip("Elderly_woman_holding_phone") },
  { start: 39.10, end: 47.00, clip: findClip("Man_answering_phone_at_desk") },
  { start: 47.00, end: 54.90, clip: findClip("Elderly_woman_writing_letter") },
  { start: 54.90, end: 62.85, clip: findClip("Woman_stroking_child") },
  { start: 62.85, end: 70.80, clip: findClip("Mother_tucking_son_into_bed") },
  { start: 70.80, end: 78.75, clip: findClip("Mother_feeding_young_boy") },
  { start: 78.75, end: 86.70, clip: findClip("Elderly_woman_waving_at_doorway") },
  { start: 86.70, end: 94.65, clip: findClip("Man_looking_at_family_photo") },
  { start: 94.65, end: 102.50, clip: findClip("Man_walking_down_village_path") },
  { start: 102.50, end: 110.20, clip: findClip("Man_walks_into_home") },
  { start: 110.20, end: 117.60, clip: findClip("Man_picks_up_letter") },
  { start: 117.60, end: 124.80, clip: findClip("Man_reading_mother") },
  { start: 124.80, end: 131.80, clip: findClip("Man_crying_at_wooden_table") },
  { start: 131.80, end: 138.55, clip: findClip("Man_wiping_tear_near_chair") },
];

const seen = new Set();
for (const b of BEATS) {
  if (seen.has(b.clip)) throw new Error(`Duplicate clip: ${b.clip}`);
  seen.add(b.clip);
}

const storyboard = BEATS.map((b, idx) => ({
  id: idx + 1,
  type: `story2_clean_${idx + 1}`,
  from: Math.round(b.start * FPS),
  to: idx === BEATS.length - 1 ? TOTAL_FRAMES : Math.round(b.end * FPS),
  clip: b.clip,
}));

fs.writeFileSync(OUT_STORYBOARD, JSON.stringify(storyboard, null, 2), "utf8");
console.log(`Generated ${storyboard.length} clean chronological beats (${TOTAL_FRAMES} frames @ ${FPS}fps).`);
