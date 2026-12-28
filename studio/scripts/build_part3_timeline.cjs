const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const PCM_PATH = path.join(ROOT, "public", "vo_8k.pcm");
const FPS = 30;
const DURATION_SEC = 111.882;
const TOTAL_FRAMES = Math.round(DURATION_SEC * FPS); // 3356 frames

const BEATS = [
  { start: 0.00, end: 3.41, type: "dopamine_hook_alert", label: "অজানা ফাঁদ • পর্ব ৩", title: "সফলতার আগেই ভুয়া তৃপ্তি!", sfx: "sparkle_cascade.wav" },
  { start: 3.41, end: 7.93, type: "drive_drain_meter", label: "নীরব ক্ষতি", title: "পরিশ্রমের আগ্রহ মরে যায়", sfx: "tension_hit.wav" },
  { start: 7.93, end: 9.77, type: "observe_around_eye", label: "বাস্তব উদাহরণ", title: "চারপাশে তাকালেই দেখবে", sfx: "pluck_hint.wav" },
  { start: 9.77, end: 13.34, type: "promise_start_biz", label: "বড় ঘোষণা", title: "“শিগগিরি ব্যবসা শুরু করব!”" },
  { start: 13.34, end: 16.28, type: "promise_change_self", label: "বড় প্রতিশ্রুতি", title: "“এবার নিজেকে বদলে ফেলব!”" },
  { start: 16.28, end: 21.48, type: "promise_big_future", label: "বড় স্বপ্নকথা", title: "“বড় কিছু করে দেখাব!”" },
  { start: 21.48, end: 26.44, type: "months_later_stuck", label: "কয়েক মাস পর", title: "পরিকল্পনা একই জায়গায় স্থির!", sfx: "stamp.wav" },
  { start: 26.44, end: 27.88, type: "why_mystery_lens", label: "মূল প্রশ্ন", title: "আসল কারণটা কোথায়?" },
  { start: 27.88, end: 31.32, type: "tell_plans_receive", label: "প্রকাশের ফল", title: "সবার সামনে পরিকল্পনা বললে..." },
  { start: 31.32, end: 34.77, type: "praise_cheer_shower", label: "অগ্রিম পুরস্কার", title: "প্রশংসা ও করতালির ঝড়", sfx: "applause_clap.wav" },
  { start: 34.77, end: 39.00, type: "crowd_flattery_quotes", label: "মিষ্টি প্রশংসা", title: "“তুমি অবশ্যই পারবে!”" },
  { start: 39.00, end: 43.44, type: "fake_dopamine_rush", label: "মস্তিষ্কের ফাঁদ", title: "মনে ভুয়া আনন্দের জোয়ার", sfx: "sparkle_cascade.wav" },
  { start: 43.44, end: 48.12, type: "illusion_progress_walk", label: "ভুল অনুভূতি", title: "মনে হয় এগিয়ে যাচ্ছি!" },
  { start: 48.12, end: 51.91, type: "reality_zero_step", label: "কঠিন বাস্তব", title: "বাস্তবে কাজ শুরুই হয়নি!", sfx: "tension_hit.wav" },
  { start: 51.91, end: 53.59, type: "core_problem_pinpoint", label: "আসল গলদ", title: "সমস্যাটা ঠিক এখানেই" },
  { start: 53.59, end: 57.27, type: "earned_praise_timeline", label: "সঠিক ক্রম", title: "কাজ শেষে প্রাপ্য সম্মান" },
  { start: 57.27, end: 61.45, type: "stolen_reward_early", label: "উল্টো হিসাব", title: "শুরুর আগেই প্রশংসা ভোগ!", sfx: "stamp.wav" },
  { start: 61.45, end: 62.62, type: "remember_mind_rule", label: "মনে রেখো", title: "একটা সত্য ভুলে যেও না—" },
  { start: 62.62, end: 67.52, type: "plan_vs_execution_split", label: "পার্থক্য বোঝো", title: "পরিকল্পনা বনাম বাস্তবায়ন" },
  { start: 67.52, end: 72.32, type: "empty_bank_talk", label: "বাস্তব হিসাব", title: "কথায় ব্যাংক ব্যালেন্স বাড়ে না!", sfx: "coin_tick.wav" },
  { start: 72.32, end: 76.29, type: "empty_shop_talk", label: "শূন্য ফলাফল", title: "মুখে বললে ব্যবসা দাঁড়ায় না" },
  { start: 76.29, end: 78.70, type: "praise_not_enough", label: "বাস্তব রূপ", title: "প্রশংসায় স্বপ্ন গড়ে না" },
  { start: 78.70, end: 82.24, type: "daily_work_engine", label: "আসল সূত্র", title: "চাই প্রতিদিনের নিরলস কাজ", sfx: "keys.wav" },
  { start: 82.24, end: 85.98, type: "self_mirror_question", label: "আত্মজিজ্ঞাসা", title: "নিজের আয়নায় প্রশ্ন করো", sfx: "pluck_hint.wav" },
  { start: 85.98, end: 89.05, type: "truth_test_compass", label: "সত্য যাচাই", title: "কাজে কি আসলেই এগোচ্ছি?" },
  { start: 89.05, end: 92.69, type: "talk_only_illusion", label: "সতর্ক হও", title: "নাকি গল্পেই তৃপ্তি খুঁজছি?" },
  { start: 92.69, end: 97.47, type: "not_total_silence", label: "সঠিক ভারসাম্য", title: "সম্পূর্ণ গোপন থাকা নয়...", sfx: "click.wav" },
  { start: 97.47, end: 101.40, type: "who_you_tell_filter", label: "মানুষ চেনা", title: "কাকে বলছ সেটাই সবচেয়ে বড়" },
  { start: 101.40, end: 105.00, type: "hidden_envy_shadows", label: "সতর্ক থাকো", title: "মুখোশের আড়ালে আসল রূপ" },
  { start: 105.00, end: 106.71, type: "bad_wishers_reveal", label: "কঠিন সত্য", title: "সবাই তোমার ভালো চায় না!", sfx: "tension_hit.wav" },
  { start: 106.71, end: 108.70, type: "part4_cliffhanger", label: "পরবর্তী পর্ব", title: "আসল রহস্য পরের পর্বে!", sfx: "riser.wav" },
  { start: 108.70, end: 111.88, type: "follow_page_dock", label: "Kotha-কথা", title: "যুক্ত থাকুন প্রতিদিন", sfx: "click.wav" },
];

const PHRASES = [
  { start: 0.00, end: 1.06, text: "তুমি কি জানো?" },
  { start: 1.06, end: 3.41, text: "কখনো কখনো সফল হওয়ার আগেই" },
  { start: 3.41, end: 5.05, text: "সফলতার অনুভূতি" },
  { start: 5.05, end: 7.93, text: "তোমার পরিশ্রমের আগ্রহ কমিয়ে দিতে পারে" },
  { start: 7.93, end: 9.77, text: "একটা বিষয় খেয়াল করেছ?" },
  { start: 9.77, end: 11.15, text: "কেউ বলে—" },
  { start: 11.15, end: 13.34, text: "আমি খুব শিগগিরি ব্যবসা শুরু করব" },
  { start: 13.34, end: 16.28, text: "কেউ বলে— এবার নিজেকে বদলে ফেলব" },
  { start: 16.28, end: 19.50, text: "কেউ আবার বলে, আগামী কয়েক বছরের মধ্যে" },
  { start: 19.50, end: 21.48, text: "অনেক বড় কিছু করে দেখাব" },
  { start: 21.48, end: 23.64, text: "কিন্তু কয়েক মাস পর দেখা যায়" },
  { start: 23.64, end: 26.44, text: "পরিকল্পনা সেই একই জায়গায় পড়ে আছে" },
  { start: 26.44, end: 27.88, text: "কেন এমন হয়?" },
  { start: 27.88, end: 31.32, text: "অনেক সময় নিজের পরিকল্পনা অন্যদের বলার পর" },
  { start: 31.32, end: 34.77, text: "আমরা প্রশংসা, উৎসাহ কিংবা স্বীকৃতি পাই" },
  { start: 34.77, end: 37.30, text: "কেউ বলে— দারুণ পরিকল্পনা" },
  { start: 37.30, end: 39.00, text: "তুমি অবশ্যই পারবে!" },
  { start: 39.00, end: 41.40, text: "আর এই প্রশংসা শুনে আমাদের মনে" },
  { start: 41.40, end: 43.44, text: "এক ধরনের আনন্দ তৈরি হয়" },
  { start: 43.44, end: 45.65, text: "মনে হতে থাকে যেন আমরা সত্যিই" },
  { start: 45.65, end: 48.12, text: "বড় কোনো কাজের দিকে এগিয়ে গেছি" },
  { start: 48.12, end: 51.91, text: "অথচ বাস্তবে হয়তো একটি কাজও শুরু করিনি" },
  { start: 51.91, end: 53.59, text: "সমস্যাটা এখানেই" },
  { start: 53.59, end: 55.68, text: "তুমি যে প্রশংসা পাওয়ার কথা ছিল" },
  { start: 55.68, end: 57.27, text: "কাজ শেষ করার পর" },
  { start: 57.27, end: 59.56, text: "সেই প্রশংসার স্বাদ পেয়ে যাচ্ছ" },
  { start: 59.56, end: 61.45, text: "কাজ শুরু করার আগেই!" },
  { start: 61.45, end: 62.62, text: "মনে রেখো" },
  { start: 62.62, end: 65.50, text: "পরিকল্পনা করা আর বাস্তবায়ন করা" },
  { start: 65.50, end: 67.52, text: "এক জিনিস নয়" },
  { start: 67.52, end: 70.20, text: "তুমি কাউকে বললে যে একদিন ধনী হবে" },
  { start: 70.20, end: 72.32, text: "তাতে তোমার ব্যাংক ব্যালেন্স বাড়বে না" },
  { start: 72.32, end: 74.40, text: "তুমি বললে যে ব্যবসা করবে" },
  { start: 74.40, end: 76.29, text: "তাতে ব্যবসা দাঁড়িয়ে যাবে না" },
  { start: 76.29, end: 78.70, text: "স্বপ্নকে বাস্তবে রূপ দিতে হলে প্রশংসা নয়" },
  { start: 78.70, end: 82.24, text: "প্রয়োজন প্রতিদিনের কাজ" },
  { start: 82.24, end: 84.35, text: "তাই স্বপ্নের কথা বলার আগে" },
  { start: 84.35, end: 85.98, text: "নিজেকে একটা প্রশ্ন করো" },
  { start: 85.98, end: 89.05, text: "আমি কি সত্যিই নিজের লক্ষ্যের দিকে এগোচ্ছি?" },
  { start: 89.05, end: 92.69, text: "নাকি ভবিষ্যৎ নিয়ে কথা বলেই সন্তুষ্ট হচ্ছি?" },
  { start: 92.69, end: 94.68, text: "তবে এর অর্থ এই নয় যে" },
  { start: 94.68, end: 97.47, text: "কাউকেই কখনো নিজের পরিকল্পনা বলা যাবে না" },
  { start: 97.47, end: 101.40, text: "আসল বিষয় হলো— তুমি কাকে স্বপ্নের কথা বলছ" },
  { start: 101.40, end: 105.00, text: "কারণ সবাই তোমার পরিকল্পনা শুনে ভালো চাইবে" },
  { start: 105.00, end: 106.71, text: "এমনটা কিন্তু নয়!" },
  { start: 106.71, end: 108.70, text: "জানবে পরবর্তী পর্বে" },
  { start: 108.70, end: 111.75, text: "এমন আরও ভিডিও পেতে পেজটি ফলো দিয়ে রাখো" },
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
  if (i === 0) iv.s = 0; // Show Beat 1 subtitle crisp on Frame 0 autoplay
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

console.log(`Generated ${storyboard.length} phrase-locked Part 3 beats (${TOTAL_FRAMES} frames @ 30fps) & ${subtitles.length} synced subtitles.`);
