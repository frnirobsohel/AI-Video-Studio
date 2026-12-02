import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

export type PrintTheme = "cream" | "charcoal";

export interface ChapterMeta {
  startSec: number;
  endSec: number;
  num: string;
  label: string;
}

const DEFAULT_CHAPTERS: ChapterMeta[] = [
  { startSec: 0, endSec: 30, num: "০১", label: "শুরু" },
  { startSec: 30, endSec: 9999, num: "০২", label: "মূল আলোচনা" },
];

export const PrintChrome: React.FC<{
  theme: PrintTheme;
  chapters?: ChapterMeta[];
  brandLabel?: string;
  beatIndex?: number;
  globalStartFrame?: number;
  totalDurationFrames?: number;
  totalBeats?: number;
  bgPhoto?: React.ReactNode;
  children: React.ReactNode;
}> = ({
  theme,
  chapters = DEFAULT_CHAPTERS,
  brandLabel = "PRINT-EDITORIAL DOC",
  beatIndex,
  globalStartFrame = 0,
  totalDurationFrames = 3600,
  totalBeats = 24,
  bgPhoto,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = globalStartFrame + frame;
  const t = globalFrame / fps;

  const isCream = theme === "cream";
  const bgStyle = isCream
    ? "radial-gradient(ellipse at 50% 44%, #EFEAE0 0%, #E5DEC9 65%, #D8CEB8 100%)"
    : "radial-gradient(ellipse at 50% 44%, #1A1D24 0%, #12151A 68%, #0B0D11 100%)";
  const gridColor = isCream ? "rgba(20,23,28,0.04)" : "rgba(234,229,217,0.032)";
  const cropColor = isCream ? "rgba(20,23,28,0.36)" : "rgba(234,229,217,0.30)";

  const ch = chapters.find((c) => t >= c.startSec && t < c.endSec) || chapters[chapters.length - 1];
  const progressPct = Math.min(100, (globalFrame / Math.max(1, totalDurationFrames)) * 100);

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: bgStyle, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(to right, ${gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${gridColor} 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
          pointerEvents: "none",
        }}
      />

      {bgPhoto && <div style={{ position: "absolute", inset: 0 }}>{bgPhoto}</div>}

      <div style={{ position: "absolute", inset: 0 }}>{children}</div>

      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, backgroundColor: "rgba(230,59,46,0.16)", zIndex: 150 }}>
        <div style={{ height: "100%", width: `${progressPct}%`, backgroundColor: "#E63B2E" }} />
      </div>

      <div
        style={{
          position: "absolute",
          top: 26,
          left: 44,
          display: "inline-flex",
          alignItems: "stretch",
          backgroundColor: isCream ? "#14171C" : "#EAE5D9",
          borderRadius: 2,
          boxShadow: "0 8px 20px rgba(0,0,0,0.22)",
          zIndex: 150,
          overflow: "hidden",
        }}
      >
        <span
          style={{
            fontFamily: "'Hind Siliguri', 'JetBrains Mono', sans-serif",
            fontSize: 16,
            fontWeight: 700,
            color: "#ffffff",
            backgroundColor: "#E63B2E",
            padding: "4px 11px",
            display: "flex",
            alignItems: "center",
          }}
        >
          {ch.num}
        </span>
        <span
          style={{
            fontFamily: "'Hind Siliguri', sans-serif",
            fontSize: 18,
            fontWeight: 700,
            color: isCream ? "#EAE5D9" : "#14171C",
            letterSpacing: "0px",
            padding: "4px 14px",
            display: "flex",
            alignItems: "center",
          }}
        >
          {ch.label}
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          top: 29,
          right: 48,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 13,
          fontWeight: 800,
          color: cropColor,
          letterSpacing: "2px",
          zIndex: 150,
        }}
      >
        {brandLabel}
      </div>

      {[
        { top: 14, left: 16 },
        { top: 14, right: 16 },
        { bottom: 14, left: 16 },
        { bottom: 14, right: 16 },
      ].map((pos, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            ...pos,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 19,
            fontWeight: 700,
            color: cropColor,
            lineHeight: 1,
            zIndex: 150,
            userSelect: "none",
          }}
        >
          ⊕
        </div>
      ))}

      <div
        style={{
          position: "absolute",
          bottom: 24,
          left: 44,
          display: "flex",
          alignItems: "center",
          gap: 5,
          zIndex: 150,
        }}
      >
        {["#2E4AE8", "#FACC15", "#E63B2E", isCream ? "#14171C" : "#EAE5D9"].map((c, idx) => (
          <div key={idx} style={{ width: 13, height: 13, backgroundColor: c, borderRadius: 1 }} />
        ))}
        <span style={{ marginLeft: 8, fontFamily: "'JetBrains Mono', monospace", fontSize: 12, fontWeight: 700, color: cropColor }}>
          {beatIndex ? `FIG ${String(beatIndex).padStart(2, "0")}/${totalBeats}` : "PRINT-ED"} • {fps}FPS
        </span>
      </div>
    </div>
  );
};
