---
name: comedy-meme-examples
version: 1.0.0
category: comedy-meme
---

# উদাহরণ: Remotion রিমেকের রূপরেখা

রেফারেন্স রিলের (`../references/README.md`) ৬১ সেকেন্ডের রিমেক — নতুন জোকে এই ছাঁচই ব্যবহার করো।
আউটপুট: 1080×1350 (4:5), 30fps; চাইলে 1080×1920 (9:16) সংস্করণও।

## সিন তালিকা

| সিন | সময় | মূল উপাদান |
|---|---|---|
| ১ বড়াই | ০–১৬s | 2.5D রাতের রাস্তা, স্ট্রিট লাইট গ্লো+cone, ঝোপের প্যারালাক্স, SVG যুবক (SRT লাইনে মুখ নড়ে), পেছনে হাঁটা চরিত্র ৮–১৪s, LIVE ব্যাজ+counter, karaoke ক্যাপশন |
| ২ টাইম কার্ড | ১৬–২০s | লাল SVG প্যাটার্ন, 3D "A FEW MOMENTS LATER" spring+wobble |
| ৩ ধস্তাধস্তি | ২০–৬১s | অন্ধকার+টর্চ ঝলক, shake ৩–৪×, pan, Trail, foreground পাতা, সিলুয়েট, particle; শেষ ৫s ঝোপে পতন, ক্যাপশন পাঞ্চ-ইন, freeze+loop |

## প্রজেক্ট কাঠামো

```
src/Root.tsx — Composition 1080x1350, 30fps, durationInFrames=61*30
src/Main.tsx — Sequence ৩ সিন + <Audio> + CaptionBar
src/scenes/Scene1Boast.tsx / Scene2TimeCard.tsx / Scene3Chaos.tsx
src/components/Character.tsx (pose, talking, tilt) / StreetLight.tsx / Bush.tsx / CaptionBar.tsx
src/lib/srt.ts — audio.srt পার্সার (frame = seconds*fps)
src/lib/shake.ts — noise2D handheld shake
public/audio.m4a, public/audio.srt
রেন্ডার: npx remotion render Main out/video.mp4 --codec=h264
```

## ছাঁচ হিসেবে ব্যবহার

নতুন জোকে শুধু বদলাও: সেটআপের বড়াই-লাইন, ক্যাপশন-ট্যাগ, পতনের ধরন, পরিবেশ। অপরিবর্তিত রাখো: অডিও-প্রথম টাইমিং, ৩ অংশ, ২–৩ সেকেন্ডে pattern interrupt, karaoke ক্যাপশন, loopable শেষ। নিয়ম `../SKILL.md`।
