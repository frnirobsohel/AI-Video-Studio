# 🎬 AI Video Studio — Autonomous End-to-End Video Production Suite

A **universal, self-improving AI Video Studio** compatible with **Antigravity, Claude Code, Codex CLI, Gemini CLI, and Cursor**.

Point any AI agent at `https://github.com/frnirobsohel/AI-Video-Studio` **once**, drop your topic or reference videos inside [`reference/`](./reference/), and go smoothly from idea -> researched script + voice-ready ElevenLabs block -> acoustic-locked Remotion motion video -> live browser preview -> speaker-safe 60fps MP4 + real thumbnail + YouTube/Facebook SEO package.

---

## ✨ Key Capabilities

- **Multi-Category Built-In Mastery:** Dedicated playbooks for **Documentary**, **Tech Explainer**, **Tutorial / How-To**, **Vlog / Blog**, and **Entertainment**.
- **One Clean Studio Architecture (Zero Messy Duplicate Folders):** Uses a single [`studio/`](./studio/) Remotion engine plus an automated archive workflow (`archive_project.cjs`) so every completed video's deliverables stay cleanly organized inside `output/` and `archive/`.
- **Print-Editorial & Cinema Craft:** Point-locked `#EAE5D9` Cream / `#14171C` Charcoal stages, concept-locked headings, progressive animated SVG comparison tables, interactive newsprint clippings, `1.0x` B-roll discipline, and `8kHz PCM RMS` speech-synced Bengali/English subtitles.
- **Speaker-Safe Clean Audio:** Automatic `85Hz` highpass mastering, `CLEAN_VOICE_FIRST` restrained tactile foley (`paper_tear`, `shutter`, `click`, `stamp`), zero muddy bass drones, and zero repetitive `whoosh`/`pop` spam.
- **Self-Improving Harness AI Engine:** Watches tutorials and reference videos in `reference/`, runs online & GitHub research, learns directly from your corrections, and commits upgrades back into `skills/`.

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
