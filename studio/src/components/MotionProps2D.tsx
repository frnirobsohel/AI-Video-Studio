import React from "react";

// Procedural cel-shaded cartoon props inspired by artemnovitckii/claude-animation-skills (zero SVG filter/clipPath IDs)

const BN_FONT = "'Hind Siliguri', 'Noto Sans Bengali', sans-serif";

export const FourPointSparkle: React.FC<{ x: number; y: number; r: number; opacity?: number; fill?: string }> = ({
  x,
  y,
  r,
  opacity = 1,
  fill = "#FFFFFF",
}) => {
  if (opacity <= 0.01 || r <= 0) return null;
  const d = `M ${x} ${y - r} Q ${x} ${y} ${x + r} ${y} Q ${x} ${y} ${x} ${y + r} Q ${x} ${y} ${x - r} ${y} Q ${x} ${y} ${x} ${y - r} Z`;
  return <path d={d} fill={fill} stroke="#FACC15" strokeWidth={Math.max(1, r * 0.08)} opacity={opacity} />;
};

export const ComicBurst: React.FC<{
  x: number;
  y: number;
  r: number;
  spikes?: number;
  fill?: string;
  stroke?: string;
  scale?: number;
}> = ({ x, y, r, spikes = 10, fill = "#FACC15", stroke = "#0F172A", scale = 1 }) => {
  const pts: string[] = [];
  for (let i = 0; i < spikes * 2; i++) {
    const a = (i / (spikes * 2)) * Math.PI * 2;
    const mod = ((i * 7) % 5) * 0.04;
    const rr = i % 2 ? r * (0.52 + mod) : r * (0.88 + mod);
    pts.push(`${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`);
  }
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <polygon points={pts.join(" ")} fill={fill} stroke={stroke} strokeWidth={Math.max(2, r * 0.07)} strokeLinejoin="round" />
    </g>
  );
};

export const SweatDrop: React.FC<{ x: number; y: number; scale?: number; opacity?: number }> = ({
  x,
  y,
  scale = 1,
  opacity = 0.9,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
    <path d="M 0 -10 C 6 -2, 8 4, 0 9 C -8 4, -6 -2, 0 -10 Z" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.8" />
    <circle cx="-2" cy="3" r="1.8" fill="#E0F2FE" />
  </g>
);

export const CartoonPuff: React.FC<{ x: number; y: number; r: number; progress: number; fill?: string }> = ({
  x,
  y,
  r,
  progress,
  fill = "#94A3B8",
}) => {
  const op = Math.max(0, 1 - progress);
  if (op <= 0.02) return null;
  const spread = r * (0.4 + progress * 0.9);
  const blobs = [
    [-0.7 * spread, 0, r * 0.55],
    [0.7 * spread, 0.1 * spread, r * 0.5],
    [0, -0.45 * spread, r * 0.65],
  ];
  return (
    <g opacity={op * 0.65}>
      {blobs.map(([bx, by, br], i) => (
        <circle key={i} cx={x + bx} cy={y + by} r={br} fill={fill} />
      ))}
    </g>
  );
};

/* ============================================================
   RICHER RUNTIME PROPS (Golden-Age Cartoon Upgrades)
   All coordinates are in the 320x260 scene SVG space.
   ============================================================ */

export const RippleRing: React.FC<{
  x: number;
  y: number;
  r: number;
  progress: number;
  stroke?: string;
  width?: number;
  spread?: number;
  maxOpacity?: number;
}> = ({ x, y, r, progress, stroke = "#FACC15", width = 3, spread = 46, maxOpacity = 0.8 }) => {
  const p = Math.max(0, Math.min(1, progress));
  if (p <= 0 || p >= 1) return null;
  return (
    <circle
      cx={x}
      cy={y}
      r={r + p * spread}
      fill="none"
      stroke={stroke}
      strokeWidth={width * (1 - p * 0.65)}
      opacity={(1 - p) * maxOpacity}
    />
  );
};

/** Pulsing golden "dream" orb with orbiting sparks */
export const GlowOrb: React.FC<{
  x: number;
  y: number;
  r: number;
  frame?: number;
  fill?: string;
  stroke?: string;
  ring?: boolean;
  sparkle?: boolean;
}> = ({ x, y, r, frame = 0, fill = "#FACC15", stroke = "#FDE047", ring = true, sparkle = true }) => {
  const pulse = 1 + Math.sin(frame * 0.13) * 0.06;
  const rr = r * pulse;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle r={rr * 1.6} fill={fill} opacity={0.08} />
      <circle r={rr * 1.24} fill={fill} opacity={0.13} />
      {ring ? (
        <ellipse
          rx={rr * 1.7}
          ry={rr * 0.6}
          fill="none"
          stroke={stroke}
          strokeWidth={Math.max(1.3, r * 0.09)}
          strokeDasharray={`${Math.max(3, r * 0.42)} ${Math.max(3, r * 0.34)}`}
          transform={`rotate(${-24 + Math.sin(frame * 0.08) * 10})`}
          opacity={0.8}
        />
      ) : null}
      <circle r={rr} fill={fill} opacity={0.26} stroke={stroke} strokeWidth={Math.max(1.8, r * 0.12)} />
      <circle r={rr * 0.64} fill={fill} opacity={0.46} />
      <circle r={rr * 0.36} fill="#FEF9C3" opacity={0.96} />
      <ellipse cx={-rr * 0.16} cy={-rr * 0.2} rx={rr * 0.17} ry={rr * 0.1} fill="#FFFFFF" opacity={0.85} />
      {sparkle ? (
        <FourPointSparkle x={rr * 1.08} y={-rr * 0.98} r={Math.max(4, r * 0.34) + Math.sin(frame * 0.2) * 1.6} fill="#FFFFFF" />
      ) : null}
    </g>
  );
};

/** Crisp rounded speech bubble with tail; children render in centered local coords */
export const SpeechBubble: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  stroke?: string;
  tail?: "bottom" | "bottom-left" | "bottom-right" | "left" | "right" | "top" | "none";
  scale?: number;
  opacity?: number;
  strokeWidth?: number;
  children?: React.ReactNode;
}> = ({ x, y, w, h, fill = "#0D1426", stroke = "#FACC15", tail = "bottom", scale = 1, opacity = 1, strokeWidth = 2.4, children }) => {
  if (opacity <= 0.01 || scale <= 0.01) return null;
  const hw = w / 2;
  const hh = h / 2;
  const rx = Math.min(h / 2, 15);
  const sw = strokeWidth;
  let tailPath = "";
  if (tail === "bottom") tailPath = `M ${-9} ${hh - 1} L 0 ${hh + 15} L 9 ${hh - 1} Z`;
  else if (tail === "bottom-left") tailPath = `M ${-hw + 14} ${hh - 1} L ${-hw + 20} ${hh + 15} L ${-hw + 36} ${hh - 1} Z`;
  else if (tail === "bottom-right") tailPath = `M ${hw - 36} ${hh - 1} L ${hw - 20} ${hh + 15} L ${hw - 14} ${hh - 1} Z`;
  else if (tail === "left") tailPath = `M ${-hw + 1} ${-7} L ${-hw - 15} ${2} L ${-hw + 1} ${11} Z`;
  else if (tail === "right") tailPath = `M ${hw - 1} ${-7} L ${hw + 15} ${2} L ${hw - 1} ${11} Z`;
  else if (tail === "top") tailPath = `M ${-9} ${-hh + 1} L 0 ${-hh - 15} L 9 ${-hh + 1} Z`;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      {tailPath ? <path d={tailPath} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" /> : null}
      <rect x={-hw} y={-hh} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth={sw} />
      {tail === "bottom" || tail === "bottom-left" || tail === "bottom-right" ? (
        <rect
          x={tail === "bottom" ? -8 : tail === "bottom-left" ? -hw + 15 : hw - 35}
          y={hh - sw - 1}
          width={tail === "bottom" ? 16 : 20}
          height={sw + 2.4}
          fill={fill}
        />
      ) : null}
      {tail === "left" ? <rect x={-hw + 1} y={-6} width={sw + 2.2} height={16} fill={fill} /> : null}
      {tail === "right" ? <rect x={hw - sw - 3} y={-6} width={sw + 2.2} height={16} fill={fill} /> : null}
      {tail === "top" ? <rect x={-8} y={-hh + 1} width={16} height={sw + 2.4} fill={fill} /> : null}
      {children}
    </g>
  );
};

export const WarningTriangle: React.FC<{
  x: number;
  y: number;
  size?: number;
  frame?: number;
  glow?: boolean;
}> = ({ x, y, size = 32, frame = 0, glow = true }) => {
  const s = size / 30;
  const wob = Math.sin(frame * 0.16) * 3;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s}) rotate(${wob})`}>
      {glow ? <circle cx="0" cy="0" r="36" fill="rgba(250,204,21,0.12)" /> : null}
      <path
        d="M 0 -25 L 25 19 Q 28 25 21 25 L -21 25 Q -28 25 -25 19 Z"
        fill="#FACC15"
        stroke="#F59E0B"
        strokeWidth="3.6"
        strokeLinejoin="round"
      />
      <line x1="0" y1="-10" x2="0" y2="7" stroke="#0F172A" strokeWidth="5.4" strokeLinecap="round" />
      <circle cx="0" cy="16.5" r="3.2" fill="#0F172A" />
    </g>
  );
};

/** Small gold coin with metallic sheen */
export const MiniCoin: React.FC<{ x: number; y: number; r?: number; squash?: number }> = ({ x, y, r = 11, squash = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${squash}, 1)`}>
    <circle r={r} fill="#F59E0B" stroke="#FDE047" strokeWidth={Math.max(1.4, r * 0.16)} />
    <circle r={r * 0.68} fill="none" stroke="#B45309" strokeWidth={Math.max(1, r * 0.12)} opacity={0.75} />
    <ellipse cx={-r * 0.28} cy={-r * 0.34} rx={r * 0.28} ry={r * 0.16} fill="#FEF3C7" opacity={0.85} transform={`rotate(-28 ${-r * 0.28} ${-r * 0.34})`} />
  </g>
);

/** Soft ground contact glow/platform */
export const StageFloor: React.FC<{ y?: number; w?: number; x?: number; color?: string; opacity?: number }> = ({
  y = 248,
  w = 250,
  x = 160,
  color = "#FACC15",
  opacity = 0.12,
}) => (
  <g>
    <ellipse cx={x} cy={y} rx={w / 2} ry={10} fill={color} opacity={opacity} />
    <ellipse cx={x} cy={y} rx={w / 3.4} ry={5} fill={color} opacity={opacity * 0.85} />
  </g>
);

/** Horizontal rounded card with optional accent bar + children in local centered coords */
export const InfoCard: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  stroke?: string;
  fill?: string;
  accent?: string;
  radius?: number;
  scale?: number;
  opacity?: number;
  children?: React.ReactNode;
}> = ({ x, y, w, h, stroke = "#10B981", fill = "#0D1426", accent, radius = 16, scale = 1, opacity = 1, children }) => {
  if (opacity <= 0.01) return null;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={radius} fill={fill} stroke={stroke} strokeWidth="3" />
      {accent ? <rect x={-w / 2 + 4} y={-h / 2 + 4} width={w - 8} height={10} rx={5} fill={accent} opacity={0.24} /> : null}
      {children}
    </g>
  );
};

/* ---------- Vector Icons (crisp SVG, zero OS emoji) ---------- */

export const IconCheck: React.FC<{ x: number; y: number; size?: number; color?: string; progress?: number; strokeWidth?: number }> = ({
  x,
  y,
  size = 16,
  color = "#10B981",
  progress = 1,
  strokeWidth = 3.4,
}) => {
  const len = 1;
  const p = Math.max(0, Math.min(1, progress));
  return (
    <g transform={`translate(${x}, ${y}) scale(${size / 16})`}>
      <path
        d="M -7 0.5 L -2 6 L 8 -6"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={len}
        strokeDasharray={len}
        strokeDashoffset={1 - p}
      />
    </g>
  );
};

export const IconCross: React.FC<{ x: number; y: number; size?: number; color?: string; progress?: number; strokeWidth?: number }> = ({
  x,
  y,
  size = 16,
  color = "#E63B2E",
  progress = 1,
  strokeWidth = 3.4,
}) => {
  const p = Math.max(0, Math.min(1, progress));
  return (
    <g transform={`translate(${x}, ${y}) scale(${size / 16})`}>
      <line x1="-6.5" y1="-6.5" x2={-6.5 + 13 * Math.min(1, p * 2)} y2={-6.5 + 13 * Math.min(1, p * 2)} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      {p > 0.5 ? (
        <line
          x1="6.5"
          y1="-6.5"
          x2={6.5 - 13 * Math.min(1, (p - 0.5) * 2)}
          y2={-6.5 + 13 * Math.min(1, (p - 0.5) * 2)}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      ) : null}
    </g>
  );
};

export const PadlockIcon: React.FC<{
  x: number;
  y: number;
  size?: number;
  open?: number;
  color?: string;
  frame?: number;
}> = ({ x, y, size = 46, open = 0, color = "#FACC15", frame = 0 }) => {
  const s = size / 46;
  const o = Math.max(0, Math.min(1, open));
  const glow = 0.1 + Math.sin(frame * 0.14) * 0.03;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cy="2" r={size * 0.78} fill={color} opacity={glow} />
      <g transform={`scale(${s})`}>
        {/* Shackle: lifts & swings open as open->1 */}
        <g transform={`translate(${10 * o}, ${-16 * o}) rotate(${22 * o} 12 -2)`}>
          <path d="M -12 -4 V -14 A 12 12 0 0 1 12 -14 V -4" fill="none" stroke={color} strokeWidth="6.5" strokeLinecap="round" />
        </g>
        <rect x="-21" y="-6" width="42" height="34" rx="7" fill="#0D1426" stroke={color} strokeWidth="3.6" />
        <circle cx="0" cy="8" r="4.6" fill={color} />
        <rect x="-2.2" y="8" width="4.4" height="10" rx="2" fill={color} />
        <path d="M -21 4 Q 0 10 21 4" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.22" />
      </g>
    </g>
  );
};

export const KeyIcon: React.FC<{ x: number; y: number; scale?: number; rot?: number; color?: string; frame?: number }> = ({
  x,
  y,
  scale = 1,
  rot = 0,
  color = "#FACC15",
  frame = 0,
}) => {
  const float = Math.sin(frame * 0.16) * 2;
  return (
    <g transform={`translate(${x}, ${y + float}) rotate(${rot}) scale(${scale})`}>
      <circle cx="-34" cy="0" r="42" fill={color} opacity={0.09} />
      <circle cx="-34" cy="0" r="19" fill="none" stroke={color} strokeWidth="8.5" />
      <circle cx="-34" cy="0" r="6.5" fill={color} opacity={0.55} />
      <rect x="-16" y="-5.5" width="62" height="11" rx="5.5" fill={color} />
      <rect x="24" y="3" width="9" height="19" rx="3.5" fill={color} />
      <rect x="38" y="3" width="9" height="13" rx="3.5" fill={color} />
      <line x1="-20" y1="-7" x2="36" y2="-7" stroke="#FEF9C3" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
    </g>
  );
};

export const MegaphoneIcon: React.FC<{ x: number; y: number; scale?: number; rot?: number; color?: string }> = ({
  x,
  y,
  scale = 1,
  rot = 0,
  color = "#FACC15",
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${scale})`}>
    <path d="M -30 -12 L 8 -32 L 8 32 L -30 12 Z" fill={color} stroke="#F59E0B" strokeWidth="3.4" strokeLinejoin="round" />
    <rect x="-44" y="-10" width="16" height="20" rx="5" fill="#0D1426" stroke={color} strokeWidth="3.4" />
    <path d="M -14 12 L -10 30 L 2 30 L -2 16" fill="#0D1426" stroke={color} strokeWidth="3.4" strokeLinejoin="round" />
    <path d="M 16 -22 A 34 34 0 0 1 16 22" fill="none" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
    <path d="M 26 -13 A 20 20 0 0 1 26 13" fill="none" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
  </g>
);

export const BellIcon: React.FC<{ x: number; y: number; scale?: number; rot?: number; color?: string }> = ({
  x,
  y,
  scale = 1,
  rot = 0,
  color = "#FACC15",
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${scale})`}>
    <path d="M -22 12 Q -16 4 -16 -6 A 16 16 0 0 1 16 -6 Q 16 4 22 12 Z" fill={color} stroke="#F59E0B" strokeWidth="3" strokeLinejoin="round" />
    <rect x="-24" y="11" width="48" height="7" rx="3.5" fill="#F59E0B" />
    <circle cx="0" cy="22" r="6" fill={color} stroke="#F59E0B" strokeWidth="2.4" />
    <circle cx="0" cy="-24" r="4" fill={color} />
  </g>
);

export const CursorArrow: React.FC<{ x: number; y: number; scale?: number; fill?: string; press?: number }> = ({
  x,
  y,
  scale = 1,
  fill = "#FFFFFF",
  press = 0,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale * (1 - press * 0.14)})`}>
    <path
      d="M 0 0 L 0 30 L 8.4 22.6 L 14.4 36 L 20.4 33.2 L 14.4 20.2 L 25 20.2 Z"
      fill={fill}
      stroke="#0F172A"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
  </g>
);

export const TraitIcon: React.FC<{
  type: "experience" | "honesty" | "advice";
  x: number;
  y: number;
  scale?: number;
  color?: string;
  frame?: number;
}> = ({ type, x, y, scale = 1, color = "#FACC15", frame = 0 }) => {
  const bob = Math.sin(frame * 0.14 + (type === "honesty" ? 1.3 : type === "advice" ? 2.6 : 0)) * 1.4;
  return (
    <g transform={`translate(${x}, ${y + bob}) scale(${scale})`}>
      <circle r="25" fill={color} opacity={0.14} />
      <circle r="25" fill="none" stroke={color} strokeWidth="2.6" />
      {type === "experience" ? (
        <g>
          {/* Medal with ribbon + star */}
          <path d="M -8 -14 L -3 -2 L -11 -2 Z" fill="#E63B2E" />
          <path d="M 8 -14 L 3 -2 L 11 -2 Z" fill="#38BDF8" />
          <circle cx="0" cy="4" r="10.5" fill={color} stroke="#F59E0B" strokeWidth="2.4" />
          <path d="M 0 -3 L 2.2 1.8 L 7.4 2.4 L 3.5 6 L 4.6 11.2 L 0 8.6 L -4.6 11.2 L -3.5 6 L -7.4 2.4 L -2.2 1.8 Z" fill="#0D1426" />
        </g>
      ) : type === "honesty" ? (
        <g>
          {/* Shield + check */}
          <path d="M 0 -15 L 13 -9 L 13 3 Q 13 13 0 17 Q -13 13 -13 3 L -13 -9 Z" fill="#0D1426" stroke={color} strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M -6 1 L -1.6 5.6 L 6.6 -4.4" fill="none" stroke={color} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : (
        <g>
          {/* Lightbulb + rays */}
          <path d="M 0 -18 A 11 11 0 0 0 -7 2 L -6 8 L 6 8 L 7 2 A 11 11 0 0 0 0 -18 Z" fill="#0D1426" stroke={color} strokeWidth="3.2" strokeLinejoin="round" />
          <rect x="-5.4" y="10" width="10.8" height="3.6" rx="1.8" fill={color} />
          <rect x="-4" y="15" width="8" height="3" rx="1.5" fill={color} opacity="0.85" />
          <line x1="-17" y1="-13" x2="-21" y2="-17" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="17" y1="-13" x2="21" y2="-17" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="0" y1="-21" x2="0" y2="-26" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

export const MiniMarketIcon: React.FC<{
  x: number;
  y: number;
  scale?: number;
  open?: number;
  frame?: number;
}> = ({ x, y, scale = 1, open = 1, frame = 0 }) => {
  const o = Math.max(0, Math.min(1, open));
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Shop body */}
      <rect x="-26" y="-6" width="52" height="34" rx="5" fill="#0D1426" stroke="#10B981" strokeWidth="3" />
      {/* Awning */}
      <g transform={`translate(0, ${-14 - (1 - o) * 12})`} opacity={Math.max(0.05, o)}>
        <path d="M -30 -2 L -24 -14 L 24 -14 L 30 -2 Z" fill="#10B981" stroke="#34D399" strokeWidth="2.6" strokeLinejoin="round" />
        <line x1="-15" y1="-14" x2="-18" y2="-2" stroke="#0D1426" strokeWidth="3" />
        <line x1="15" y1="-14" x2="18" y2="-2" stroke="#0D1426" strokeWidth="3" />
      </g>
      {/* Door + window */}
      <rect x="-8" y="8" width="16" height="20" rx="3" fill="#10B981" opacity="0.8" />
      <circle cx="4" cy="18" r="1.6" fill="#0D1426" />
      <rect x="-22" y="4" width="11" height="12" rx="2" fill="rgba(56,189,248,0.45)" stroke="#38BDF8" strokeWidth="1.5" />
      <rect x="12" y="4" width="11" height="12" rx="2" fill="rgba(56,189,248,0.45)" stroke="#38BDF8" strokeWidth="1.5" />
      <circle cx="0" cy="-24" r="3" fill="#FACC15" opacity={0.5 + Math.sin(frame * 0.2) * 0.3} />
    </g>
  );
};

export const BnText: React.FC<{
  x: number;
  y: number;
  size?: number;
  color?: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
  children: React.ReactNode;
  opacity?: number;
}> = ({ x, y, size = 12, color = "#F8FAFC", weight = 700, anchor = "middle", children, opacity = 1 }) => (
  <text x={x} y={y} textAnchor={anchor} fill={color} fontSize={size} fontWeight={weight} fontFamily={BN_FONT} opacity={opacity}>
    {children}
  </text>
);
