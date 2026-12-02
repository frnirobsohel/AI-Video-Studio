import React from "react";
import { useCurrentFrame, OffthreadVideo, staticFile } from "remotion";

/**
 * Full-Screen 1920x1080 Documentary Canvas:
 * - Vivid native 1.0x <OffthreadVideo> B-roll at 94% clarity with directional cinema scrims
 * - Clean deep navy/charcoal atmospheric canvas with faint blueprint grid (no heavy blurs)
 */
const MOTES = [
  { x: 10, y: 20, s: 3, sp: 0.45 },
  { x: 26, y: 72, s: 2, sp: 0.35 },
  { x: 46, y: 30, s: 3, sp: 0.52 },
  { x: 66, y: 80, s: 2.5, sp: 0.38 },
  { x: 82, y: 24, s: 3, sp: 0.48 },
  { x: 92, y: 65, s: 2, sp: 0.41 },
];

export const DocCanvas: React.FC<{
  accent?: string;
  broll?: string;
  scrim?: "radial" | "left" | "bottom";
}> = ({ accent = "#F2A541", broll, scrim = "left" }) => {
  const frame = useCurrentFrame();

  const scrimBg =
    scrim === "left"
      ? "linear-gradient(90deg, rgba(7,11,20,0.88) 0%, rgba(7,11,20,0.52) 48%, rgba(7,11,20,0.14) 100%)"
      : scrim === "bottom"
      ? "linear-gradient(180deg, rgba(7,11,20,0.18) 0%, rgba(7,11,20,0.38) 58%, rgba(7,11,20,0.88) 100%)"
      : "radial-gradient(circle at center, rgba(7,11,20,0.28) 0%, rgba(7,11,20,0.72) 82%, rgba(5,8,15,0.9) 100%)";

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#0B1320", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 20% 22%, ${accent}2a 0%, transparent 55%), radial-gradient(circle at 82% 78%, ${accent}14 0%, transparent 50%), linear-gradient(155deg, #0B1320 0%, #141923 100%)`,
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(to right, rgba(237,230,214,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,230,214,0.035) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {broll && (
        <div style={{ position: "absolute", inset: 0 }}>
          <OffthreadVideo
            src={staticFile(`broll/${broll}`)}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.94 }}
          />
          <div style={{ position: "absolute", inset: 0, background: scrimBg }} />
        </div>
      )}

      {!broll &&
        MOTES.map((m, idx) => {
          const yOff = ((m.y - frame * m.sp * 0.14) % 100 + 100) % 100;
          return (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: `${m.x}%`,
                top: `${yOff}%`,
                width: m.s,
                height: m.s,
                borderRadius: 999,
                backgroundColor: accent,
                opacity: 0.28,
              }}
            />
          );
        })}
    </div>
  );
};
