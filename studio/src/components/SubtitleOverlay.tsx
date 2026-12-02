import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import microSubtitles from "../micro_subtitles.json";

interface WordTiming {
  text: string;
  start: number;
  end: number;
}

interface SubtitleSegment {
  id: number;
  start: number;
  end: number;
  text: string;
  words: WordTiming[];
}

const KEY_HIGHLIGHTS = [
  "SSD",
  "HDD",
  "SATA",
  "সাটা",
  "NVMe",
  "এনভিএমই",
  "M.2",
  "এম-ডট-টু",
  "IBM",
  "স্টোরেজ",
  "পেনড্রাইভ",
  "NAND",
  "ন্যান্ড",
  "ম্যাগনেটিজম",
  "চুম্বকত্ব",
  "স্থায়িত্ব",
  "বুট",
  "মেগাবাইট",
  "টেরাবাইট",
  "২৫৬",
  "৫১২",
  "দ্রুত",
  "স্পিড",
];

function isKeyWord(w: string): boolean {
  const clean = w.replace(/[।,!?,—"'():]/g, "");
  return KEY_HIGHLIGHTS.some((k) => clean.includes(k) || (k.includes(clean) && clean.length > 2));
}

export const SubtitleOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const subs = microSubtitles as SubtitleSegment[];
  const active = subs.find((s) => t >= s.start && t <= s.end + 0.06);
  if (!active) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 32,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 200,
        padding: "0 180px",
      }}
    >
      <div
        style={{
          backgroundColor: "#111317",
          borderLeft: "4px solid #E63B2E",
          borderRadius: 2,
          padding: "9px 24px",
          boxShadow: "0 12px 28px rgba(0,0,0,0.48)",
          maxWidth: 1240,
          textAlign: "center",
          lineHeight: 1.32,
        }}
      >
        {active.words.map((w, idx) => {
          const spoken = t >= w.start - 0.05;
          const isCurrent = t >= w.start - 0.05 && t <= w.end + 0.08;
          const highlight = isKeyWord(w.text);
          return (
            <span
              key={idx}
              style={{
                fontFamily: "'Hind Siliguri', 'Noto Sans Bengali', sans-serif",
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: "0px",
                color: highlight ? "#FACC15" : isCurrent ? "#ffffff" : "#EAE5D9",
                opacity: spoken ? 1 : 0.7,
                marginRight: idx < active.words.length - 1 ? 10 : 0,
                display: "inline-block",
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
