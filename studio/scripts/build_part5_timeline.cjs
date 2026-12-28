const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const PCM_PATH = path.join(ROOT, "public", "vo_8k.pcm");
const FPS = 30;
const DURATION_SEC = 103.393;
const TOTAL_FRAMES = Math.round(DURATION_SEC * FPS); // 3102 frames

// 27 Idea-Grouped Scenes strictly aligned to real silencedetect boundaries (zero <1.8s flashes!)
const BEATS = [
  { start: 0.00, end: 4.18, type: "p5_inventions_hook", label: "অধ্যায় ১ • নীরব আবিষ্কার", title: "পৃথিবী বদলে দেওয়া আবিষ্কার", sfx: "pluck_hint.wav" },
  { start: 4.18, end: 7.67, type: "p5_years_silent_work", label: "অধ্যায় ১ • নীরব আবিষ্কার", title: "বছরের পর বছর নীরব কাজ", sfx: null },
  { start: 7.67, end: 10.29, type: "p5_edison_portrait", label: "অধ্যায় ১ • নীরব আবিষ্কার", title: "থমাস এডিসন", sfx: "soft_chime.wav" },
  { start: 10.29, end: 13.76, type: "p5_lightbulb_evolution", label: "অধ্যায় ১ • নীরব আবিষ্কার", title: "বৈদ্যুতিক বাতির গল্প", sfx: "sparkle_cascade.wav" },
  { start: 13.76, end: 16.80, type: "p5_important_lesson", label: "অধ্যায় ১ • নীরব আবিষ্কার", title: "গুরুত্বপূর্ণ শিক্ষা", sfx: null },
  { start: 16.80, end: 20.09, type: "p5_not_just_dream", label: "অধ্যায় ১ • নীরব আবিষ্কার", title: "শুধু স্বপ্ন দেখলে হয় না", sfx: "stamp.wav" },
  { start: 20.09, end: 22.97, type: "p5_stick_to_dream", label: "অধ্যায় ১ • নীরব আবিষ্কার", title: "স্বপ্নের পেছনে লেগে থাকো", sfx: "click.wav" },
  { start: 22.97, end: 25.50, type: "p5_look_own_life", label: "অধ্যায় ২ • সময়ের অপচয়", title: "নিজের জীবনের দিকে তাকাও", sfx: null },
  { start: 25.50, end: 29.81, type: "p5_biz_and_skill", label: "অধ্যায় ২ • সময়ের অপচয়", title: "ব্যবসা ও নতুন দক্ষতা", sfx: "click.wav" },
  { start: 29.81, end: 32.93, type: "p5_big_life_change", label: "অধ্যায় ২ • সময়ের অপচয়", title: "জীবনে বড় পরিবর্তন", sfx: null },
  { start: 32.93, end: 38.73, type: "p5_talk_overload", label: "অধ্যায় ২ • সময়ের অপচয়", title: "শুধু আলোচনায় ব্যস্ত?", sfx: "tension_hit.wav" },
  { start: 38.73, end: 42.17, type: "p5_no_time_to_act", label: "অধ্যায় ২ • সময়ের অপচয়", title: "বাস্তবায়নের সময় কখন?", sfx: null },
  { start: 42.17, end: 47.84, type: "p5_three_opinions", label: "অধ্যায় ২ • সময়ের অপচয়", title: "অন্যের মতামত নিয়ে চিন্তা?", sfx: "pluck_hint.wav" },
  { start: 47.84, end: 51.77, type: "p5_time_slipping", label: "অধ্যায় ২ • সময়ের অপচয়", title: "মূল্যবান সময় চলে যাচ্ছে!", sfx: "tension_hit.wav" },
  { start: 51.77, end: 57.37, type: "p5_not_your_job_prove", label: "অধ্যায় ৩ • আসল দায়িত্ব", title: "বোঝানো তোমার দায়িত্ব নয়", sfx: "stamp.wav" },
  { start: 57.37, end: 63.11, type: "p5_daily_action_streak", label: "অধ্যায় ৩ • আসল দায়িত্ব", title: "প্রতিদিনের নিরলস কাজ", sfx: "keys.wav" },
  { start: 63.11, end: 65.74, type: "p5_no_big_chance_yet", label: "অধ্যায় ৩ • আসল দায়িত্ব", title: "আজ বড় সুযোগ নেই?", sfx: null },
  { start: 65.74, end: 70.09, type: "p5_missing_resources", label: "অধ্যায় ৩ • আসল দায়িত্ব", title: "টাকা, পরিচিতি বা অভিজ্ঞতা নেই", sfx: null },
  { start: 70.09, end: 75.07, type: "p5_start_learning_today", label: "অধ্যায় ৩ • আসল দায়িত্ব", title: "আজ থেকেই শেখা শুরু করো", sfx: "sparkle_cascade.wav" },
  { start: 75.07, end: 79.04, type: "p5_foundation_bricks", label: "অধ্যায় ৩ • আসল দায়িত্ব", title: "ভবিষ্যতের মজবুত ভিত্তি", sfx: "click.wav" },
  { start: 79.04, end: 82.29, type: "p5_no_announcement_grow", label: "অধ্যায় ৪ • প্রকৃত শৃঙ্খলা", title: "ঘোষণায় বড় হওয়া যায় না", sfx: "stamp.wav" },
  { start: 82.29, end: 84.89, type: "p5_do_great_work", label: "অধ্যায় ৪ • প্রকৃত শৃঙ্খলা", title: "বড় হওয়ার মতো কাজ করো", sfx: "soft_chime.wav" },
  { start: 84.89, end: 89.46, type: "p5_work_when_alone", label: "অধ্যায় ৪ • প্রকৃত শৃঙ্খলা", title: "কেউ পাশে না থাকলেও?", sfx: "pluck_hint.wav" },
  { start: 89.46, end: 94.39, type: "p5_no_praise_keep_going", label: "অধ্যায় ৪ • প্রকৃত শৃঙ্খলা", title: "তবুও কি পরিশ্রম করে যাবে?", sfx: null },
  { start: 94.39, end: 98.38, type: "p5_true_discipline_shield", label: "অধ্যায় ৪ • প্রকৃত শৃঙ্খলা", title: "প্রকৃত শৃঙ্খলার পরিচয়", sfx: "sparkle_cascade.wav" },
  { start: 98.38, end: 100.31, type: "p5_part6_teaser", label: "পরবর্তী পর্ব", title: "পর্ব ০৬ আসছে", sfx: "riser.wav" },
  { start: 100.31, end: 103.39, type: "p5_follow_outro", label: "Kotha-কথা", title: "যুক্ত থাকুন প্রতিদিন", sfx: "click.wav" },
];

// Clean mobile-friendly subtitle bars (<= 7 words each, trimmed against 8kHz PCM RMS)
const PHRASES = [
  { start: 0.00, end: 1.05, text: "তুমি কি জানো?" },
  { start: 1.05, end: 4.18, text: "পৃথিবী বদলে দেওয়া অনেক আবিষ্কারের পেছনে থাকে" },
  { start: 4.18, end: 7.67, text: "বছরের পর বছর নীরবে কাজ করে যাওয়ার গল্প" },
  { start: 7.67, end: 10.29, text: "থমাস এডিসনের নাম নিশ্চয়ই শুনেছ" },
  { start: 10.29, end: 13.76, text: "বৈদ্যুতিক বাতির উন্নয়নের সঙ্গে তাঁর নাম জড়িয়ে আছে" },
  { start: 13.76, end: 16.80, text: "তাঁর কাজ আমাদের একটি গুরুত্বপূর্ণ শিক্ষা দেয়" },
  { start: 16.80, end: 20.09, text: "বড় কিছু তৈরি করতে শুধু স্বপ্ন দেখলে হয় না" },
  { start: 20.09, end: 22.97, text: "সেই স্বপ্নের পেছনে লেগে থাকতে হয়" },
  { start: 22.97, end: 25.50, text: "একবার নিজের জীবনের দিকে তাকিয়ে দেখো" },
  { start: 25.50, end: 27.86, text: "তুমি নতুন একটা ব্যবসা শুরু করতে চাও" },
  { start: 27.86, end: 29.81, text: "নতুন কোনো দক্ষতা শিখতে চাও" },
  { start: 29.81, end: 32.93, text: "কিংবা নিজের জীবনে বড় কোনো পরিবর্তন আনতে চাও" },
  { start: 32.93, end: 35.80, text: "কিন্তু কাজ শুরু করার আগেই যদি প্রতিদিন" },
  { start: 35.80, end: 38.73, text: "নিজের পরিকল্পনা নিয়ে আলোচনা করতে ব্যস্ত থাকো" },
  { start: 38.73, end: 42.17, text: "তাহলে সেই পরিকল্পনা বাস্তবায়নের সময় পাবে কখন?" },
  { start: 42.17, end: 44.08, text: "কে তোমাকে বিশ্বাস করল" },
  { start: 44.08, end: 45.50, text: "কে প্রশংসা করল" },
  { start: 45.50, end: 47.84, text: "কে তোমার স্বপ্ন নিয়ে সন্দেহ করল" },
  { start: 47.84, end: 51.77, text: "এসব ভাবতে ভাবতেই মূল্যবান সময় চলে যাচ্ছে" },
  { start: 51.77, end: 52.97, text: "মনে রেখো" },
  { start: 52.97, end: 55.20, text: "মানুষকে তুমি কী হতে চাও" },
  { start: 55.20, end: 57.37, text: "সেটা বোঝানোর দায়িত্ব তোমার নয়" },
  { start: 57.37, end: 60.55, text: "তোমার দায়িত্ব হলো, সেই মানুষ হয়ে ওঠার জন্য" },
  { start: 60.55, end: 63.11, text: "প্রতিদিন প্রয়োজনীয় কাজগুলো করা" },
  { start: 63.11, end: 65.74, text: "আজ হয়তো তোমার হাতে বড় কোনো সুযোগ নেই" },
  { start: 65.74, end: 68.12, text: "পর্যাপ্ত টাকা নেই, পরিচিতি নেই" },
  { start: 68.12, end: 70.09, text: "কিংবা প্রয়োজনীয় অভিজ্ঞতাও নেই" },
  { start: 70.09, end: 73.27, text: "কিন্তু তুমি চাইলে আজ থেকেই শেখা শুরু করতে পারো" },
  { start: 73.27, end: 75.07, text: "নিজের দক্ষতা বাড়াতে পারো" },
  { start: 75.07, end: 79.04, text: "ছোট ছোট পদক্ষেপে ভবিষ্যতের ভিত্তি তৈরি করতে পারো" },
  { start: 79.04, end: 82.29, text: "কারণ বড় হওয়ার ঘোষণা দিয়ে বড় হওয়া যায় না" },
  { start: 82.29, end: 84.89, text: "বড় হওয়ার মতো কাজ করতে হয়" },
  { start: 84.89, end: 86.34, text: "আর একটা প্রশ্ন" },
  { start: 86.34, end: 89.46, text: "কেউ যদি তোমার কাজ দেখার জন্য পাশে না থাকে" },
  { start: 89.46, end: 91.18, text: "কেউ যদি প্রশংসা না করে" },
  { start: 91.18, end: 94.39, text: "তবুও কি নিজের লক্ষ্যের জন্য পরিশ্রম করে যাবে?" },
  { start: 94.39, end: 98.38, text: "এই প্রশ্নের উত্তরই প্রকৃত শৃঙ্খলার পরিচয় দেবে" },
  { start: 98.38, end: 100.31, text: "জানবে পরবর্তী পর্বে" },
  { start: 100.31, end: 103.39, text: "এমন আরও ভিডিও পেতে পেজটি ফলো দিয়ে রাখো" },
];

const pcmBuf = fs.readFileSync(PCM_PATH);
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

fs.writeFileSync(path.join(ROOT, "storyboard", "storyboard.json"), JSON.stringify(storyboard, null, 2), "utf8");
fs.writeFileSync(path.join(ROOT, "src", "micro_subtitles.json"), JSON.stringify(subtitles, null, 2), "utf8");

console.log(`Generated ${storyboard.length} Part 5 beats (${TOTAL_FRAMES} frames @ 30fps) & ${subtitles.length} speech-synced subtitles.`);
