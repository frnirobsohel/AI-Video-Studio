import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import defaultSubtitles from "../micro_subtitles.json";

export interface WordTiming {
  text: string;
  start: number;
  end: number;
}

export interface SubtitleSegment {
  id: number;
  start: number;
  end: number;
  text: string;
  words: WordTiming[];
}

const KEY_HIGHLIGHTS = [
  "পরিকল্পনা",
  "স্বপ্ন",
  "স্বপ্নের",
  "স্বপ্নকে",
  "ব্যবসা",
  "স্বাধীন",
  "দক্ষতা",
  "পরিবর্তন",
  "বাস্তবায়নের",
  "সময়",
  "দায়িত্ব",
  "প্রতিদিন",
  "নীরবে",
  "নীরবতা",
  "নীরব",
  "শৃঙ্খলা",
  "শৃঙ্খলার",
  "প্রশংসা",
  "হাততালি",
  "মেন্টর",
  "নবজাতক",
  "সুরক্ষা",
  "ঝড়ের",
  "ভিত্তি",
  "ভিত্তিতে",
  "সহযোগিতা",
  "ডায়েরিতে",
  "লক্ষ্য",
  "লক্ষ্যের",
  "লিখে",
  "অভ্যাস",
  "ডেভেলপার",
  "পর্যালোচনা",
  "সেলফ-টক",
  "ইতিবাচক",
  "বিশ্বাস",
  "বিশ্বাসের",
  "আত্মবিশ্বাস",
  "সিদ্ধান্ত",
  "মনোযোগ",
  "পরবর্তী",
  "ফলো",
  "অগ্রগতি",
  "উন্নতি",
  "বীজের",
  "শিকড়",
  "স্বীকৃতির",
  "সমালোচনা",
  "অভিজ্ঞতা",
  "প্রস্তুতি",
  "প্রস্তুতির",
  "চ্যাম্পিয়ন",
  "অনুশীলনের",
  "সময়সূচি",
  "অঙ্গীকার",
  "আন্তরিকতা",
  "প্রার্থনায়",
  "প্রতিশ্রুতি",
  "প্রতিজ্ঞা",
  "অর্জনই",
  "সাফল্যের",
  "প্রমাণ",
  "শেষ",
];

function isKeyWord(w: string): boolean {
  const clean = w.replace(/[।,!?,—"'():]/g, "");
  return KEY_HIGHLIGHTS.some((k) => clean.includes(k) || (k.includes(clean) && clean.length > 2));
}

function splitBalancedLines(words: WordTiming[]): WordTiming[][] {
  if (words.length <= 2) return [words];
  const fullText = words.map((w) => w.text).join(" ");
  // Single clean line when it fits comfortably inside safe width (maxWidth: 936 @ 39-42px)
  if (fullText.length <= 40) return [words];

  const charLen = (list: WordTiming[]) =>
    list.map((w) => w.text).join(" ").replace(/[\u09BC\u09BE-\u09CC\u09D7\u09CD\u200C\u200D]/g, "").length;
  const total = charLen(words);
  const target = total / 2;

  let bestIdx = Math.floor(words.length / 2);
  let bestScore = Infinity;

  // Never leave a single-word orphan on either line
  for (let i = 2; i <= words.length - 2; i++) {
    const leftLen = charLen(words.slice(0, i));
    const rightLen = charLen(words.slice(i));
    let score = Math.abs(leftLen - rightLen);
    // Prefer natural pause punctuation (comma / em-dash) near the middle
    const prev = words[i - 1].text;
    if (/[,—–;:]$/.test(prev) && Math.abs(leftLen - target) <= total * 0.22) {
      score -= 10;
    }
    if (score < bestScore) {
      bestScore = score;
      bestIdx = i;
    }
  }

  return [words.slice(0, bestIdx), words.slice(bestIdx)];
}

export const SubtitleOverlay: React.FC<{ subtitles?: SubtitleSegment[] }> = ({ subtitles }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const subs = (subtitles || (defaultSubtitles as SubtitleSegment[])) as SubtitleSegment[];
  const active = subs.find((s) => t >= s.start && t <= s.end + 0.06);
  if (!active) return null;

  const lines = splitBalancedLines(active.words);
  const longestLen = Math.max(...lines.map((ln) => ln.map((w) => w.text).join(" ").length));
  const fontSize = lines.length === 1 ? (longestLen > 34 ? 38 : 42) : longestLen > 30 ? 39 : 41;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 242,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 200,
        padding: "0 64px",
      }}
    >
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          width: "fit-content",
          maxWidth: 944,
          backgroundColor: "rgba(13, 17, 26, 0.94)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          borderRadius: 16,
          padding: "13px 30px 13px 34px",
          boxShadow: "0 16px 34px rgba(0,0,0,0.68)",
          backdropFilter: "blur(8px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
          lineHeight: 1.35,
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 5,
            backgroundColor: "#E63B2E",
          }}
        />
        {lines.map((lineWords, lineIdx) => (
          <div
            key={lineIdx}
            style={{
              display: "flex",
              flexWrap: "nowrap",
              justifyContent: "center",
              alignItems: "baseline",
              columnGap: 13,
              whiteSpace: "nowrap",
            }}
          >
            {lineWords.map((w, idx) => {
              const spoken = t >= w.start - 0.05;
              const isCurrent = t >= w.start - 0.05 && t <= w.end + 0.08;
              const highlight = isKeyWord(w.text);
              return (
                <span
                  key={idx}
                  style={{
                    fontFamily: "'Hind Siliguri', 'Noto Sans Bengali', sans-serif",
                    fontSize,
                    fontWeight: 700,
                    letterSpacing: "0px",
                    color: highlight
                      ? "#FACC15"
                      : isCurrent
                      ? "#FFFFFF"
                      : spoken
                      ? "#F1F5F9"
                      : "#CBD5E1",
                    opacity: spoken ? 1 : 0.88,
                    transform: isCurrent ? "scale(1.02)" : "scale(1)",
                    textShadow: isCurrent
                      ? highlight
                        ? "0 0 8px rgba(250,204,21,0.32)"
                        : "0 1px 4px rgba(0,0,0,0.55)"
                      : "none",
                    display: "inline-block",
                    transformOrigin: "center bottom",
                  }}
                >
                  {w.text}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
