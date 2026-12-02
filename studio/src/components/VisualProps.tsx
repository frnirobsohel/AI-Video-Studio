import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

export const CountUpNumber: React.FC<{
  to: number;
  from?: number;
  startFrame?: number;
  durationFrames?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  fontSize?: number;
  color?: string;
}> = ({
  to,
  from = 0,
  startFrame = 0,
  durationFrames = 36,
  prefix = "",
  suffix = "",
  decimals = 0,
  fontSize = 96,
  color = "#ffffff",
}) => {
  const rawF = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = (rawF * 30) / fps;
  const rel = Math.max(0, frame - startFrame);
  const k = Math.min(1, rel / Math.max(1, durationFrames));
  const eased = 1 - Math.pow(1 - k, 3);
  const val = from + (to - from) * eased;
  const formatted = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString("en-US");

  return (
    <span
      style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize,
        fontWeight: 900,
        color,
        letterSpacing: "1px",
        lineHeight: 1,
        textShadow: `0 6px 28px ${color}40`,
      }}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

export const DonutGauge: React.FC<{
  percent: number;
  label: string;
  sublabel?: string;
  color?: string;
  startFrame?: number;
  size?: number;
}> = ({ percent, label, sublabel, color = "#38bdf8", startFrame = 10, size = 340 }) => {
  const rawF = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = (rawF * 30) / fps;
  const r = size * 0.4;
  const circ = 2 * Math.PI * r;
  const k = Math.min(1, Math.max(0, (frame - startFrame) / 40));
  const eased = 1 - Math.pow(1 - k, 3);
  const curPct = percent * eased;
  const dashOffset = circ * (1 - curPct / 100);

  return (
    <div style={{ position: "relative", width: size, height: size, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={28} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={28}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={dashOffset}
          style={{ filter: `drop-shadow(0 0 18px ${color}80)` }}
        />
      </svg>
      <div style={{ position: "absolute", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 6 }}>
        <span style={{ fontFamily: /[\u0980-\u09FF]/.test(label) ? "'Hind Siliguri', 'Noto Sans Bengali', sans-serif" : "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: size * 0.21, color: "#ffffff", lineHeight: 0.95 }}>
          {label}
        </span>
        {sublabel && (
          <span style={{ fontFamily: "'Hind Siliguri', sans-serif", fontSize: 18, fontWeight: 700, color, lineHeight: 1.1 }}>
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
};

export const RubberStamp: React.FC<{
  text: string;
  color?: string;
  startFrame?: number;
  rotate?: number;
}> = ({ text, color = "#ef4444", startFrame = 20, rotate = -11 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < startFrame) return null;

  const s = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 9, stiffness: 190, mass: 0.6 },
  });

  const scale = interpolate(s, [0, 1], [2.4, 1]);
  const opacity = interpolate(s, [0, 0.3], [0, 0.96], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        display: "inline-block",
        border: `6px solid ${color}`,
        borderRadius: 12,
        padding: "10px 28px",
        color,
        backgroundColor: "rgba(10, 12, 18, 0.88)",
        fontFamily: "'Hind Siliguri', 'Plus Jakarta Sans', sans-serif",
        fontSize: 38,
        fontWeight: 700,
        transform: `rotate(${rotate}deg) scale(${scale})`,
        opacity,
        boxShadow: `0 0 30px ${color}55, inset 0 0 12px ${color}33`,
        textTransform: "uppercase",
      }}
    >
      {text}
    </div>
  );
};

export const EditorialHeader: React.FC<{
  kicker: string;
  title: string;
  accent?: string;
}> = ({ kicker, title, accent = "#38bdf8" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });
  const y = interpolate(s, [0, 1], [-24, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 84,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        transform: `translateY(${y}px)`,
        opacity: s,
        zIndex: 30,
        padding: "0 100px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          padding: "5px 20px",
          backgroundColor: `${accent}22`,
          border: `1px solid ${accent}88`,
          borderRadius: 999,
          color: accent,
          fontFamily: "'Hind Siliguri', 'Plus Jakarta Sans', sans-serif",
          fontSize: 18,
          fontWeight: 800,
          letterSpacing: /[\u0980-\u09FF]/.test(kicker) ? "0px" : "2px",
          textTransform: "uppercase",
        }}
      >
        {kicker}
      </div>
      <h2
        style={{
          margin: 0,
          color: "#ffffff",
          fontFamily: "'Hind Siliguri', 'Noto Sans Bengali', sans-serif",
          fontSize: 50,
          fontWeight: 700,
          letterSpacing: "0px",
          lineHeight: 1.2,
          textShadow: "0 4px 20px rgba(0, 0, 0, 0.85)",
        }}
      >
        {title}
      </h2>
    </div>
  );
};

// Asymmetric Documentary Lower/Left B-Roll Title (breaks centered slide repetition)
export const CinemaTitleOverlay: React.FC<{
  kicker: string;
  title: string;
  subline?: string;
  accent?: string;
  position?: "leftCenter" | "lowerLeft" | "topLeft";
}> = ({ kicker, title, subline, accent = "#e11d48", position = "leftCenter" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 16, stiffness: 130 } });
  const slideX = interpolate(s, [0, 1], [-45, 0]);
  const barH = interpolate(s, [0, 1], [0, 100]);

  const posStyle: React.CSSProperties =
    position === "lowerLeft"
      ? { bottom: 205, left: 100 }
      : position === "topLeft"
        ? { top: 110, left: 100 }
        : { top: "50%", left: 100, transform: `translateY(-52%) translateX(${slideX}px)` };

  return (
    <div
      style={{
        position: "absolute",
        ...posStyle,
        transform: position === "leftCenter" ? posStyle.transform : `translateX(${slideX}px)`,
        display: "flex",
        alignItems: "stretch",
        gap: 24,
        maxWidth: 840,
        opacity: s,
        zIndex: 40,
      }}
    >
      <div
        style={{
          width: 7,
          height: `${barH}%`,
          minHeight: 72,
          backgroundColor: accent,
          borderRadius: 4,
          boxShadow: `0 0 22px ${accent}99`,
          flexShrink: 0,
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div
          style={{
            fontFamily: /[\u0980-\u09FF]/.test(kicker) ? "'Hind Siliguri', 'Noto Sans Bengali', sans-serif" : "'JetBrains Mono', monospace",
            fontSize: 19,
            fontWeight: 700,
            letterSpacing: /[\u0980-\u09FF]/.test(kicker) ? "0px" : "3px",
            color: accent,
            textTransform: "uppercase",
            marginBottom: 8,
            textShadow: "0 2px 10px rgba(0,0,0,0.95)",
          }}
        >
          {kicker}
        </div>
        <div
          style={{
            fontFamily: "'Hind Siliguri', 'Noto Sans Bengali', sans-serif",
            fontSize: 60,
            fontWeight: 700,
            letterSpacing: "0px",
            lineHeight: 1.16,
            color: "#ffffff",
            textShadow: "0 6px 28px rgba(0,0,0,0.96)",
          }}
        >
          {title}
        </div>
        {subline && (
          <div
            style={{
              marginTop: 10,
              fontFamily: "'Hind Siliguri', sans-serif",
              fontSize: 26,
              fontWeight: 500,
              letterSpacing: "0px",
              color: "#cbd5e1",
              textShadow: "0 2px 14px rgba(0,0,0,0.95)",
            }}
          >
            {subline}
          </div>
        )}
      </div>
    </div>
  );
};

// Massive Typographic Backdrop Watermark + Foreground Stat
export const WatermarkHeadline: React.FC<{
  watermark: string;
  headline: string;
  accent?: string;
}> = ({ watermark, headline, accent = "#fbbf24" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const wmScale = interpolate(frame, [0, 120], [1.0, 1.07], { extrapolateRight: "clamp" });

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          fontFamily: /[\u0980-\u09FF]/.test(watermark) ? "'Hind Siliguri', 'Noto Sans Bengali', sans-serif" : "'Plus Jakarta Sans', sans-serif",
          fontSize: /[\u0980-\u09FF]/.test(watermark) ? 240 : 320,
          fontWeight: 700,
          lineHeight: 0.9,
          color: "rgba(255,255,255,0.045)",
          letterSpacing: /[\u0980-\u09FF]/.test(watermark) ? "0px" : "12px",
          transform: `scale(${wmScale})`,
          userSelect: "none",
        }}
      >
        {watermark}
      </div>
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 110,
          fontFamily: "'Hind Siliguri', sans-serif",
          fontSize: 48,
          fontWeight: 700,
          letterSpacing: "0px",
          color: "#f8fafc",
          borderLeft: `6px solid ${accent}`,
          paddingLeft: 20,
          opacity: s,
          textShadow: "0 4px 20px rgba(0,0,0,0.9)",
        }}
      >
        {headline}
      </div>
    </div>
  );
};

// Full-Frame Dramatic Chapter Divider Title Card (zero cards, zero pills)
export const SectionChapterCard: React.FC<{
  chapterNum: string;
  englishLabel: string;
  banglaTitle: string;
  accent?: string;
}> = ({ chapterNum, englishLabel, banglaTitle, accent = "#e11d48" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const numSp = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const textSp = spring({ frame: frame - 5, fps, config: { damping: 16, stiffness: 130 } });
  const lineW = interpolate(textSp, [0, 1], [0, 420]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 140px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 900,
          fontSize: 185,
          lineHeight: 0.85,
          color: accent,
          opacity: interpolate(numSp, [0, 1], [0, 0.92]),
          transform: `scale(${interpolate(numSp, [0, 1], [1.25, 1])})`,
          textShadow: `0 0 60px ${accent}55`,
        }}
      >
        {chapterNum}
      </div>
      <div
        style={{
          fontFamily: /[\u0980-\u09FF]/.test(englishLabel) ? "'Hind Siliguri', 'Noto Sans Bengali', sans-serif" : "'JetBrains Mono', monospace",
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: /[\u0980-\u09FF]/.test(englishLabel) ? "0px" : "5px",
          color: "#94a3b8",
          marginTop: 6,
          opacity: textSp,
        }}
      >
        {englishLabel}
      </div>
      <div
        style={{
          width: lineW,
          height: 3,
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          margin: "20px 0",
        }}
      />
      <div
        style={{
          fontFamily: "'Hind Siliguri', 'Noto Sans Bengali', sans-serif",
          fontSize: 68,
          fontWeight: 700,
          letterSpacing: "0px",
          lineHeight: 1.2,
          color: "#ffffff",
          opacity: textSp,
          transform: `translateY(${interpolate(textSp, [0, 1], [24, 0])}px)`,
          textShadow: "0 10px 34px rgba(0,0,0,0.95)",
        }}
      >
        {banglaTitle}
      </div>
    </div>
  );
};

/**
 * Vox / MagnatesMedia Virtual Documentary Camera:
 * Smoothly interpolates zoom & pan across timestamped keyframes so visuals never sit static.
 */
export interface CameraKeyframe {
  frame: number;
  scale: number;
  x?: number;
  y?: number;
}

export const DocCamera: React.FC<{
  keyframes: CameraKeyframe[];
  children: React.ReactNode;
}> = ({ keyframes, children }) => {
  const frame = useCurrentFrame();
  const frames = keyframes.map((k) => k.frame);
  const scales = keyframes.map((k) => k.scale);
  const xs = keyframes.map((k) => k.x ?? 0);
  const ys = keyframes.map((k) => k.y ?? 0);

  const scale = interpolate(frame, frames, scales, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const x = interpolate(frame, frames, xs, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const y = interpolate(frame, frames, ys, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
        transformOrigin: "center center",
      }}
    >
      {children}
    </div>
  );
};

/**
 * Hand-drawn Vox highlighter marker sweep synced to exact spoken word frame.
 */
export const VoxHighlightSweep: React.FC<{
  children: React.ReactNode;
  startFrame: number;
  durationFrames?: number;
  color?: string;
}> = ({ children, startFrame, durationFrames = 18, color = "rgba(250, 204, 21, 0.34)" }) => {
  const rawF = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = (rawF * 30) / fps;
  const pct = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <span style={{ position: "relative", display: "inline-block", padding: "0 8px" }}>
      <span
        style={{
          position: "absolute",
          left: 0,
          bottom: 4,
          height: "78%",
          width: `${pct}%`,
          backgroundColor: color,
          borderRadius: 6,
          zIndex: 0,
        }}
      />
      <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
    </span>
  );
};

/**
 * Animated Documentary Progress / Timeline Connector Bar.
 */
export const DocTimelineBar: React.FC<{
  steps: Array<{ label: string; sub?: string; atFrame: number; color?: string }>;
  width?: number;
}> = ({ steps, width = 760 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const firstAt = steps[0]?.atFrame ?? 0;
  const lastAt = steps[steps.length - 1]?.atFrame ?? 60;
  const linePct = interpolate(frame, [firstAt, lastAt], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ position: "relative", width, padding: "18px 0" }}>
      <div style={{ position: "absolute", top: 34, left: 40, right: 40, height: 4, backgroundColor: "rgba(255,255,255,0.14)", borderRadius: 2 }}>
        <div style={{ height: "100%", width: `${linePct}%`, background: "linear-gradient(90deg, #38bdf8, #fbbf24)", borderRadius: 2 }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
        {steps.map((st, idx) => {
          const sp = spring({ frame: Math.max(0, frame - st.atFrame), fps, config: { damping: 13, stiffness: 140 } });
          const active = frame >= st.atFrame;
          const col = st.color ?? "#38bdf8";
          return (
            <div key={idx} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 190, transform: `scale(${0.86 + sp * 0.14})`, opacity: active ? 1 : 0.4 }}>
              <div style={{ width: 32, height: 32, borderRadius: 999, backgroundColor: active ? col : "#1e293b", border: "3px solid #0f172a", boxShadow: active ? `0 0 18px ${col}` : "none" }} />
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18, fontWeight: 800, color: active ? "#ffffff" : "#94a3b8", marginTop: 10 }}>{st.label}</div>
              {st.sub && <div style={{ fontFamily: "'Hind Siliguri', sans-serif", fontSize: 18, fontWeight: 700, color: col, marginTop: 2 }}>{st.sub}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
};
