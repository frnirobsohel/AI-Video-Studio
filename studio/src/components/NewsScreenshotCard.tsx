import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { VoxHighlightSweep } from "./VisualProps";

export interface NewsArticleLine {
  text: string;
  highlightAt?: number;
  highlightColor?: string;
  badge?: string;
}

interface NewsScreenshotCardProps {
  domain: string;
  sourceName: string;
  publishedMeta: string;
  headline: string;
  lines: NewsArticleLine[];
  accent?: string;
  rightWidget?: React.ReactNode;
}

/**
 * Full-Presence Macro Vox / Johnny Harris Newspaper Clipping (1440px wide):
 * Fills the widescreen canvas with real newsprint texture, blurred side columns,
 * masking tape corners, and translucent yellow highlighter sweeps.
 */
export const NewsScreenshotCard: React.FC<NewsScreenshotCardProps> = ({
  sourceName,
  publishedMeta,
  headline,
  lines,
  accent = "#F2A541",
  rightWidget,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 115 } });
  const camZoom = interpolate(frame, [0, 120], [0.98, 1.05], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ position: "relative", transform: `scale(${enter * camZoom})` }}>
      <div
        style={{
          position: "absolute",
          top: -16,
          left: 60,
          width: 140,
          height: 34,
          backgroundColor: "rgba(226, 208, 165, 0.62)",
          borderLeft: "1px dashed rgba(0,0,0,0.2)",
          borderRight: "1px dashed rgba(0,0,0,0.2)",
          transform: "rotate(-5deg)",
          zIndex: 10,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -14,
          right: 68,
          width: 136,
          height: 32,
          backgroundColor: "rgba(226, 208, 165, 0.62)",
          borderLeft: "1px dashed rgba(0,0,0,0.2)",
          borderRight: "1px dashed rgba(0,0,0,0.2)",
          transform: "rotate(4deg)",
          zIndex: 10,
        }}
      />

      <div
        style={{
          width: 1440,
          padding: "38px 54px 44px",
          background: "linear-gradient(148deg, #EFE8D6 0%, #E6DEC8 58%, #DDD3BA 100%)",
          color: "#111827",
          border: "1px solid rgba(24,24,27,0.25)",
          boxShadow: "0 40px 110px rgba(0,0,0,0.9), inset 0 0 80px rgba(120,90,45,0.14)",
          position: "relative",
          overflow: "hidden",
          transform: "perspective(1400px) rotateX(2deg) rotateZ(-1deg)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(112deg, transparent 47%, rgba(0,0,0,0.045) 49.5%, rgba(255,255,255,0.22) 50.5%, transparent 53%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ borderBottom: "4px solid #18181b", paddingBottom: 10, marginBottom: 4, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontFamily: "'Plus Jakarta Sans', Georgia, serif", fontSize: 28, fontWeight: 900, letterSpacing: "2px", color: "#111827", textTransform: "uppercase" }}>
            {sourceName}
          </span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 15, fontWeight: 700, color: "#4b5563" }}>
            {publishedMeta}
          </span>
        </div>
        <div style={{ height: 1.5, backgroundColor: "#18181b", marginBottom: 24 }} />

        <div style={{ display: "flex", gap: 36, alignItems: "stretch" }}>
          {rightWidget ? (
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              {rightWidget}
            </div>
          ) : (
            <div
              style={{
                width: 310,
                flexShrink: 0,
                borderRight: "1.5px solid rgba(24,24,27,0.24)",
                paddingRight: 28,
                filter: "blur(1.4px)",
                opacity: 0.56,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div style={{ fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 700, color: "#1f2937" }}>
                GLOBAL GAMING MARKET SURGE CONTINUES INTO LATE 2026
              </div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 14, lineHeight: 1.55, color: "#374151", textAlign: "justify" }}>
                Industry analysts report unprecedented worldwide demand across flagship hardware platforms following major November releases across North America, Europe, and South Asia retail corridors.
              </div>
              <div style={{ height: 78, backgroundColor: "rgba(24,24,27,0.12)", border: "1px solid rgba(24,24,27,0.18)", marginTop: 6 }} />
            </div>
          )}

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ fontFamily: "'Hind Siliguri', Georgia, serif", fontSize: 48, fontWeight: 700, color: "#0f172a", lineHeight: 1.2 }}>
              {headline}
            </div>

            <div style={{ fontFamily: "Georgia, serif", fontSize: 15, lineHeight: 1.5, color: "#4b5563", filter: "blur(1.2px)", opacity: 0.6 }}>
              Verified editorial dispatch compiled from official publisher filings, benchmark telemetry, and platform release notes — November 2026 edition.
            </div>

            <div
              style={{
                padding: "18px 24px",
                backgroundColor: "rgba(255,255,255,0.48)",
                borderLeft: `6px solid ${accent}`,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              {lines.map((ln, idx) => {
                const hlStart = ln.highlightAt ?? 16 + idx * 24;
                return (
                  <div key={idx} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
                    <div style={{ fontFamily: "'Hind Siliguri', sans-serif", fontSize: 34, fontWeight: 700, color: "#090d16", lineHeight: 1.4 }}>
                      <VoxHighlightSweep startFrame={hlStart} durationFrames={26} color="rgba(250, 204, 21, 0.82)">
                        {ln.text}
                      </VoxHighlightSweep>
                    </div>
                    {ln.badge && (
                      <span
                        style={{
                          flexShrink: 0,
                          padding: "5px 14px",
                          borderRadius: 4,
                          backgroundColor: frame >= hlStart ? "#18181b" : "rgba(24,24,27,0.2)",
                          color: frame >= hlStart ? "#facc15" : "#4b5563",
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 14,
                          fontWeight: 800,
                        }}
                      >
                        {ln.badge}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div style={{ fontFamily: "Georgia, serif", fontSize: 14, lineHeight: 1.45, color: "#4b5563", filter: "blur(1.2px)", opacity: 0.55 }}>
              Continued on Section B • Market Impact & Technical Telemetry Report
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
