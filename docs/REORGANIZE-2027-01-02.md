# Reorganization — 2027-01-02

ক্যাটাগরি skill-গুলোকে flat ফাইল থেকে ফোল্ডার-ভিত্তিক, পুনঃব্যবহারযোগ্য কাঠামোতে সাজানো হয়েছে, যাতে যেকোনো AI কম টোকেনে একটা ক্যাটাগরির পুরো নিয়ম (ভিডিও + স্ক্রিপ্ট + থাম্বনেইল + টাইটেল + ডিসক্রিপশন) পায়, আর রেফারেন্স ভিডিও থেকে নতুন skill শেখা যায়।

## কী বদলাল
- **Shared rules আলাদা:** retention, captions, voice-music, thumbnail, title, description-tags — কমন নিয়ম এক জায়গায় (`skills/shared/`), সব ক্যাটাগরি inherit করে; ক্যাটাগরি ফাইলে শুধু ব্যতিক্রম।
- **প্রতি ক্যাটাগরিতে ৫ skill:** মূল `SKILL.md` + script / thumbnail / title / description skill, সঙ্গে `references/` (বিশ্লেষণ নোট) ও `examples/`।
- **Video Skill Agent:** Facebook/YouTube ভিডিও দেখে ক্যাটাগরি skill তৈরি/আপডেট করার agent নির্দেশনা (`skills/video-skill-agent/AGENT.md`)।
- **Templates:** নতুন ক্যাটাগরি/skill শুরুর জন্য ৫টি ছোট টেমপ্লেট (`skills/templates/`)।
- Root `README.md` / `AGENTS.md` / `SKILL.md` এই পরিবর্তনে rewrite করা হয়নি — বিদ্যমান কনটেন্ট অক্ষত রেখে merge করা হয়েছে/হবে।

## নতুন layout
```text
AI-Video-Studio/
├── AGENTS.md / CLAUDE.md / README.md / SKILL.md   # root নির্দেশনা (অপরিবর্তিত কাঠামো)
├── docs/
│   └── REORGANIZE-2027-01-02.md                   # এই ফাইল
├── skills/
│   ├── shared/                                    # কমন নিয়ম, সব ক্যাটাগরি inherit করে
│   │   ├── retention.md                           # hook silence ban, re-hook 60–90s, chapter cap
│   │   ├── captions.md                            # Hind Siliguri, karaoke, safe zone
│   │   ├── voice-music.md                         # প্রোগ্রাম, loudnorm −14 LUFS, copyright
│   │   ├── thumbnail.md                           # ফর্মুলা, 1280×720, shrink টেস্ট
│   │   ├── title.md                               # ফর্মুলা, 40–60 অক্ষর
│   │   └── description-tags.md                    # কাঠামো, chapter, hashtag/tag
│   ├── categories/
│   │   ├── <category>.md                          # পুরনো flat ফাইল (রাখা হয়েছে, নিচে দেখুন)
│   │   └── <category>/                            # নতুন canonical ফোল্ডার
│   │       ├── SKILL.md
│   │       ├── script-skill.md
│   │       ├── thumbnail-skill.md
│   │       ├── title-skill.md
│   │       ├── description-skill.md
│   │       ├── references/                        # রেফারেন্স ভিডিওর বিশ্লেষণ নোট
│   │       └── examples/                          # নমুনা স্ক্রিপ্ট/ব্রিফ
│   ├── video-skill-agent/
│   │   └── AGENT.md                               # ভিডিও → skill শেখার agent
│   ├── templates/                                 # ৫টি skill টেমপ্লেট
│   ├── scriptwriter/ · video-producer/ · self-improver/   # আগের মতোই
├── studio/                                        # Remotion engine (অপরিবর্তিত)
├── reference/ · active_project/ · output/ · archive/
```

## Migration note
- পুরনো flat ক্যাটাগরি ফাইল (`skills/categories/<category>.md`) **মুছে ফেলা হয়নি** — ইতিহাস ও বিদ্যমান লিংক যাতে না ভাঙে।
- **নতুন ফোল্ডারই canonical:** এখন থেকে সব আপডেট `skills/categories/<category>/`-এর ভেতরে হবে; flat ফাইলে নতুন নিয়ম যোগ নয়। দুটোতে দ্বন্দ্ব হলে ফোল্ডারেরটাই প্রযোজ্য।
- Flat ফাইল সরানো/redirect stub করা হবে শুধু owner-এর অনুমতিতে, সব লিংক যাচাইয়ের পর।

## কম টোকেনে ব্যবহার
1. AI-কে পুরো repo দিও না — শুধু দরকারি **১ ক্যাটাগরির ফোল্ডার** + `shared/`-এর প্রাসঙ্গিক ফাইল (যেমন শুধু title চাইলে `title-skill.md` + `shared/title.md`)।
2. Shared ফাইল প্রতিটা ≤600 শব্দ, ক্যাটাগরি skill ≤3000 শব্দ — নিয়ম ঘন, ব্যাখ্যা কম।
3. রেফারেন্স নোট আলাদা; skill-এ শুধু সিদ্ধান্ত/নিয়ম। দরকার না হলে `references/` লোড নয়।
4. একবারে এক ধাপ: স্ক্রিপ্ট → sign-off → প্রোডাকশন → preview → render।
5. Version নম্বর দেখে শুধু বদলানো ফাইল আবার পাঠাও।

## Gates (অপরিবর্তিত, কোনো skill এগুলো দুর্বল করবে না)
- **Script sign-off:** owner-এর অনুমোদন ছাড়া স্ক্রিপ্ট থেকে প্রোডাকশন নয়।
- **Audio integrity:** স্ক্রিপ্টের প্রতিটা লাইন অডিওতে মিলিয়ে যাচাই; মিল না হলে render নয়।
- **Preview before render:** আগে লাইভ preview, owner "render koro" বললেই final MP4।
- **No push without permission:** GitHub push/commit owner-এর স্পষ্ট অনুমতি ছাড়া নয়; আগে diff/সারসংক্ষেপ।
- Originality: রেফারেন্স থেকে স্টাইল শেখা, কনটেন্ট/কণ্ঠ/চেহারা কপি বা clone নয়; কপিরাইটেড মিউজিক নয়।
