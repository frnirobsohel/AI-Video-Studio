# Voice & Music — Shared Rules (সব ক্যাটাগরি)

## প্রোগ্রাম নির্বাচন
| কাজ | প্রথম পছন্দ | বিকল্প |
|---|---|---|
| ভয়েসওভার | নিজের রেকর্ড (সবচেয়ে বিশ্বাসযোগ্য) | ElevenLabs → ফ্রি TTS |
| ব্যাকগ্রাউন্ড মিউজিক | Pixabay Music / YouTube Audio Library | নিজের বানানো loop |
| SFX/foley | Pixabay / studio-র `public/sfx` | নিজে রেকর্ড |
| পরিষ্কার/মাস্টারিং | FFmpeg loudnorm | — |

- কারো কণ্ঠ clone নয় (অনুমতি ছাড়া); AI ভয়েস ব্যবহার করলে ডিসক্রিপশনে disclosure দাও যেখানে প্ল্যাটফর্ম চায়।

## অডিও মান (audio integrity gate)
- **Loudnorm:** integrated −14 LUFS (±1), true peak ≤ −1 dBTP। কমান্ড: `ffmpeg -i in.wav -af loudnorm=I=-14:TP=-1:LRA=11 out.wav`
- High-pass 85Hz (rumble কাটতে); voice সবার উপরে — music voice-এর নিচে −18 থেকে −24 dB, ducking সহ।
- **Audio integrity:** স্ক্রিপ্টের প্রতিটা লাইন অডিওতে আছে কিনা মিলিয়ে দেখো (কাটা/বাদ/দ্বিগুণ লাইন = fail)। মিল না হলে render নয়।
- নীরবতা: বাক্যের মাঝে ≤0.4s; শুরুতে 0.5s-এর বেশি silence নিষেধ (hook silence ban, retention.md)।
- BGM loop seamless (crossfade), শেষে +0.5s tail, হঠাৎ কাটা নয়।

## Copyright
- কপিরাইটেড গান/মিউজিক নয় — "credit দিলেই চলবে" ভুল ধারণা। শুধু royalty-free/CC0/লাইসেন্সপ্রাপ্ত।
- প্রতিটা track-এর source + license নোট metadata ফাইলে রাখো।
- অন্যের ভিডিওর অডিও তুলে ব্যবহার নয়; রেফারেন্স থেকে শুধু স্টাইল শেখো।

## নিজের আউটপুট নিজে যাচাই (adopted)
প্রতিটা FFmpeg/রেন্ডার ধাপের পর আউটপুট মাপো: duration, loudness (-14 LUFS লক্ষ্য), ক্যাপশন-ঘড়ি বনাম স্ক্রিপ্ট মিল। মিল না হলে রিপোর্ট করো, চুপচাপ এগোবে না। অপরিচিত মিডিয়া ফাইল স্যান্ডবক্সে প্রসেস করো।
