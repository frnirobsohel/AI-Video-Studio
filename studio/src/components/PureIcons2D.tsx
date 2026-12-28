import React from "react";
import { BLUE, GOLD, GOLD_WARM, GREEN, INK, MUTED, RED, SURFACE } from "./ScenePrimitives";

interface BaseIconProps {
  x: number;
  y: number;
  scale?: number;
  color?: string;
}

/** 1. Executive Briefcase (Business / Career Milestone) */
export const IconBriefcase: React.FC<BaseIconProps> = ({ x, y, scale = 1, color = GOLD }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="102" fill={color} opacity={0.1} />
    <path d="M -32 -48 V -64 Q -32 -76 -18 -76 H 18 Q 32 -76 32 -64 V -48" fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" />
    <rect x="-86" y="-48" width="172" height="112" rx="20" fill={SURFACE} stroke={color} strokeWidth="7" />
    <path d="M -86 -8 Q 0 18 86 -8" fill="none" stroke={color} strokeWidth="6" opacity={0.85} />
    <rect x="-18" y="-12" width="36" height="24" rx="6" fill={color} />
    <line x1="-64" y1="-34" x2="64" y2="-34" stroke="#FFFFFF" strokeWidth="3" opacity={0.18} strokeLinecap="round" />
  </g>
);

/** 2. Applause / Clap Hands (Crisp Separated Palms + Thumbs + Tapered Fingers + Balanced Soundburst Rays) */
export const IconClapHands: React.FC<{ x: number; y: number; scale?: number; crossed?: boolean }> = ({
  x,
  y,
  scale = 1,
  crossed = false,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="102" fill={crossed ? RED : GOLD} opacity={0.12} />
    <circle r="86" fill={SURFACE} stroke={crossed ? RED : GOLD} strokeWidth="6" />
    {/* Balanced Soundburst Clap Rays Above Center */}
    <line x1="-28" y1="-44" x2="-42" y2="-56" stroke={GOLD} strokeWidth="5.5" strokeLinecap="round" />
    <line x1="-10" y1="-54" x2="-15" y2="-70" stroke={GOLD} strokeWidth="5.5" strokeLinecap="round" />
    <line x1="10" y1="-54" x2="15" y2="-70" stroke={GOLD} strokeWidth="5.5" strokeLinecap="round" />
    {/* Back Clapping Hand (Left-Leaning, Distinct Thumb & Tapered Fingers) */}
    <g transform="translate(-14 14) rotate(-20)">
      <path
        d="M -18 30 L -24 2 C -26 -6 -19 -11 -14 -4 L -12 8 L -11 -32 C -11 -38 -4 -38 -4 -31 L -3 -2 L -2 -36 C -2 -42 5 -42 5 -35 L 6 -2 L 7 -30 C 7 -36 14 -35 14 -28 L 12 30 Q -2 40 -18 30 Z"
        fill="#F59E0B"
        stroke="#0B1120"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
    </g>
    {/* Front Clapping Hand (Right-Leaning, Crisp Dark Separation Border + Outward Thumb) */}
    <g transform="translate(14 16) rotate(16)">
      <path
        d="M -14 30 L -15 -26 C -15 -33 -8 -34 -8 -27 L -7 -4 L -5 -38 C -5 -44 2 -44 2 -37 L 3 -2 L 5 -34 C 5 -40 12 -39 12 -32 L 12 4 L 18 -6 C 23 -12 29 -7 26 2 L 18 30 Q 2 40 -14 30 Z"
        fill={GOLD}
        stroke="#0B1120"
        strokeWidth="4.8"
        strokeLinejoin="round"
      />
      {/* Subtle Palm Highlight */}
      <path d="M -4 8 Q 4 14 10 8" fill="none" stroke="#92400E" strokeWidth="3" strokeLinecap="round" opacity={0.5} />
    </g>
    {crossed ? (
      <g>
        <line x1="-68" y1="-68" x2="68" y2="68" stroke={RED} strokeWidth="13" strokeLinecap="round" />
        <line x1="68" y1="-68" x2="-68" y2="68" stroke={RED} strokeWidth="13" strokeLinecap="round" />
      </g>
    ) : null}
  </g>
);

/** 3. Precision Clock (Time / Pace / Urgency) */
export const IconClock: React.FC<BaseIconProps & { angle?: number }> = ({
  x,
  y,
  scale = 1,
  color = GOLD,
  angle = 0,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="102" fill={color} opacity={0.1} />
    <circle r="84" fill={SURFACE} stroke={color} strokeWidth="8" />
    <circle r="68" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity={0.14} />
    {[0, 90, 180, 270].map((deg) => (
      <line
        key={deg}
        x1="0"
        y1="-62"
        x2="0"
        y2="-50"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        transform={`rotate(${deg})`}
      />
    ))}
    <line x1="0" y1="0" x2="0" y2="-46" stroke={INK} strokeWidth="7" strokeLinecap="round" transform={`rotate(${angle * 35})`} />
    <line x1="0" y1="0" x2="0" y2="-32" stroke={color} strokeWidth="8" strokeLinecap="round" transform={`rotate(${angle * 8 + 60})`} />
    <circle r="9" fill={color} />
  </g>
);

/** 4. Direction Compass (Clarity / Personal Path / Mentor Guidance) */
export const IconCompass: React.FC<{ x: number; y: number; scale?: number; rot?: number }> = ({
  x,
  y,
  scale = 1,
  rot = 0,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="102" fill={GOLD} opacity={0.1} />
    <circle r="86" fill={SURFACE} stroke={GOLD} strokeWidth="7" />
    <circle r="68" fill="none" stroke={BLUE} strokeWidth="3" strokeDasharray="8 10" opacity={0.55} />
    {[0, 90, 180, 270].map((d) => (
      <circle key={d} cx="0" cy="-72" r="4.5" fill={GOLD} transform={`rotate(${d})`} />
    ))}
    <g transform={`rotate(${rot})`}>
      <polygon points="0,-58 16,0 0,-8 -16,0" fill={GOLD} />
      <polygon points="0,58 16,0 0,8 -16,0" fill={RED} />
      <circle r="9" fill={INK} stroke={SURFACE} strokeWidth="3" />
    </g>
  </g>
);

/** 5. Royal Crown (Mastery / Grand Finale Proof) */
export const IconCrown: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="106" fill={GOLD} opacity={0.14} />
    <polygon
      points="-84,36 -96,-38 -42,4 0,-64 42,4 96,-38 84,36"
      fill={GOLD}
      stroke="#B45309"
      strokeWidth="6"
      strokeLinejoin="round"
    />
    <rect x="-86" y="34" width="172" height="24" rx="10" fill={GOLD_WARM} stroke="#92400E" strokeWidth="4" />
    <circle cx="0" cy="-68" r="10" fill="#FEF08A" stroke={GOLD_WARM} strokeWidth="3" />
    <circle cx="-96" cy="-42" r="8" fill="#FEF08A" />
    <circle cx="96" cy="-42" r="8" fill="#FEF08A" />
    <polygon points="0,-8 12,8 0,24 -12,8" fill={GREEN} />
  </g>
);

/** 6. Noise-Filter Funnel (Silence Noise -> Focused Output) */
export const IconFilterFunnel: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="102" fill={GREEN} opacity={0.1} />
    {/* Distraction dots above */}
    <circle cx="-48" cy="-72" r="8" fill={MUTED} opacity={0.7} />
    <circle cx="0" cy="-82" r="9" fill={RED} opacity={0.75} />
    <circle cx="48" cy="-70" r="8" fill={MUTED} opacity={0.7} />
    {/* Funnel */}
    <polygon
      points="-82,-44 82,-44 22,18 22,64 -22,48 -22,18"
      fill={SURFACE}
      stroke={GOLD}
      strokeWidth="7"
      strokeLinejoin="round"
    />
    <line x1="-58" y1="-26" x2="58" y2="-26" stroke={GREEN} strokeWidth="5" strokeLinecap="round" opacity={0.75} />
    {/* Pure focused drop below */}
    <circle cx="0" cy="84" r="12" fill={GREEN} stroke={GOLD} strokeWidth="3" />
  </g>
);

/** 7. Interlocking Execution Gears (Daily Work / Systems) */
export const IconGears: React.FC<{ x: number; y: number; scale?: number; angle?: number }> = ({
  x,
  y,
  scale = 1,
  angle = 0,
}) => {
  const Gear = ({ gx, gy, r, rot, col }: { gx: number; gy: number; r: number; rot: number; col: string }) => (
    <g transform={`translate(${gx} ${gy}) rotate(${rot})`}>
      {Array.from({ length: 8 }, (_, i) => (
        <rect
          key={i}
          x={-r * 0.18}
          y={-r * 1.24}
          width={r * 0.36}
          height={r * 0.42}
          rx="4"
          fill={col}
          transform={`rotate(${i * 45})`}
        />
      ))}
      <circle r={r} fill={SURFACE} stroke={col} strokeWidth="8" />
      <circle r={r * 0.36} fill={col} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle r="108" fill={GOLD} opacity={0.1} />
      <Gear gx={-28} gy={14} r={46} rot={angle} col={GOLD} />
      <Gear gx={42} gy={-28} r={34} rot={-angle * 1.35 + 22} col={GREEN} />
    </g>
  );
};

/** 8. Ascending Growth Arrow (Progress / Skill Gain) */
export const IconGrowthArrow: React.FC<BaseIconProps> = ({ x, y, scale = 1, color = GREEN }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="104" fill={color} opacity={0.12} />
    <rect x="-78" y="34" width="32" height="44" rx="8" fill={SURFACE} stroke={color} strokeWidth="5" />
    <rect x="-26" y="6" width="32" height="72" rx="8" fill={SURFACE} stroke={color} strokeWidth="5" />
    <rect x="26" y="-26" width="32" height="104" rx="8" fill={color} opacity={0.28} stroke={color} strokeWidth="5" />
    <path d="M -78 14 L -18 -24 L 18 -6 L 78 -72" fill="none" stroke={GOLD} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
    <polyline points="42,-74 78,-72 76,-36" fill="none" stroke={GOLD} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** 9. Sincere Heart (Emotional Sincerity / Authenticity) */
export const IconHeart: React.FC<BaseIconProps> = ({ x, y, scale = 1, color = RED }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="102" fill={color} opacity={0.12} />
    <path
      d="M 0 68 C -68 24 -88 -24 -56 -56 C -32 -80 0 -54 0 -30 C 0 -54 32 -80 56 -56 C 88 -24 68 24 0 68 Z"
      fill={color}
      stroke={GOLD}
      strokeWidth="6"
      strokeLinejoin="round"
    />
    <path d="M -42 -36 Q -32 -50 -18 -46" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity={0.45} />
  </g>
);

/** 10. Home / Family Stability Icon */
export const IconHome: React.FC<BaseIconProps> = ({ x, y, scale = 1, color = GREEN }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="104" fill={color} opacity={0.1} />
    <polygon points="0,-78 -92,-6 92,-6" fill={color} stroke={GOLD} strokeWidth="6" strokeLinejoin="round" />
    <rect x="-66" y="-6" width="132" height="84" rx="12" fill={SURFACE} stroke={color} strokeWidth="7" />
    <rect x="-20" y="24" width="40" height="54" rx="8" fill={GOLD} opacity={0.88} />
    <rect x="-52" y="14" width="22" height="22" rx="4" fill={BLUE} opacity={0.75} />
    <rect x="30" y="14" width="22" height="22" rx="4" fill={BLUE} opacity={0.75} />
  </g>
);

/** 11. Sealed Golden Oath Scroll (Personal Commitment) */
export const IconOathScroll: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="108" fill={GOLD} opacity={0.11} />
    <rect x="-78" y="-76" width="156" height="152" rx="22" fill="#FFFBEB" stroke={GOLD} strokeWidth="7" />
    <rect x="-92" y="-82" width="184" height="22" rx="11" fill={GOLD_WARM} stroke="#92400E" strokeWidth="3.5" />
    <rect x="-92" y="60" width="184" height="22" rx="11" fill={GOLD_WARM} stroke="#92400E" strokeWidth="3.5" />
    <line x1="-48" y1="-30" x2="48" y2="-30" stroke="#92400E" strokeWidth="7" strokeLinecap="round" />
    <line x1="-48" y1="-4" x2="36" y2="-4" stroke="#92400E" strokeWidth="7" strokeLinecap="round" />
    <line x1="-48" y1="22" x2="12" y2="22" stroke="#92400E" strokeWidth="7" strokeLinecap="round" />
    {/* Wax Seal */}
    <circle cx="42" cy="30" r="22" fill={RED} stroke={GOLD} strokeWidth="4" />
    <path d="M 34 30 L 40 36 L 52 24" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** 12. Open Study Book (Daily Learning) */
export const IconOpenBook: React.FC<BaseIconProps> = ({ x, y, scale = 1, color = BLUE }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="106" fill={color} opacity={0.11} />
    <path d="M -88 -54 Q -44 -68 0 -46 V 58 Q -44 38 -88 52 Z" fill={SURFACE} stroke={color} strokeWidth="7" strokeLinejoin="round" />
    <path d="M 88 -54 Q 44 -68 0 -46 V 58 Q 44 38 88 52 Z" fill={SURFACE} stroke={GOLD} strokeWidth="7" strokeLinejoin="round" />
    <line x1="-64" y1="-22" x2="-20" y2="-16" stroke={color} strokeWidth="6" strokeLinecap="round" />
    <line x1="-64" y1="4" x2="-20" y2="10" stroke={MUTED} strokeWidth="5" strokeLinecap="round" />
    <line x1="20" y1="-16" x2="64" y2="-22" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
    <line x1="20" y1="10" x2="64" y2="4" stroke={MUTED} strokeWidth="5" strokeLinecap="round" />
  </g>
);

/** 13. Airplane (Going Abroad Milestone) */
export const IconPlane: React.FC<BaseIconProps & { rot?: number }> = ({
  x,
  y,
  scale = 1,
  color = BLUE,
  rot = -20,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="102" fill={color} opacity={0.11} />
    <g transform={`rotate(${rot})`}>
      <path
        d="M -78 0 L -18 -10 L 18 -68 L 36 -68 L 16 -10 L 64 -10 L 82 -28 L 92 -28 L 80 0 L 92 28 L 82 28 L 64 10 L 16 10 L 36 68 L 18 68 L -18 10 Z"
        fill={color}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </g>
  </g>
);

/** 14. Universal Calm Light Rays (Sincere Quiet Reflection / Prayer — Zero Sectarian Symbols) */
export const IconPrayerRays: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="110" fill={GOLD} opacity={0.11} />
    <polygon points="0,-96 -86,74 86,74" fill={GOLD} opacity={0.16} />
    <circle cx="0" cy="-42" r="32" fill={GOLD} opacity={0.9} />
    <circle cx="0" cy="-42" r="52" fill="none" stroke={GOLD} strokeWidth="4" strokeDasharray="10 10" opacity={0.6} />
    {[-55, -28, 0, 28, 55].map((dx) => (
      <line key={dx} x1={dx * 0.35} y1="-4" x2={dx * 1.25} y2="66" stroke={GOLD} strokeWidth="4.5" strokeLinecap="round" opacity={0.55} />
    ))}
  </g>
);

/** 15. Protective Shield (Resilience / Correction / Protection) */
export const IconShield: React.FC<BaseIconProps & { ok?: boolean }> = ({
  x,
  y,
  scale = 1,
  color = GREEN,
  ok = true,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="104" fill={color} opacity={0.11} />
    <path
      d="M 0 -86 L 78 -52 V 10 C 78 54 40 82 0 98 C -40 82 -78 54 -78 10 V -52 Z"
      fill={SURFACE}
      stroke={color}
      strokeWidth="8"
      strokeLinejoin="round"
    />
    {ok ? (
      <path d="M -28 6 L -6 28 L 34 -18" fill="none" stroke={color} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <g>
        <line x1="0" y1="-26" x2="0" y2="16" stroke={color} strokeWidth="11" strokeLinecap="round" />
        <circle cx="0" cy="36" r="7" fill={color} />
      </g>
    )}
  </g>
);

/** 16. Growing Sprout (Small Beginning / Quiet Foundation) */
export const IconSprout: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="102" fill={GREEN} opacity={0.11} />
    <ellipse cx="0" cy="64" rx="68" ry="18" fill="#1C1917" stroke={GOLD_WARM} strokeWidth="5" />
    <path d="M 0 60 V -18" stroke={GREEN} strokeWidth="11" strokeLinecap="round" />
    <path d="M 0 -6 C -54 -14 -72 -62 -24 -76 C -2 -62 2 -32 0 -6 Z" fill={GREEN} stroke="#065F46" strokeWidth="4" />
    <path d="M 0 -22 C 52 -32 72 -76 24 -86 C 4 -72 -2 -44 0 -22 Z" fill="#34D399" stroke="#065F46" strokeWidth="4" />
  </g>
);

/** 17. Precision Bullseye Target (Clarity / Focus / Goal) */
export const IconTarget: React.FC<BaseIconProps> = ({ x, y, scale = 1, color = GREEN }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="104" fill={color} opacity={0.1} />
    <circle r="84" fill={SURFACE} stroke={color} strokeWidth="8" />
    <circle r="54" fill="none" stroke={GOLD} strokeWidth="7" />
    <circle r="24" fill={color} />
    <line x1="86" y1="-82" x2="10" y2="-8" stroke={GOLD} strokeWidth="9" strokeLinecap="round" />
    <polygon points="8,-6 24,-10 14,-22" fill={GOLD} />
  </g>
);

/** 18. Golden Championship Trophy (Earned Result / Achievement) */
export const IconTrophy: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="108" fill={GOLD} opacity={0.14} />
    {/* Handles */}
    <path d="M -56 -56 H -82 C -88 -12 -64 14 -38 14" fill="none" stroke={GOLD_WARM} strokeWidth="9" strokeLinecap="round" />
    <path d="M 56 -56 H 82 C 88 -12 64 14 38 14" fill="none" stroke={GOLD_WARM} strokeWidth="9" strokeLinecap="round" />
    {/* Cup */}
    <path d="M -56 -68 H 56 L 44 10 C 38 36 18 48 0 48 C -18 48 -38 36 -44 10 Z" fill={GOLD} stroke="#B45309" strokeWidth="5" strokeLinejoin="round" />
    {/* Stem + Base */}
    <rect x="-14" y="48" width="28" height="26" rx="4" fill={GOLD_WARM} />
    <rect x="-52" y="72" width="104" height="20" rx="8" fill={SURFACE} stroke={GOLD} strokeWidth="5" />
    <line x1="-30" y1="-48" x2="-22" y2="8" stroke="#FEF9C3" strokeWidth="6" strokeLinecap="round" opacity={0.55} />
  </g>
);

/** 19. Inner Purpose Flame / Beacon (Strong Will / Conviction — Distinct From Compass & Target) */
export const IconPurposeFlame: React.FC<{ x: number; y: number; scale?: number; color?: string }> = ({
  x,
  y,
  scale = 1,
  color = GOLD,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="104" fill={color} opacity={0.13} />
    <circle r="86" fill={SURFACE} stroke={GREEN} strokeWidth="6.5" />
    {/* Outer Golden Flame */}
    <path
      d="M 0 -58 C 28 -26 44 4 38 30 C 32 52 16 60 0 60 C -16 60 -32 52 -38 30 C -44 4 -22 -24 0 -58 Z"
      fill={color}
      stroke="#B45309"
      strokeWidth="4.5"
      strokeLinejoin="round"
    />
    {/* Bright Inner Core Flame */}
    <path
      d="M 0 -22 C 14 -2 22 14 18 32 C 15 44 7 48 0 48 C -7 48 -15 44 -18 32 C -22 14 -12 0 0 -22 Z"
      fill="#FEF9C3"
    />
  </g>
);

/** 20. Grand Laurel Star Medallion (Paired Curved Laurel Branches Open At Top + Bottom Gold Tie) */
export const IconLaurelStar: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => {
  const leafPath = "M 0 0 C -10 -10 -22 -12 -30 -4 C -22 8 -10 8 0 0 Z";
  const branchAngles = [
    { deg: 145, s: 0.92 },
    { deg: 170, s: 1.0 },
    { deg: 196, s: 1.0 },
    { deg: 222, s: 0.92 },
    { deg: 248, s: 0.80 },
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle r="110" fill={GOLD} opacity={0.14} />
      {/* Open-Top Paired Curved Laurel Stems */}
      <path d="M -6 84 C -66 76 -92 32 -86 -20 C -82 -44 -70 -62 -56 -72" fill="none" stroke={GREEN} strokeWidth="5.5" strokeLinecap="round" />
      <path d="M 6 84 C 66 76 92 32 86 -20 C 82 -44 70 -62 56 -72" fill="none" stroke={GREEN} strokeWidth="5.5" strokeLinecap="round" />
      {/* Paired Tapered Pointed Laurel Leaves — Left Branch */}
      {branchAngles.map(({ deg, s }) => {
        const rad = (deg * Math.PI) / 180;
        const bx = Math.cos(rad) * 86;
        const by = Math.sin(rad) * 86 + 2;
        return (
          <g key={`L${deg}`} transform={`translate(${bx} ${by}) rotate(${deg + 25}) scale(${s})`}>
            <path d={leafPath} fill={GREEN} stroke="#065F46" strokeWidth="1.5" />
            <path d={leafPath} fill="#34D399" transform="scale(1 -1) rotate(-38)" opacity={0.92} />
          </g>
        );
      })}
      {/* Paired Tapered Pointed Laurel Leaves — Right Branch (Mirrored) */}
      <g transform="scale(-1 1)">
        {branchAngles.map(({ deg, s }) => {
          const rad = (deg * Math.PI) / 180;
          const bx = Math.cos(rad) * 86;
          const by = Math.sin(rad) * 86 + 2;
          return (
            <g key={`R${deg}`} transform={`translate(${bx} ${by}) rotate(${deg + 25}) scale(${s})`}>
              <path d={leafPath} fill={GREEN} stroke="#065F46" strokeWidth="1.5" />
              <path d={leafPath} fill="#34D399" transform="scale(1 -1) rotate(-38)" opacity={0.92} />
            </g>
          );
        })}
      </g>
      {/* Crisp Bottom Gold Tie Bow */}
      <polygon points="0,80 -18,92 -12,72" fill={GOLD} stroke="#B45309" strokeWidth="2" />
      <polygon points="0,80 18,92 12,72" fill={GOLD} stroke="#B45309" strokeWidth="2" />
      <circle cx="0" cy="82" r="7" fill="#FEF08A" stroke="#B45309" strokeWidth="2" />
      {/* Center Golden Medallion Disc + 5-Point Star */}
      <circle r="56" fill={SURFACE} stroke={GOLD} strokeWidth="7" />
      <polygon
        points="0,-36 10.5,-11.5 37,-8.5 16.5,8.5 22.5,34 0,20 -22.5,34 -16.5,8.5 -37,-8.5 -10.5,-11.5"
        fill={GOLD}
        stroke="#B45309"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </g>
  );
};
