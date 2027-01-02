# Algorithm Playbook — Shared (সব ক্যাটাগরি)

> মূলনীতি: normal ভিডিও নয়, **viral outlier** দেখে শেখো; অ্যালগরিদমের মতো ভাবো — মানুষ থামবে? শেষ করবে? পাঠাবে/সেভ করবে?
> কোনো প্ল্যাটফর্মই signal-এর exact weight প্রকাশ করেনি। "share = 5x like", "70% 3-second cutoff" জাতীয় সংখ্যা **অপ্রমাণিত** — ব্যবহার নিষেধ।

## প্ল্যাটফর্ম সিগন্যাল → সিদ্ধান্ত
| প্ল্যাটফর্ম | Confirmed signal | Hook/Script | Title/Thumbnail | Description |
|---|---|---|---|---|
| Facebook Reels | watch duration, completion, skip, like, hide, WhatsApp/Messenger share prediction (Meta system card, 2026) | 0–1s বিষয়+মোশন, 1–3s প্রতিশ্রুতি, শেষে loop/payoff; greeting/logo শুরু নিষেধ | ক্যাপশনের প্রথম লাইনই টাইটেল; clickbait/engagement-bait = distribution কমে | keyword বাক্য + 3–5 hashtag; link ক্যাপশনে নয় |
| YouTube long | CTR + watch time + satisfaction survey (4–5★ = valued watchtime); CTR সাধারণত 2–10% | প্রথম 30s: problem+stakes+proof; chapter ধরে payoff | এক প্রতিশ্রুতি; high CTR + low AVD = clickbait signal | প্রথম 2–3 লাইনে keyword+প্রতিশ্রুতি; chapters 00:00 থেকে, ≥3টি, ≥10s; hashtag ≤3 কার্যকর, >60 হলে সব ignore; tags-এর ভূমিকা minimal |
| YouTube Shorts | relative watch time, completion/loop | শেষ ফ্রেম শুরুর সঙ্গে loop; অপ্রয়োজনীয় দৈর্ঘ্য নয় | ≤40 অক্ষর + 1–2 hashtag | 2–3 hashtag |
| Instagram Reels | top-3: watch time, likes/reach, sends/reach (Mosseri, Jan 2025); sends non-follower reach-এ সামান্য বেশি | "বন্ধুকে পাঠানোর মতো" useful/relatable পয়েন্ট রাখো | ক্যাপশন প্রথম অংশে searchable keyword বাক্য | hashtag সর্বোচ্চ 5 (Dec 2025 cap), 3–5 targeted; #viral/#fyp নয় |
| TikTok | finish vs skip, watch time, like/share/comment/follow prediction; follower count direct factor নয় | skip কমানোই প্রথম কাজ; intro পরে | caption/on-screen text/spoken — তিন জায়গায় একই topic phrase | 2–4 specific hashtag (creator practice, official সংখ্যা নেই); hidden keyword spam নিষেধ |

সূত্র: Meta Reels system card summary (2026), YouTube Help (CTR/description/chapters), Instagram ranking explained (2023) + Mosseri Jan 2025, TikTok Newsroom (2020) + Creator Academy। বিস্তারিত ও তারিখ: `skills/video-skill-agent/AGENT.md` §ভাইরাল।

## Hook সূত্র (practical synthesis, platform formula নয়)
| সময় | কাজ |
|---|---|
| 0–1s | visual subject + motion/change |
| 1–3s | clear promise/conflict/result |
| 3–10s | proof বা প্রথম useful point; শুধু "শেষ পর্যন্ত দেখুন" নয় |

## Share / Save / Comment ট্রিগার (ethical)
- **Share/send:** পরিবার/বন্ধুকে পাঠানোর কারণ — identity (এলাকা, দল, বিশ্বাস), সতর্কতা, "তুমি এটা জানতে?"
- **Save:** checklist, step, prompt, exam/business tactic — পরে কাজে লাগবে এমন জিনিস স্ক্রিনে দেখাও
- **Comment:** সত্যিকারের প্রশ্ন যার উত্তর মতভেদ তৈরি করে ("আপনি হলে কী করতেন?") — "comment করুন/share করুন" generic CTA ও engagement bait নিষেধ (Facebook distribution কমায়)
- **Originality:** অন্যের ক্লিপ repost/stitch/watermark = FB/IG recommendation ও monetization ঝুঁকি; material commentary/transformation লাগবে

## Viral outlier মাপ (creator method, official threshold নয়)
`outlier = views ÷ median(শেষ 10–30 একই format upload)` — 3x+ study, 5x+ replicate candidate, 10x+ পুরো structure বিশ্লেষণ। সঙ্গে দেখো: বয়স, velocity (24/48h), like/share/save/comment per 1,000 views, fame/season-ই কারণ কিনা, ছোট account-এও একই format চলেছে কিনা।
