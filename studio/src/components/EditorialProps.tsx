import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring, Easing, Img } from "remotion";

export type CameraTransition = "dissolve" | "slideLeft" | "slideRight" | "wipe" | "cleanCut";

/**
 * Rock-Steady Print-Editorial Documentary Stage Wrapper:
 * Keeps canvas and margins strictly pinned at 1.0 scale (ZERO constant scene zooming or wobble!),
 * using crisp 6-frame editorial dissolves or subtle short lateral slides matching reference videos.
 */
export const EditorialCamera: React.FC<{
  durationInFrames: number;
  transition?: CameraTransition;
  children: React.ReactNode;
}> = ({
  durationInFrames,
  transition = "dissolve",
  children,
}) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = (rawFrame * 30) / fps;
  const dur30 = (durationInFrames * 30) / fps;

  const enter = spring({
    frame,
    fps: 30,
    config: { damping: 20, stiffness: 185, mass: 0.6 },
  });

  let tx = 0;
  let clipPath: string | undefined;

  if (transition === "slideLeft") {
    tx = (1 - enter) * -28;
  } else if (transition === "slideRight") {
    tx = (1 - enter) * 28;
  } else if (transition === "wipe") {
    const p = interpolate(frame, [0, 8], [20, 110], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    clipPath = `inset(0 ${Math.max(0, 100 - p)}% 0 0)`;
  }

  const fadeIn = transition === "cleanCut" ? 1 : interpolate(frame, [0, 5], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = transition === "cleanCut" ? 1 : interpolate(frame, [Math.max(1, dur30 - 4), dur30], [1, 0.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", opacity: fadeIn * fadeOut, clipPath }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: tx !== 0 ? `translate3d(${tx}px, 0, 0)` : undefined,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const onTwos = (frame: number, step = 2): number => Math.floor(frame / step) * step;

/**
 * Animated Documentary Cursor + Click Ripple (for Poll, CTA, and Browser Freeze beats)
 */
export const AnimatedCursorSVG: React.FC<{
  frame: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  moveFrom?: number;
  moveTo?: number;
  clickFrame?: number;
  rippleColor?: string;
}> = ({
  frame,
  startX,
  startY,
  endX,
  endY,
  moveFrom = 10,
  moveTo = 38,
  clickFrame = 42,
  rippleColor = "#FACC15",
}) => {
  const t = interpolate(frame, [moveFrom, moveTo], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const x = startX + (endX - startX) * t;
  const y = startY + (endY - startY) * t;
  const clickPress = frame >= clickFrame && frame < clickFrame + 6 ? 0.84 : 1;
  const rippleP = interpolate(frame, [clickFrame, clickFrame + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", left: x, top: y, pointerEvents: "none", zIndex: 120 }}>
      {frame >= clickFrame && rippleP < 1 && (
        <div
          style={{
            position: "absolute",
            left: -28 * rippleP,
            top: -28 * rippleP,
            width: 56 * rippleP + 8,
            height: 56 * rippleP + 8,
            borderRadius: 999,
            border: `4px solid ${rippleColor}`,
            opacity: 1 - rippleP,
          }}
        />
      )}
      <svg width="44" height="44" viewBox="0 0 36 36" style={{ transform: `scale(${clickPress})`, filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.45))" }}>
        <polygon points="4,2 4,30 12,23 18,34 23,31 17,20 27,20" fill="#ffffff" stroke="#14171C" strokeWidth="2.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

/**
 * Halftone Printmaker Dot Accent Cluster (#E63B2E or #2E4AE8)
 */
export const HalftoneDots: React.FC<{
  color?: string;
  cols?: number;
  rows?: number;
  size?: number;
  gap?: number;
  opacity?: number;
}> = ({ color = "#2E4AE8", cols = 10, rows = 6, size = 5, gap = 14, opacity = 0.25 }) => (
  <svg width={cols * gap} height={rows * gap} style={{ opacity, pointerEvents: "none" }}>
    {Array.from({ length: rows }).map((_, r) =>
      Array.from({ length: cols }).map((__, c) => (
        <circle key={`${r}-${c}`} cx={c * gap + size} cy={r * gap + size} r={size * 0.48} fill={color} />
      ))
    )}
  </svg>
);

/**
 * Signature Reference Vector Protagonist in Vermilion Shirt (#E63B2E) & Charcoal Trousers (#14171C)
 * Upgraded with "Acting on Twos" (15fps step), natural blinking, subtle head nod & animated arm gestures.
 */
export const PointingManSVG: React.FC<{
  pose?: "pointRight" | "pointUp" | "shrug" | "holdingShield";
  scale?: number;
  frame?: number;
}> = ({ pose = "pointRight", scale = 1, frame = 0 }) => {
  const f2 = onTwos(frame, 2);
  const armWave = Math.sin(f2 * 0.18) * 5;
  const shrugOffset = pose === "shrug" ? Math.sin(f2 * 0.25) * 6 : 0;
  const headNod = Math.sin(f2 * 0.12) * 2.2;
  const isBlinking = Math.floor(frame) % 68 >= 64;

  return (
    <svg width={320 * scale} height={540 * scale} viewBox="0 0 320 540" style={{ overflow: "visible" }}>
      <ellipse cx="140" cy="524" rx="76" ry="12" fill="rgba(20,23,28,0.22)" />
      <path d="M 105 300 L 92 505 L 118 508 L 136 335 L 160 508 L 188 505 L 172 300 Z" fill="#14171C" />
      <rect x="84" y="502" width="38" height="16" rx="6" fill="#0D0F13" />
      <rect x="158" y="502" width="38" height="16" rx="6" fill="#0D0F13" />
      <path d="M 90 155 Q 140 142 186 156 L 178 308 L 98 308 Z" fill="#E63B2E" />
      <polygon points="124,152 140,174 156,152" fill="#EAE5D9" />

      {pose === "shrug" ? (
        <g transform={`translate(0, ${shrugOffset})`}>
          <path d="M 92 166 L 44 218 L 62 152" stroke="#E63B2E" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="60" cy="148" r="13" fill="#D9A07E" />
        </g>
      ) : (
        <g>
          <path d="M 92 166 L 68 258 L 78 296" stroke="#D93226" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="78" cy="300" r="13" fill="#D9A07E" />
        </g>
      )}

      {pose === "pointRight" && (
        <g transform={`rotate(${armWave} 182 168)`}>
          <path d="M 182 168 L 306 132" stroke="#E63B2E" strokeWidth="22" strokeLinecap="round" />
          <circle cx="312" cy="130" r="14" fill="#D9A07E" />
          <line x1="316" y1="128" x2="338" y2="122" stroke="#D9A07E" strokeWidth="8" strokeLinecap="round" />
        </g>
      )}
      {pose === "pointUp" && (
        <g transform={`rotate(${armWave} 182 168)`}>
          <path d="M 182 168 L 245 72" stroke="#E63B2E" strokeWidth="22" strokeLinecap="round" />
          <circle cx="249" cy="64" r="14" fill="#D9A07E" />
        </g>
      )}
      {pose === "shrug" && (
        <g transform={`translate(0, ${shrugOffset})`}>
          <path d="M 184 166 L 236 218 L 216 150" stroke="#E63B2E" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="214" cy="146" r="13" fill="#D9A07E" />
        </g>
      )}
      {pose === "holdingShield" && (
        <g transform={`translate(0, ${Math.sin(f2 * 0.14) * 3})`}>
          <path d="M 182 168 L 250 185" stroke="#E63B2E" strokeWidth="22" strokeLinecap="round" />
          <path d="M 225 140 L 295 140 L 295 196 Q 260 226 225 196 Z" fill="#10b981" stroke="#EAE5D9" strokeWidth="4" />
          <path d="M 244 176 L 256 190 L 278 162" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      )}

      <g transform={`rotate(${headNod} 139 140)`}>
        <rect x="128" y="130" width="22" height="24" fill="#C98D6B" />
        <circle cx="139" cy="100" r="36" fill="#D9A07E" />
        <path d="M 103 95 Q 105 56 144 58 Q 178 60 175 94 Q 160 76 136 78 Q 112 80 103 95 Z" fill="#14171C" />
        {isBlinking ? (
          <line x1="149" y1="98" x2="159" y2="98" stroke="#14171C" strokeWidth="3" strokeLinecap="round" />
        ) : (
          <circle cx="154" cy="98" r="4" fill="#14171C" />
        )}
      </g>
    </svg>
  );
};

/**
 * Frustrated Laptop User Sitting at Desk with Spinning Lag Wheel & Animated Heat Shimmer
 */
export const DeskFrustratedUserSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const f2 = onTwos(frame, 2);
  const spinAngle = (frame * 15) % 360;
  const pulse = 0.55 + Math.abs(Math.sin(frame * 0.22)) * 0.45;
  const typingBob = Math.sin(f2 * 0.25) * 3;
  const heatY = (frame * 0.7) % 18;

  return (
    <svg width="560" height="440" viewBox="0 0 560 440">
      <line x1="20" y1="418" x2="540" y2="418" stroke="#14171C" strokeWidth="5" />
      <rect x="190" y="290" width="330" height="16" fill="#14171C" rx="2" />
      <rect x="215" y="306" width="14" height="112" fill="#14171C" />
      <rect x="485" y="306" width="14" height="112" fill="#14171C" />
      <rect x="65" y="210" width="16" height="130" fill="#475569" rx="3" />
      <rect x="65" y="328" width="95" height="14" fill="#475569" rx="3" />
      <rect x="106" y="342" width="12" height="76" fill="#14171C" />
      <path d="M 102 325 L 185 325 L 195 406 L 172 406 L 166 346 L 98 344 Z" fill="#14171C" />
      <path d="M 88 188 L 152 192 L 146 325 L 92 325 Z" fill="#E63B2E" />
      <g transform={`translate(0, ${typingBob * 0.5})`}>
        <circle cx="136" cy="148" r="32" fill="#D9A07E" />
        <path d="M 104 142 Q 112 108 152 114 Q 170 122 164 142 Q 145 126 104 142 Z" fill="#14171C" />
        <path d={`M 138 206 L 195 245 L 270 ${282 + typingBob}`} stroke="#E63B2E" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      <polygon points="275,288 430,288 418,274 287,274" fill="#334155" />
      <polygon points="330,276 472,276 492,158 350,158" fill="#14171C" stroke="#E63B2E" strokeWidth="4" />
      <polygon points="344,264 462,264 478,170 360,170" fill="#2E4AE8" opacity="0.30" />
      {/* Spinning Freeze Wheel */}
      <g transform={`translate(412, 218) rotate(${spinAngle})`}>
        <circle cx="0" cy="0" r="24" fill="none" stroke="#E63B2E" strokeWidth="6" strokeDasharray="34 18" />
      </g>
      {/* Rising Overheat Lines */}
      {[375, 412, 448].map((hx, idx) => (
        <path
          key={idx}
          d={`M ${hx} ${145 - heatY} Q ${hx + 8} ${132 - heatY}, ${hx - 4} ${118 - heatY}`}
          fill="none"
          stroke="#E63B2E"
          strokeWidth="3"
          opacity={0.65 - (heatY / 24)}
          strokeLinecap="round"
        />
      ))}
      <text x="215" y="128" fill="#E63B2E" fontSize="42" fontWeight="900" fontFamily="JetBrains Mono" opacity={pulse}>
        ? ! ?
      </text>
    </svg>
  );
};

/**
 * Illustrated Chowgacha Roadside Tea & Snacks Stall ("গরম চা • নাস্তা ১৫০")
 */
export const TeaStallSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const steamOffset = (frame * 1.1) % 28;
  return (
    <svg width="620" height="470" viewBox="0 0 620 470">
      <rect x="20" y="438" width="580" height="14" fill="#14171C" rx="3" />
      <rect x="85" y="250" width="440" height="188" fill="#F5F1E6" stroke="#14171C" strokeWidth="6" />
      <rect x="85" y="340" width="440" height="98" fill="#14171C" />
      <rect x="115" y="358" width="380" height="60" fill="#2E4AE8" opacity="0.2" />
      <rect x="92" y="130" width="16" height="120" fill="#14171C" />
      <rect x="502" y="130" width="16" height="120" fill="#14171C" />
      <rect x="145" y="64" width="320" height="62" rx="4" fill="#E63B2E" stroke="#14171C" strokeWidth="5" />
      <text x="305" y="106" textAnchor="middle" fill="#ffffff" fontSize="34" fontWeight="700" fontFamily="Hind Siliguri">
        গরম চা • নাস্তা ৳১৫০
      </text>
      <polygon points="56,136 554,136 575,185 35,185" fill="#EAE5D9" stroke="#14171C" strokeWidth="5" />
      {[75, 155, 235, 315, 395, 475].map((x, idx) => (
        <polygon key={idx} points={`${x},136 ${x + 42},136 ${x + 48},185 ${x - 6},185`} fill="#E63B2E" />
      ))}
      {[210, 310].map((cx, idx) => (
        <g key={idx}>
          <rect x={cx} y="294" width="44" height="44" rx="4" fill="#E63B2E" stroke="#14171C" strokeWidth="3" />
          <path d={`M ${cx + 44} 304 C ${cx + 60} 304, ${cx + 60} 328, ${cx + 44} 328`} fill="none" stroke="#14171C" strokeWidth="4" />
          <path
            d={`M ${cx + 14} ${288 - steamOffset * 0.55} Q ${cx + 24} ${268 - steamOffset * 0.55}, ${cx + 14} ${248 - steamOffset * 0.55}`}
            fill="none"
            stroke="#64748b"
            strokeWidth="3.5"
            opacity={1 - steamOffset / 30}
            strokeLinecap="round"
          />
        </g>
      ))}
      <ellipse cx="425" cy="336" rx="42" ry="10" fill="#FACC15" stroke="#14171C" strokeWidth="3" />
      <polygon points="404,332 426,296 446,332" fill="#D97706" stroke="#14171C" strokeWidth="3" />
    </svg>
  );
};

/**
 * Illustrated Chowgacha Computer Shopfront ("চৌগাছা কম্পিউটার • ধনি প্লাজা")
 */
export const ChowgachaShopfrontSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const glow = 0.72 + Math.sin(frame * 0.24) * 0.28;
  const boltScale = 1 + Math.sin(frame * 0.28) * 0.08;
  return (
    <svg width="640" height="480" viewBox="0 0 640 480">
      <rect x="20" y="444" width="600" height="16" fill="#14171C" rx="3" />
      <rect x="75" y="135" width="490" height="309" fill="#F5F1E6" stroke="#14171C" strokeWidth="6" />
      <rect x="60" y="54" width="520" height="82" rx="4" fill="#14171C" stroke="#E63B2E" strokeWidth="5" />
      <text x="320" y="96" textAnchor="middle" fill="#EAE5D9" fontSize="34" fontWeight="700" fontFamily="Hind Siliguri">
        চৌগাছা কম্পিউটার
      </text>
      <text x="320" y="122" textAnchor="middle" fill="#FACC15" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono">
        DHONI PLAZA • JESSORE BUS STAND
      </text>
      {[75, 175, 275, 375, 475].map((x, idx) => (
        <rect key={idx} x={x} y="140" width="90" height="44" fill={idx % 2 === 0 ? "#E63B2E" : "#14171C"} />
      ))}
      <rect x="115" y="218" width="260" height="175" rx="4" fill="#0F172A" stroke="#14171C" strokeWidth="5" />
      <rect x="165" y="256" width="160" height="96" rx="4" fill="#2E4AE8" opacity={glow} />
      <g transform={`translate(245, 304) scale(${boltScale}) translate(-245, -304)`}>
        <polygon points="240,276 262,276 248,298 268,298 232,330 244,304 226,304" fill="#FACC15" />
      </g>
      <rect x="145" y="352" width="200" height="12" fill="#EAE5D9" />
      <rect x="415" y="218" width="115" height="226" fill="#E63B2E" stroke="#14171C" strokeWidth="5" />
      <rect x="430" y="246" width="85" height="62" rx="3" fill="#FACC15" />
      <text x="472" y="286" textAnchor="middle" fill="#14171C" fontSize="28" fontWeight="900" fontFamily="Hind Siliguri">
        ৳১৫০
      </text>
    </svg>
  );
};

/**
 * Tilted Masking-Tape Polaroid Print Card with Subtle Animated Entry & Micro-Tilt
 */
export const PolaroidCutout: React.FC<{
  imageSrc: string;
  caption: string;
  sublabel?: string;
  rotate?: number;
  width?: number;
  badge?: string;
}> = ({ imageSrc, caption, sublabel, rotate = -2.2, width = 560, badge }) => (
  <div
    style={{
      position: "relative",
      width,
      backgroundColor: "#F5F1E6",
      padding: "18px 18px 24px",
      borderRadius: 2,
      boxShadow: "0 28px 80px rgba(0,0,0,0.65)",
      transform: `rotate(${rotate}deg)`,
    }}
  >
    <div style={{ position: "absolute", top: -15, left: 42, width: 112, height: 28, backgroundColor: "rgba(222,199,145,0.78)", transform: "rotate(-6deg)" }} />
    <div style={{ position: "absolute", top: -15, right: 42, width: 112, height: 28, backgroundColor: "rgba(222,199,145,0.78)", transform: "rotate(5deg)" }} />
    <div style={{ position: "relative", width: "100%", height: Math.round(width * 0.58), overflow: "hidden", backgroundColor: "#14171C" }}>
      <Img src={imageSrc} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      {badge && (
        <div
          style={{
            position: "absolute",
            bottom: 14,
            right: 14,
            backgroundColor: "#E63B2E",
            color: "#ffffff",
            padding: "4px 14px",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 16,
            fontWeight: 800,
          }}
        >
          {badge}
        </div>
      )}
    </div>
    <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ fontFamily: "'Hind Siliguri', sans-serif", fontSize: 28, fontWeight: 700, color: "#14171C", letterSpacing: "0px" }}>
        {caption}
      </span>
      {sublabel && (
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, fontWeight: 800, color: "#64748b" }}>
          {sublabel}
        </span>
      )}
    </div>
  </div>
);

/**
 * Animated Magnifying Glass Scanning Stacked Telemetry/Logs + Live Row Highlighting
 */
export const MagnifyingGlassScanSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const gx = interpolate(frame, [0, 72], [170, 470], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.sin) });
  const gy = 175 + Math.sin(frame * 0.16) * 42;
  const pulse = 1 + Math.sin(frame * 0.25) * 0.08;
  return (
    <svg width="680" height="460" viewBox="0 0 680 460">
      {[
        { x: 60, h: 280, label: "CPU / THREADS" },
        { x: 205, h: 330, label: "RAM BLOAT" },
        { x: 350, h: 250, label: "DISK / SSD" },
        { x: 495, h: 310, label: "BOOT APPS" },
      ].map((col, idx) => (
        <g key={idx}>
          {Array.from({ length: Math.floor(col.h / 18) }).map((_, r) => {
            const isNearLens = Math.abs(col.x + 57 - gx) < 95 && Math.abs(400 - r * 18 - gy) < 70;
            return (
              <rect
                key={r}
                x={col.x}
                y={400 - r * 18}
                width="115"
                height="10"
                rx="1"
                fill={isNearLens ? "#2E4AE8" : r % 5 === 0 ? "#E63B2E" : "#94a3b8"}
                opacity={isNearLens ? 0.95 : r % 5 === 0 ? 0.85 : 0.45}
              />
            );
          })}
          <text x={col.x + 57} y="432" textAnchor="middle" fill="#14171C" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono">
            {col.label}
          </text>
        </g>
      ))}
      <g transform={`translate(480, 120) scale(${pulse}) translate(-480, -120)`}>
        <circle cx="480" cy="120" r="68" fill="#2E4AE8" opacity="0.2" />
        <circle cx="480" cy="120" r="46" fill="#2E4AE8" opacity="0.92" />
        <text x="480" y="128" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono">
          SCAN
        </text>
      </g>
      <g transform={`translate(${gx}, ${gy})`}>
        <line x1="54" y1="54" x2="128" y2="128" stroke="#14171C" strokeWidth="18" strokeLinecap="round" />
        <circle cx="0" cy="0" r="76" fill="rgba(250,204,21,0.18)" stroke="#14171C" strokeWidth="14" />
        <circle cx="-18" cy="-18" r="14" fill="rgba(255,255,255,0.48)" />
      </g>
    </svg>
  );
};
