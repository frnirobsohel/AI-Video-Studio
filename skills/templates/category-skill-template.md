---
name: <category>
description: <এক লাইনে: এই ধরনের ভিডিও কী, কার জন্য>
version: 0.1.0
updated: <YYYY-MM-DD>
inherits: skills/shared/{retention,captions,voice-music,thumbnail,title,description-tags}.md
---

# <Category> — মূল Skill

## পরিচিতি
- ফরম্যাট: <16:9 / 9:16>, দৈর্ঘ্য: <মিনিট/সেকেন্ড>, ভাষা: <বাংলা/ইংরেজি>
- দর্শক: <কে দেখে, কেন দেখে>

## কাঠামো (টাইমিং টেবিল)
| অংশ | সময় | কী হয় |
|---|---|---|
| Hook | 0–3s | |
| | | |
| Payoff + CTA | শেষ 15s | |

## প্রোগ্রাম নির্বাচন
| কাজ | প্রথম পছন্দ | বিকল্প | কেন |
|---|---|---|---|
| ভিজ্যুয়াল | Remotion | Google Flow (Veo) | |
| ভয়েস | নিজের রেকর্ড | ElevenLabs | |
| মিউজিক/এডিট | Pixabay / FFmpeg | | |

## এই ক্যাটাগরির বিশেষ নিয়ম (shared থেকে ব্যতিক্রম)
-

## এড়িয়ে চলা
-

## Gates
স্ক্রিপ্ট sign-off → audio integrity → preview → owner বললে render। Push অনুমতি ছাড়া নয়।

## References
- `references/<video-slug>.md` — <কী শেখা>

## ভাইরাল-অ্যালগরিদম আপডেট (2027-01-02)
- রেফারেন্স: শুধু viral outlier (3x+ median); প্রমাণ `references/viral-examples.md`-এ সূত্র+তারিখসহ।
- তিন প্রশ্নে যাচাই: থামবে? শেষ করবে? পাঠাবে/সেভ করবে? নিয়ম: `skills/shared/algorithm-playbook.md`।
- Title+thumbnail জুটি CTR test; hook 0–3s; hashtag FB/IG 3–5, YT ≤3, Shorts 2–3, TikTok 2–4; engagement bait নিষেধ।
