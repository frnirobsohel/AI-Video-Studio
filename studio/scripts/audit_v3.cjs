const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = fs.existsSync(path.join(process.cwd(), "src")) ? process.cwd() : path.join(__dirname, "..");
const SRC = path.join(ROOT, "src");
const PUBLIC = path.join(ROOT, "public");
const STORYBOARD = path.join(ROOT, "storyboard", "storyboard.json");

const args = process.argv.slice(2);
const maxBeatArg = args.find((a) => a.startsWith("--max-beat-sec="));
const MAX_BEAT_SEC = maxBeatArg ? parseFloat(maxBeatArg.split("=")[1]) : 5.0;
const allowSpamSfx = args.includes("--allow-spam-sfx");
const banArg = args.find((a) => a.startsWith("--ban-words="));
const BANNED_WORDS = banArg ? banArg.slice("--ban-words=".length).split(",").map((w) => w.trim()).filter(Boolean) : [];

let errors = 0;
let warnings = 0;

function walk(dir) {
  const out = [];
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) out.push(...walk(full));
    else if (/\.(ts|tsx|json)$/i.test(name)) out.push(full);
  }
  return out;
}

const files = walk(SRC);
const staticRegex = /staticFile\(\s*["']([^"']+)["']\s*\)/g;
for (const file of files) {
  const txt = fs.readFileSync(file, "utf8");
  const relFile = path.relative(ROOT, file);
  let m;
  while ((m = staticRegex.exec(txt)) !== null) {
    const rel = m[1];
    if (rel.includes("${")) continue;
    const abs = path.join(PUBLIC, rel);
    if (!fs.existsSync(abs)) {
      console.error(`[ERROR] Missing staticFile asset: ${rel} in ${relFile}`);
      errors++;
    }
  }
  if (/bgm_master\.mp3|bgm_ambient\.mp3/i.test(txt)) {
    console.error(`[ERROR] Banned low-rumble drone BGM reference in ${relFile}`);
    errors++;
  }
  if (/Bebas Neue/i.test(txt)) {
    console.error(`[ERROR] Banned font 'Bebas Neue' in ${relFile}`);
    errors++;
  }
  if (/[\u{1F1E6}-\u{1F1FF}]{2}/u.test(txt)) {
    console.error(`[ERROR] Regional OS flag emoji breaks in headless Chrome SVG/HTML; use inline FlagBadge SVG instead in ${relFile}`);
    errors++;
  }
  if (/EditorialCamera/.test(txt) && /zoomFrom|zoomTo/.test(txt) && !/EditorialProps\.tsx$/.test(file)) {
    console.warn(`[WARN] zoomFrom/zoomTo found in ${relFile}; Print-Editorial scenes perform best locked at 1.0 scale`);
    warnings++;
  }
  if (/MainVideo\.tsx$/i.test(file) && /<Solid\b/.test(txt)) {
    console.error(`[ERROR] Stray <Solid> layer blocking scenes in ${relFile}`);
    errors++;
  }
  for (const bw of BANNED_WORDS) {
    if (txt.includes(bw)) {
      console.error(`[ERROR] Banned term "${bw}" found in ${relFile}`);
      errors++;
    }
  }
}

for (const file of files) {
  const txt = fs.readFileSync(file, "utf8");
  if (/<PrintChrome\b/.test(txt) && !/globalStartFrame/.test(txt)) {
    console.error(`[ERROR] <PrintChrome> used without globalStartFrame in ${path.relative(ROOT, file)} (breaks chapter tag & progress inside <Sequence>)`);
    errors++;
  }
}

const beats = JSON.parse(fs.readFileSync(STORYBOARD, "utf8"));
const rootTsxPath = path.join(SRC, "Root.tsx");
const rootTxt = fs.existsSync(rootTsxPath) ? fs.readFileSync(rootTsxPath, "utf8") : "";
const fpsMatch = rootTxt.match(/fps=\{\s*(\d+)\s*\}/);
const FPS = fpsMatch ? parseInt(fpsMatch[1], 10) : 30;
const usedBroll = new Map();
const SPAM_SFX = new Set(["whoosh.wav", "pop.wav", "ticks.wav"]);
const BANNED_SFX = new Set(["marker.wav", "scribble.wav", "cash.wav"]);

let themeSwitches = 0;
for (let i = 0; i < beats.length; i++) {
  const b = beats[i];
  const dur = b.to - b.from;
  const durSec = dur / FPS;
  if (i > 0 && b.theme && beats[i - 1].theme && b.theme !== beats[i - 1].theme) {
    themeSwitches++;
  }
  if (i === 0 && b.from !== 0) {
    console.warn(`[WARN] First beat #${b.id} starts at ${b.from}f instead of 0f`);
    warnings++;
  }
  if (i > 0 && b.from !== beats[i - 1].to) {
    console.warn(`[WARN] Beat timing gap/overlap between #${beats[i - 1].id} (to=${beats[i - 1].to}) and #${b.id} (from=${b.from})`);
    warnings++;
  }
  if (i > 0 && b.type === beats[i - 1].type) {
    console.error(`[ERROR] Consecutive identical beat type "${b.type}" at beat #${b.id}`);
    errors++;
  }
  if (durSec > MAX_BEAT_SEC) {
    console.error(`[ERROR] Beat #${b.id} (${b.key}) is ${durSec.toFixed(2)}s (> ${MAX_BEAT_SEC}s cadence limit; split at voiceover pause!)`);
    errors++;
  }
  if (b.sfx) {
    if (BANNED_SFX.has(b.sfx)) {
      console.error(`[ERROR] Banned noisy/cartoonish SFX "${b.sfx}" in beat #${b.id} (use click.wav, shutter.wav, paper_tear.wav, or stamp.wav)`);
      errors++;
    }
    if (!fs.existsSync(path.join(PUBLIC, "sfx", b.sfx))) {
      console.error(`[ERROR] Missing SFX public/sfx/${b.sfx} in beat #${b.id}`);
      errors++;
    }
    if (!allowSpamSfx && SPAM_SFX.has(b.sfx) && durSec <= 5.0) {
      console.error(`[ERROR] Rapid-cut SFX spam "${b.sfx}" in beat #${b.id} (${durSec.toFixed(2)}s). Use CLEAN_VOICE_FIRST (remove whoosh/pop/ticks or pass --allow-spam-sfx).`);
      errors++;
    }
  }
  if (b.broll) {
    usedBroll.set(b.broll, (usedBroll.get(b.broll) || 0) + 1);
    const fullBroll = path.join(PUBLIC, "broll", b.broll);
    if (!fs.existsSync(fullBroll)) {
      console.error(`[ERROR] Missing broll public/broll/${b.broll} in beat #${b.id}`);
      errors++;
    } else {
      const nb = parseInt(
        execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=nb_frames", "-of", "csv=p=0", fullBroll], { encoding: "utf8" }).trim(),
        10
      );
      if (nb < dur) {
        console.error(`[ERROR] Clip ${b.broll} (${nb}f) < beat #${b.id} (${dur}f)`);
        errors++;
      }
    }
  }
}

if (beats.length >= 12 && themeSwitches / beats.length > 0.45) {
  console.warn(`[WARN] Theme switched ${themeSwitches}/${beats.length} beats (>45%). Keep canvas point-locked to avoid strobing.`);
  warnings++;
}

for (const [clip, cnt] of usedBroll.entries()) {
  if (cnt > 1) {
    console.error(`[ERROR] Duplicate broll clip ${clip} used ${cnt} times`);
    errors++;
  }
}

const subs = JSON.parse(fs.readFileSync(path.join(SRC, "micro_subtitles.json"), "utf8"));
let prevEnd = -1;
for (const seg of subs) {
  if (seg.start < prevEnd - 0.01 || seg.end <= seg.start) {
    console.error(`[ERROR] Subtitle monotonic failure at id=${seg.id}`);
    errors++;
  }
  prevEnd = seg.end;
}

const sceneFiles = files.filter((f) => /Scenes\.tsx$/i.test(f));
if (sceneFiles.length > 0) {
  const allCases = new Set();
  for (const sf of sceneFiles) {
    const txt = fs.readFileSync(sf, "utf8");
    const relSf = path.relative(ROOT, sf);
    for (const m of txt.matchAll(/case\s+"([^"]+)":/g)) allCases.add(m[1]);
    const tb = txt.match(/totalBeats=\{\s*(\d+)\s*\}/);
    if (tb && parseInt(tb[1], 10) !== beats.length) {
      console.error(`[ERROR] ${relSf} passes totalBeats={${tb[1]}} but storyboard.json has ${beats.length} beats`);
      errors++;
    }
    // Lesson #30 Anti-Repetition & Anti-Subtitle-Clone Guardrails
    const glowCount = (txt.match(/<GlowOrb\b/g) || []).length;
    if (glowCount > 1) {
      console.error(`[ERROR] ${relSf} uses generic filler <GlowOrb> ${glowCount} times (max 1). Replace with bespoke story props!`);
      errors++;
    }
    for (const bm of txt.matchAll(/<StoryBubble[^>]*text="([^"]+)"/g)) {
      const words = bm[1].trim().split(/\s+/).filter(Boolean);
      if (words.length > 4) {
        console.warn(`[WARN] ${relSf} has ${words.length}-word StoryBubble "${bm[1]}" (keep <= 4 words so top pill never duplicates bottom subtitles)`);
        warnings++;
      }
    }
  }
  for (const b of beats) {
    if (!allCases.has(b.key)) {
      console.error(`[ERROR] Missing scene case "${b.key}" in *Scenes.tsx for beat #${b.id}`);
      errors++;
    }
  }
}

console.log(`=== STORYBOARD: ${beats.length} beats | THEME_SHIFTS: ${themeSwitches} | SUBTITLES: ${subs.length} segments ===`);
console.log(`AUDIT RESULT: ${errors} errors, ${warnings} warnings.`);
process.exit(errors > 0 ? 1 : 0);
