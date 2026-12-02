import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

const CHAPTERS = [
  { startSec: 0, endSec: 26.5, tag: "OPENING", label: "১৯ নভেম্বর রিলিজ ও মূল প্রশ্ন", accent: "#F2A541" },
  { startSec: 26.5, endSec: 55.5, tag: "CH 01", label: "$3.79B বিশ্বরেকর্ড", accent: "#F2A541" },
  { startSec: 55.5, endSec: 94.67, tag: "CH 02", label: "কনসোল ক্র্যাশ ও হটফিক্স", accent: "#D7263D" },
  { startSec: 94.67, endSec: 150.67, tag: "CH 03", label: "২০৯ GB লিক ও ২০২৭ পিসি", accent: "#38bdf8" },
  { startSec: 150.67, endSec: 195.17, tag: "CH 04", label: "বাংলাদেশের বাজার ও রিজিয়ন", accent: "#10b981" },
  { startSec: 195.17, endSec: 211.05, tag: "FINALE", label: "কনসোল নাকি পিসি?", accent: "#F2A541" },
];

export const FilmOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const ch = CHAPTERS.find((c) => t >= c.startSec && t < c.endSec) || CHAPTERS[CHAPTERS.length - 1];
  const chLocal = Math.max(0, frame - Math.round(ch.startSec * fps));
  const totalProgress = Math.min(100, (frame / durationInFrames) * 100);
  const pillPop = spring({ frame: chLocal, fps, config: { damping: 14, stiffness: 130 } });

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 160 }}>
      {/* Top Timeline Scrubber Bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, backgroundColor: "rgba(237,230,214,0.1)" }}>
        <div style={{ height: "100%", width: `${totalProgress}%`, backgroundColor: ch.accent }} />
      </div>

      {/* Top Left Documentary Stamp */}
      <div
        style={{
          position: "absolute",
          top: 22,
          left: 40,
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "7px 16px",
          backgroundColor: "rgba(11,19,32,0.88)",
          border: "1px solid rgba(237,230,214,0.16)",
          borderRadius: 999,
        }}
      >
        <div style={{ width: 9, height: 9, borderRadius: 999, backgroundColor: ch.accent }} />
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 800, color: "#EDE6D6", letterSpacing: "1px" }}>
          GTA VI • DOCUMENTARY REPORT
        </span>
      </div>

      {/* Top Right Active Chapter Indicator */}
      <div
        style={{
          position: "absolute",
          top: 22,
          right: 40,
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "6px 16px",
          backgroundColor: "rgba(11,19,32,0.88)",
          border: `1px solid ${ch.accent}`,
          borderRadius: 999,
          opacity: interpolate(pillPop, [0, 1], [0.4, 1]),
        }}
      >
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, fontWeight: 800, color: "#0B1320", backgroundColor: ch.accent, padding: "2px 8px", borderRadius: 999 }}>
          {ch.tag}
        </span>
        <span style={{ fontFamily: "'Hind Siliguri', sans-serif", fontSize: 16, fontWeight: 700, color: "#EDE6D6" }}>
          {ch.label}
        </span>
      </div>
    </div>
  );
};
