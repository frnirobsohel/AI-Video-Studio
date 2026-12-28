const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const PCM_PATH = path.join(ROOT, "public", "vo_8k.pcm");
const FPS = 30;
const DURATION_SEC = 105.874;
const TOTAL_FRAMES = Math.round(DURATION_SEC * FPS); // 3176 frames

const BEATS = [
  { start: 0.00, end: 3.06, type: "farmer_sow_seed", label: "কৃষকের শিক্ষা", title: "বীজ বপন দিয়ে শুরু", sfx: "soft_chime.wav" },
  { start: 3.06, end: 5.33, type: "call_village_no", label: "নীরব শুরু", title: "ঢাকঢোল না পিটিয়ে" },
  { start: 5.33, end: 8.78, type: "show_off_crop_q", label: "অবাস্তব দাবি", title: "আগেই ফসলের ঘোষণা?" },
  { start: 8.78, end: 11.77, type: "silent_seed_bury", label: "প্রথম নিয়ম", title: "নীরবে মাটির নিচে", sfx: "soft_chime.wav" },
  { start: 11.77, end: 13.24, type: "water_drops_care", label: "নিয়মিত সেবা", title: "প্রতিদিন পানি দেওয়া", sfx: "water_pour.wav" },
  { start: 13.24, end: 14.71, type: "clear_weeds_hands", label: "বাধা দূর", title: "আগাছা পরিষ্কার করা" },
  { start: 14.71, end: 16.13, type: "nurture_sapling", label: "ভালোবাসা", title: "গাছের নিয়মিত যত্ন" },
  { start: 16.13, end: 19.23, type: "storm_shield_crop", label: "সংকটে রক্ষা", title: "ঝড়-বৃষ্টিতেও আগলে রাখা", sfx: "storm_gust.wav" },
  { start: 19.23, end: 23.30, type: "seed_not_instant", label: "বাস্তব সত্য", title: "বীজ দিলেই ফসল নয়", sfx: "stamp.wav" },
  { start: 23.30, end: 27.75, type: "time_patience_care", label: "৩টি শর্ত", title: "সময় • ধৈর্য • পরিচর্যা" },
  { start: 27.75, end: 30.30, type: "underground_roots", label: "ভেতরের কাজ", title: "মাটির নিচে শিকড় গড়ে", sfx: "soft_chime.wav" },
  { start: 30.30, end: 34.05, type: "sprout_breaks_soil", label: "ধীরে প্রকাশ", title: "চারা মাটি ভেদ করে আসে" },
  { start: 34.05, end: 36.10, type: "day_by_day_care", label: "ধারাবাহিকতা", title: "দিনের পর দিন যত্ন" },
  { start: 36.10, end: 39.48, type: "golden_harvest_field", label: "চূড়ান্ত ফসল", title: "জমিতে সোনালি ফসল", sfx: "shimmer.wav" },
  { start: 39.48, end: 41.86, type: "mirror_life_compare", label: "নিজের জীবন", title: "নিজের সাথে মিলিয়ে দেখো", sfx: "click.wav" },
  { start: 41.86, end: 45.09, type: "premature_biz_announce", label: "ভুল পদক্ষেপ", title: "শুরুর আগেই প্রচার!" },
  { start: 45.09, end: 49.49, type: "brag_before_action", label: "অকাল ঘোষণা", title: "কাজের আগেই সফলতার গল্প!", sfx: "impact.wav" },
  { start: 49.49, end: 53.18, type: "dream_roots_underground", label: "শিকড়ের অবস্থা", title: "স্বপ্নের শিকড় এখনো মাটির নিচে!" },
  { start: 53.18, end: 54.53, type: "think_pause_check", label: "আত্মচিন্তা", title: "একবার ভেবে দেখো—" },
  { start: 54.53, end: 57.07, type: "work_incomplete_bar", label: "বাস্তব চিত্র", title: "ভিত্তি এখনো দুর্বল", sfx: "stamp.wav" },
  { start: 57.07, end: 60.90, type: "expectations_pressure", label: "অহেতুক চাপ", title: "প্রশ্ন • মন্তব্য • প্রত্যাশা" },
  { start: 60.90, end: 62.87, type: "heavy_burden_shoulders", label: "মানসিক চাপ", title: "অযাচিত চাপের বোঝা" },
  { start: 62.87, end: 64.30, type: "what_happens_alert", label: "পরিণতি", title: "ফোকাস হারানোর ফাঁদ!" },
  { start: 64.30, end: 66.50, type: "focus_vs_explain_split", label: "ফোকাস নষ্ট", title: "লক্ষ্য বনাম অযথা ব্যাখ্যা" },
  { start: 66.50, end: 71.01, type: "wasted_time_clock", label: "সময় অপচয়", title: "ব্যাখ্যা দিতেই সময় নষ্ট", sfx: "keys.wav" },
  { start: 71.01, end: 74.53, type: "fragile_seed_rule", label: "সতর্কবাণী", title: "সুরক্ষিত রাখো গোপনে" },
  { start: 74.53, end: 77.71, type: "seed_in_storm_danger", label: "বিপদ ডাকা", title: "অসময়ে প্রকাশ বিপজ্জনক!", sfx: "storm_gust.wav" },
  { start: 77.71, end: 79.90, type: "give_dream_time", label: "সঠিক পথ", title: "ধৈর্যের বিনিয়োগ", sfx: "soft_chime.wav" },
  { start: 79.90, end: 81.56, type: "silent_work_desk", label: "পরিশ্রম", title: "আড়ালে নীরব প্রস্তুতি" },
  { start: 81.56, end: 83.20, type: "strengthen_roots", label: "মজবুত ভিত্তি", title: "গভীর ভিত্তিই আসল শক্তি" },
  { start: 83.20, end: 85.91, type: "results_speak_stage", label: "আসল পরিচয়", title: "ফলাফলই দেবে পরিচয়", sfx: "shimmer.wav" },
  { start: 85.91, end: 87.61, type: "plot_twist_lock", label: "সতর্কতা", title: "এখানেই শেষ নয়—", sfx: "click.wav" },
  { start: 87.61, end: 92.94, type: "hidden_problem_reveal", label: "অজানা ফাঁদ", title: "গোপন মনস্তাত্ত্বিক ফাঁদ!" },
  { start: 92.94, end: 97.63, type: "premature_dopamine_trap", label: "ভুয়া তৃপ্তি", title: "কাজের আগেই জয়ের অনুভূতি", sfx: "impact.wav" },
  { start: 97.63, end: 101.18, type: "motivation_drain_meter", label: "ভয়ানক ক্ষতি", title: "পরিশ্রমের জ্বালানি শেষ!" },
  { start: 101.18, end: 102.86, type: "part3_next_teaser", label: "পরবর্তী পর্ব", title: "বড় রহস্য পরের পর্বে!", sfx: "riser.wav" },
  { start: 102.86, end: 105.87, type: "follow_page_dock", label: "Kotha-কথা", title: "যুক্ত থাকুন প্রতিদিন", sfx: "click.wav" },
];

const PHRASES = [
  { start: 0.00, end: 3.06, text: "একজন কৃষক যখন জমিতে বীজ বপন করেন" },
  { start: 3.06, end: 5.33, text: "তখন কি তিনি পুরো গ্রামকে ডেকে বলেন" },
  { start: 5.33, end: 8.78, text: "দেখো, আমার জমিতে কী অসাধারণ ফসল হতে যাচ্ছে?" },
  { start: 8.78, end: 11.77, text: "না, তিনি নীরবে বীজ বপন করেন" },
  { start: 11.77, end: 13.24, text: "নিয়মিত পানি দেন" },
  { start: 13.24, end: 14.71, text: "আগাছা পরিষ্কার করেন" },
  { start: 14.71, end: 16.13, text: "গাছের যত্ন নেন" },
  { start: 16.13, end: 19.23, text: "ঝড়-বৃষ্টি এলেও ফসল রক্ষার চেষ্টা করেন" },
  { start: 19.23, end: 20.53, text: "কারণ তিনি জানেন" },
  { start: 20.53, end: 23.30, text: "শুধু বীজ বপন করলেই ফসল পাওয়া যায় না" },
  { start: 23.30, end: 27.75, text: "এর জন্য প্রয়োজন সময়, ধৈর্য আর নিয়মিত পরিচর্যা" },
  { start: 27.75, end: 30.30, text: "প্রথমে মাটির নিচে শিকড় তৈরি হয়" },
  { start: 30.30, end: 34.05, text: "তারপর ধীরে ধীরে চারা মাটি ভেদ করে বেরিয়ে আসে" },
  { start: 34.05, end: 36.10, text: "দিনের পর দিন যত্ন নেওয়ার পর" },
  { start: 36.10, end: 39.48, text: "একসময় সেই জমিতেই সোনালি ফসল দেখা যায়" },
  { start: 39.48, end: 41.86, text: "এবার নিজের জীবনের সঙ্গে মিলিয়ে দেখো" },
  { start: 41.86, end: 45.09, text: "তুমি ব্যবসা শুরু করার আগেই সবাইকে জানিয়ে দিচ্ছ" },
  { start: 45.09, end: 47.15, text: "নিজের পরিকল্পনা বাস্তবায়নের আগেই" },
  { start: 47.15, end: 49.49, text: "সফলতার গল্প বলতে শুরু করছ" },
  { start: 49.49, end: 53.18, text: "অথচ তোমার স্বপ্নের শিকড়টাই এখনো মাটির নিচে" },
  { start: 53.18, end: 54.53, text: "একবার ভেবে দেখো" },
  { start: 54.53, end: 57.07, text: "তোমার কাজ এখনো অসম্পূর্ণ" },
  { start: 57.07, end: 60.90, text: "অথচ মানুষের প্রশ্ন, মন্তব্য আর প্রত্যাশার বোঝা" },
  { start: 60.90, end: 62.87, text: "তুমি নিজের কাঁধে তুলে নিচ্ছ" },
  { start: 62.87, end: 64.30, text: "এতে কী হয় জানো?" },
  { start: 64.30, end: 66.50, text: "তুমি নিজের লক্ষ্য অর্জনের চেয়ে" },
  { start: 66.50, end: 68.40, text: "মানুষকে নিজের পরিকল্পনার ব্যাখ্যা দিতেই" },
  { start: 68.40, end: 71.01, text: "বেশি সময় ব্যয় করতে শুরু করো" },
  { start: 71.01, end: 74.53, text: "মনে রেখো, যে বীজ এখনো মাটির নিচে" },
  { start: 74.53, end: 77.71, text: "তাকে ঝড়ের সামনে দাঁড় করানো বুদ্ধিমানের কাজ নয়" },
  { start: 77.71, end: 79.90, text: "তাই নিজের স্বপ্নকে সময় দাও" },
  { start: 79.90, end: 81.56, text: "নীরবে পরিশ্রম করো" },
  { start: 81.56, end: 83.20, text: "শিকড় শক্ত করো" },
  { start: 83.20, end: 85.91, text: "তারপর ফলাফলকে নিজের পরিচয় দিতে দাও" },
  { start: 85.91, end: 87.61, text: "কিন্তু এখানেই শেষ নয়" },
  { start: 87.61, end: 89.45, text: "নিজের পরিকল্পনা প্রকাশ করার" },
  { start: 89.45, end: 91.23, text: "আরও একটি বড় সমস্যা আছে" },
  { start: 91.23, end: 92.94, text: "যেটা অনেকেই বুঝতে পারে না" },
  { start: 92.94, end: 95.10, text: "আর সেটি হলো— সফল হওয়ার আগেই" },
  { start: 95.10, end: 97.63, text: "সফলতার অনুভূতি পেয়ে যাওয়া" },
  { start: 97.63, end: 101.18, text: "সেটা কীভাবে তোমার পরিশ্রমের আগ্রহ কমিয়ে দিতে পারে" },
  { start: 101.18, end: 102.86, text: "জানবে পরবর্তী পর্বে" },
  { start: 102.86, end: 105.87, text: "এমন আরও ভিডিও পেতে পেজটি ফলো দিয়ে রাখো" },
];

const pcmBuf = fs.readFileSync(PCM_PATH);
const sampleRate = 8000;
const winSamples = 400; // 50ms RMS window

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

const storyboard = BEATS.map((b, i) => ({
  id: i + 1,
  type: b.type,
  key: b.type,
  label: b.label,
  title: b.title,
  sfx: b.sfx || null,
  from: i === 0 ? 0 : Math.round(b.start * FPS),
  to: i === BEATS.length - 1 ? TOTAL_FRAMES : Math.round(b.end * FPS),
}));

const subtitles = PHRASES.map((p, i) => {
  const iv = getSpeechInterval(p.start, p.end);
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

fs.writeFileSync(path.join(ROOT, "storyboard", "storyboard.json"), JSON.stringify(storyboard, null, 2), "utf8");
fs.writeFileSync(path.join(ROOT, "src", "micro_subtitles.json"), JSON.stringify(subtitles, null, 2), "utf8");

console.log(`Generated ${storyboard.length} phrase-locked Part 2 beats (${TOTAL_FRAMES} frames @ 30fps) & ${subtitles.length} synced subtitles.`);
