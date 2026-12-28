const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const PCM_PATH = path.join(ROOT, "public", "vo_8k.pcm");
const OUT_STORYBOARD = path.join(ROOT, "storyboard", "storyboard.json");
const OUT_SUBS = path.join(ROOT, "src", "micro_subtitles.json");

const FPS = 30;
const TOTAL_SEC = 110.99;
const TOTAL_FRAMES = Math.round(TOTAL_SEC * FPS);

// 34 rapid phrase-locked Dark-Gold scenes (every spoken line has its own bespoke 2D animation + moving objects!)
const BEATS = [
  { start: 0.00, end: 1.25, type: "one_mistake_drop", label: "সতর্কতা", title: "একটা ভুল!", sfx: "impact.wav" },
  { start: 1.25, end: 4.75, type: "dream_shatter", label: "শুরুতেই শেষ", title: "বড় স্বপ্ন শুরু হওয়ার আগেই শেষ!" },
  { start: 4.75, end: 6.25, type: "same_error_loop", label: "প্রতিদিন", title: "আর সেই ভুলটাই..." },
  { start: 6.25, end: 9.65, type: "daily_calendar_trap", label: "দৈনিক অভ্যাস", title: "তুমি প্রতিদিনই করছ" },
  { start: 9.65, end: 11.65, type: "pause_question", label: "আত্মজিজ্ঞাসা", title: "কখনো কি ভেবে দেখেছ?", sfx: "click.wav" },
  { start: 11.65, end: 14.40, type: "hold_big_dream", label: "বড় স্বপ্ন", title: "নিজের সবচেয়ে বড় স্বপ্নটা..." },
  { start: 14.40, end: 16.55, type: "wrong_crowd_share", label: "ভুল প্রকাশ", title: "ভুল মানুষের কাছে বলছ" },
  { start: 16.55, end: 19.00, type: "value_blind_scale", label: "মূল্যহীন দৃষ্টি", title: "যারা স্বপ্নের মূল্যই বোঝে না" },
  { start: 19.00, end: 23.00, type: "mindset_cage_sky", label: "মানসিকতার তফাত", title: "তাদের ভাবনা সীমিত" },
  { start: 23.00, end: 24.85, type: "new_spark_launch", label: "নতুন শুরু", title: "তুমি নতুন কিছু করতে চাও", sfx: "shimmer.wav" },
  { start: 24.85, end: 26.55, type: "rise_higher_steps", label: "বড় লক্ষ্য", title: "জীবনে বড় হতে চাও" },
  { start: 26.55, end: 28.55, type: "build_biz_tower", label: "নিজের ব্যবসা", title: "নিজের ব্যবসা গড়তে চাও" },
  { start: 28.55, end: 31.55, type: "plan_leak_waves", label: "ফাঁস হওয়া", title: "যেই কাউকে বলছ..." },
  { start: 31.55, end: 34.05, type: "question_storm", label: "নানা প্রশ্ন", title: "অমনি শুরু হয়ে যায় প্রশ্ন!", sfx: "click.wav" },
  { start: 34.05, end: 36.55, type: "crowd_laugh_doubt", label: "হাসি ও সন্দেহ", title: "কেউ হাসে • কেউ সন্দেহ করে" },
  { start: 36.55, end: 40.15, type: "cant_do_stamp", label: "নেতিবাচক ধাক্কা", title: "“তোমার দ্বারা হবে না!”", sfx: "stamp.wav" },
  { start: 40.15, end: 42.45, type: "hidden_damage_scan", label: "আসল ক্ষতি", title: "আসল ক্ষতি কোথায় জানো?" },
  { start: 42.45, end: 47.45, type: "confidence_crack", label: "আত্মবিশ্বাস ক্ষয়", title: "ধীরে ধীরে আত্মবিশ্বাসে আঘাত", sfx: "shutter.wav" },
  { start: 47.45, end: 50.70, type: "inner_tug_conflict", label: "দ্বিধা ও দ্বন্দ্ব", title: "মনের ভেতর দ্বিধা তৈরি হয়" },
  { start: 50.70, end: 54.00, type: "mirror_self_doubt", label: "নিজেই সন্দিহান", title: "নিজের স্বপ্নেই সন্দেহ আসে" },
  { start: 54.00, end: 58.35, type: "yesterday_steady_rock", label: "গতকাল পর্যন্ত", title: "গতকালও যে লক্ষ্যে অটল ছিল" },
  { start: 58.35, end: 62.75, type: "fork_road_detour", label: "ভুল মোড়", title: "আজ পথ বদলানোর কথা ভাবছে!", sfx: "riser.wav" },
  { start: 62.75, end: 67.55, type: "locked_vault_rule", label: "গোপন সূত্র", title: "সব স্বপ্ন সবার জন্য নয়", sfx: "shimmer.wav" },
  { start: 67.55, end: 70.60, type: "seed_silent_soil", label: "নীরব লালন", title: "কিছু স্বপ্ন নীরবে লালন করো" },
  { start: 70.60, end: 74.35, type: "desk_hustle_night", label: "পরিশ্রম", title: "নীরব পরিশ্রমে বড় করো", sfx: "keys.wav" },
  { start: 74.35, end: 78.70, type: "blueprint_to_reality", label: "বাস্তবায়ন", title: "কাজের মাধ্যমে বাস্তবে রূপ দাও" },
  { start: 78.70, end: 82.55, type: "ignore_applause", label: "তালি নয়", title: "মানুষের হাততালি জরুরি নয়" },
  { start: 82.55, end: 86.00, type: "trophy_spotlight", label: "সফলতার আলো", title: "একদিন তারাই তোমার কথা বলবে", sfx: "click.wav" },
  { start: 86.00, end: 91.10, type: "mentor_vs_crowd", label: "পার্থক্য বোঝো", title: "পরামর্শ বনাম সবার সামনে বলা" },
  { start: 91.10, end: 95.40, type: "wise_mentor_compass", label: "অভিজ্ঞ পরামর্শ", title: "বিশ্বস্ত মানুষের পরামর্শ নাও" },
  { start: 95.40, end: 99.90, type: "silence_gossip_shield", label: "নীরব ফোকাস", title: "লক্ষ্যকে আলোচনার বিষয় বানিও না" },
  { start: 99.90, end: 102.85, type: "talk_vs_work_meter", label: "মূল মন্ত্র", title: "কথা কম • কাজ বেশি", sfx: "stamp.wav" },
  { start: 102.85, end: 107.80, type: "mountain_flag_victory", label: "চূড়ান্ত জবাব", title: "স্বপ্নের জবাব হোক সফলতা", sfx: "shimmer.wav" },
  { start: 107.80, end: 110.99, type: "follow_page_dock", label: "Kotha-কথা", title: "যুক্ত থাকুন প্রতিদিন", sfx: "click.wav" },
];

const PHRASES = [
  { start: 0.00, end: 1.15, text: "একটা ভুল" },
  { start: 1.15, end: 4.75, text: "তোমার জীবনের সবচেয়ে বড় স্বপ্নটাকে শুরু হওয়ার আগেই শেষ করে দিতে পারে" },
  { start: 4.75, end: 6.20, text: "আর সেই ভুলটা" },
  { start: 6.30, end: 9.65, text: "তুমি প্রতিদিনই করছ" },
  { start: 9.75, end: 11.60, text: "তুমি কি কখনো ভেবে দেখেছ?" },
  { start: 11.65, end: 14.40, text: "নিজের জীবনের সবচেয়ে বড় স্বপ্নটা" },
  { start: 14.45, end: 16.50, text: "এমন মানুষের কাছে প্রকাশ করছ" },
  { start: 16.55, end: 19.00, text: "যারা তোমার সেই স্বপ্নের মূল্যই বোঝে না" },
  { start: 19.10, end: 23.00, text: "তোমার মতো চিন্তা করার মানসিকতাও যাদের নেই" },
  { start: 23.10, end: 24.80, text: "তুমি নতুন কিছু করতে চাও" },
  { start: 24.85, end: 26.50, text: "জীবনে বড় হতে চাও" },
  { start: 26.55, end: 28.50, text: "নিজের ব্যবসা দাঁড় করাতে চাও" },
  { start: 28.55, end: 31.55, text: "আর যেই নিজের পরিকল্পনার কথা কাউকে বলছ" },
  { start: 31.60, end: 34.05, text: "অমনি শুরু হয়ে যায় নানা প্রশ্ন" },
  { start: 34.15, end: 36.55, text: "কেউ হাসে, কেউ সন্দেহ করে" },
  { start: 36.60, end: 40.15, text: "কেউ সরাসরি বলে— এসব তোমার দ্বারা হবে না!" },
  { start: 40.20, end: 42.40, text: "কিন্তু আসল ক্ষতিটা কোথায় জানো?" },
  { start: 42.45, end: 47.45, text: "তাদের কথাগুলো ধীরে ধীরে আত্মবিশ্বাসে আঘাত করে" },
  { start: 47.55, end: 50.70, text: "মনের ভেতর তৈরি হয় দ্বিধা আর দ্বন্দ্ব" },
  { start: 50.75, end: 54.00, text: "একসময় নিজের স্বপ্ন নিয়েই সন্দেহ শুরু করো" },
  { start: 54.05, end: 58.35, text: "গতকাল পর্যন্ত যে নিজের লক্ষ্যে অটল ছিল" },
  { start: 58.40, end: 62.75, text: "আজ সেই অন্যের কথায় পথ বদলানোর কথা ভাবছে!" },
  { start: 62.80, end: 67.55, text: "মনে রেখো, সব স্বপ্ন সবার সামনে প্রকাশ করার জন্য নয়" },
  { start: 67.60, end: 70.60, text: "কিছু স্বপ্ন নীরবে লালন করতে হয়" },
  { start: 70.65, end: 72.70, text: "পরিশ্রম দিয়ে বড় করতে হয়" },
  { start: 72.75, end: 78.70, text: "এবং কাজের মাধ্যমে বাস্তবে রূপ দিতে হয়" },
  { start: 78.75, end: 82.55, text: "পরিকল্পনা শুনে মানুষ হাততালি দিক, সেটা জরুরি নয়" },
  { start: 82.60, end: 86.00, text: "একদিন সফলতা দেখে তারাই তোমার কাজের কথা বলবে" },
  { start: 86.05, end: 91.10, text: "পরামর্শ নেওয়া আর সবার কাছে প্রকাশ করা এক বিষয় নয়" },
  { start: 91.15, end: 95.40, text: "প্রয়োজনে বিশ্বস্ত ও অভিজ্ঞ মানুষের পরামর্শ নাও" },
  { start: 95.45, end: 99.90, text: "নিজের লক্ষ্যকে অযথা আলোচনার বিষয় বানিও না" },
  { start: 99.95, end: 102.85, text: "কথা কম বলো, কাজ বেশি করো" },
  { start: 102.90, end: 107.80, text: "কারণ স্বপ্নের সবচেয়ে বড় জবাব হওয়া উচিত— তোমার সফলতা" },
  { start: 107.85, end: 110.90, text: "এমন আরও ভিডিও পেতে পেজটি ফলো দিয়ে রাখো" },
];

const pcmBuf = fs.readFileSync(PCM_PATH);
const sampleRate = 8000;
const winSamples = 400;

function getSpeechInterval(startSec, endSec) {
  const startWin = Math.max(0, Math.floor((startSec * sampleRate) / winSamples));
  const endWin = Math.min(Math.floor(pcmBuf.length / 2 / winSamples) - 1, Math.ceil((endSec * sampleRate) / winSamples));
  let firstActive = -1;
  let lastActive = -1;
  for (let w = startWin; w <= endWin; w++) {
    let sumSq = 0;
    const base = w * winSamples;
    for (let i = 0; i < winSamples; i++) {
      const idx = (base + i) * 2;
      if (idx + 1 >= pcmBuf.length) break;
      const sample = pcmBuf.readInt16LE(idx) / 32768;
      sumSq += sample * sample;
    }
    const rms = Math.sqrt(sumSq / winSamples);
    if (rms >= 0.012) {
      if (firstActive === -1) firstActive = w;
      lastActive = w;
    }
  }
  if (firstActive === -1) return { s: startSec, e: endSec };
  return {
    s: Math.max(startSec, (firstActive * winSamples) / sampleRate),
    e: Math.min(endSec, ((lastActive + 1) * winSamples) / sampleRate),
  };
}

const microSubs = PHRASES.map((p, idx) => {
  const { s, e } = getSpeechInterval(p.start, p.end);
  const tokens = p.text.split(/\s+/).filter(Boolean);
  const weights = tokens.map((t) => Math.max(2, t.replace(/[।,!?,—]/g, "").length));
  const totalW = weights.reduce((a, b) => a + b, 0);
  let cursor = s;
  const words = tokens.map((t, wi) => {
    const dur = ((e - s) * weights[wi]) / totalW;
    const ws = Number(cursor.toFixed(3));
    cursor += dur;
    const we = Number(cursor.toFixed(3));
    return { text: t, start: ws, end: we };
  });
  return { id: idx + 1, start: Number(s.toFixed(3)), end: Number(e.toFixed(3)), text: p.text, words };
});

const storyboard = BEATS.map((b, idx) => ({
  id: idx + 1,
  key: b.type,
  type: b.type,
  theme: b.theme,
  label: b.label,
  title: b.title,
  from: Math.round(b.start * FPS),
  to: idx === BEATS.length - 1 ? TOTAL_FRAMES : Math.round(b.end * FPS),
  sfx: b.sfx || null,
}));

fs.writeFileSync(OUT_STORYBOARD, JSON.stringify(storyboard, null, 2), "utf8");
fs.writeFileSync(OUT_SUBS, JSON.stringify(microSubs, null, 2), "utf8");
console.log(`Generated ${storyboard.length} phrase-locked 2D Dark-Gold beats (${TOTAL_FRAMES} frames @ ${FPS}fps) & ${microSubs.length} synced subtitles.`);
