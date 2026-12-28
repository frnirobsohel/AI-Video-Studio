const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const AUDIO_DIR = path.join(ROOT, "public", "audio");
const SB_DIR = path.join(ROOT, "storyboard");
const DATA_DIR = path.join(ROOT, "src", "data");
const SRT_DIR = path.resolve(ROOT, "..", "active_project", "parts10_to_14");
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
  const tag = `part${part}`;
  // Mandatory +0.50s (+15f) clean outro hold tail (Lesson #31)
  const totalFrames = Math.ceil((durationSec + 0.5) * FPS);
  const pcmBuf = fs.readFileSync(path.join(AUDIO_DIR, `${tag}_8k.pcm`));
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
      if (Math.sqrt(sumSq / winSamples) >= 0.012) {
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

  let straddles = 0;
  const allWords = subtitles.flatMap((s) => s.words);
  for (let i = 0; i < storyboard.length - 1; i++) {
    const cut = storyboard[i].to / FPS;
    if (allWords.some((w) => w.start < cut - 0.05 && w.end > cut + 0.05)) straddles++;
  }
  console.log(`${tag}: ${storyboard.length} beats (${totalFrames}f = ${(totalFrames / FPS).toFixed(2)}s vs VO ${durationSec.toFixed(2)}s) | ${subtitles.length} subs | straddles=${straddles}`);
  if (straddles > 0) process.exitCode = 1;
}

/* ==================== PART 10 (112.353s -> 3386f) ==================== */
buildEpisode({
  part: 10,
  durationSec: 112.353,
  beats: [
    { start: 0.00, end: 3.85, type: "p10_unseen_growth_hook", label: "পর্ব ১০ • নীরব অগ্রগতি", title: "নীরব অগ্রগতি", sfx: "pluck_hint.wav" },
    { start: 3.85, end: 7.80, type: "p10_no_one_sees", label: "পর্ব ১০ • নীরব অগ্রগতি", title: "কেউ দেখতে পায় না", sfx: null },
    { start: 7.80, end: 14.90, type: "p10_seed_underground", label: "পর্ব ১০ • বীজের শিক্ষা", title: "মাটির নিচের বীজ", sfx: "soft_chime.wav" },
    { start: 14.90, end: 17.72, type: "p10_roots_build_below", label: "পর্ব ১০ • বীজের শিক্ষা", title: "শিকড় গড়ে ভেতরে", sfx: "sparkle_cascade.wav" },
    { start: 17.72, end: 21.20, type: "p10_gather_strength", label: "পর্ব ১০ • বীজের শিক্ষা", title: "শক্তি সঞ্চয় করে", sfx: null },
    { start: 21.20, end: 24.42, type: "p10_breaks_the_soil", label: "পর্ব ১০ • বীজের শিক্ষা", title: "মাটি ভেদ করে ওঠে", sfx: "sparkle_cascade.wav" },
    { start: 24.42, end: 26.92, type: "p10_human_life_too", label: "পর্ব ১০ • নিজের জীবন", title: "মানুষের জীবনেও তাই", sfx: "click.wav" },
    { start: 26.92, end: 31.60, type: "p10_learning_skills", label: "পর্ব ১০ • নিজের জীবন", title: "দক্ষতা ও প্রস্তুতি", sfx: "keys.wav" },
    { start: 31.60, end: 36.25, type: "p10_rising_from_hardship", label: "পর্ব ১০ • নিজের জীবন", title: "কঠিন সময় পেরিয়ে", sfx: null },
    { start: 36.25, end: 39.95, type: "p10_invisible_to_others", label: "পর্ব ১০ • নিজের জীবন", title: "বাইরে থেকে অদৃশ্য", sfx: "tension_hit.wav" },
    { start: 39.95, end: 44.10, type: "p10_urge_to_announce", label: "পর্ব ১০ • সময়ের অপচয়", title: "জানানোর তাড়না", sfx: null },
    { start: 44.10, end: 48.18, type: "p10_brag_progress", label: "পর্ব ১০ • সময়ের অপচয়", title: "ভবিষ্যতের গল্প বলা", sfx: "click.wav" },
    { start: 48.18, end: 52.80, type: "p10_story_steals_time", label: "পর্ব ১০ • সময়ের অপচয়", title: "কাজের চেয়ে গল্প বেশি?", sfx: "tension_hit.wav" },
    { start: 52.80, end: 56.10, type: "p10_when_will_you_grow", label: "পর্ব ১০ • সময়ের অপচয়", title: "উন্নতি করবে কখন?", sfx: "stamp.wav" },
    { start: 56.10, end: 60.85, type: "p10_stop_pleasing_crowd", label: "পর্ব ১০ • শান্ত পরিবেশ", title: "প্রত্যাশার চাপ বাদ", sfx: null },
    { start: 60.85, end: 65.82, type: "p10_calm_workspace", label: "পর্ব ১০ • শান্ত পরিবেশ", title: "শান্ত পরিবেশ গড়ো", sfx: "soft_chime.wav" },
    { start: 65.82, end: 70.72, type: "p10_learn_practice_fix", label: "পর্ব ১০ • শান্ত পরিবেশ", title: "শেখা ও সংশোধন", sfx: "keys.wav" },
    { start: 70.72, end: 76.42, type: "p10_silence_not_alone", label: "পর্ব ১০ • সঠিক নীরবতা", title: "একা থাকা নয়", sfx: "pluck_hint.wav" },
    { start: 76.42, end: 80.83, type: "p10_trusted_advice", label: "পর্ব ১০ • সঠিক নীরবতা", title: "বিশ্বস্ত পরামর্শ", sfx: "soft_chime.wav" },
    { start: 80.83, end: 86.25, type: "p10_focus_on_goal", label: "পর্ব ১০ • সঠিক নীরবতা", title: "মনোযোগ নিজ লক্ষ্যে", sfx: "click.wav" },
    { start: 86.25, end: 93.36, type: "p10_silence_with_work", label: "পর্ব ১০ • নীরবতার শক্তি", title: "ভেতরে নিরলস কাজ", sfx: "sparkle_cascade.wav" },
    { start: 93.36, end: 99.68, type: "p10_not_all_understand", label: "পর্ব ১০ • বাস্তব সত্য", title: "সবাই বুঝবে না", sfx: "tension_hit.wav" },
    { start: 99.68, end: 104.25, type: "p10_doubt_and_criticism", label: "পর্ব ১০ • বাস্তব সত্য", title: "প্রশ্ন ও সমালোচনা", sfx: "stamp.wav" },
    { start: 104.25, end: 109.12, type: "p10_part11_teaser", label: "পরবর্তী পর্ব", title: "জানবে পর্ব ১১-তে!", sfx: "riser.wav" },
    { start: 109.12, end: 112.86, type: "p10_follow_outro", label: "Kotha-কথা", title: "যুক্ত থাকুন প্রতিদিন", sfx: "click.wav" },
  ],
  phrases: [
    { start: 0.00, end: 3.85, text: "কখনো কখনো জীবনের সবচেয়ে গুরুত্বপূর্ণ উন্নতি ঘটে" },
    { start: 3.85, end: 7.45, text: "যখন কেউ তোমার অগ্রগতি দেখতেই পায় না" },
    { start: 8.15, end: 9.45, text: "একটি বীজের কথাই ভাবো" },
    { start: 9.88, end: 14.65, text: "মাটির নিচে থাকলে বাইরে থেকে মনে হয় কিছুই ঘটছে না" },
    { start: 15.13, end: 17.50, text: "কিন্তু মাটির নিচেই তার শিকড় তৈরি হয়" },
    { start: 17.93, end: 21.00, text: "ধীরে ধীরে সে বেড়ে ওঠে, শক্তি সঞ্চয় করে" },
    { start: 21.40, end: 24.15, text: "তারপর একদিন মাটি ভেদ করে বেরিয়ে আসে" },
    { start: 24.68, end: 26.70, text: "মানুষের জীবনেও এমন সময় আসে" },
    { start: 27.13, end: 31.60, text: "তুমি হয়তো নতুন কিছু শিখছ, দক্ষতা বাড়াচ্ছ" },
    { start: 31.60, end: 36.00, text: "ব্যবসার প্রস্তুতি নিচ্ছ বা কঠিন পরিস্থিতি পেরোচ্ছ" },
    { start: 36.48, end: 39.73, text: "কিন্তু বাইরে থেকে কেউ এই পরিবর্তন দেখতে পাচ্ছে না" },
    { start: 40.17, end: 44.10, text: "তখন মনে হতে পারে সবাইকে জানানো উচিত" },
    { start: 44.10, end: 47.95, text: "কী করছ, কতদূর এগিয়েছ, ভবিষ্যতে কী হতে যাচ্ছ" },
    { start: 48.40, end: 49.25, text: "কিন্তু একবার ভাবো" },
    { start: 49.73, end: 52.80, text: "নিজের কাজের চেয়ে গল্প বলতেই সময় চলে গেলে" },
    { start: 52.80, end: 55.85, text: "তাহলে উন্নতি করবে কখন?" },
    { start: 56.35, end: 60.63, text: "অন্যের প্রত্যাশা পূরণ করতে গিয়ে সময় নষ্ট কোরো না" },
    { start: 61.05, end: 62.73, text: "অপ্রয়োজনীয় আলোচনা কমাও" },
    { start: 63.08, end: 65.65, text: "নিজের জন্য একটি শান্ত পরিবেশ তৈরি করো" },
    { start: 65.97, end: 70.50, text: "প্রতিদিন শেখো, অনুশীলন করো এবং ভুল সংশোধন করো" },
    { start: 70.92, end: 71.80, text: "তবে মনে রেখো" },
    { start: 72.10, end: 76.20, text: "নীরবতা মানে সবকিছু একা করা নয়" },
    { start: 76.65, end: 78.22, text: "প্রয়োজনীয় পরামর্শ নাও" },
    { start: 78.50, end: 80.63, text: "বিশ্বস্ত মানুষের সঙ্গে আলোচনা করো" },
    { start: 81.03, end: 84.67, text: "আসল বিষয় হলো, মনোযোগ যেন মন্তব্যে নয়" },
    { start: 84.92, end: 86.03, text: "নিজের লক্ষ্যে থাকে" },
    { start: 86.47, end: 90.90, text: "কারণ নীরবতা তখনই শক্তি হয় যখন ভেতরে প্রস্তুতি চলে" },
    { start: 91.20, end: 93.13, text: "পরিশ্রম চলে, উন্নতি চলে" },
    { start: 93.60, end: 97.28, text: "কিন্তু এই পথে একটা বিষয় মেনে নিতেই হবে" },
    { start: 97.63, end: 99.47, text: "সবাই তোমার স্বপ্ন বুঝবে না" },
    { start: 99.90, end: 104.05, text: "কেউ প্রশ্ন করবে, সন্দেহ করবে, সমালোচনাও করবে" },
    { start: 104.45, end: 107.30, text: "সেই পরিস্থিতিতে কীভাবে নিজেকে স্থির রাখবে" },
    { start: 107.55, end: 108.92, text: "জানবে পরবর্তী পর্বে" },
    { start: 109.33, end: 112.10, text: "এমন আরও ভিডিও পেতে পেজটি ফলো দিয়ে রাখো" },
  ],
});

/* ==================== PART 11 (123.011s -> 3706f) ==================== */
buildEpisode({
  part: 11,
  durationSec: 123.011,
  beats: [
    { start: 0.00, end: 4.62, type: "p11_approval_wait_hook", label: "পর্ব ১১ • স্বীকৃতির ফাঁদ", title: "স্বীকৃতির অপেক্ষা?", sfx: "pluck_hint.wav" },
    { start: 4.62, end: 9.96, type: "p11_not_everyone_gets_it", label: "পর্ব ১১ • স্বীকৃতির ফাঁদ", title: "সবাই বুঝবে না", sfx: null },
    { start: 9.96, end: 11.96, type: "p11_never_possible", label: "পর্ব ১১ • স্বীকৃতির ফাঁদ", title: "কখনোই সম্ভব নয়", sfx: "stamp.wav" },
    { start: 11.96, end: 16.62, type: "p11_business_risk_voice", label: "পর্ব ১১ • মানুষের মন্তব্য", title: "ঝুঁকির ভয় দেখাবে", sfx: "tension_hit.wav" },
    { start: 16.62, end: 22.40, type: "p11_why_work_so_hard", label: "পর্ব ১১ • মানুষের মন্তব্য", title: "পরিশ্রমে উপহাস", sfx: null },
    { start: 22.40, end: 25.27, type: "p11_laugh_at_plan", label: "পর্ব ১১ • মানুষের মন্তব্য", title: "পরিকল্পনা নিয়ে হাসি", sfx: "click.wav" },
    { start: 25.27, end: 30.90, type: "p11_changing_decisions", label: "পর্ব ১১ • মানুষের মন্তব্য", title: "সিদ্ধান্ত বদলাবে?", sfx: "tension_hit.wav" },
    { start: 30.90, end: 36.34, type: "p11_not_all_enemies", label: "পর্ব ১১ • সমালোচনার ফিল্টার", title: "সবাই শত্রু নয়", sfx: "soft_chime.wav" },
    { start: 36.34, end: 40.16, type: "p11_listen_mistakes", label: "পর্ব ১১ • সমালোচনার ফিল্টার", title: "ভুল ধরিয়ে দিলে শোনো", sfx: null },
    { start: 40.16, end: 44.74, type: "p11_verify_risk_advice", label: "পর্ব ১১ • সমালোচনার ফিল্টার", title: "অভিজ্ঞতার পরামর্শ যাচাই", sfx: "click.wav" },
    { start: 44.74, end: 50.16, type: "p11_hard_truth_saves", label: "পর্ব ১১ • সমালোচনার ফিল্টার", title: "কঠিন সত্য বাঁচায়", sfx: "sparkle_cascade.wav" },
    { start: 50.16, end: 56.97, type: "p11_mockery_and_fear", label: "পর্ব ১১ • সীমাবদ্ধতা নয়", title: "উপহাস ও ভয়ের দেয়াল", sfx: "tension_hit.wav" },
    { start: 56.97, end: 60.50, type: "p11_not_your_decision", label: "পর্ব ১১ • সীমাবদ্ধতা নয়", title: "তাদের কথায় সিদ্ধান্ত নয়", sfx: "stamp.wav" },
    { start: 60.50, end: 67.20, type: "p11_accept_vs_ignore", label: "পর্ব ১১ • সঠিক বাছাই", title: "গ্রহণ বনাম উপেক্ষা", sfx: "click.wav" },
    { start: 67.20, end: 72.75, type: "p11_dont_explain_all", label: "পর্ব ১১ • সময় বাঁচাও", title: "সবার কাছে ব্যাখ্যা নয়", sfx: "stamp.wav" },
    { start: 72.75, end: 78.96, type: "p11_debate_steals_work", label: "পর্ব ১১ • সময় বাঁচাও", title: "বিতর্কে সময় নষ্ট", sfx: "tension_hit.wav" },
    { start: 78.96, end: 81.86, type: "p11_not_job_to_please", label: "পর্ব ১১ • আসল দায়িত্ব", title: "সবাইকে খুশি নয়", sfx: null },
    { start: 81.86, end: 90.32, type: "p11_reality_check_grow", label: "পর্ব ১১ • আসল দায়িত্ব", title: "বাস্তবতা যাচাই ও এগোনো", sfx: "sparkle_cascade.wav" },
    { start: 90.32, end: 94.68, type: "p11_doubt_not_destiny", label: "পর্ব ১১ • ভারসাম্য", title: "সন্দেহে ভবিষ্যৎ নয়", sfx: "pluck_hint.wav" },
    { start: 94.68, end: 99.34, type: "p11_dont_ignore_real_gaps", label: "পর্ব ১১ • ভারসাম্য", title: "বাস্তব সমস্যা উপেক্ষা নয়", sfx: null },
    { start: 99.34, end: 103.36, type: "p11_value_preparation", label: "পর্ব ১১ • নীরব প্রস্তুতি", title: "প্রস্তুতিকে গুরুত্ব দাও", sfx: "soft_chime.wav" },
    { start: 103.36, end: 112.03, type: "p11_hidden_breakthrough", label: "পর্ব ১১ • নীরব প্রস্তুতি", title: "আড়ালের আসল অগ্রগতি", sfx: "sparkle_cascade.wav" },
    { start: 112.03, end: 117.22, type: "p11_behind_or_preparing", label: "পর্ব ১১ • পরবর্তী প্রশ্ন", title: "পিছিয়ে নাকি প্রস্তুতি?", sfx: "pluck_hint.wav" },
    { start: 117.22, end: 119.84, type: "p11_part12_teaser", label: "পরবর্তী পর্ব", title: "জানবে পর্ব ১২-তে!", sfx: "riser.wav" },
    { start: 119.84, end: 123.52, type: "p11_follow_outro", label: "Kotha-কথা", title: "যুক্ত থাকুন প্রতিদিন", sfx: "click.wav" },
  ],
  phrases: [
    { start: 0.00, end: 4.33, text: "তুমি কি এখনো সবার কাছ থেকে স্বীকৃতির অপেক্ষায় আছো?" },
    { start: 4.92, end: 6.40, text: "তাহলে একটা কথা মনে রেখো" },
    { start: 6.88, end: 9.78, text: "তোমার জীবনের প্রতিটি সিদ্ধান্ত সবাই বুঝবে" },
    { start: 10.15, end: 11.68, text: "এমনটা কখনোই সম্ভব নয়" },
    { start: 12.25, end: 16.38, text: "নতুন ব্যবসা শুরু করতে চাইলে কেউ ঝুঁকির কথা বলবে" },
    { start: 16.85, end: 20.30, text: "নিজের দক্ষতা বাড়াতে সময় দিলে কেউ হয়তো বলবে" },
    { start: 20.57, end: 22.15, text: "এত পরিশ্রম করে কী হবে?" },
    { start: 22.63, end: 25.02, text: "আবার কেউ তোমার পরিকল্পনা শুনে হাসতেও পারে" },
    { start: 25.52, end: 30.65, text: "তাদের প্রতিটি কথায় সিদ্ধান্ত বদলালে সামনে এগোবে কীভাবে?" },
    { start: 31.13, end: 33.52, text: "তবে এখানে একটি গুরুত্বপূর্ণ বিষয় আছে" },
    { start: 34.02, end: 36.10, text: "প্রতিটি সমালোচনাই শত্রুতা নয়" },
    { start: 36.58, end: 39.95, text: "কেউ পরিকল্পনার ভুল ধরিয়ে দিলে মন দিয়ে শোনো" },
    { start: 40.38, end: 44.50, text: "কেউ অভিজ্ঞতা থেকে ঝুঁকির কথা বললে যাচাই করো" },
    { start: 44.98, end: 49.92, text: "কখনো কখনো কঠিন সত্য তোমাকে বড় ভুল থেকে বাঁচাতে পারে" },
    { start: 50.40, end: 56.80, text: "কিন্তু যারা শুধু উপহাস করে, ভয় দেখায়, সীমাবদ্ধতা চাপায়" },
    { start: 57.13, end: 60.23, text: "তাদের কথাকে নিজের সিদ্ধান্ত বানিয়ে ফেলো না" },
    { start: 60.75, end: 66.97, text: "কোন কথা গ্রহণ করবে আর কোনটি উপেক্ষা করবে, তা বুঝতে শেখো" },
    { start: 67.45, end: 68.90, text: "আরেকটা ভুল কখনো কোরো না" },
    { start: 69.33, end: 72.53, text: "প্রতিটি মানুষের কাছে স্বপ্নের ব্যাখ্যা দিতে যেও না" },
    { start: 72.97, end: 78.72, text: "যত বেশি সময় বিতর্কে ব্যয় করবে, কাজের সময় তত কম পাবে" },
    { start: 79.20, end: 81.65, text: "সবাইকে সন্তুষ্ট করার দায়িত্ব তোমার নয়" },
    { start: 82.08, end: 86.05, text: "তোমার দায়িত্ব হলো লক্ষ্যকে বাস্তবতার আলোকে যাচাই করা" },
    { start: 86.33, end: 90.10, text: "প্রয়োজনীয় পরিবর্তন আনা এবং ধারাবাহিকভাবে এগিয়ে যাওয়া" },
    { start: 90.55, end: 94.45, text: "মনে রেখো, অন্যের সন্দেহ তোমার ভবিষ্যৎ নির্ধারণ করে না" },
    { start: 94.90, end: 99.10, text: "আবার আত্মবিশ্বাসের কারণে বাস্তব সমস্যাও উপেক্ষা কোরো না" },
    { start: 99.58, end: 103.15, text: "তাই মানুষের কথার চেয়ে নিজের প্রস্তুতিকে বেশি গুরুত্ব দাও" },
    { start: 103.58, end: 108.35, text: "কারণ জীবনের সবচেয়ে বড় অগ্রগতি ঘটে এমন সময়ে" },
    { start: 108.60, end: 111.78, text: "যখন বাইরে থেকে মনে হয় তুমি কোথাও পৌঁছাচ্ছ না" },
    { start: 112.28, end: 116.97, text: "তুমি কি সত্যিই পিছিয়ে আছো, নাকি প্রস্তুতি নিচ্ছো?" },
    { start: 117.47, end: 119.60, text: "সেই উত্তর জানবে পরবর্তী পর্বে" },
    { start: 120.08, end: 122.80, text: "এমন আরও ভিডিও পেতে পেজটি ফলো দিয়ে রাখো" },
  ],
});

/* ==================== PART 12 (125.388s -> 3777f) ==================== */
buildEpisode({
  part: 12,
  durationSec: 125.388,
  beats: [
    { start: 0.00, end: 6.14, type: "p12_race_left_behind_hook", label: "পর্ব ১২ • তুলনার ফাঁদ", title: "সবাই এগিয়ে যাচ্ছে?", sfx: "tension_hit.wav" },
    { start: 6.14, end: 12.22, type: "p12_others_milestones", label: "পর্ব ১২ • তুলনার ফাঁদ", title: "ব্যবসা, বাড়ি, বিদেশ", sfx: "coin_tick.wav" },
    { start: 12.22, end: 16.62, type: "p12_social_highlight_reel", label: "পর্ব ১২ • তুলনার ফাঁদ", title: "সোশ্যাল মিডিয়ার সাফল্য", sfx: "click.wav" },
    { start: 16.62, end: 21.20, type: "p12_your_quiet_building", label: "পর্ব ১২ • তোমার প্রস্তুতি", title: "তুমি এখনো গড়ছ", sfx: "soft_chime.wav" },
    { start: 21.20, end: 26.42, type: "p12_learn_save_fix", label: "পর্ব ১২ • তোমার প্রস্তুতি", title: "শেখা, সঞ্চয় ও সংশোধন", sfx: "keys.wav" },
    { start: 26.42, end: 29.60, type: "p12_feeling_behind", label: "পর্ব ১২ • তোমার প্রস্তুতি", title: "পিছিয়ে পড়েছ মনে হয়?", sfx: null },
    { start: 29.60, end: 37.38, type: "p12_iceberg_comparison", label: "পর্ব ১২ • অদৃশ্য বাস্তবতা", title: "দৃশ্যমান বনাম অদৃশ্য", sfx: "stamp.wav" },
    { start: 37.38, end: 44.78, type: "p12_years_of_hidden_pain", label: "পর্ব ১২ • অদৃশ্য বাস্তবতা", title: "অদৃশ্য ব্যর্থতা ও শ্রম", sfx: null },
    { start: 44.78, end: 49.05, type: "p12_why_feel_failed", label: "পর্ব ১২ • অদৃশ্য বাস্তবতা", title: "নিজেকে ব্যর্থ ভাবছ কেন?", sfx: "tension_hit.wav" },
    { start: 49.05, end: 52.44, type: "p12_champion_not_one_day", label: "পর্ব ১২ • চ্যাম্পিয়নের সূত্র", title: "একদিনে চ্যাম্পিয়ন নয়", sfx: "pluck_hint.wav" },
    { start: 52.44, end: 59.93, type: "p12_countless_practice", label: "পর্ব ১২ • চ্যাম্পিয়নের সূত্র", title: "অসংখ্য অনুশীলন ও গড়া", sfx: "sparkle_cascade.wav" },
    { start: 59.93, end: 63.46, type: "p12_your_prep_season", label: "পর্ব ১২ • তোমার সময়", title: "তোমারও প্রস্তুতির সময়", sfx: "soft_chime.wav" },
    { start: 63.46, end: 69.07, type: "p12_not_started_yet", label: "পর্ব ১২ • তোমার সময়", title: "আয় বা ব্যবসা এখনো নয়", sfx: null },
    { start: 69.07, end: 73.76, type: "p12_more_to_learn_ok", label: "পর্ব ১২ • তোমার সময়", title: "শেখার বাকি? তাতে কী!", sfx: "click.wav" },
    { start: 73.76, end: 81.70, type: "p12_time_becomes_gold", label: "পর্ব ১২ • তোমার সময়", title: "প্রতিদিনের কাজই মূল্যবান", sfx: "sparkle_cascade.wav" },
    { start: 81.70, end: 85.84, type: "p12_stop_matching_pace", label: "পর্ব ১২ • নিজস্ব গতি", title: "অন্যের গতিতে নয়!", sfx: "stamp.wav" },
    { start: 85.84, end: 90.87, type: "p12_learned_more_today", label: "পর্ব ১২ • ৩টি প্রশ্ন", title: "গতকালের চেয়ে বেশি?", sfx: "pluck_hint.wav" },
    { start: 90.87, end: 96.55, type: "p12_better_step_today", label: "পর্ব ১২ • ৩টি প্রশ্ন", title: "ভালো সিদ্ধান্ত ও পদক্ষেপ?", sfx: "click.wav" },
    { start: 96.55, end: 99.51, type: "p12_not_stopped_badge", label: "পর্ব ১২ • ৩টি প্রশ্ন", title: "তুমি থেমে নেই!", sfx: "sparkle_cascade.wav" },
    { start: 99.51, end: 105.62, type: "p12_own_timeline_path", label: "পর্ব ১২ • নিজস্ব সময়সূচি", title: "তোমার পথ তোমারই", sfx: "soft_chime.wav" },
    { start: 105.62, end: 112.79, type: "p12_keep_belief_strong", label: "পর্ব ১২ • নিজস্ব সময়সূচি", title: "বিশ্বাস ও উদ্দেশ্য", sfx: null },
    { start: 112.79, end: 120.35, type: "p12_personal_oath_preview", label: "পর্ব ১২ • ব্যক্তিগত অঙ্গীকার", title: "নিজের সাথে অঙ্গীকার", sfx: "sparkle_cascade.wav" },
    { start: 120.35, end: 122.30, type: "p12_part13_teaser", label: "পরবর্তী পর্ব", title: "জানবে পর্ব ১৩-তে!", sfx: "riser.wav" },
    { start: 122.30, end: 125.90, type: "p12_follow_outro", label: "Kotha-কথা", title: "যুক্ত থাকুন প্রতিদিন", sfx: "click.wav" },
  ],
  phrases: [
    { start: 0.00, end: 5.83, text: "কখনো কি মনে হয়েছে সবাই এগোচ্ছে, তুমি এক জায়গায়?" },
    { start: 6.45, end: 8.97, text: "তোমার পরিচিত কেউ নতুন ব্যবসা শুরু করেছে" },
    { start: 9.30, end: 12.05, text: "কেউ বাড়ি কিনেছে, কেউ বিদেশে চলে গেছে" },
    { start: 12.40, end: 16.40, text: "আবার কেউ সোশ্যাল মিডিয়ায় সাফল্যের ছবি দিচ্ছে" },
    { start: 16.85, end: 21.05, text: "আর তুমি এখনো নিজের অবস্থান তৈরির চেষ্টা করছ" },
    { start: 21.35, end: 26.18, text: "নতুন শিখছ, অর্থ সঞ্চয় করছ, ভুল সংশোধন করছ" },
    { start: 26.65, end: 29.38, text: "তখন মনে হতে পারে তুমি অনেক পিছিয়ে পড়েছ" },
    { start: 29.82, end: 31.40, text: "কিন্তু একটা বিষয় বুঝতে হবে" },
    { start: 31.77, end: 37.13, text: "অন্যের দৃশ্যমান সাফল্যের সাথে নিজের অদৃশ্য প্রস্তুতির তুলনা করছ" },
    { start: 37.63, end: 41.20, text: "তুমি জানো না তার পেছনে কত বছরের পরিশ্রম" },
    { start: 41.20, end: 44.58, text: "কত ব্যর্থতা কিংবা কত কঠিন সময় রয়েছে" },
    { start: 45.00, end: 48.83, text: "তাহলে তার আজকের অর্জন দেখে নিজেকে ব্যর্থ ভাবছ কেন?" },
    { start: 49.27, end: 52.25, text: "একজন চ্যাম্পিয়ন শুধু প্রতিযোগিতার দিনে তৈরি হয় না" },
    { start: 52.63, end: 56.20, text: "তার পেছনে থাকে অসংখ্য অনুশীলনের দিন, ভুল, ব্যর্থতা" },
    { start: 56.20, end: 59.70, text: "এবং নিজেকে নতুন করে গড়ে তোলার গল্প" },
    { start: 60.17, end: 63.23, text: "তোমার জীবনেও হয়তো এখন সেই প্রস্তুতির সময় চলছে" },
    { start: 63.70, end: 68.90, text: "হয়তো কাঙ্ক্ষিত আয় বা ব্যবসা এখনো শুরু হয়নি" },
    { start: 69.25, end: 73.55, text: "দক্ষতা নিয়ে আরও অনেক শেখার বাকি—তাতে কী?" },
    { start: 73.97, end: 77.70, text: "যদি প্রতিদিন নিজের অবস্থার উন্নতির জন্য কাজ করো" },
    { start: 77.70, end: 81.50, text: "এই সময়টাও তোমার ভবিষ্যতের জন্য মূল্যবান হয়ে উঠবে" },
    { start: 81.90, end: 85.60, text: "তাই অন্যের গতির সাথে নিজের হিসাব মেলানো বন্ধ করো" },
    { start: 86.08, end: 90.65, text: "নিজেকে প্রশ্ন করো—আজ কি গতকালের চেয়ে বেশি শিখেছি?" },
    { start: 91.10, end: 96.33, text: "ভালো সিদ্ধান্ত নিয়েছি? লক্ষ্যের দিকে একটি পদক্ষেপ এগিয়েছি?" },
    { start: 96.78, end: 99.30, text: "উত্তর হ্যাঁ হলে, তুমি থেমে নেই" },
    { start: 99.72, end: 102.83, text: "মনে রেখো, সবার জীবনের সময়সূচি এক নয়" },
    { start: 103.28, end: 105.42, text: "তোমার পথ তোমাকেই তৈরি করতে হবে" },
    { start: 105.83, end: 112.58, text: "এই দীর্ঘ যাত্রায় নিজের বিশ্বাস ও উদ্দেশ্যকে শক্তিশালী রাখো" },
    { start: 113.00, end: 115.83, text: "কারণ তোমার লক্ষ্য শুধু একটি পরিকল্পনা নয়" },
    { start: 116.25, end: 120.13, text: "এটি হতে পারে নিজের সঙ্গে করা একটি ব্যক্তিগত অঙ্গীকার" },
    { start: 120.58, end: 122.10, text: "জানবে পরবর্তী পর্বে" },
    { start: 122.50, end: 125.17, text: "এমন আরও ভিডিও পেতে পেজটি ফলো দিয়ে রাখো" },
  ],
});

/* ==================== PART 13 (113.006s -> 3406f) ==================== */
buildEpisode({
  part: 13,
  durationSec: 113.006,
  beats: [
    { start: 0.00, end: 6.25, type: "p13_change_vs_praise_hook", label: "পর্ব ১৩ • আসল অঙ্গীকার", title: "পরিবর্তন নাকি প্রশংসা?", sfx: "pluck_hint.wav" },
    { start: 6.25, end: 11.78, type: "p13_honest_mirror_answer", label: "পর্ব ১৩ • আসল অঙ্গীকার", title: "নিজের কাছে সৎ উত্তর", sfx: null },
    { start: 11.78, end: 18.36, type: "p13_plan_becomes_oath", label: "পর্ব ১৩ • আসল অঙ্গীকার", title: "মূল্যবান হলে অঙ্গীকার", sfx: "sparkle_cascade.wav" },
    { start: 18.36, end: 22.05, type: "p13_oath_scroll_seal", label: "পর্ব ১৩ • আসল অঙ্গীকার", title: "নিজের সাথে অঙ্গীকার", sfx: "soft_chime.wav" },
    { start: 22.05, end: 28.12, type: "p13_biz_family_freedom", label: "পর্ব ১৩ • জীবনের লক্ষ্য", title: "ব্যবসা, পরিবার, স্বাধীনতা", sfx: "coin_tick.wav" },
    { start: 28.12, end: 32.19, type: "p13_bright_future_craft", label: "পর্ব ১৩ • জীবনের লক্ষ্য", title: "নিজের যোগ্যতায় ভবিষ্যৎ", sfx: null },
    { start: 32.19, end: 35.04, type: "p13_not_just_words", label: "পর্ব ১৩ • কাজের প্রমাণ", title: "মুখে বলার বিষয় নয়", sfx: "stamp.wav" },
    { start: 35.04, end: 40.67, type: "p13_three_core_gears", label: "পর্ব ১৩ • কাজের প্রমাণ", title: "আন্তরিকতা, দায়িত্ব, কাজ", sfx: "keys.wav" },
    { start: 40.67, end: 47.84, type: "p13_prayer_and_diary", label: "পর্ব ১৩ • সঠিক আশ্রয়", title: "প্রার্থনা ও ডায়েরি", sfx: "soft_chime.wav" },
    { start: 47.84, end: 54.45, type: "p13_wise_mentor_guide", label: "পর্ব ১৩ • সঠিক আশ্রয়", title: "অভিজ্ঞ মানুষের সাথে", sfx: null },
    { start: 54.45, end: 59.56, type: "p13_no_praise_showing", label: "পর্ব ১৩ • সতর্কতা", title: "প্রশংসার জন্য নয়!", sfx: "stamp.wav" },
    { start: 59.56, end: 63.52, type: "p13_belief_gives_power", label: "পর্ব ১৩ • বাস্তবায়নের সূত্র", title: "বিশ্বাস মানসিক শক্তি", sfx: "pluck_hint.wav" },
    { start: 63.52, end: 71.72, type: "p13_four_action_pillars", label: "পর্ব ১৩ • বাস্তবায়নের সূত্র", title: "পরিকল্পনা, দক্ষতা, পরিশ্রম", sfx: "sparkle_cascade.wav" },
    { start: 71.72, end: 77.40, type: "p13_promise_to_self", label: "পর্ব ১৩ • নিজের প্রতিশ্রুতি", title: "নিজেকে প্রতিশ্রুতি দাও", sfx: "click.wav" },
    { start: 77.40, end: 81.67, type: "p13_no_quit_learn", label: "পর্ব ১৩ • নিজের প্রতিশ্রুতি", title: "হাল ছাড়ব না, শিখব", sfx: null },
    { start: 81.67, end: 87.42, type: "p13_adapt_never_stop", label: "পর্ব ১৩ • নিজের প্রতিশ্রুতি", title: "উন্নতির চেষ্টা অবিরাম", sfx: "sparkle_cascade.wav" },
    { start: 87.42, end: 91.89, type: "p13_your_own_duty", label: "পর্ব ১৩ • নিজের দায়িত্ব", title: "দায়িত্ব শুধু তোমারই", sfx: "stamp.wav" },
    { start: 91.89, end: 100.27, type: "p13_no_need_explain", label: "পর্ব ১৩ • কাজের পরিচয়", title: "বোঝানোর প্রয়োজন নেই", sfx: "soft_chime.wav" },
    { start: 100.27, end: 102.97, type: "p13_work_speaks_for_you", label: "পর্ব ১৩ • কাজের পরিচয়", title: "কাজই কথা বলবে!", sfx: "sparkle_cascade.wav" },
    { start: 102.97, end: 109.89, type: "p13_finale_teaser", label: "গ্র্যান্ড ফিনালে", title: "জানবে শেষ পর্বে!", sfx: "riser.wav" },
    { start: 109.89, end: 113.52, type: "p13_follow_outro", label: "Kotha-কথা", title: "যুক্ত থাকুন প্রতিদিন", sfx: "click.wav" },
  ],
  phrases: [
    { start: 0.00, end: 3.20, text: "একটা প্রশ্ন করি—তুমি যে স্বপ্নের পেছনে ছুটছো" },
    { start: 3.50, end: 6.13, text: "সেটা কি সত্যিই নিজের জীবন পরিবর্তনের জন্য?" },
    { start: 6.38, end: 8.70, text: "নাকি শুধু মানুষের প্রশংসা পাওয়ার জন্য?" },
    { start: 9.38, end: 11.55, text: "একবার নিজের কাছে সৎভাবে উত্তর দাও" },
    { start: 12.00, end: 18.13, text: "কোনো লক্ষ্য সত্যিকারের মূল্যবান হলে তা আর শুধু পরিকল্পনা থাকে না" },
    { start: 18.60, end: 21.80, text: "সেটি হয়ে ওঠে নিজের সঙ্গে করা একটি অঙ্গীকার" },
    { start: 22.30, end: 27.93, text: "ব্যবসা, পরিবারের দায়িত্ব, আর্থিকভাবে স্বাধীন হওয়া" },
    { start: 28.32, end: 31.90, text: "কিংবা নিজের যোগ্যতায় সুন্দর ভবিষ্যৎ তৈরি করা" },
    { start: 32.48, end: 34.83, text: "এই লক্ষ্যগুলো শুধু মুখে বলার বিষয় নয়" },
    { start: 35.25, end: 40.45, text: "পেছনে থাকতে হবে আন্তরিকতা, দায়িত্ববোধ ও প্রতিদিনের কাজ" },
    { start: 40.90, end: 45.00, text: "তুমি চাইলে প্রার্থনায় স্রষ্টার কাছে ইচ্ছার কথা বলতে পারো" },
    { start: 45.42, end: 47.60, text: "নিজের ডায়েরিতে লক্ষ্য লিখে রাখতে পারো" },
    { start: 48.08, end: 54.17, text: "অথবা অভিজ্ঞ মানুষের সঙ্গে আলোচনা করো যিনি সঠিক পথ দেখাবেন" },
    { start: 54.73, end: 59.30, text: "শুধু প্রশংসার জন্য নিজের স্বপ্নের কথা প্রকাশ করতে যেও না" },
    { start: 59.83, end: 63.30, text: "মনে রেখো, বিশ্বাস তোমাকে মানসিক শক্তি দিতে পারে" },
    { start: 63.75, end: 67.60, text: "কিন্তু বাস্তবে রূপ দিতে প্রয়োজন পরিকল্পনা, দক্ষতা" },
    { start: 67.60, end: 71.45, text: "সঠিক সিদ্ধান্ত এবং ধারাবাহিক পরিশ্রম" },
    { start: 72.00, end: 77.13, text: "সত্যিই জীবন বদলাতে চাইলে নিজের কাছে প্রতিশ্রুতি দাও" },
    { start: 77.67, end: 81.45, text: "আমি বাধা এলে হাল ছাড়ব না, ভুল করলে শিখব" },
    { start: 81.90, end: 87.22, text: "পরিকল্পনা বদলাবো, কিন্তু উন্নতির চেষ্টা বন্ধ করব না" },
    { start: 87.63, end: 91.63, text: "কারণ লক্ষ্য পূরণের দায়িত্ব অন্য কারো নয়, তোমার নিজের" },
    { start: 92.15, end: 96.20, text: "যখন এই অঙ্গীকারকে কাজে পরিণত করতে শিখবে" },
    { start: 96.20, end: 100.00, text: "তখন স্বপ্ন নিয়ে মানুষকে বোঝানোর প্রয়োজন হবে না" },
    { start: 100.55, end: 102.70, text: "তোমার কাজই তোমার হয়ে কথা বলবে" },
    { start: 103.25, end: 109.65, text: "কীভাবে কাজের মাধ্যমে পরিচয় গড়বে, জানবে শেষ পর্বে" },
    { start: 110.13, end: 112.80, text: "এমন আরও ভিডিও পেতে পেজটি ফলো দিয়ে রাখো" },
  ],
});

/* ==================== PART 14 — GRAND FINALE (114.913s -> 3463f) ==================== */
buildEpisode({
  part: 14,
  durationSec: 114.913,
  beats: [
    { start: 0.00, end: 5.95, type: "p14_summit_question_hook", label: "পর্ব ১৪ • শেষ পর্ব", title: "কীভাবে এতদূর এলে?", sfx: "sparkle_cascade.wav" },
    { start: 5.95, end: 9.65, type: "p14_no_story_needed", label: "পর্ব ১৪ • শেষ পর্ব", title: "গল্প বলতে হবে না", sfx: null },
    { start: 9.65, end: 12.40, type: "p14_work_speaks_loud", label: "পর্ব ১৪ • শেষ পর্ব", title: "কাজই কথা বলবে!", sfx: "soft_chime.wav" },
    { start: 12.40, end: 16.75, type: "p14_not_hiding_in_fear", label: "পর্ব ১৪ • আসল অর্থ", title: "ভয়ে লুকানো নয়", sfx: "stamp.wav" },
    { start: 16.75, end: 23.28, type: "p14_protect_time_focus", label: "পর্ব ১৪ • আসল অর্থ", title: "সময় ও মনোযোগ রক্ষা", sfx: "click.wav" },
    { start: 23.28, end: 27.30, type: "p14_no_need_tell_all", label: "পর্ব ১৪ • স্পষ্টতা", title: "সবাইকে জানানো নয়", sfx: null },
    { start: 27.30, end: 31.64, type: "p14_clear_to_yourself", label: "পর্ব ১৪ • স্পষ্টতা", title: "নিজের কাছে পরিষ্কার", sfx: "soft_chime.wav" },
    { start: 31.64, end: 34.56, type: "p14_make_vows_today", label: "পর্ব ১৪ • ৬টি প্রতিজ্ঞা", title: "আজই প্রতিজ্ঞা করো", sfx: "pluck_hint.wav" },
    { start: 34.56, end: 38.70, type: "p14_vow_write_less_talk", label: "পর্ব ১৪ • ৬টি প্রতিজ্ঞা", title: "লেখা ও ঘোষণা কমানো", sfx: "click.wav" },
    { start: 38.70, end: 42.65, type: "p14_vow_learn_and_skill", label: "পর্ব ১৪ • ৬টি প্রতিজ্ঞা", title: "প্রতিদিন শেখা ও দক্ষতা", sfx: "keys.wav" },
    { start: 42.65, end: 47.92, type: "p14_vow_fix_and_mentor", label: "পর্ব ১৪ • ৬টি প্রতিজ্ঞা", title: "ভুল শোধরানো ও সাহায্য", sfx: "soft_chime.wav" },
    { start: 47.92, end: 50.76, type: "p14_work_no_praise", label: "পর্ব ১৪ • অবিচল পথচলা", title: "প্রশংসা ছাড়াই কাজ", sfx: null },
    { start: 50.76, end: 57.03, type: "p14_verify_and_advance", label: "পর্ব ১৪ • অবিচল পথচলা", title: "বাস্তবতায় এগিয়ে যাওয়া", sfx: "sparkle_cascade.wav" },
    { start: 57.03, end: 62.29, type: "p14_silence_not_idleness", label: "পর্ব ১৪ • বড় সতর্কতা", title: "কাজ বন্ধ কোরো না!", sfx: "stamp.wav" },
    { start: 62.29, end: 66.96, type: "p14_execute_your_dream", label: "পর্ব ১৪ • বড় সতর্কতা", title: "বাস্তবায়নের দায়িত্ব নাও", sfx: null },
    { start: 66.96, end: 74.08, type: "p14_missing_resources_ok", label: "পর্ব ১৪ • শূন্য থেকে শুরু", title: "টাকা বা সুযোগ নেই?", sfx: "tension_hit.wav" },
    { start: 74.08, end: 79.08, type: "p14_start_learning_now", label: "পর্ব ১৪ • শূন্য থেকে শুরু", title: "আজই শেখা ও সময়ের ব্যবহার", sfx: "click.wav" },
    { start: 79.08, end: 82.63, type: "p14_small_steps_future", label: "পর্ব ১৪ • শূন্য থেকে শুরু", title: "ছোট পদক্ষেপে ভবিষ্যৎ", sfx: "sparkle_cascade.wav" },
    { start: 82.63, end: 88.60, type: "p14_grand_oath_1", label: "পর্ব ১৪ • চূড়ান্ত অঙ্গীকার", title: "কথা নয়, কাজ করব", sfx: "pluck_hint.wav" },
    { start: 88.60, end: 92.51, type: "p14_grand_oath_2", label: "পর্ব ১৪ • চূড়ান্ত অঙ্গীকার", title: "ভবিষ্যৎ গড়ার কাজ", sfx: null },
    { start: 92.51, end: 96.56, type: "p14_grand_oath_3", label: "পর্ব ১৪ • চূড়ান্ত অঙ্গীকার", title: "নীরবে নিজেকে গড়ব", sfx: "soft_chime.wav" },
    { start: 96.56, end: 100.67, type: "p14_learn_fail_retry", label: "পর্ব ১৪ • চূড়ান্ত অঙ্গীকার", title: "শিখব, ভুল করব, লড়ব", sfx: "click.wav" },
    { start: 100.67, end: 104.46, type: "p14_achievement_speaks", label: "পর্ব ১৪ • গ্র্যান্ড ফিনালে", title: "অর্জনই কথা বলবে!", sfx: "sparkle_cascade.wav" },
    { start: 104.46, end: 111.81, type: "p14_final_crown_proof", label: "পর্ব ১৪ • গ্র্যান্ড ফিনালে", title: "জীবনই সাফল্যের প্রমাণ!", sfx: "riser.wav" },
    { start: 111.81, end: 115.42, type: "p14_follow_outro", label: "Kotha-কথা • সমাপ্তি", title: "যুক্ত থাকুন প্রতিদিন", sfx: "click.wav" },
  ],
  phrases: [
    { start: 0.00, end: 3.95, text: "একদিন এমন একটা সময় আসুক, মানুষ তোমাকে প্রশ্ন করবে" },
    { start: 4.38, end: 5.70, text: "তুমি কীভাবে এতদূর এলে?" },
    { start: 6.20, end: 9.43, text: "তখন তোমাকে স্বপ্নের গল্প বলে বেড়াতে হবে না" },
    { start: 9.88, end: 12.13, text: "তোমার কাজই তোমার হয়ে কথা বলবে" },
    { start: 12.68, end: 16.52, text: "মনে রেখো, লক্ষ্য গোপন রাখা ভয়ে লুকিয়ে থাকা নয়" },
    { start: 16.98, end: 23.00, text: "এর অর্থ সময়, মনোযোগ ও পরিশ্রমকে অপ্রয়োজনীয় আলোচনা থেকে দূরে রাখা" },
    { start: 23.57, end: 27.10, text: "তুমি কী করতে চাও, সবাইকে জানানো বাধ্যতামূলক নয়" },
    { start: 27.50, end: 31.38, text: "কিন্তু তুমি কী করছ, তা নিজের কাছে পরিষ্কার থাকা জরুরি" },
    { start: 31.90, end: 34.33, text: "আজ থেকেই নিজের কাছে কয়েকটি প্রতিজ্ঞা করো" },
    { start: 34.80, end: 38.50, text: "নিজের লক্ষ্য লিখে রাখবে, অপ্রয়োজনীয় ঘোষণা কমাবে" },
    { start: 38.90, end: 42.48, text: "প্রতিদিন নতুন কিছু শিখবে, নিজের দক্ষতা বাড়াবে" },
    { start: 42.83, end: 47.70, text: "ভুল সংশোধন করবে আর সঠিক মানুষের সাহায্য নেবে" },
    { start: 48.15, end: 50.58, text: "কেউ প্রশংসা না করলেও কাজ চালিয়ে যাবে" },
    { start: 50.95, end: 56.77, text: "কেউ বিশ্বাস না করলেও বাস্তবতার আলোকে এগিয়ে যাবে" },
    { start: 57.30, end: 62.08, text: "কখনো ভুলে যেও না—নীরবতার নামে কাজ বন্ধ কোরো না" },
    { start: 62.50, end: 66.70, text: "শুধু স্বপ্ন দেখলে হবে না, বাস্তবায়নের দায়িত্বও নিতে হবে" },
    { start: 67.22, end: 73.83, text: "আজ হয়তো পর্যাপ্ত টাকা, পরিচিতি বা প্রয়োজনীয় সুযোগ নেই" },
    { start: 74.33, end: 78.88, text: "কিন্তু আজ থেকেই শেখা শুরু ও সময়কে কাজে লাগাতে পারো" },
    { start: 79.28, end: 82.38, text: "ছোট ছোট পদক্ষেপে নিজের ভবিষ্যৎ তৈরি করতে পারো" },
    { start: 82.88, end: 88.40, text: "আজ প্রতিজ্ঞা করো—আমি শুধু ভবিষ্যৎ নিয়ে কথা বলব না" },
    { start: 88.80, end: 92.30, text: "আমি প্রতিদিন আমার ভবিষ্যৎ তৈরির জন্য কাজ করব" },
    { start: 92.72, end: 96.35, text: "আমি নীরবে এগিয়ে যাব, নীরবে নিজেকে তৈরি করব" },
    { start: 96.78, end: 100.47, text: "প্রয়োজন হলে শিখব, ভুল করব, আবার চেষ্টা করব" },
    { start: 100.88, end: 104.22, text: "আর একদিন আমার অর্জনই আমার হয়ে কথা বলবে" },
    { start: 104.70, end: 108.50, text: "মনে রেখো—লক্ষ্য নীরব রাখো, কাজ চালিয়ে যাও" },
    { start: 108.90, end: 111.45, text: "জীবনকে তোমার সাফল্যের প্রমাণ হতে দাও" },
    { start: 112.17, end: 114.78, text: "এমন আরও ভিডিও পেতে পেজটি ফলো দিয়ে রাখো" },
  ],
});
