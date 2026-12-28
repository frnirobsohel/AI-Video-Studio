const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const AUDIO_DIR = path.join(ROOT, "public", "audio");
const SB_DIR = path.join(ROOT, "storyboard");
const DATA_DIR = path.join(ROOT, "src", "data");
const SRT_DIR = path.resolve(ROOT, "..", "active_project", "parts6_to_9");
fs.mkdirSync(SB_DIR, { recursive: true });
fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(SRT_DIR, { recursive: true });

const FPS = 30;

function formatSrtTime(s) {
  const ms = Math.round(s * 1000);
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const sec = Math.floor((ms % 60000) / 1000);
  const rem = ms % 1000;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")},${String(rem).padStart(3, "0")}`;
}

function buildEpisode({ part, durationSec, beats, phrases }) {
  const tag = `part0${part}`;
  const totalFrames = Math.round(durationSec * FPS);
  const pcmBuf = fs.readFileSync(path.join(AUDIO_DIR, `${tag}_8k.pcm`));
  const sampleRate = 8000;
  const winSamples = 400; // 50ms window

  function getSpeechInterval(startSec, endSec) {
    const startWin = Math.max(0, Math.floor((startSec * sampleRate) / winSamples));
    const endWin = Math.min(Math.floor(pcmBuf.length / 2 / winSamples) - 1, Math.ceil((endSec * sampleRate) / winSamples));
    let firstActive = -1;
    let lastActive = -1;
    for (let w = startWin; w <= endWin; w++) {
      let sumSq = 0;
      const base = w * winSamples;
      for (let i = 0; i < winSamples; i++) {
        const s = pcmBuf.readInt16LE((base + i) * 2) / 32768;
        sumSq += s * s;
      }
      const rms = Math.sqrt(sumSq / winSamples);
      if (rms >= 0.012) {
        if (firstActive === -1) firstActive = w;
        lastActive = w;
      }
    }
    if (firstActive === -1) return { s: startSec, e: endSec };
    return {
      s: Math.max(startSec, Number(((firstActive * winSamples) / sampleRate).toFixed(2))),
      e: Math.min(endSec, Number((((lastActive + 1) * winSamples) / sampleRate).toFixed(2))),
    };
  }

  const storyboard = beats.map((b, i) => ({
    id: i + 1,
    type: b.type,
    key: b.type,
    label: b.label,
    title: b.title,
    sfx: b.sfx || null,
    from: i === 0 ? 0 : Math.round(b.start * FPS),
    to: i === beats.length - 1 ? totalFrames : Math.round(b.end * FPS),
  }));

  const subtitles = phrases.map((p, i) => {
    const iv = getSpeechInterval(p.start, p.end);
    if (i === 0) iv.s = 0;
    const wordsArr = p.text.trim().split(/\s+/);
    const weights = wordsArr.map((w) => Math.max(2, w.replace(/[^\u0980-\u09FFa-zA-Z0-9]/g, "").length));
    const totalW = weights.reduce((a, c) => a + c, 0);
    let cur = iv.s;
    const words = wordsArr.map((w, wi) => {
      const dur = ((iv.e - iv.s) * weights[wi]) / totalW;
      const ws = Number(cur.toFixed(3));
      const we = wi === wordsArr.length - 1 ? iv.e : Number((cur + dur).toFixed(3));
      cur += dur;
      return { text: w, start: ws, end: we };
    });
    return { id: i + 1, start: iv.s, end: iv.e, text: p.text, words };
  });

  const srt = subtitles
    .map((s) => `${s.id}\n${formatSrtTime(s.start)} --> ${formatSrtTime(s.end)}\n${s.text}\n`)
    .join("\n");

  fs.writeFileSync(path.join(SB_DIR, `storyboard_${tag}.json`), JSON.stringify(storyboard, null, 2), "utf8");
  fs.writeFileSync(path.join(DATA_DIR, `subtitles_${tag}.json`), JSON.stringify(subtitles, null, 2), "utf8");
  fs.writeFileSync(path.join(SRT_DIR, `${tag}_voice.srt`), srt, "utf8");

  // Strict pacing & boundary check
  let straddles = 0;
  const allWords = subtitles.flatMap((s) => s.words);
  for (let i = 0; i < storyboard.length - 1; i++) {
    const cut = storyboard[i].to / FPS;
    if (allWords.some((w) => w.start < cut - 0.05 && w.end > cut + 0.05)) straddles++;
  }
  console.log(`${tag}: ${storyboard.length} beats (${totalFrames}f = ${durationSec}s) | ${subtitles.length} subs | straddles=${straddles}`);
}

/* ==================== PART 06 ==================== */
buildEpisode({
  part: 6,
  durationSec: 107.389,
  beats: [
    { start: 0.00, end: 3.75, type: "p6_no_eyes_no_praise", label: "পর্ব ০৬ • নীরব শৃঙ্খলা", title: "কেউ দেখছে না?", sfx: "pluck_hint.wav" },
    { start: 3.75, end: 7.26, type: "p6_alone_no_cheer", label: "পর্ব ০৬ • নীরব শৃঙ্খলা", title: "পাশে কেউ নেই", sfx: null },
    { start: 7.26, end: 10.89, type: "p6_daily_goal_work", label: "পর্ব ০৬ • নীরব শৃঙ্খলা", title: "তবুও কি কাজ করছ?", sfx: "click.wav" },
    { start: 10.89, end: 15.59, type: "p6_lost_drive_praise", label: "পর্ব ০৬ • নীরব শৃঙ্খলা", title: "প্রশংসা ছাড়া আগ্রহ হারানো", sfx: "tension_hit.wav" },
    { start: 15.59, end: 17.71, type: "p6_ask_yourself", label: "পর্ব ০৬ • আত্মজিজ্ঞাসা", title: "নিজেকে প্রশ্ন করো", sfx: null },
    { start: 17.71, end: 20.58, type: "p6_real_dream_goal", label: "পর্ব ০৬ • আত্মজিজ্ঞাসা", title: "সত্যিই স্বপ্ন পূরণ?", sfx: "soft_chime.wav" },
    { start: 20.58, end: 25.41, type: "p6_showoff_plan", label: "পর্ব ০৬ • আত্মজিজ্ঞাসা", title: "নাকি শুধুই দেখানো?", sfx: null },
    { start: 25.41, end: 27.55, type: "p6_huge_difference", label: "পর্ব ০৬ • আত্মজিজ্ঞাসা", title: "পার্থক্যটা অনেক বড়", sfx: "stamp.wav" },
    { start: 27.55, end: 32.29, type: "p6_social_announce", label: "পর্ব ০৬ • ভুয়া প্রচার", title: "শুরুর আগেই ঘোষণা", sfx: "click.wav" },
    { start: 32.29, end: 36.84, type: "p6_posts_and_talk", label: "পর্ব ০৬ • ভুয়া প্রচার", title: "পোস্ট আর বড় কথা", sfx: null },
    { start: 36.84, end: 40.05, type: "p6_hype_fades", label: "পর্ব ০৬ • ভুয়া প্রচার", title: "উৎসাহ হারিয়ে যায়", sfx: "tension_hit.wav" },
    { start: 40.05, end: 42.77, type: "p6_plan_stuck_spot", label: "পর্ব ০৬ • ভুয়া প্রচার", title: "পরিকল্পনা একই জায়গায়", sfx: null },
    { start: 42.77, end: 46.89, type: "p6_silent_builders", label: "পর্ব ০৬ • নীরব প্রস্তুতি", title: "নীরবে নিজেকে গড়া", sfx: "sparkle_cascade.wav" },
    { start: 46.89, end: 49.31, type: "p6_learn_daily", label: "পর্ব ০৬ • নীরব প্রস্তুতি", title: "প্রতিদিন নতুন শেখা", sfx: null },
    { start: 49.31, end: 53.33, type: "p6_fix_and_time", label: "পর্ব ০৬ • নীরব প্রস্তুতি", title: "ভুল শুধরানো ও সময়", sfx: "click.wav" },
    { start: 53.33, end: 56.54, type: "p6_grow_skills", label: "পর্ব ০৬ • নীরব প্রস্তুতি", title: "ধীরে দক্ষতা বৃদ্ধি", sfx: null },
    { start: 56.54, end: 61.16, type: "p6_no_audience_needed", label: "পর্ব ০৬ • নীরব প্রস্তুতি", title: "হাততালির প্রয়োজন নেই", sfx: "soft_chime.wav" },
    { start: 61.16, end: 66.93, type: "p6_true_discipline_unseen", label: "পর্ব ০৬ • আসল দায়িত্ব", title: "মনে রেখো — প্রকৃত শৃঙ্খলা", sfx: "sparkle_cascade.wav" },
    { start: 66.93, end: 69.36, type: "p6_own_duty_done", label: "পর্ব ০৬ • আসল দায়িত্ব", title: "তবুও দায়িত্ব পালন", sfx: null },
    { start: 69.36, end: 73.00, type: "p6_accountability_need", label: "পর্ব ০৬ • আসল দায়িত্ব", title: "সঠিক জবাবদিহি", sfx: "pluck_hint.wav" },
    { start: 73.00, end: 78.51, type: "p6_trusted_mentor", label: "পর্ব ০৬ • আসল দায়িত্ব", title: "ভালো মেন্টরের কাছে", sfx: null },
    { start: 78.51, end: 81.40, type: "p6_dont_work_for_eyes", label: "পর্ব ০৬ • আসল দায়িত্ব", title: "দেখানোর জন্য কাজ নয়", sfx: "stamp.wav" },
    { start: 81.40, end: 84.56, type: "p6_own_future_shoulder", label: "পর্ব ০৬ • আসল দায়িত্ব", title: "ভবিষ্যতের দায়িত্ব নাও", sfx: null },
    { start: 84.56, end: 89.86, type: "p6_crowd_gone_stop", label: "পর্ব ০৬ • আসল দায়িত্ব", title: "মানুষ না থাকলে থেমে যাবে", sfx: "tension_hit.wav" },
    { start: 89.86, end: 95.50, type: "p6_goal_driven_climb", label: "পর্ব ০৬ • আসল দায়িত্ব", title: "কেউ না দেখলেও এগিয়ে যাবে", sfx: "sparkle_cascade.wav" },
    { start: 95.50, end: 98.16, type: "p6_how_protect_dream", label: "পর্ব ০৬ • পরবর্তী সূত্র", title: "স্বপ্ন রক্ষা করবে কীভাবে?", sfx: "pluck_hint.wav" },
    { start: 98.16, end: 102.38, type: "p6_fragile_tiny_dream", label: "পর্ব ০৬ • পরবর্তী সূত্র", title: "ছোট ও দুর্বল অবস্থায়", sfx: null },
    { start: 102.38, end: 104.31, type: "p6_part7_teaser", label: "পরবর্তী পর্ব", title: "পর্ব ০৭ আসছে", sfx: "riser.wav" },
    { start: 104.31, end: 107.39, type: "p6_follow_outro", label: "Kotha-কথা", title: "যুক্ত থাকুন প্রতিদিন", sfx: "click.wav" },
  ],
  phrases: [
    { start: 0.00, end: 1.74, text: "কেউ তোমার কাজ দেখছে না" },
    { start: 1.74, end: 3.75, text: "কেউ তোমার প্রশংসা করছে না" },
    { start: 3.75, end: 7.26, text: "এমনকি উৎসাহ দেওয়ার জন্য পাশেও কেউ নেই" },
    { start: 7.26, end: 10.89, text: "তবুও কি প্রতিদিন নিজের লক্ষ্যের জন্য কাজ করছ?" },
    { start: 10.89, end: 13.08, text: "নাকি মানুষের প্রশংসা না পেলে" },
    { start: 13.08, end: 15.59, text: "তোমার কাজ করার আগ্রহও হারিয়ে যায়?" },
    { start: 15.59, end: 17.71, text: "একবার নিজের কাছে প্রশ্ন করো" },
    { start: 17.71, end: 20.58, text: "তুমি কি সত্যিই নিজের স্বপ্ন পূরণ করতে চাও?" },
    { start: 20.58, end: 22.74, text: "নাকি শুধু মানুষকে দেখাতে চাও" },
    { start: 22.74, end: 25.41, text: "যে তুমি বড় কিছু করার পরিকল্পনা করছ?" },
    { start: 25.41, end: 27.55, text: "পার্থক্যটা অনেক বড়" },
    { start: 27.55, end: 29.91, text: "অনেকেই নতুন কিছু শুরু করার আগে" },
    { start: 29.91, end: 32.29, text: "সামাজিক যোগাযোগ মাধ্যমে ঘোষণা দেয়" },
    { start: 32.29, end: 34.58, text: "নিজের পরিকল্পনা নিয়ে পোস্ট করে" },
    { start: 34.58, end: 36.84, text: "ভবিষ্যৎ নিয়ে অনেক কথা বলে" },
    { start: 36.84, end: 40.05, text: "কিন্তু কিছুদিন পর সেই উৎসাহ হারিয়ে যায়" },
    { start: 40.05, end: 42.77, text: "পরিকল্পনা পড়ে থাকে আগের জায়গাতেই" },
    { start: 42.77, end: 46.89, text: "অন্যদিকে, কিছু মানুষ নীরবে নিজেদের তৈরি করে" },
    { start: 46.89, end: 49.31, text: "তারা প্রতিদিন নতুন কিছু শেখে" },
    { start: 49.31, end: 51.30, text: "নিজের ভুলগুলো সংশোধন করে" },
    { start: 51.30, end: 53.33, text: "সময়ের সঠিক ব্যবহার করে" },
    { start: 53.33, end: 56.54, text: "এবং ধীরে ধীরে নিজেদের দক্ষতা বাড়ায়" },
    { start: 56.54, end: 61.16, text: "তাদের কাজের জন্য দর্শক বা হাততালি লাগে না" },
    { start: 61.16, end: 62.36, text: "মনে রেখো" },
    { start: 62.36, end: 64.85, text: "প্রকৃত শৃঙ্খলা তখনই প্রকাশ পায়" },
    { start: 64.85, end: 66.93, text: "যখন কেউ তোমাকে দেখছে না" },
    { start: 66.93, end: 69.36, text: "তবুও তুমি নিজের দায়িত্ব পালন করছ" },
    { start: 69.36, end: 73.00, text: "তবে অন্যের কাছে জবাবদিহি করাও কখনো প্রয়োজন" },
    { start: 73.00, end: 76.47, text: "একজন ভালো মেন্টর কিংবা বিশ্বস্ত মানুষের কাছে" },
    { start: 76.47, end: 78.51, text: "নিজের অগ্রগতি তুলে ধরতে পারো" },
    { start: 78.51, end: 81.40, text: "কিন্তু শুধু মানুষ দেখছে বলে কাজ করো না" },
    { start: 81.40, end: 84.56, text: "নিজের ভবিষ্যতের দায়িত্ব নিজের কাঁধে নাও" },
    { start: 84.56, end: 87.14, text: "কারণ মানুষকে দেখানোর জন্য কাজ করলে" },
    { start: 87.14, end: 89.86, text: "মানুষ না থাকলে তুমি থেমে যাবে" },
    { start: 89.86, end: 92.72, text: "কিন্তু নিজের লক্ষ্য পূরণের জন্য কাজ করলে" },
    { start: 92.72, end: 95.50, text: "কেউ না দেখলেও তুমি এগিয়ে যাবে" },
    { start: 95.50, end: 98.16, text: "কিন্তু নিজের স্বপ্নকে কীভাবে রক্ষা করবে?" },
    { start: 98.16, end: 102.38, text: "যখন সেটি এখনো ছোট ও দুর্বল অবস্থায় আছে" },
    { start: 102.38, end: 104.31, text: "জানবে পরবর্তী পর্বে" },
    { start: 104.31, end: 107.39, text: "এমন আরও ভিডিও পেতে পেজটি ফলো দিয়ে রাখো" },
  ],
});

/* ==================== PART 07 (Trimmed -ss 5.20s -> starts cleanly at "একটা কথা বলো তো") ==================== */
const P7_OFF = 5.20;
const p7Shift = (arr) =>
  arr.map((x, idx) => ({
    ...x,
    start: idx === 0 ? 0 : Number(Math.max(0, x.start - P7_OFF).toFixed(2)),
    end: Number(Math.max(0.1, x.end - P7_OFF).toFixed(2)),
  }));

buildEpisode({
  part: 7,
  durationSec: 116.687,
  beats: p7Shift([
    { start: 5.20, end: 10.32, type: "p7_baby_in_storm", label: "পর্ব ০৭ • স্বপ্নের সুরক্ষা", title: "ঝড়ের মধ্যে একা?", sfx: "tension_hit.wav" },
    { start: 10.32, end: 11.71, type: "p7_never_stamp", label: "পর্ব ০৭ • স্বপ্নের সুরক্ষা", title: "অবশ্যই না!", sfx: "stamp.wav" },
    { start: 11.71, end: 16.49, type: "p7_cant_protect_self", label: "পর্ব ০৭ • স্বপ্নের সুরক্ষা", title: "নিজে সুরক্ষা করতে পারে না", sfx: null },
    { start: 16.49, end: 20.08, type: "p7_care_safe_space", label: "পর্ব ০৭ • স্বপ্নের সুরক্ষা", title: "যত্ন ও নিরাপদ পরিবেশ", sfx: "soft_chime.wav" },
    { start: 20.08, end: 22.72, type: "p7_time_to_grow", label: "পর্ব ০৭ • স্বপ্নের সুরক্ষা", title: "বড় হওয়ার সময় দাও", sfx: null },
    { start: 22.72, end: 25.95, type: "p7_dream_same_state", label: "পর্ব ০৭ • প্রাথমিক ধাপ", title: "নতুন স্বপ্নও ঠিক তেমন", sfx: "pluck_hint.wav" },
    { start: 25.95, end: 28.78, type: "p7_starting_new", label: "পর্ব ০৭ • প্রাথমিক ধাপ", title: "নতুন কিছু শুরু করলে", sfx: null },
    { start: 28.78, end: 32.86, type: "p7_early_stage_seed", label: "পর্ব ০৭ • প্রাথমিক ধাপ", title: "একেবারে প্রাথমিক পর্যায়", sfx: "click.wav" },
    { start: 32.86, end: 35.98, type: "p7_dont_know_start", label: "পর্ব ০৭ • প্রাথমিক ধাপ", title: "কীভাবে শুরু করবে?", sfx: null },
    { start: 35.98, end: 39.91, type: "p7_unknown_obstacles", label: "পর্ব ০৭ • প্রাথমিক ধাপ", title: "কোন পথে কী বাধা?", sfx: null },
    { start: 39.91, end: 44.76, type: "p7_telling_everyone_early", label: "পর্ব ০৭ • অকাল প্রচারের বিপদ", title: "শুরুতেই সবাইকে বললে", sfx: "tension_hit.wav" },
    { start: 44.76, end: 50.04, type: "p7_three_noise_attacks", label: "পর্ব ০৭ • অকাল প্রচারের বিপদ", title: "প্রশ্ন, মন্তব্য ও প্রত্যাশা", sfx: null },
    { start: 50.04, end: 51.89, type: "p7_confused_lost", label: "পর্ব ০৭ • অকাল প্রচারের বিপদ", title: "বিভ্রান্ত হয়ে পড়বে", sfx: "stamp.wav" },
    { start: 51.89, end: 54.84, type: "p7_instead_of_building", label: "পর্ব ০৭ • অকাল প্রচারের বিপদ", title: "বাস্তবায়নের বদলে...", sfx: null },
    { start: 54.84, end: 58.45, type: "p7_busy_explaining", label: "পর্ব ০৭ • অকাল প্রচারের বিপদ", title: "ব্যাখ্যা দিতেই ব্যস্ত", sfx: null },
    { start: 58.45, end: 61.81, type: "p7_keep_quiet_start", label: "পর্ব ০৭ • শক্ত ভিত্তি", title: "শুরুতেই প্রকাশ নয়", sfx: "click.wav" },
    { start: 61.81, end: 65.99, type: "p7_prepare_and_skill", label: "পর্ব ০৭ • শক্ত ভিত্তি", title: "নিজেকে প্রস্তুত ও দক্ষ করো", sfx: null },
    { start: 65.99, end: 70.67, type: "p7_small_steps_fix", label: "পর্ব ০৭ • শক্ত ভিত্তি", title: "ছোট পদক্ষেপ ও সংশোধন", sfx: "keys.wav" },
    { start: 70.67, end: 75.17, type: "p7_solid_foundation", label: "পর্ব ০৭ • শক্ত ভিত্তি", title: "শক্ত ভিত্তির ওপর দাঁড় করাও", sfx: null },
    { start: 75.17, end: 81.74, type: "p7_share_at_right_time", label: "পর্ব ০৭ • সঠিক সহযোগিতা", title: "সঠিক সময়ে সঠিক মানুষের সাথে", sfx: "soft_chime.wav" },
    { start: 81.74, end: 87.31, type: "p7_protect_not_alone", label: "পর্ব ০৭ • সঠিক সহযোগিতা", title: "সুরক্ষা মানে একা হওয়া নয়", sfx: "pluck_hint.wav" },
    { start: 87.31, end: 91.69, type: "p7_ask_mentor_help", label: "পর্ব ০৭ • সঠিক সহযোগিতা", title: "অভিজ্ঞের পরামর্শ ও সাহায্য", sfx: null },
    { start: 91.69, end: 97.16, type: "p7_right_support_speed", label: "পর্ব ০৭ • সঠিক সহযোগিতা", title: "সঠিক সহযোগিতার গতি", sfx: "sparkle_cascade.wav" },
    { start: 97.16, end: 99.12, type: "p7_give_dream_time", label: "পর্ব ০৭ • দৈনিক অভ্যাস", title: "স্বপ্নকে সময় দাও", sfx: null },
    { start: 99.12, end: 103.68, type: "p7_big_starts_small", label: "পর্ব ০৭ • দৈনিক অভ্যাস", title: "প্রতিটি বড় শুরু ছোট ছিল", sfx: null },
    { start: 103.68, end: 109.76, type: "p7_simple_daily_habit", label: "পর্ব ০৭ • দৈনিক অভ্যাস", title: "ছোট স্বপ্ন বড় করার অভ্যাস", sfx: "pluck_hint.wav" },
    { start: 109.76, end: 112.81, type: "p7_write_goals_diary", label: "পর্ব ০৭ • দৈনিক অভ্যাস", title: "প্রতিদিন লক্ষ্য লিখে রাখা", sfx: "sparkle_cascade.wav" },
    { start: 112.81, end: 116.93, type: "p7_habit_changes_life", label: "পর্ব ০৭ • দৈনিক অভ্যাস", title: "জীবনের দিক বদলে দেবে", sfx: null },
    { start: 116.93, end: 118.68, type: "p7_part8_teaser", label: "পরবর্তী পর্ব", title: "পর্ব ০৮ আসছে", sfx: "riser.wav" },
    { start: 118.68, end: 121.89, type: "p7_follow_outro", label: "Kotha-কথা", title: "যুক্ত থাকুন প্রতিদিন", sfx: "click.wav" },
  ]),
  phrases: p7Shift([
    { start: 5.20, end: 6.48, text: "একটা কথা বলো তো" },
    { start: 6.48, end: 10.32, text: "নবজাতক শিশুকে কি ঝড়ের মধ্যে একা ফেলে রাখবে?" },
    { start: 10.32, end: 11.71, text: "অবশ্যই না!" },
    { start: 11.71, end: 16.49, text: "কারণ শিশুটি এখনো নিজের সুরক্ষা করতে পারে না" },
    { start: 16.49, end: 20.08, text: "তাকে যত্ন ও নিরাপদ পরিবেশ দিতে হয়" },
    { start: 20.08, end: 22.72, text: "বড় হওয়ার জন্য সময় দিতে হয়" },
    { start: 22.72, end: 25.95, text: "তোমার নতুন স্বপ্নের অবস্থাও অনেকটা এমন" },
    { start: 25.95, end: 28.78, text: "যখন জীবনে নতুন কিছু শুরু করতে চাও" },
    { start: 28.78, end: 32.86, text: "তখন পরিকল্পনাটি থাকে একেবারে প্রাথমিক পর্যায়ে" },
    { start: 32.86, end: 35.98, text: "হয়তো এখনো জানো না কীভাবে শুরু করবে" },
    { start: 35.98, end: 39.91, text: "কোন পথে এগোবে বা সামনে কী বাধা আসবে" },
    { start: 39.91, end: 44.76, text: "কিন্তু এই অবস্থাতেই সবাইকে জানাতে শুরু করলে" },
    { start: 44.76, end: 46.78, text: "অপ্রয়োজনীয় প্রশ্ন" },
    { start: 46.78, end: 50.04, text: "নেতিবাচক মন্তব্য আর মানুষের প্রত্যাশা" },
    { start: 50.04, end: 51.89, text: "তোমাকে বিভ্রান্ত করতে পারে" },
    { start: 51.89, end: 54.84, text: "তুমি তখন স্বপ্ন বাস্তবায়নের পরিবর্তে" },
    { start: 54.84, end: 58.45, text: "অন্যদের কাছে ব্যাখ্যা দিতেই ব্যস্ত হয়ে পড়বে" },
    { start: 58.45, end: 61.81, text: "তাই শুরুতেই সবকিছু প্রকাশের প্রয়োজন নেই" },
    { start: 61.81, end: 65.99, text: "প্রথমে নিজেকে প্রস্তুত করো, দক্ষতা তৈরি করো" },
    { start: 65.99, end: 70.67, text: "ছোট পদক্ষেপে এগিয়ে যাও, ভুল সংশোধন করো" },
    { start: 70.67, end: 75.17, text: "পরিকল্পনাকে একটু একটু করে শক্ত ভিত্তিতে গড়ো" },
    { start: 75.17, end: 76.98, text: "তারপর যখন প্রয়োজন হবে" },
    { start: 76.98, end: 81.74, text: "তখন সঠিক মানুষের সঙ্গে কাজ ও পরিকল্পনা ভাগ করো" },
    { start: 81.74, end: 83.73, text: "তবে একটা বিষয় মনে রেখো" },
    { start: 83.73, end: 87.31, text: "স্বপ্নকে রক্ষা করার অর্থ একা হয়ে যাওয়া নয়" },
    { start: 87.31, end: 91.69, text: "প্রয়োজন হলে অভিজ্ঞ মানুষের পরামর্শ ও সাহায্য নেবে" },
    { start: 91.69, end: 94.67, text: "কারণ সঠিক সময়ে সঠিক সহযোগিতা" },
    { start: 94.67, end: 97.16, text: "তোমাকে আরও দ্রুত এগিয়ে নিতে পারে" },
    { start: 97.16, end: 99.12, text: "তোমার স্বপ্নকে সময় দাও" },
    { start: 99.12, end: 103.68, text: "প্রতিটি বড় অর্জনের শুরুটা একসময় খুব ছোট ছিল" },
    { start: 103.68, end: 109.76, text: "ছোট স্বপ্ন প্রতিদিন বড় করার একটি সহজ অভ্যাস আছে" },
    { start: 109.76, end: 112.81, text: "প্রতিদিন নিজের লক্ষ্য লিখে রাখা" },
    { start: 112.81, end: 116.93, text: "এই ছোট অভ্যাস কীভাবে জীবনের দিক বদলে দেয়" },
    { start: 116.93, end: 118.68, text: "জানবে পরবর্তী পর্বে" },
    { start: 118.68, end: 121.89, text: "এমন আরও ভিডিও পেতে পেজটি ফলো দিয়ে রাখো" },
  ]),
});

/* ==================== PART 08 ==================== */
buildEpisode({
  part: 8,
  durationSec: 118.204,
  beats: [
    { start: 0.00, end: 4.21, type: "p8_dream_fades_hook", label: "পর্ব ০৮ • লক্ষ্য লেখার শক্তি", title: "বড় স্বপ্নও হারিয়ে যায়!", sfx: "tension_hit.wav" },
    { start: 4.21, end: 9.36, type: "p8_daily_remember_act", label: "পর্ব ০৮ • লক্ষ্য লেখার শক্তি", title: "মনে রাখা ও বাস্তবায়ন", sfx: null },
    { start: 9.36, end: 12.77, type: "p8_big_promises", label: "পর্ব ০৮ • হারিয়ে যাওয়া লক্ষ্য", title: "বড় কিছু করার কথা", sfx: "click.wav" },
    { start: 12.77, end: 16.28, type: "p8_biz_freedom", label: "পর্ব ০৮ • হারিয়ে যাওয়া লক্ষ্য", title: "ব্যবসা ও আর্থিক স্বাধীনতা", sfx: "coin_tick.wav" },
    { start: 16.28, end: 19.18, type: "p8_life_upgrade", label: "পর্ব ০৮ • হারিয়ে যাওয়া লক্ষ্য", title: "জীবনে বড় পরিবর্তন", sfx: null },
    { start: 19.18, end: 24.06, type: "p8_forgotten_dream", label: "পর্ব ০৮ • হারিয়ে যাওয়া লক্ষ্য", title: "কয়েকদিন পর মনেই থাকে না", sfx: "stamp.wav" },
    { start: 24.06, end: 30.67, type: "p8_daily_noise_buries", label: "পর্ব ০৮ • হারিয়ে যাওয়া লক্ষ্য", title: "ব্যস্ততা ও অপ্রয়োজনীয় কাজ", sfx: null },
    { start: 30.67, end: 32.54, type: "p8_lost_true_goal", label: "পর্ব ০৮ • হারিয়ে যাওয়া লক্ষ্য", title: "হারিয়ে যায় আসল লক্ষ্য", sfx: "tension_hit.wav" },
    { start: 32.54, end: 35.76, type: "p8_small_habit_today", label: "পর্ব ০৮ • সকালের অভ্যাস", title: "আজই ছোট অভ্যাস গড়ো", sfx: "pluck_hint.wav" },
    { start: 35.76, end: 39.12, type: "p8_morning_write_diary", label: "পর্ব ০৮ • সকালের অভ্যাস", title: "সকালে লক্ষ্য লিখে রাখো", sfx: "sparkle_cascade.wav" },
    { start: 39.12, end: 44.43, type: "p8_future_vision_q", label: "পর্ব ০৮ • সকালের অভ্যাস", title: "কী হতে ও অর্জন করতে চাও?", sfx: null },
    { start: 44.43, end: 48.98, type: "p8_today_action_q", label: "পর্ব ০৮ • সকালের অভ্যাস", title: "আজ তোমাকে কী করতে হবে?", sfx: "click.wav" },
    { start: 48.98, end: 51.15, type: "p8_write_clearly", label: "পর্ব ০৮ • সকালের অভ্যাস", title: "পরিষ্কারভাবে লেখো", sfx: null },
    { start: 51.15, end: 53.91, type: "p8_not_just_big_dream", label: "পর্ব ০৮ • বাস্তব উদাহরণ", title: "শুধু বড় স্বপ্ন নয়", sfx: "stamp.wav" },
    { start: 53.91, end: 57.54, type: "p8_one_small_task", label: "পর্ব ০৮ • বাস্তব উদাহরণ", title: "আজকের একটি ছোট কাজ", sfx: null },
    { start: 57.54, end: 61.78, type: "p8_web_dev_example", label: "পর্ব ০৮ • বাস্তব উদাহরণ", title: "উদাহরণ: ওয়েব ডেভেলপার", sfx: "keys.wav" },
    { start: 61.78, end: 65.39, type: "p8_topic_and_practice", label: "পর্ব ০৮ • বাস্তব উদাহরণ", title: "কী শিখবে, কতক্ষণ চর্চা?", sfx: null },
    { start: 65.39, end: 68.58, type: "p8_problem_to_solve", label: "পর্ব ০৮ • বাস্তব উদাহরণ", title: "কোন সমস্যার সমাধান?", sfx: "click.wav" },
    { start: 68.58, end: 71.46, type: "p8_night_review", label: "পর্ব ০৮ • দিনশেষে মূল্যায়ন", title: "দিনশেষে পর্যালোচনা করো", sfx: "soft_chime.wav" },
    { start: 71.46, end: 75.66, type: "p8_wins_and_gaps", label: "পর্ব ০৮ • দিনশেষে মূল্যায়ন", title: "কী পারলে, কোথায় পিছিয়ে?", sfx: null },
    { start: 75.66, end: 80.15, type: "p8_tomorrow_better", label: "পর্ব ০৮ • দিনশেষে মূল্যায়ন", title: "আগামীকাল আরও ভালো করো", sfx: "sparkle_cascade.wav" },
    { start: 80.15, end: 84.93, type: "p8_purpose_not_dream", label: "পর্ব ০৮ • কাজের সমন্বয়", title: "মনে রেখো — শুধু স্বপ্ন নয়", sfx: null },
    { start: 84.93, end: 90.19, type: "p8_align_work_dream", label: "পর্ব ০৮ • কাজের সমন্বয়", title: "কাজকে স্বপ্নের সাথে মেলানো", sfx: "click.wav" },
    { start: 90.19, end: 96.13, type: "p8_three_pillars_diary", label: "পর্ব ০৮ • কাজের সমন্বয়", title: "ডায়েরি • পরিকল্পনা • কাজ", sfx: "sparkle_cascade.wav" },
    { start: 96.13, end: 101.54, type: "p8_small_steps_base", label: "পর্ব ০৮ • কাজের সমন্বয়", title: "ছোট পদক্ষেপে বড় ভিত্তি", sfx: null },
    { start: 101.54, end: 105.31, type: "p8_writing_not_enough", label: "পর্ব ০৮ • পরবর্তী সূত্র", title: "শুধু লিখে রাখলেই হবে না", sfx: "pluck_hint.wav" },
    { start: 105.31, end: 109.02, type: "p8_inner_mind_talk", label: "পর্ব ০৮ • পরবর্তী সূত্র", title: "নিজের মনের সাথে কথা", sfx: null },
    { start: 109.02, end: 113.28, type: "p8_confidence_effect", label: "পর্ব ০৮ • পরবর্তী সূত্র", title: "আত্মবিশ্বাসে এর প্রভাব", sfx: null },
    { start: 113.28, end: 115.09, type: "p8_part9_teaser", label: "পরবর্তী পর্ব", title: "পর্ব ০৯ আসছে", sfx: "riser.wav" },
    { start: 115.09, end: 118.20, type: "p8_follow_outro", label: "Kotha-কথা", title: "যুক্ত থাকুন প্রতিদিন", sfx: "click.wav" },
  ],
  phrases: [
    { start: 0.00, end: 4.21, text: "তোমার সবচেয়ে বড় স্বপ্নটাও একদিন হারিয়ে যেতে পারে" },
    { start: 4.21, end: 9.36, text: "যদি প্রতিদিন মনে রাখার ও বাস্তবায়নের চেষ্টা না করো" },
    { start: 9.36, end: 12.77, text: "অনেকেই বলে, একদিন অনেক বড় কিছু করবে" },
    { start: 12.77, end: 16.28, text: "নিজের ব্যবসা শুরু করবে, আর্থিকভাবে স্বাধীন হবে" },
    { start: 16.28, end: 19.18, text: "কিংবা নিজের জীবনে বড় পরিবর্তন আনবে" },
    { start: 19.18, end: 24.06, text: "কিন্তু কিছুদিন পর সেই স্বপ্নের কথা মনেই থাকে না" },
    { start: 24.06, end: 27.50, text: "দৈনন্দিন ব্যস্ততা, ছোটখাটো সমস্যা" },
    { start: 27.50, end: 30.67, text: "আর অপ্রয়োজনীয় কাজে ধীরে ধীরে হারিয়ে যায়" },
    { start: 30.67, end: 32.54, text: "জীবনের আসল লক্ষ্য" },
    { start: 32.54, end: 35.76, text: "তাই আজ থেকেই একটি ছোট অভ্যাস তৈরি করো" },
    { start: 35.76, end: 39.12, text: "প্রতিদিন সকালে নিজের লক্ষ্যগুলো লিখে রাখো" },
    { start: 39.12, end: 44.43, text: "তুমি ভবিষ্যতে কী হতে চাও, কী অর্জন করতে চাও" },
    { start: 44.43, end: 48.98, text: "সেই লক্ষ্যে পৌঁছাতে আজ তোমাকে কী করতে হবে" },
    { start: 48.98, end: 51.15, text: "সবকিছু পরিষ্কারভাবে লেখো" },
    { start: 51.15, end: 53.91, text: "শুধু বড় স্বপ্ন লিখলেই হবে না" },
    { start: 53.91, end: 57.54, text: "আজকের জন্য ছোট একটি কাজও ঠিক করো" },
    { start: 57.54, end: 61.78, text: "যেমন, একজন দক্ষ ওয়েব ডেভেলপার হতে চাইলে" },
    { start: 61.78, end: 65.39, text: "আজ কী শিখবে, কতক্ষণ অনুশীলন করবে" },
    { start: 65.39, end: 68.58, text: "কোন সমস্যার সমাধান করবে তাও লিখে রাখো" },
    { start: 68.58, end: 71.46, text: "দিন শেষে নিজের কাজগুলো পর্যালোচনা করো" },
    { start: 71.46, end: 75.66, text: "কী করতে পেরেছ, কোথায় পিছিয়ে পড়েছ" },
    { start: 75.66, end: 80.15, text: "আগামীকাল কীভাবে আরও ভালো করবে তা বুঝে নাও" },
    { start: 80.15, end: 84.93, text: "মনে রেখো, লক্ষ্য লেখার উদ্দেশ্য শুধু স্বপ্ন দেখা নয়" },
    { start: 84.93, end: 90.19, text: "বরং প্রতিদিন কাজকে স্বপ্নের সঙ্গে মিলিয়ে নেওয়া" },
    { start: 90.19, end: 91.80, text: "তোমার লক্ষ্য ডায়েরিতে থাকুক" },
    { start: 91.80, end: 93.54, text: "পরিকল্পনা নিজের কাছে পরিষ্কার থাকুক" },
    { start: 93.54, end: 96.13, text: "আর অগ্রগতি প্রকাশ পাক তোমার কাজে" },
    { start: 96.13, end: 101.54, text: "প্রতিদিনের ছোট পদক্ষেপই বড় পরিবর্তনের ভিত্তি গড়ে" },
    { start: 101.54, end: 105.31, text: "কিন্তু শুধু লক্ষ্য লিখে রাখলেই হবে না" },
    { start: 105.31, end: 109.02, text: "নিজের মনের সঙ্গে কী কথা বলছ তাও বড় ভূমিকা রাখে" },
    { start: 109.02, end: 113.28, text: "মনের কথাগুলো কীভাবে আত্মবিশ্বাসকে প্রভাবিত করে" },
    { start: 113.28, end: 115.09, text: "জানবে পরবর্তী পর্বে" },
    { start: 115.09, end: 118.20, text: "এমন আরও ভিডিও পেতে পেজটি ফলো দিয়ে রাখো" },
  ],
});

/* ==================== PART 09 ==================== */
buildEpisode({
  part: 9,
  durationSec: 122.749,
  beats: [
    { start: 0.00, end: 3.21, type: "p9_question_hook", label: "পর্ব ০৯ • সেলফ-টক", title: "একটা প্রশ্ন করি", sfx: "pluck_hint.wav" },
    { start: 3.21, end: 7.29, type: "p9_defeating_self", label: "পর্ব ০৯ • সেলফ-টক", title: "নিজের মনেই হার মানা", sfx: "tension_hit.wav" },
    { start: 7.29, end: 11.74, type: "p9_neg_talk_1", label: "পর্ব ০৯ • নেতিবাচক ভাবনা", title: "“আমার দ্বারা হবে না”", sfx: null },
    { start: 11.74, end: 15.58, type: "p9_neg_talk_2", label: "পর্ব ০৯ • নেতিবাচক ভাবনা", title: "“ভাগ্য ও টাকা নেই”", sfx: null },
    { start: 15.58, end: 20.17, type: "p9_before_others", label: "পর্ব ০৯ • নেতিবাচক ভাবনা", title: "অন্যের আগেই হার মানা?", sfx: "stamp.wav" },
    { start: 20.17, end: 24.45, type: "p9_how_move_forward", label: "পর্ব ০৯ • নেতিবাচক ভাবনা", title: "সামনে এগোবে কীভাবে?", sfx: null },
    { start: 24.45, end: 30.02, type: "p9_inner_voice_power", label: "পর্ব ০৯ • কথার ধরন বদলাও", title: "চিন্তা ও সিদ্ধান্তে প্রভাব", sfx: "click.wav" },
    { start: 30.02, end: 32.27, type: "p9_affects_actions", label: "পর্ব ০৯ • কথার ধরন বদলাও", title: "কাজের ওপর প্রভাব ফেলে", sfx: null },
    { start: 32.27, end: 35.12, type: "p9_change_tone", label: "পর্ব ০৯ • কথার ধরন বদলাও", title: "কথা বলার ধরন বদলাও", sfx: "sparkle_cascade.wav" },
    { start: 35.12, end: 39.90, type: "p9_can_learn_still", label: "পর্ব ০৯ • ইতিবাচক সেলফ-টক", title: "জানি না, কিন্তু শিখতে পারি", sfx: null },
    { start: 39.90, end: 43.36, type: "p9_start_with_what_have", label: "পর্ব ০৯ • ইতিবাচক সেলফ-টক", title: "যতটুকু পারি তা দিয়েই শুরু", sfx: "click.wav" },
    { start: 43.36, end: 48.47, type: "p9_learn_from_mistake", label: "পর্ব ০৯ • ইতিবাচক সেলফ-টক", title: "ভুল থেকে শিক্ষা নেব", sfx: "soft_chime.wav" },
    { start: 48.47, end: 54.14, type: "p9_psychology_selftalk", label: "পর্ব ০৯ • ইতিবাচক সেলফ-টক", title: "মনোবিজ্ঞানে: সেলফ-টক", sfx: "sparkle_cascade.wav" },
    { start: 54.14, end: 56.75, type: "p9_clear_truth_warn", label: "পর্ব ০৯ • বিশ্বাস ও কাজ", title: "একটা বিষয় পরিষ্কার বোঝো", sfx: "pluck_hint.wav" },
    { start: 56.75, end: 60.92, type: "p9_nice_words_alone_no", label: "পর্ব ০৯ • বিশ্বাস ও কাজ", title: "শুধু ভালো কথায় সাফল্য নয়", sfx: "stamp.wav" },
    { start: 60.92, end: 64.23, type: "p9_belief_action_match", label: "পর্ব ০৯ • বিশ্বাস ও কাজ", title: "বিশ্বাস ও কাজের মিল", sfx: null },
    { start: 64.23, end: 67.55, type: "p9_say_skilled", label: "পর্ব ০৯ • বিশ্বাস ও কাজ", title: "দক্ষ হতে চাইলে...", sfx: null },
    { start: 67.55, end: 70.78, type: "p9_give_daily_time", label: "পর্ব ০৯ • বিশ্বাস ও কাজ", title: "প্রতিদিন শেখার সময় দাও", sfx: "keys.wav" },
    { start: 70.78, end: 73.51, type: "p9_say_change_life", label: "পর্ব ০৯ • বিশ্বাস ও কাজ", title: "জীবন বদলাতে চাইলে...", sfx: null },
    { start: 73.51, end: 77.51, type: "p9_take_bold_decisions", label: "পর্ব ০৯ • বিশ্বাস ও কাজ", title: "প্রয়োজনীয় সিদ্ধান্ত নাও", sfx: "click.wav" },
    { start: 77.51, end: 81.61, type: "p9_dont_wait_praise", label: "পর্ব ০৯ • আত্মবিশ্বাস", title: "প্রশংসার অপেক্ষায় নয়", sfx: "stamp.wav" },
    { start: 81.61, end: 86.02, type: "p9_accept_and_believe", label: "পর্ব ০৯ • আত্মবিশ্বাস", title: "দুর্বলতা মানো, সামর্থ্য বিশ্বাস", sfx: null },
    { start: 86.02, end: 90.67, type: "p9_improve_bit_by_bit", label: "পর্ব ০৯ • আত্মবিশ্বাস", title: "প্রতিদিন একটু একটু উন্নতি", sfx: "sparkle_cascade.wav" },
    { start: 90.67, end: 95.68, type: "p9_thoughts_uncontrolled", label: "পর্ব ০৯ • নীরবতার শক্তি", title: "মনে রেখো — চিন্তার নিয়ন্ত্রণ", sfx: null },
    { start: 95.68, end: 101.18, type: "p9_choose_your_response", label: "পর্ব ০৯ • নীরবতার শক্তি", title: "তুমি কীভাবে কাজ করবে", sfx: "soft_chime.wav" },
    { start: 101.18, end: 104.50, type: "p9_mind_power_plus", label: "পর্ব ০৯ • নীরবতার শক্তি", title: "মনের শক্তির পাশাপাশি...", sfx: null },
    { start: 104.50, end: 107.52, type: "p9_silence_advantage", label: "পর্ব ০৯ • নীরবতার শক্তি", title: "নীরব থাকার বড় সুবিধা", sfx: "sparkle_cascade.wav" },
    { start: 107.52, end: 112.13, type: "p9_away_from_pressure", label: "পর্ব ০৯ • নীরবতার শক্তি", title: "প্রত্যাশা ও চাপ থেকে দূরে", sfx: null },
    { start: 112.13, end: 114.83, type: "p9_deep_focus_work", label: "পর্ব ০৯ • নীরবতার শক্তি", title: "নিজের কাজে গভীর মনোযোগ", sfx: null },
    { start: 114.83, end: 117.86, type: "p9_how_silence_helps", label: "পর্ব ০৯ • নীরবতার শক্তি", title: "নীরবতা কীভাবে এগিয়ে নেয়?", sfx: "pluck_hint.wav" },
    { start: 117.86, end: 119.60, type: "p9_part10_teaser", label: "পরবর্তী পর্ব", title: "পর্ব ১০ আসছে", sfx: "riser.wav" },
    { start: 119.60, end: 122.75, type: "p9_follow_outro", label: "Kotha-কথা", title: "যুক্ত থাকুন প্রতিদিন", sfx: "click.wav" },
  ],
  phrases: [
    { start: 0.00, end: 1.24, text: "একটা প্রশ্ন করি" },
    { start: 1.24, end: 3.21, text: "তুমি কি কখনো খেয়াল করেছ?" },
    { start: 3.21, end: 7.29, text: "প্রতিদিন নিজের মনেই নিজেকে কতবার হারিয়ে দিচ্ছ?" },
    { start: 7.29, end: 9.93, text: "তুমি হয়তো বলো— আমার দ্বারা হবে না" },
    { start: 9.93, end: 11.74, text: "আমি যথেষ্ট যোগ্য নই" },
    { start: 11.74, end: 13.43, text: "আমার ভাগ্য ভালো নয়" },
    { start: 13.43, end: 15.58, text: "আমার কাছে পর্যাপ্ত টাকা নেই" },
    { start: 15.58, end: 20.17, text: "কিন্তু অন্য কেউ নিরুৎসাহিত করার আগেই" },
    { start: 20.17, end: 24.45, text: "নিজেকে হার মানিয়ে দিলে সামনে এগোবে কীভাবে?" },
    { start: 24.45, end: 27.43, text: "সারাদিন নিজের সঙ্গে যে কথাগুলো বলো" },
    { start: 27.43, end: 30.02, text: "সেগুলো তোমার চিন্তা, সিদ্ধান্ত" },
    { start: 30.02, end: 32.27, text: "এবং কাজের ওপর প্রভাব ফেলতে পারে" },
    { start: 32.27, end: 35.12, text: "তাই নিজের সঙ্গে কথা বলার ধরন বদলাও" },
    { start: 35.12, end: 39.90, text: "নিজেকে বলো— সবকিছু জানি না, কিন্তু শিখতে পারি" },
    { start: 39.90, end: 43.36, text: "আজ যতটুকু পারি, ততটুকু দিয়েই শুরু করব" },
    { start: 43.36, end: 46.30, text: "ভুল করলে নিজেকে শেষ মনে করব না" },
    { start: 46.30, end: 48.47, text: "বরং ভুল থেকে শিক্ষা নেব" },
    { start: 48.47, end: 54.14, text: "মনোবিজ্ঞানে এই ইতিবাচক কথোপকথনকে সেলফ-টক বলে" },
    { start: 54.14, end: 56.75, text: "তবে একটা বিষয় পরিষ্কার করে বুঝে রাখো" },
    { start: 56.75, end: 60.92, text: "শুধু ভালো কথা বললেই জীবনে সফলতা আসবে না" },
    { start: 60.92, end: 64.23, text: "তোমার বিশ্বাসের সঙ্গে কাজের মিল থাকতে হবে" },
    { start: 64.23, end: 67.55, text: "নিজেকে বললে যে একদিন দক্ষ হয়ে উঠবে" },
    { start: 67.55, end: 70.78, text: "তাহলে প্রতিদিন শেখার জন্য সময়ও দিতে হবে" },
    { start: 70.78, end: 73.51, text: "যদি বলো নিজের জীবন বদলাবে" },
    { start: 73.51, end: 77.51, text: "তাহলে পরিবর্তনের প্রয়োজনীয় সিদ্ধান্তও নিতে হবে" },
    { start: 77.51, end: 81.61, text: "অন্যের প্রশংসার অপেক্ষায় আত্মবিশ্বাস আটকে রেখো না" },
    { start: 81.61, end: 86.02, text: "দুর্বলতা স্বীকার করো, নিজের সামর্থ্যকে বিশ্বাস করো" },
    { start: 86.02, end: 90.67, text: "প্রতিদিন নিজেকে একটু একটু করে উন্নত করো" },
    { start: 90.67, end: 95.68, text: "মনে রেখো, সব চিন্তা তোমার নিয়ন্ত্রণে না থাকলেও" },
    { start: 95.68, end: 101.18, text: "তার জবাবে কীভাবে কাজ করবে তা শেখার সুযোগ আছে" },
    { start: 101.18, end: 104.50, text: "নিজের মনের এই শক্তিকে কাজে লাগানোর পাশাপাশি" },
    { start: 104.50, end: 107.52, text: "নীরব থাকারও একটি বড় সুবিধা রয়েছে" },
    { start: 107.52, end: 112.13, text: "এটি অন্যের প্রত্যাশা ও চাপ থেকে দূরে রেখে" },
    { start: 112.13, end: 114.83, text: "নিজের কাজে মনোযোগ দিতে সাহায্য করে" },
    { start: 114.83, end: 117.86, text: "কীভাবে নীরবতা তোমাকে এগিয়ে যেতে সাহায্য করে" },
    { start: 117.86, end: 119.60, text: "জানবে পরবর্তী পর্বে" },
    { start: 119.60, end: 122.75, text: "এমন আরও ভিডিও পেতে পেজটি ফলো দিয়ে রাখো" },
  ],
});
