import React from "react";
import { Easing, interpolate, spring } from "remotion";

export type SceneTransitionKind = "rise" | "light_bloom" | "pan_left" | "pan_right" | "clean_cut";
export type CameraMoveKind = "locked" | "push" | "pull";

export interface EpisodeMood {
  episode: number;
  tint: string;
  accent: string;
  secondary: string;
  particleColor: string;
  horizonGlow: string;
  outroStyle: "desk" | "sanctuary" | "diary" | "mirror" | "roots" | "clarity" | "track" | "oath" | "finale";
}

export const EPISODE_MOODS: Record<number, EpisodeMood> = {
  6: { episode: 6, tint: "rgba(250,204,21,0.06)", accent: "#FACC15", secondary: "#38BDF8", particleColor: "#FDE68A", horizonGlow: "#F59E0B", outroStyle: "desk" },
  7: { episode: 7, tint: "rgba(249,115,22,0.07)", accent: "#F97316", secondary: "#FACC15", particleColor: "#FED7AA", horizonGlow: "#EA580C", outroStyle: "sanctuary" },
  8: { episode: 8, tint: "rgba(16,185,129,0.07)", accent: "#10B981", secondary: "#FACC15", particleColor: "#A7F3D0", horizonGlow: "#059669", outroStyle: "diary" },
  9: { episode: 9, tint: "rgba(139,92,246,0.08)", accent: "#A78BFA", secondary: "#38BDF8", particleColor: "#DDD6FE", horizonGlow: "#7C3AED", outroStyle: "mirror" },
  10: { episode: 10, tint: "rgba(52,211,153,0.07)", accent: "#34D399", secondary: "#FACC15", particleColor: "#BBF7D0", horizonGlow: "#10B981", outroStyle: "roots" },
  11: { episode: 11, tint: "rgba(56,189,248,0.07)", accent: "#38BDF8", secondary: "#F59E0B", particleColor: "#BAE6FD", horizonGlow: "#0284C7", outroStyle: "clarity" },
  12: { episode: 12, tint: "rgba(59,130,246,0.08)", accent: "#60A5FA", secondary: "#FACC15", particleColor: "#BFDBFE", horizonGlow: "#2563EB", outroStyle: "track" },
  13: { episode: 13, tint: "rgba(245,158,11,0.08)", accent: "#F59E0B", secondary: "#10B981", particleColor: "#FDE68A", horizonGlow: "#D97706", outroStyle: "oath" },
  14: { episode: 14, tint: "rgba(250,204,21,0.10)", accent: "#FACC15", secondary: "#FEF08A", particleColor: "#FEF08A", horizonGlow: "#FACC15", outroStyle: "finale" },
};

export interface EpisodeSceneProps {
  type: string;
  label: string;
  title: string;
  durationInFrames: number;
  globalStartFrame: number;
  totalDurationFrames: number;
  beatIndex: number;
  totalBeats: number;
  episodeNum?: number;
}

export const FONT = "'Hind Siliguri', 'Noto Sans Bengali', sans-serif";
export const LATIN_FONT = "'Plus Jakarta Sans', sans-serif";

// Locked Dark Cinematic + Golden Light Palette (Kotha-কথা Series Identity)
export const BG_DEEP = "#070B14";
export const BG_STUDY = "#0C1222";
export const BG_TENSION = "#140B12";
export const BG_EMERALD = "#071412";
export const BG_WARM = "#110E0B";
export const FLOOR_DARK = "#090E1A";
export const SURFACE = "#111827";
export const INK = "#F8FAFC";
export const MUTED = "#94A3B8";
export const GOLD = "#FACC15";
export const GOLD_WARM = "#F59E0B";
export const RED = "#E63B2E";
export const RED_SOFT = "#FCA5A5";
export const GREEN = "#10B981";
export const BLUE = "#38BDF8";

// Reels / Shorts Platform Safe-Zone Calibrated Anchors (Subtitle sits safely at bottom: 245px -> top ~1550px)
export const FLOOR_Y = 1480;
export const MED_Y = 1013;  // scale 3.35 -> feet cleanly at 1480
export const PAIR_Y = 1069; // scale 2.95 -> feet cleanly at 1480
export const BIG_Y = 1245;  // scale 4.35 -> cleanly masked above 1455

const DUST = Array.from({ length: 16 }, (_, i) => ({
  x: ((i * 197 + 75) % 940) + 70,
  y0: (i * 271) % 1920,
  r: 1.8 + (i % 3) * 1.1,
  speed: 0.45 + (i % 4) * 0.28,
  op: 0.12 + (i % 3) * 0.06,
}));

export const Bn: React.FC<{
  x: number;
  y: number;
  s?: number;
  c?: string;
  w?: number;
  anchor?: "start" | "middle" | "end";
  opacity?: number;
  children: React.ReactNode;
}> = ({ x, y, s = 50, c = INK, w = 700, anchor = "middle", opacity = 1, children }) => (
  <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor={anchor} fontFamily={FONT} opacity={opacity}>
    {children}
  </text>
);

/** Tactile Glassmorphic Concept Bubble with Soft Halo, Inner Rim Specular & Silky Spring Rise */
export const StoryBubble: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  text: string;
  at?: number;
  t: number;
  fps: number;
  bg?: string;
  border?: string;
  tc?: string;
  tail?: boolean;
  instant?: boolean;
  fontSize?: number;
}> = ({
  x,
  y,
  w = 640,
  h = 118,
  text,
  at = 0.04,
  t,
  fps,
  bg = SURFACE,
  border = GOLD,
  tc = INK,
  tail = true,
  instant = false,
  fontSize = 46,
}) => {
    if (!instant && t < at) return null;
    const raw = instant ? 1 : spring({ frame: Math.max(0, (t - at) * fps), fps, config: { damping: 15, stiffness: 190 } });
    const scale = instant ? 1 : 0.88 + raw * 0.12;
    const liftY = instant ? 0 : (1 - raw) * 20;
    const op = instant ? 1 : Math.min(1, raw * 1.35);

    return (
      <g transform={`translate(${x} ${y + liftY}) scale(${scale})`} opacity={op}>
        {/* Soft Grounded Drop Shadow */}
        <rect x={-w / 2 + 2} y={-h / 2 + 10} width={w} height={h} rx="30" fill="#000000" opacity={0.38} />
        {/* Subtle Outer Accent Rim Glow */}
        <rect x={-w / 2 - 4} y={-h / 2 - 4} width={w + 8} height={h + 8} rx="33" fill="none" stroke={border} strokeWidth="6" opacity={0.18} />
        {tail ? (
          <path
            d={`M -20 ${h / 2 - 4} L 0 ${h / 2 + 28} L 20 ${h / 2 - 4} Z`}
            fill={bg}
            stroke={border}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        ) : null}
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="30" fill={bg} stroke={border} strokeWidth="3.5" />
        {/* Subtle Top Glass Specular Rim */}
        <line
          x1={-w / 2 + 34}
          y1={-h / 2 + 4}
          x2={w / 2 - 34}
          y2={-h / 2 + 4}
          stroke="#FFFFFF"
          strokeWidth="2.5"
          opacity={0.22}
          strokeLinecap="round"
        />
        {tail ? <rect x="-18" y={h / 2 - 8} width="36" height="10" fill={bg} /> : null}
        <Bn x={0} y={16} s={fontSize} c={tc}>
          {text}
        </Bn>
      </g>
    );
  };

export const CircleMark: React.FC<{ x: number; y: number; ok?: boolean; at?: number; t: number; fps: number; k?: number }> = ({
  x,
  y,
  ok = false,
  at = 0.2,
  t,
  fps,
  k = 1,
}) => {
  if (t < at) return null;
  const s = spring({ frame: Math.max(0, (t - at) * fps), fps, config: { damping: 12, stiffness: 195 } }) * k;
  const fill = ok ? GREEN : RED;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="76" fill={fill} opacity={0.18} />
      <circle r="62" fill={fill} stroke="rgba(255,255,255,0.22)" strokeWidth="3" />
      <path
        d={ok ? "M -25 2 L -6 21 L 29 -19" : "M -23 -23 L 23 23 M 23 -23 L -23 23"}
        stroke="#FFFFFF"
        strokeWidth="14"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
};

/** Feathered Ambient Backlight (Replaces Hard-Edged Character Oval Halo) */
export const SoftAura: React.FC<{
  x: number;
  y: number;
  rx?: number;
  ry?: number;
  color?: string;
  opacity?: number;
}> = ({ x, y, rx = 240, ry = 310, color = GOLD, opacity = 0.22 }) => {
  const id = `softAura_${Math.round(x)}_${Math.round(y)}_${color.replace("#", "")}`;
  return (
    <g>
      <defs>
        <radialGradient id={id} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity={opacity} />
          <stop offset="55%" stopColor={color} stopOpacity={opacity * 0.35} />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} />
    </g>
  );
};

export const CloseUpBottomMask: React.FC<{ bg?: string }> = ({ bg = BG_DEEP }) => (
  <g>
    <defs>
      <linearGradient id="closeupFadeMask" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={bg} stopOpacity="0" />
        <stop offset="68%" stopColor={bg} stopOpacity="0.92" />
        <stop offset="100%" stopColor={bg} stopOpacity="1" />
      </linearGradient>
    </defs>
    <rect x="0" y="1350" width="1080" height="115" fill="url(#closeupFadeMask)" />
    <rect x="0" y="1455" width="1080" height="465" fill={bg} />
    <line x1="140" y1="1457" x2="940" y2="1457" stroke={GOLD} strokeWidth="2" opacity={0.26} strokeLinecap="round" />
  </g>
);

export const DarkStudyRoom: React.FC<{ gFrame: number; accent?: string }> = ({ gFrame, accent = GOLD }) => {
  const gradId = `studyHalo_${accent.replace("#", "")}`;
  return (
    <g>
      <defs>
        <radialGradient id={gradId} cx="48%" cy="46%" r="52%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.20" />
          <stop offset="52%" stopColor={accent} stopOpacity="0.06" />
          <stop offset="100%" stopColor={BG_STUDY} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="studyFloorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#111A2E" />
          <stop offset="100%" stopColor="#060912" />
        </linearGradient>
      </defs>
      <rect width="1080" height="1920" fill={BG_STUDY} />
      <rect width="1080" height="1920" fill={`url(#${gradId})`} />
      {/* Subtle architectural vertical wall paneling lines */}
      {[180, 360, 540, 720, 900].map((lx) => (
        <line key={lx} x1={lx} y1="0" x2={lx} y2={FLOOR_Y} stroke="#FFFFFF" strokeWidth="1" opacity={0.025} />
      ))}
      <g transform="translate(76 340)" opacity={0.58}>
        <rect width="215" height="270" rx="14" fill="#091326" stroke="rgba(250,204,21,0.32)" strokeWidth="6" />
        <path d="M 107 0 V 270 M 0 135 H 215" stroke="rgba(250,204,21,0.22)" strokeWidth="4" />
        <circle cx={64 + Math.sin(gFrame * 0.02) * 8} cy="68" r="24" fill={GOLD} opacity={0.82} />
      </g>
      <g transform={`translate(930 ${FLOOR_Y})`} opacity={0.48}>
        <path d="M 0 -72 Q -70 -160 -16 -210 Q 4 -150 0 -72 Q 18 -185 66 -188 Q 64 -108 0 -72" fill="#14532D" />
        <path d="M -38 -74 H 38 L 26 0 H -26 Z" fill="#78350F" />
      </g>
      <rect y={FLOOR_Y} width="1080" height={1920 - FLOOR_Y} fill="url(#studyFloorGrad)" />
      <ellipse cx="520" cy={FLOOR_Y + 4} rx="240" ry="18" fill="#000000" opacity={0.48} />
      <line x1="0" y1={FLOOR_Y} x2="1080" y2={FLOOR_Y} stroke={accent} strokeWidth="2.5" opacity={0.34} />
    </g>
  );
};

export const DarkNightHill: React.FC<{ gFrame: number; topColor?: string; hillColor?: string; stars?: boolean }> = ({
  gFrame,
  topColor = "#080D1B",
  hillColor = "#0D1526",
  stars = true,
}) => (
  <g>
    <defs>
      <radialGradient id="nightSkyGlow" cx="48%" cy="42%" r="54%">
        <stop offset="0%" stopColor={GOLD} stopOpacity="0.16" />
        <stop offset="55%" stopColor={BLUE} stopOpacity="0.05" />
        <stop offset="100%" stopColor={topColor} stopOpacity="0" />
      </radialGradient>
      <linearGradient id="nightHillGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={hillColor} />
        <stop offset="100%" stopColor="#050811" />
      </linearGradient>
    </defs>
    <rect width="1080" height="1920" fill={topColor} />
    <rect width="1080" height="1920" fill="url(#nightSkyGlow)" />
    {stars
      ? Array.from({ length: 22 }, (_, i) => (
        <circle
          key={i}
          cx={(i * 389 + 55) % 980}
          cy={((i * 193) % 720) + 110}
          r={2.2 + Math.sin(gFrame * 0.08 + i) * 1.3}
          fill={i % 3 === 0 ? GOLD : "#FFFFFF"}
          opacity={0.32 + Math.abs(Math.sin(gFrame * 0.05 + i)) * 0.28}
        />
      ))
      : null}
    <path d={`M 0 ${FLOOR_Y + 10} Q 300 ${FLOOR_Y - 58} 620 ${FLOOR_Y + 6} T 1080 ${FLOOR_Y - 10} V 1920 H 0 Z`} fill="url(#nightHillGrad)" />
    <path d={`M 0 ${FLOOR_Y + 10} Q 300 ${FLOOR_Y - 58} 620 ${FLOOR_Y + 6} T 1080 ${FLOOR_Y - 10}`} fill="none" stroke={GOLD} strokeWidth="2.5" opacity={0.22} />
    <ellipse cx="520" cy={FLOOR_Y + 4} rx="220" ry="16" fill="#000000" opacity={0.44} />
  </g>
);

export const FocusBackdrop: React.FC<{ bg?: string; glow?: string; floor?: boolean }> = ({
  bg = BG_DEEP,
  glow = GOLD,
  floor = true,
}) => {
  const gradId = `focusHalo_${glow.replace("#", "")}`;
  return (
    <g>
      <defs>
        <radialGradient id={gradId} cx="48%" cy="46%" r="52%">
          <stop offset="0%" stopColor={glow} stopOpacity="0.22" />
          <stop offset="48%" stopColor={glow} stopOpacity="0.07" />
          <stop offset="100%" stopColor={bg} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="focusFloorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#101728" />
          <stop offset="100%" stopColor="#050810" />
        </linearGradient>
      </defs>
      <rect width="1080" height="1920" fill={bg} />
      <rect width="1080" height="1920" fill={`url(#${gradId})`} />
      {floor ? (
        <>
          <rect y={FLOOR_Y} width="1080" height={1920 - FLOOR_Y} fill="url(#focusFloorGrad)" />
          <ellipse cx="520" cy={FLOOR_Y + 4} rx="235" ry="18" fill="#000000" opacity={0.5} />
          <line x1="80" y1={FLOOR_Y} x2="960" y2={FLOOR_Y} stroke={glow} strokeWidth="2.5" opacity={0.34} strokeLinecap="round" />
        </>
      ) : null}
    </g>
  );
};

/** Bespoke Minimalist 2D Wooden Rocking Cradle + Swaddled Newborn Baby (Part 7 Signature Metaphor) */
export const SwaddledBabyCradle: React.FC<{
  x: number;
  y: number;
  scale?: number;
  shielded?: boolean;
  rockAngle?: number;
}> = ({ x, y, scale = 1, shielded = false, rockAngle = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="96" rx="115" ry="16" fill="#000000" opacity={0.45} />
    {shielded ? (
      <>
        {/* Grounded Semi-Circular Sanctuary Dome Resting Cleanly on Floor (Zero Arc Cutting Rockers!) */}
        <path d="M -182 84 A 182 214 0 0 1 182 84 Z" fill="rgba(250,204,21,0.06)" stroke={GOLD} strokeWidth="6.5" strokeDasharray="18 12" />
        <path d="M -150 84 A 150 176 0 0 1 150 84" fill="rgba(16,185,129,0.08)" stroke={GREEN} strokeWidth="4" />
        <line x1="-186" y1="84" x2="186" y2="84" stroke={GOLD} strokeWidth="4" opacity={0.55} strokeLinecap="round" />
      </>
    ) : (
      <ellipse cx="0" cy="4" rx="145" ry="110" fill="rgba(250,204,21,0.06)" />
    )}
    <g transform={`rotate(${rockAngle})`}>
      {/* Wooden Cradle Curved Rockers */}
      <path d="M -112 72 Q 0 112 112 72" fill="none" stroke="#92400E" strokeWidth="14" strokeLinecap="round" />
      <line x1="-68" y1="36" x2="-78" y2="78" stroke="#78350F" strokeWidth="12" strokeLinecap="round" />
      <line x1="68" y1="36" x2="78" y2="78" stroke="#78350F" strokeWidth="12" strokeLinecap="round" />
      {/* Soft Cream Swaddled Baby Inside Cradle */}
      <ellipse cx="14" cy="-8" rx="68" ry="34" fill="#FEF3C7" stroke="#FDE68A" strokeWidth="4" />
      <path d="M -18 -24 Q 20 -2 58 -16 M -10 8 Q 25 -6 66 2" fill="none" stroke="#D97706" strokeWidth="3.5" opacity={0.5} />
      {/* Peaceful Sleeping Baby Head */}
      <circle cx="-48" cy="-16" r="32" fill="#F3C6A5" stroke="#D99B78" strokeWidth="3" />
      <path d="M -78 -22 A 32 32 0 0 1 -18 -22 Z" fill={GOLD} />
      <path d="M -60 -12 Q -54 -7 -48 -12 M -40 -12 Q -34 -7 -28 -12" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="-62" cy="-4" r="4.5" fill="#F472B6" opacity={0.55} />
      <circle cx="-26" cy="-4" r="4.5" fill="#F472B6" opacity={0.55} />
      <path d="M -50 1 Q -44 6 -38 1" fill="none" stroke="#7C2D12" strokeWidth="3" strokeLinecap="round" />
      {/* Wooden Cradle Basket Body */}
      <path d="M -108 -10 H 108 L 88 46 H -88 Z" fill="#B45309" stroke={GOLD} strokeWidth="5" strokeLinejoin="round" />
      {[-55, -18, 18, 55].map((rx) => (
        <line key={rx} x1={rx} y1="-6" x2={rx * 0.85} y2="42" stroke="#78350F" strokeWidth="5" />
      ))}
    </g>
  </g>
);

/** Minimalist Empty Theater / Auditorium Seat Rows (Part 6 Signature Hook) */
export const EmptyAuditoriumSeats: React.FC<{ opacity?: number }> = ({ opacity = 0.72 }) => (
  <g opacity={opacity}>
    {[0, 1].map((row) => (
      <g key={row} transform={`translate(0 ${1265 + row * 72})`}>
        {[-360, -240, -120, 120, 240, 360].map((dx) => (
          <g key={dx} transform={`translate(${540 + dx} 0)`}>
            <rect x="-36" y="-42" width="72" height="54" rx="14" fill="#1E293B" stroke="#334155" strokeWidth="3" />
            <rect x="-42" y="6" width="84" height="16" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="2.5" />
          </g>
        ))}
      </g>
    ))}
  </g>
);

/** Bespoke Late-Night Focused Workspace Desk + Floating Lamp Dust Motes + Blueprint (Part 6 Visual Identity) */
export const LateNightDesk: React.FC<{ x?: number; y?: number; progress?: number; showPhone?: boolean; phase?: number }> = ({
  x = 520,
  y = 1350,
  progress = 0.2,
  showPhone = false,
  phase = 0,
}) => (
  <g transform={`translate(${x} ${y})`}>
    {/* Desk Lamp Casting Warm Volumetric Cone */}
    <defs>
      <linearGradient id="deskLampBeam" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={GOLD} stopOpacity="0.26" />
        <stop offset="100%" stopColor={GOLD} stopOpacity="0.02" />
      </linearGradient>
    </defs>
    <path d="M 210 -240 L 175 -160 L 245 -160 Z" fill="#1E293B" stroke={GOLD} strokeWidth="4" />
    <polygon points="175,-160 245,-160 325,0 65,0" fill="url(#deskLampBeam)" />
    {/* Subtle Warm Floating Dust Motes Inside Lamp Cone */}
    {[0, 1, 2].map((i) => (
      <circle
        key={i}
        cx={155 + i * 38 + Math.sin(phase * 1.4 + i * 2) * 8}
        cy={-35 - ((phase * 18 + i * 42) % 105)}
        r={2.8}
        fill={GOLD}
        opacity={0.5}
      />
    ))}
    <line x1="210" y1="-240" x2="255" y2="-120" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
    <line x1="255" y1="-120" x2="245" y2="0" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
    {/* Minimalist Desk Top with Subtle Specular Rim */}
    <rect x="-320" y="0" width="640" height="24" rx="8" fill="#1E293B" stroke="#334155" strokeWidth="4" />
    <line x1="-305" y1="3" x2="305" y2="3" stroke="#FFFFFF" strokeWidth="2" opacity={0.14} />
    <rect x="-270" y="24" width="22" height="106" rx="5" fill="#0F172A" />
    <rect x="248" y="24" width="22" height="106" rx="5" fill="#0F172A" />
    {/* Unfinished Blueprint Sheet on Desk */}
    <rect x="-150" y="-14" width="220" height="16" rx="4" fill="#FFFBEB" stroke={GOLD} strokeWidth="2.5" />
    <rect x="-132" y="-8" width={Math.max(24, 170 * progress)} height="5" rx="2.5" fill={GREEN} />
    {showPhone ? (
      <g>
        <rect x="115" y="-22" width="44" height="22" rx="6" fill="#0F172A" stroke={BLUE} strokeWidth="3" />
        <circle cx="137" cy="-11" r="3" fill={BLUE} opacity={0.55 + Math.sin(phase * 4) * 0.35} />
      </g>
    ) : null}
  </g>
);

/** Bespoke Vertical Mirror Frame with Animated Diagonal Glass Sheen (Part 9 Internal Dialogue Identity) */
export const MirrorReflectionFrame: React.FC<{ x?: number; y?: number; w?: number; h?: number; accent?: string; phase?: number }> = ({
  x = 520,
  y = 920,
  w = 540,
  h = 840,
  accent = BLUE,
  phase = 0,
}) => {
  const sheenShift = ((phase * 45) % 260) - 90;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx="52" fill="#0F172A" stroke={accent} strokeWidth="7" opacity={0.88} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="40" fill="rgba(56,189,248,0.07)" stroke="rgba(255,255,255,0.20)" strokeWidth="3" />
      {/* Animated Diagonal Mirror Glass Sheen Streaks */}
      <line x1={-w / 2 + 48} y1={-h / 2 + 120 + sheenShift * 0.25} x2={-w / 2 + 175} y2={-h / 2 + 24 + sheenShift * 0.25} stroke="#FFFFFF" strokeWidth="12" opacity={0.09} strokeLinecap="round" />
      <line x1={-w / 2 + 72} y1={-h / 2 + 195 + sheenShift * 0.25} x2={-w / 2 + 245} y2={-h / 2 + 54 + sheenShift * 0.25} stroke="#FFFFFF" strokeWidth="5" opacity={0.06} strokeLinecap="round" />
    </g>
  );
};

/** Bespoke Open Daily Diary with Animated Ink Lines, Pen & Nib Spark (Part 8 Journaling Identity) */
export const OpenDiaryVisual: React.FC<{ x?: number; y?: number; scale?: number; progress?: number; checked?: number }> = ({
  x = 520,
  y = 595,
  scale = 1,
  progress = 1,
  checked = 2,
}) => {
  const penX = 125 + Math.sin(progress * 10) * 14;
  const penY = -20 + progress * 45;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-252" y="-120" width="504" height="256" rx="20" fill="#000000" opacity={0.35} />
      <rect x="-255" y="-128" width="248" height="256" rx="18" fill="#FFFBEB" stroke={GOLD_WARM} strokeWidth="6" />
      <rect x="7" y="-128" width="248" height="256" rx="18" fill="#FEF3C7" stroke={GOLD_WARM} strokeWidth="6" />
      <line x1="0" y1="-126" x2="0" y2="126" stroke="#92400E" strokeWidth="6" />
      {[0, 1, 2, 3].map((i) => {
        const w = Math.max(0, Math.min(1, progress * 4 - i)) * 165;
        return (
          <g key={i} transform={`translate(-218 ${-76 + i * 48})`}>
            <circle cx="0" cy="0" r="11" fill={i < checked ? GREEN : "none"} stroke={i < checked ? GREEN : "#B45309"} strokeWidth="3.5" />
            {i < checked ? <path d="M -5 0 L -1 4 L 6 -4" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" /> : null}
            <rect x="24" y="-5" width={w} height="10" rx="5" fill={i < checked ? "#047857" : "#92400E"} opacity={0.85} />
          </g>
        );
      })}
      {[0, 1, 2].map((i) => (
        <rect key={i} x="42" y={-76 + i * 52} width={155 - i * 24} height="10" rx="5" fill="#B45309" opacity={0.45} />
      ))}
      {/* Animated Fountain Pen + Subtle Ink Nib Spark */}
      <g transform={`translate(${penX} ${penY}) rotate(34)`}>
        <rect x="-8" y="-64" width="16" height="105" rx="6" fill={GOLD} stroke="#78350F" strokeWidth="3" />
        <polygon points="-8,41 8,41 0,66" fill="#0F172A" />
      </g>
      <circle cx={penX - 36} cy={penY + 54} r={5 + Math.sin(progress * 18) * 2.5} fill={GOLD} opacity={0.75} />
    </g>
  );
};

/** Bespoke Dynamic Athlete Training Track Runner with Speed Streaks (Part 12 Champion Preparation Identity) */
export const AthleteTrainingFigure: React.FC<{ x?: number; y?: number; phase?: number }> = ({
  x = 520,
  y = 620,
  phase = 0,
}) => {
  const legSwing = Math.sin(phase * 10) * 26;
  const armSwing = Math.cos(phase * 10) * 22;
  const bounceY = Math.abs(Math.sin(phase * 10)) * -7;
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Dynamic Speed Track Lines + Ground Shadow */}
      <line x1="-260" y1="88" x2="260" y2="88" stroke={GOLD} strokeWidth="6" strokeDasharray="24 14" opacity={0.6} />
      <ellipse cx="0" cy="86" rx={48 - Math.abs(bounceY) * 1.4} ry="8" fill="#000000" opacity={0.42} />
      <line x1={-225 - ((phase * 90) % 40)} y1="-22" x2={-120 - ((phase * 90) % 40)} y2="-22" stroke={BLUE} strokeWidth="5" opacity={0.45} strokeLinecap="round" />
      <line x1={-255 - ((phase * 110) % 45)} y1="12" x2={-145 - ((phase * 110) % 45)} y2="12" stroke={GOLD} strokeWidth="4" opacity={0.4} strokeLinecap="round" />
      {/* Athletic Silhouette in Forward Sprint Lean */}
      <g transform={`translate(0 ${bounceY}) rotate(14)`}>
        <circle cx="8" cy="-86" r="22" fill={GOLD} />
        <line x1="4" y1="-62" x2="-8" y2="8" stroke={INK} strokeWidth="18" strokeLinecap="round" />
        <line x1="0" y1="-44" x2={34 + armSwing} y2="-22" stroke={GOLD} strokeWidth="11" strokeLinecap="round" />
        <line x1="0" y1="-44" x2={-36 - armSwing} y2="-16" stroke={MUTED} strokeWidth="11" strokeLinecap="round" />
        <line x1="-8" y1="8" x2={28 + legSwing} y2="74" stroke={GREEN} strokeWidth="13" strokeLinecap="round" />
        <line x1="-8" y1="8" x2={-34 - legSwing} y2="70" stroke={BLUE} strokeWidth="13" strokeLinecap="round" />
      </g>
    </g>
  );
};

export const TakaCoin: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 40 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={GOLD} stroke="#B45309" strokeWidth="7" />
    <circle r={r * 0.76} fill="none" stroke="#FEF08A" strokeWidth="2.5" opacity={0.7} />
    <Bn x={0} y={r * 0.36} s={r * 1.05} c="#78350F" w={800}>৳</Bn>
  </g>
);

export const SceneFrameShell: React.FC<{
  gFrame: number;
  totalDurationFrames: number;
  entryOpacity: number;
  entryY?: number;
  entryX?: number;
  cameraScale?: number;
  lightBloom?: number;
  episodeNum?: number;
  children: React.ReactNode;
}> = ({
  gFrame,
  totalDurationFrames,
  entryOpacity,
  entryY = 0,
  entryX = 0,
  cameraScale = 1,
  lightBloom = 0,
  episodeNum,
  children,
}) => {
  const globalPct = Math.min(100, (gFrame / Math.max(1, totalDurationFrames)) * 100);
  const mood = episodeNum ? EPISODE_MOODS[episodeNum] : undefined;
  const dustColor = mood?.particleColor || GOLD;
  const barAccent = mood?.accent || GOLD;
  const barGlow = mood?.horizonGlow || GOLD;
  const transforms = [
    entryX ? `translateX(${entryX}px)` : "",
    entryY ? `translateY(${entryY}px)` : "",
    cameraScale !== 1 ? `scale(${cameraScale})` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div style={{ width: 1080, height: 1920, backgroundColor: BG_DEEP, position: "relative", overflow: "hidden" }}>
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{
          opacity: entryOpacity,
          transform: transforms || undefined,
          transformOrigin: "50% 48%",
        }}
      >
        {children}
      </svg>
      {/* Subtle Episode-Unique Atmospheric Color Grade */}
      {mood ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at 50% 24%, ${mood.tint} 0%, transparent 62%)`,
            pointerEvents: "none",
          }}
        />
      ) : null}
      {/* Motivated Anamorphic Light-Bloom Transition Sweep on Major Pivots */}
      {lightBloom > 0.01 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse at 50% 42%, ${barAccent} 0%, transparent 70%)`,
            opacity: lightBloom * 0.24,
            pointerEvents: "none",
          }}
        />
      ) : null}
      {/* Cinematic Soft Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 50% 44%, transparent 50%, rgba(0,0,0,0.48) 100%)",
          pointerEvents: "none",
        }}
      />
      {/* Episode-Tinted Floating Parallax Dust Motes */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {DUST.map((pt, idx) => {
          const y = (((pt.y0 - gFrame * pt.speed) % 1920) + 1920) % 1920;
          const x = pt.x + Math.sin(gFrame * 0.02 + idx) * 14;
          return (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: pt.r * 2,
                height: pt.r * 2,
                borderRadius: 999,
                backgroundColor: dustColor,
                opacity: pt.op,
                boxShadow: `0 0 6px ${barGlow}`,
              }}
            />
          );
        })}
      </div>
      {/* Sleek Episode-Accented Progress Bar with Soft Luminous Tip */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 6, backgroundColor: "rgba(255,255,255,0.08)" }}>
        <div
          style={{
            width: `${globalPct}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${barGlow} 0%, ${barAccent} 100%)`,
            boxShadow: `0 0 12px ${barAccent}`,
          }}
        />
      </div>
      {/* Crisp Anti-Theft Brand Watermark (Top-Right Safe Zone — Clear on Mobile Without Distraction) */}
      <div
        style={{
          position: "absolute",
          top: 40,
          right: 40,
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "9px 22px",
          borderRadius: 999,
          backgroundColor: "rgba(7, 11, 20, 0.72)",
          border: `2px solid rgba(250, 204, 21, 0.58)`,
          backdropFilter: "blur(6px)",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: 999,
            backgroundColor: barAccent,
            boxShadow: `0 0 10px ${barAccent}`,
          }}
        />
        <span
          style={{
            fontFamily: FONT,
            fontSize: 26,
            fontWeight: 700,
            color: "rgba(248, 250, 252, 0.94)",
            letterSpacing: "0px",
            lineHeight: 1.2,
          }}
        >
          Kotha-কথা
        </span>
      </div>
    </div>
  );
};

export function getBeatDynamics(
  type: string,
  beatIndex: number
): { transition: SceneTransitionKind; cameraMove: CameraMoveKind } {
  if (beatIndex === 0) {
    return { transition: "clean_cut", cameraMove: "push" };
  }
  if (type === "p14_final_crown_proof") {
    return { transition: "light_bloom", cameraMove: "pull" };
  }
  if (type.endsWith("_follow_outro")) {
    return { transition: "light_bloom", cameraMove: "locked" };
  }
  if (
    /teaser|crown|victory|work_speaks|bloom|sprout_visible|clarity|oath|promise|positive|shift|peace|answer|proof|summit|mentor|sanctuary|real_growth|future_build|manifesto/i.test(
      type
    )
  ) {
    return { transition: "light_bloom", cameraMove: /crown|summit|victory|manifesto|work_speaks/i.test(type) ? "push" : "locked" };
  }
  if (/walk|compare|vs_|other|race|pace|track|path|contrast|scroll|split|journey|forward|crowd/i.test(type)) {
    return { transition: beatIndex % 2 === 0 ? "pan_left" : "pan_right", cameraMove: "locked" };
  }
  if (/stop|trap|no_|not_|fake|danger|distract|negative|pressure|noise|critic|storm|hurt|lost/i.test(type)) {
    return { transition: "clean_cut", cameraMove: "locked" };
  }
  return { transition: "rise", cameraMove: "locked" };
}

export function useSceneMetrics(
  frame: number,
  fps: number,
  durationInFrames: number,
  isHook: boolean,
  instantCut = false,
  options?: { transition?: SceneTransitionKind; cameraMove?: CameraMoveKind }
) {
  const t = frame / fps;
  const tr = isHook || instantCut ? "clean_cut" : options?.transition || "rise";
  const cam = options?.cameraMove || "locked";

  const entryOpacity =
    tr === "clean_cut"
      ? 1
      : interpolate(frame, [0, 7], [0.42, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const entryY =
    tr === "rise"
      ? interpolate(frame, [0, 8], [14, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) })
      : 0;
  const entryX =
    tr === "pan_left"
      ? interpolate(frame, [0, 9], [26, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) })
      : tr === "pan_right"
      ? interpolate(frame, [0, 9], [-26, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) })
      : 0;
  const lightBloom =
    tr === "light_bloom"
      ? interpolate(frame, [0, 4, 14], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : 0;

  const cameraScale =
    cam === "push"
      ? interpolate(frame, [0, Math.max(30, durationInFrames)], [1.0, 1.045], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : cam === "pull"
      ? interpolate(frame, [0, Math.max(30, durationInFrames)], [1.048, 1.0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 1;

  const p1 = interpolate(frame, [isHook ? 0 : 2, Math.max(24, durationInFrames - 8)], [isHook ? 0.3 : 0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pop = (at = 0.15) => {
    if (isHook && at <= 0.2) return 1;
    if (at <= 0.16) {
      const s = spring({ frame: Math.max(0, (t - Math.min(at, 0.02)) * fps), fps, config: { damping: 14, stiffness: 205 } });
      return 0.78 + s * 0.22;
    }
    if (t < at) return 0;
    return spring({ frame: (t - at) * fps, fps, config: { damping: 14, stiffness: 195 } });
  };
  return { t, entryOpacity, entryY, entryX, cameraScale, lightBloom, p1, pop };
}
