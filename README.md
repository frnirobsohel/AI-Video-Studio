# 🎬 AI Video Studio — Autonomous End-to-End Video Production Suite

A **universal, self-improving AI Video Studio** compatible with **Antigravity, Claude Code, Codex CLI, Gemini CLI, and Cursor**.

Point any AI agent at `https://github.com/frnirobsohel/AI-Video-Studio` **once**, drop your topic or reference videos inside [`reference/`](./reference/), and go smoothly from idea -> researched script + voice-ready ElevenLabs block -> acoustic-locked Remotion motion video -> live browser preview -> speaker-safe 60fps MP4 + real thumbnail + YouTube/Facebook SEO package.

---

## ✨ Key Capabilities

- **Multi-Category & Voice-to-Video Auto-Router (8 Genres):** Dedicated playbooks for **2D Cartoon Character Series**, **2D Flat Explainer**, **3D (`@remotion/three`)**, **Documentary**, **Tech Explainer**, **Tutorial / How-To**, **Vlog / Blog**, **Entertainment**, and **Shorts & Reels (`9:16`)**.
- **One Clean Studio Architecture (Zero Messy Duplicate Folders):** Uses a single [`studio/`](./studio/) Remotion engine (`Character2DRig`, `SeriesEpisodePlayer`, `PureIcons2D`, `ScenePrimitives`, `ThumbnailV3`) plus automated archiving (`archive_project.cjs`).
- **Orphan-Free Balanced Bangla Subtitles (`SubtitleOverlay.tsx`):** Zero-straddle `8kHz PCM RMS` timing, straight clipped accent bar, deterministic `splitBalancedLines()` (`0` single-word orphans), crisp conjunct-safe active highlight, and mobile-safe Reels/Shorts zones.
- **Speaker-Safe Broadcast Mastering & Seamless Long BGM:** `highpass=f=85`, `loudnorm -14.2 LUFS`, `<85Hz <= -32.8 dB`, `218s` seamlessly crossfaded looping BGM (`+0.50s` outro tail), and `CLEAN_VOICE_FIRST` tactile foley.
- **Blind 10/10 QA Loop + Strict Preview-First Lock:** Independent frame-by-frame Start/Mid/End QA critic, anti-theft watermark support, `100%` standalone episodes, and **hard NO-MP4-render lock** until explicit `"render koro"` approval.
- **Real Data-Backed Launch Checklist (Lessons #1–#38):** YouTube Bangla/Education defaults, series playlist architecture, Meta DraftJS synthetic-paste reliability, and `45–75s` story/metaphor Reel hook guidance.

---

## 📂 Repository Layout

```text
AI-Video-Studio/
├── AGENTS.md                  # Universal entry rules for any AI agent
├── CLAUDE.md                  # Claude Code entry instruction pointer
├── SKILL.md                   # Master 8-stage autonomous studio pipeline
├── .agents/skills/            # Open Agent Skills auto-discovery mirror
├── skills/
│   ├── categories/            # documentary, tech-explainer, tutorial-howto, vlog-blog, entertainment
│   ├── scriptwriter/          # 4 Voice Personas, hook bank, ElevenLabs formatting & SEO blueprint
│   ├── video-producer/        # Remotion craft guide, visual rules, FFmpeg cookbook, lessons learned
│   └── self-improver/         # Tutorial/reference digestion & autonomous GitHub skill updates
├── studio/                    # ONE reusable Remotion + FFmpeg engine (src, public/fonts, public/sfx, scripts)
├── reference/                 # Drop reference videos, tutorials, screenshots, or style docs here
├── active_project/            # Current video's script, clean voiceover text & working briefs
├── output/
│   ├── videos/                # Final rendered 1080p @ 30/60fps MP4s
│   ├── thumbnails/            # Final 1280x720 .png & <2MB .jpg thumbnails
│   └── metadata/              # YouTube + Facebook Titles, Descriptions, Tags & Chapters
└── archive/projects/          # Cleanly archived storyboards, scripts & scenes per finished project
```

---

## 🚀 Quick Usage (ব্যবহারের সহজ নিয়ম)

1. **ক্লোন / ওপেন করুন:** এই রিপোজিটরি ক্লোন করুন এবং একবার `cd studio && npm install` দিন।
2. **রেফারেন্স দিন (ঐচ্ছিক):** কোনো রেফারেন্স ভিডিও বা টিউটোরিয়াল থেকে স্টাইল/স্কিল শিখাতে চাইলে [`reference/`](./reference/) ফোল্ডারে রাখুন (বা লিংক দিন)।
3. **টপিক বলুন:** AI-কে শুধু বলুন কী ধরনের ভিডিও বানাতে চান (যেমন: *"HDD vs SSD টেক এক্সপ্লেইনার বানাও"* বা *"GTA 6 টপ সিক্রেট এন্টারটেইনমেন্ট ভিডিও বানাও"*)।
4. **স্ক্রিপ্ট ও ভয়েস:** AI আপনাকে রিসার্চ করা স্ক্রিপ্ট, ৩–৪টি টাইটেল এবং ElevenLabs-এ এক ক্লিকে কপি-পেস্ট করার মতো ক্লিন ভয়েসওভার স্ক্রিপ্ট দেবে। ভয়েস আপলোড করলে আগে অডিও মিলিয়ে চেক করে তবেই ভিডিও বানাবে।
5. **প্রিভিউ তারপর রেন্ডার:** রেন্ডারের আগে ব্রাউজারে লাইভ প্রিভিউ (`http://localhost:3110/MainVideo`) দেখাবে। আপনি **`"render koro"`** বললে ফাইনাল 60fps MP4, `.png`/`.jpg` থাম্বনেইল এবং YouTube + Facebook মেটাডাটা `output/` ফোল্ডারে সেভ হবে।

## 🗂️ Category Skill Folders + Any-AI (2027-01-02)
20 categories under `skills/categories/<category>/`, each with video/script/thumbnail/title/description skills, references and examples. Shared rules in `skills/shared/`, templates in `skills/templates/`, reference-video learning agent in `skills/video-skill-agent/`.
Works with **any AI** — Claude, Codex, Gemini, Antigravity, Cursor, Muse, Grok, Aider, Muse. Just give the repo link and say: read `AGENTS.md` + `SKILL.md`, then only the relevant category skill (low token, better video). See [docs/ANY-AI-QUICKSTART.md](docs/ANY-AI-QUICKSTART.md) and [docs/REORGANIZE-2027-01-02.md](docs/REORGANIZE-2027-01-02.md).
