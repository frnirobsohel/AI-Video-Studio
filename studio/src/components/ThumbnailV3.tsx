import React from "react";
import { Img, staticFile } from "remotion";
import { loadAllFonts } from "../loadFonts";
import { Character2DRig, CharacterPose } from "./Character2DRig";

loadAllFonts();

export type ThumbVariant =
  | "default"
  | "part06"
  | "part07"
  | "part08"
  | "part09"
  | "part10"
  | "part11"
  | "part12"
  | "part13"
  | "part14";

export interface ThumbnailProps {
  variant?: ThumbVariant;
  bgMedia?: string;
  kicker?: string;
  headlineTop?: string;
  highlightHook?: string;
  subHook?: string;
  leftBadge?: string;
  rightBadge?: string;
  bottomPill?: string;
}

const VARIANT_PALETTE: Record<
  ThumbVariant,
  { glow: string; bar: string; kickerBg: string; highlightBg: string; pillStroke: string; pillText: string }
> = {
  default: {
    glow: "radial-gradient(circle at 76% 42%, rgba(46,74,232,0.30) 0%, rgba(230,59,46,0.12) 40%, rgba(7,11,20,0.96) 80%)",
    bar: "linear-gradient(90deg, #E63B2E 0%, #F2A541 60%, #FACC15 100%)",
    kickerBg: "#E63B2E",
    highlightBg: "#FACC15",
    pillStroke: "#FACC15",
    pillText: "#FACC15",
  },
  part06: {
    glow: "radial-gradient(circle at 74% 38%, rgba(250,204,21,0.28) 0%, rgba(56,189,248,0.12) 42%, rgba(7,11,20,0.97) 80%)",
    bar: "linear-gradient(90deg, #F59E0B 0%, #FACC15 55%, #38BDF8 100%)",
    kickerBg: "#B45309",
    highlightBg: "#FACC15",
    pillStroke: "#FACC15",
    pillText: "#FACC15",
  },
  part07: {
    glow: "radial-gradient(circle at 76% 42%, rgba(239,68,68,0.28) 0%, rgba(250,204,21,0.16) 44%, rgba(7,11,20,0.97) 80%)",
    bar: "linear-gradient(90deg, #DC2626 0%, #F97316 55%, #FACC15 100%)",
    kickerBg: "#DC2626",
    highlightBg: "#FACC15",
    pillStroke: "#F97316",
    pillText: "#FDBA74",
  },
  part08: {
    glow: "radial-gradient(circle at 76% 44%, rgba(16,185,129,0.28) 0%, rgba(250,204,21,0.16) 42%, rgba(7,11,20,0.97) 80%)",
    bar: "linear-gradient(90deg, #059669 0%, #10B981 55%, #FACC15 100%)",
    kickerBg: "#047857",
    highlightBg: "#FACC15",
    pillStroke: "#10B981",
    pillText: "#6EE7B7",
  },
  part09: {
    glow: "radial-gradient(circle at 75% 42%, rgba(139,92,246,0.30) 0%, rgba(16,185,129,0.16) 44%, rgba(7,11,20,0.97) 80%)",
    bar: "linear-gradient(90deg, #7C3AED 0%, #A855F7 50%, #10B981 100%)",
    kickerBg: "#6D28D9",
    highlightBg: "#FACC15",
    pillStroke: "#A78BFA",
    pillText: "#DDD6FE",
  },
  part10: {
    glow: "radial-gradient(circle at 75% 44%, rgba(16,185,129,0.30) 0%, rgba(250,204,21,0.14) 44%, rgba(7,11,20,0.97) 80%)",
    bar: "linear-gradient(90deg, #059669 0%, #34D399 50%, #FACC15 100%)",
    kickerBg: "#047857",
    highlightBg: "#FACC15",
    pillStroke: "#34D399",
    pillText: "#6EE7B7",
  },
  part11: {
    glow: "radial-gradient(circle at 76% 42%, rgba(239,68,68,0.28) 0%, rgba(56,189,248,0.16) 44%, rgba(7,11,20,0.97) 80%)",
    bar: "linear-gradient(90deg, #DC2626 0%, #F59E0B 50%, #38BDF8 100%)",
    kickerBg: "#B91C1C",
    highlightBg: "#FACC15",
    pillStroke: "#38BDF8",
    pillText: "#7DD3FC",
  },
  part12: {
    glow: "radial-gradient(circle at 76% 44%, rgba(56,189,248,0.32) 0%, rgba(250,204,21,0.14) 44%, rgba(7,11,20,0.97) 80%)",
    bar: "linear-gradient(90deg, #0284C7 0%, #38BDF8 55%, #FACC15 100%)",
    kickerBg: "#0369A1",
    highlightBg: "#FACC15",
    pillStroke: "#38BDF8",
    pillText: "#BAE6FD",
  },
  part13: {
    glow: "radial-gradient(circle at 76% 42%, rgba(245,158,11,0.30) 0%, rgba(16,185,129,0.15) 44%, rgba(7,11,20,0.97) 80%)",
    bar: "linear-gradient(90deg, #D97706 0%, #FACC15 55%, #10B981 100%)",
    kickerBg: "#B45309",
    highlightBg: "#FACC15",
    pillStroke: "#FACC15",
    pillText: "#FDE68A",
  },
  part14: {
    glow: "radial-gradient(circle at 75% 38%, rgba(250,204,21,0.36) 0%, rgba(245,158,11,0.18) 44%, rgba(7,11,20,0.97) 80%)",
    bar: "linear-gradient(90deg, #F59E0B 0%, #FACC15 50%, #FEF08A 100%)",
    kickerBg: "#B45309",
    highlightBg: "#FACC15",
    pillStroke: "#FACC15",
    pillText: "#FEF08A",
  },
};

const RightHeroIllustration: React.FC<{
  variant: ThumbVariant;
  leftBadge: string;
  rightBadge: string;
  bottomPill: string;
  pillStroke: string;
  pillText: string;
}> = ({ variant, leftBadge, rightBadge, bottomPill, pillStroke, pillText }) => {
  const font = "'Hind Siliguri', sans-serif";

  const badgesAndPill = (
    <>
      <rect x="6" y="14" width="150" height="44" rx="13" fill="#0D1426" stroke="#E63B2E" strokeWidth="2.8" />
      <text x="81" y="42" textAnchor="middle" fill="#FCA5A5" fontSize="18" fontWeight="700" fontFamily={font}>
        {leftBadge}
      </text>
      <rect x="164" y="14" width="150" height="44" rx="13" fill="#0D1426" stroke="#10B981" strokeWidth="2.8" />
      <text x="239" y="42" textAnchor="middle" fill="#6EE7B7" fontSize="18" fontWeight="700" fontFamily={font}>
        {rightBadge}
      </text>
      <rect x="40" y="256" width="240" height="48" rx="12" fill="#0D1426" stroke={pillStroke} strokeWidth="3" />
      <text x="160" y="287" textAnchor="middle" fill={pillText} fontSize="22" fontWeight="700" fontFamily={font}>
        {bottomPill}
      </text>
    </>
  );

  if (variant === "part06") {
    return (
      <svg width="530" height="550" viewBox="0 0 320 320">
        {/* Empty Dark Auditorium Seat Rows */}
        {[178, 202, 226].map((ry, rowIdx) => (
          <g key={ry} opacity={0.45 + rowIdx * 0.14}>
            {[26, 62, 98, 222, 258].map((sx) => (
              <g key={sx}>
                <rect x={sx - 13} y={ry - 10} width="26" height="16" rx="5" fill="#1E293B" stroke="#334155" strokeWidth="1.4" />
                <rect x={sx - 15} y={ry + 4} width="30" height="5" rx="2.5" fill="#0F172A" />
              </g>
            ))}
          </g>
        ))}
        {/* Golden Spotlight Cone from Ceiling */}
        <polygon points="160,64 78,248 242,248" fill="rgba(250,204,21,0.16)" />
        <ellipse cx="160" cy="242" rx="74" ry="12" fill="rgba(250,204,21,0.22)" />
        {/* Silent Desk + Glowing Blueprint */}
        <rect x="196" y="190" width="76" height="10" rx="4" fill="#334155" />
        <rect x="206" y="170" width="54" height="22" rx="4" fill="#1E3A8A" stroke="#FACC15" strokeWidth="2" />
        <line x1="215" y1="178" x2="250" y2="178" stroke="#FACC15" strokeWidth="2" />
        <line x1="215" y1="185" x2="240" y2="185" stroke="#93C5FD" strokeWidth="2" />
        {/* Determined Hero Working Alone Under Spotlight */}
        <Character2DRig x={132} y={150} scale={0.78} pose="idle_hero" expression="determined" jacketColor="#1E293B" shirtColor="#FACC15" />
        {badgesAndPill}
      </svg>
    );
  }

  if (variant === "part07") {
    return (
      <svg width="530" height="550" viewBox="0 0 320 320">
        <defs>
          <radialGradient id="thumb07HeroGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#F97316" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#070B14" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="thumb07CradleGlow" cx="50%" cy="60%" r="52%">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#070B14" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Top Comparison Badges With Balanced Stroke Weights */}
        <rect x="6" y="14" width="150" height="44" rx="13" fill="#0D1426" stroke="#E63B2E" strokeWidth="2.8" />
        <text x="81" y="42" textAnchor="middle" fill="#FCA5A5" fontSize="18" fontWeight="700" fontFamily={font}>
          অকাল প্রচার ✕
        </text>
        <rect x="164" y="14" width="150" height="44" rx="13" fill="#0D1426" stroke="#10B981" strokeWidth="2.8" />
        <text x="239" y="42" textAnchor="middle" fill="#6EE7B7" fontSize="18" fontWeight="700" fontFamily={font}>
          নিরাপদ সুরক্ষা ✓
        </text>

        {/* Left Side: Storm Cloud Directly Beneath Red Warning Badge */}
        <g transform="translate(8, 22) scale(0.74)">
          <path d="M52,112 C42,112 36,104 38,94 C40,84 52,80 62,84 C70,70 94,70 104,84 C116,80 130,88 128,100 C128,109 120,112 110,112 Z" fill="#334155" stroke="#64748B" strokeWidth="2.4" />
          <path d="M84,110 L75,126 L86,126 L78,142" fill="none" stroke="#FACC15" strokeWidth="3.5" strokeLinejoin="round" />
          {[48, 66, 108].map((rx) => (
            <line key={rx} x1={rx} y1={116} x2={rx - 8} y2={132} stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
          ))}
        </g>

        {/* Grounded Soft Floor Horizon Cleanly 32px ABOVE Bottom Pill */}
        <ellipse cx="164" cy="224" rx="138" ry="10" fill="#000000" opacity="0.45" />
        <line x1="26" y1="224" x2="302" y2="224" stroke="#FACC15" strokeWidth="1.6" opacity="0.34" strokeLinecap="round" />

        {/* Right Side: Tall Grounded Golden Sanctuary Dome Directly Below Green Badge */}
        <ellipse cx="232" cy="176" rx="74" ry="56" fill="url(#thumb07CradleGlow)" />
        <path d="M166,224 C166,112 298,112 298,224 Z" fill="rgba(250,204,21,0.08)" stroke="#FACC15" strokeWidth="3.2" strokeDasharray="8 6" />
        <g transform="translate(232, 192) scale(0.88)">
          <path d="M-38,18 Q0,34 38,18" fill="none" stroke="#92400E" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M-32,-8 L32,-8 L26,18 L-26,18 Z" fill="#B45309" stroke="#FDE68A" strokeWidth="2" />
          <ellipse cx="4" cy="-10" rx="22" ry="11" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.6" />
          <circle cx="-12" cy="-14" r="10.5" fill="#FDE2C8" stroke="#D97706" strokeWidth="1.5" />
          <path d="M-17,-14 Q-15,-12 -13,-14" fill="none" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M-11,-14 Q-9,-12 -7,-14" fill="none" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Feathered Backlight + Hero Positioned Cleanly Above Floor (>=32px Above Bottom Pill, Matching Yellow Shirt!) */}
        <ellipse cx="106" cy="158" rx="64" ry="74" fill="url(#thumb07HeroGlow)" />
        <Character2DRig x={106} y={146} scale={0.56} pose="stop_palm" expression="sad" rimGold={false} jacketColor="#1E293B" shirtColor="#FACC15" />

        {/* Bottom Pill With Clean 32px Breathing Room Below Floor */}
        <rect x="40" y="256" width="240" height="48" rx="12" fill="#0D1426" stroke={pillStroke} strokeWidth="3" />
        <text x="160" y="287" textAnchor="middle" fill={pillText} fontSize="22" fontWeight="700" fontFamily={font}>
          {bottomPill}
        </text>
      </svg>
    );
  }

  if (variant === "part08") {
    return (
      <svg width="530" height="550" viewBox="0 0 320 320">
        <defs>
          <radialGradient id="thumb08Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.24" />
            <stop offset="60%" stopColor="#FACC15" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#070B14" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Grounded Soft Floor Horizon Cleanly 32px ABOVE Bottom Pill */}
        <ellipse cx="164" cy="224" rx="138" ry="10" fill="#000000" opacity="0.45" />
        <line x1="26" y1="224" x2="302" y2="224" stroke="#10B981" strokeWidth="1.6" opacity="0.34" strokeLinecap="round" />
        {/* Glowing Open Daily Diary + Golden Pen (Zero Extra Cluttered Badge!) */}
        <ellipse cx="222" cy="158" rx="84" ry="64" fill="url(#thumb08Glow)" />
        <g transform="translate(222, 162) rotate(-5) scale(0.96)">
          <path d="M-62,-36 L-4,-30 L-4,34 L-62,28 Z" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2.5" />
          <path d="M4,-30 L62,-36 L62,28 L4,34 Z" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" />
          <line x1="-50" y1="-16" x2="-14" y2="-13" stroke="#047857" strokeWidth="3" strokeLinecap="round" />
          <line x1="-50" y1="-2" x2="-14" y2="1" stroke="#047857" strokeWidth="3" strokeLinecap="round" />
          <line x1="-50" y1="12" x2="-22" y2="15" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
          <line x1="14" y1="-14" x2="50" y2="-17" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
          <line x1="14" y1="0" x2="48" y2="-3" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
          <circle cx="44" cy="14" r="9" fill="#10B981" />
          <path d="M40,14 L43,17 L49,10" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          {/* Golden Fountain Pen */}
          <g transform="translate(36, -34) rotate(32)">
            <rect x="-4" y="-26" width="8" height="44" rx="3" fill="#FACC15" stroke="#92400E" strokeWidth="1.5" />
            <polygon points="-4,18 4,18 0,28" fill="#0F172A" />
          </g>
        </g>
        {/* Feathered Backlight + Brand Yellow Shirt Hero Cleanly 32px Above Pill */}
        <ellipse cx="96" cy="156" rx="64" ry="74" fill="url(#thumb08Glow)" />
        <Character2DRig x={96} y={146} scale={0.56} pose="raise_hand" expression="happy" rimGold={false} jacketColor="#1E293B" shirtColor="#FACC15" />
        {badgesAndPill}
      </svg>
    );
  }

  if (variant === "part09") {
    return (
      <svg width="530" height="550" viewBox="0 0 320 320">
        <defs>
          <radialGradient id="thumb09Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.24" />
            <stop offset="60%" stopColor="#10B981" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#070B14" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Grounded Soft Floor Horizon Cleanly 32px ABOVE Bottom Pill */}
        <ellipse cx="164" cy="224" rx="138" ry="10" fill="#000000" opacity="0.45" />
        <line x1="26" y1="224" x2="302" y2="224" stroke="#A78BFA" strokeWidth="1.6" opacity="0.34" strokeLinecap="round" />
        {/* Big Glowing Mind Toggle Switch (ON = Green) + Calm Waveform (Zero Colliding Extra Badge!) */}
        <ellipse cx="224" cy="152" rx="82" ry="68" fill="url(#thumb09Glow)" />
        <rect x="174" y="92" width="114" height="50" rx="25" fill="#065F46" stroke="#10B981" strokeWidth="3" />
        <circle cx="262" cy="117" r="19" fill="#FACC15" />
        <path d="M255,117 L260,122 L270,111" fill="none" stroke="#064E3B" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="230" cy="178" r="40" fill="rgba(167,139,250,0.10)" stroke="#8B5CF6" strokeWidth="2.2" strokeDasharray="6 6" />
        <path d="M180,178 Q195,158 210,178 T240,178 T270,178 T288,178" fill="none" stroke="#A78BFA" strokeWidth="3.5" strokeLinecap="round" />
        {/* Feathered Backlight + Brand Yellow Shirt Hero (Clean Natural Pose, Zero Head Overlap!) */}
        <ellipse cx="96" cy="156" rx="64" ry="74" fill="url(#thumb09Glow)" />
        <Character2DRig x={96} y={146} scale={0.56} pose="hands_hip" expression="happy" rimGold={false} jacketColor="#1E293B" shirtColor="#FACC15" />
        {badgesAndPill}
      </svg>
    );
  }

  if (variant === "part10") {
    return (
      <svg width="530" height="550" viewBox="0 0 320 320">
        <defs>
          <radialGradient id="thumb10Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.24" />
            <stop offset="60%" stopColor="#FACC15" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#070B14" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="164" cy="224" rx="138" ry="10" fill="#000000" opacity="0.45" />
        <line x1="26" y1="224" x2="302" y2="224" stroke="#34D399" strokeWidth="1.6" opacity="0.34" strokeLinecap="round" />
        {/* Underground Glowing Root Cross-Section Card on Right Cleanly Grounded Above Floor */}
        <rect x="166" y="82" width="134" height="140" rx="18" fill="#0B1626" stroke="#FACC15" strokeWidth="2.5" />
        <line x1="166" y1="142" x2="300" y2="142" stroke="#10B981" strokeWidth="3" />
        <path d="M233,142 V112 Q215,96 227,90 Q237,104 233,112 Q251,96 239,90 Q229,104 233,112" fill="#10B981" />
        <path d="M233,142 C223,166 196,182 184,208 M233,142 C243,166 270,182 282,208 M233,142 V212" fill="none" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
        {/* Feathered Backlight + Brand Yellow Shirt Confident Hero */}
        <ellipse cx="96" cy="156" rx="64" ry="74" fill="url(#thumb10Glow)" />
        <Character2DRig x={96} y={146} scale={0.56} pose="hands_hip" expression="determined" rimGold={false} jacketColor="#1E293B" shirtColor="#FACC15" />
        {badgesAndPill}
      </svg>
    );
  }

  if (variant === "part11") {
    return (
      <svg width="530" height="550" viewBox="0 0 320 320">
        <defs>
          <radialGradient id="thumb11Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.24" />
            <stop offset="60%" stopColor="#10B981" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#070B14" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="164" cy="224" rx="138" ry="10" fill="#000000" opacity="0.45" />
        <line x1="26" y1="224" x2="302" y2="224" stroke="#38BDF8" strokeWidth="1.6" opacity="0.34" strokeLinecap="round" />
        {/* Clean Visual Metaphor (Zero Redundant 4-Pill Stacking): Calm Green Focus Shield Repelling Red Noise */}
        <ellipse cx="228" cy="154" rx="76" ry="66" fill="url(#thumb11Glow)" />
        <g transform="translate(230, 152)">
          <circle r="56" fill="rgba(16,185,129,0.10)" stroke="#10B981" strokeWidth="3" strokeDasharray="8 6" />
          <path d="M0,-38 L34,-22 V6 C34,28 18,44 0,52 C-18,44 -34,28 -34,6 V-22 Z" fill="#064E3B" stroke="#10B981" strokeWidth="3.2" />
          <path d="M-12,6 L-3,16 L16,-8" fill="none" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Tiny Blocked Red X Badge Top-Left */}
          <circle cx="-44" cy="-36" r="15" fill="#DC2626" stroke="#FCA5A5" strokeWidth="2.2" />
          <path d="M-50,-42 L-38,-30 M-38,-42 L-50,-30" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
        </g>
        {/* Feathered Backlight + Brand Yellow Shirt Resolute Hero */}
        <ellipse cx="96" cy="156" rx="64" ry="74" fill="url(#thumb11Glow)" />
        <Character2DRig x={96} y={146} scale={0.56} pose="stop_palm" expression="determined" rimGold={false} jacketColor="#1E293B" shirtColor="#FACC15" />
        {badgesAndPill}
      </svg>
    );
  }

  if (variant === "part12") {
    return (
      <svg width="530" height="550" viewBox="0 0 320 320">
        <defs>
          <radialGradient id="thumb12Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.24" />
            <stop offset="60%" stopColor="#FACC15" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#070B14" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="164" cy="224" rx="138" ry="10" fill="#000000" opacity="0.45" />
        <line x1="26" y1="224" x2="302" y2="224" stroke="#38BDF8" strokeWidth="1.6" opacity="0.34" strokeLinecap="round" />
        {/* Iconic Clean Iceberg Metaphor Grounded Above Floor (Zero Micro-Text!) */}
        <ellipse cx="232" cy="156" rx="78" ry="66" fill="url(#thumb12Glow)" />
        <line x1="164" y1="138" x2="302" y2="138" stroke="#38BDF8" strokeWidth="2.8" strokeDasharray="6 5" />
        <polygon points="233,86 204,138 262,138" fill="#E0F2FE" stroke="#FACC15" strokeWidth="2.8" />
        <polygon points="204,138 262,138 290,192 233,222 176,192" fill="rgba(56,189,248,0.28)" stroke="#38BDF8" strokeWidth="2.8" />
        <path d="M214,174 L228,188 L254,160" fill="none" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Feathered Backlight + Brand Yellow Shirt Hero */}
        <ellipse cx="96" cy="156" rx="64" ry="74" fill="url(#thumb12Glow)" />
        <Character2DRig x={96} y={146} scale={0.56} pose="hands_hip" expression="determined" rimGold={false} jacketColor="#1E293B" shirtColor="#FACC15" />
        {badgesAndPill}
      </svg>
    );
  }

  if (variant === "part13") {
    return (
      <svg width="530" height="550" viewBox="0 0 320 320">
        <defs>
          <radialGradient id="thumb13Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0.24" />
            <stop offset="60%" stopColor="#10B981" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#070B14" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="176" cy="224" rx="116" ry="10" fill="#000000" opacity="0.45" />
        <line x1="60" y1="224" x2="294" y2="224" stroke="#FACC15" strokeWidth="1.6" opacity="0.34" strokeLinecap="round" />
        {/* Signed Golden Personal Oath Scroll with Red Wax Seal (Generous Spacing Away From Headline Bar!) */}
        <ellipse cx="234" cy="156" rx="78" ry="64" fill="url(#thumb13Glow)" />
        <g transform="translate(234, 152) rotate(-4) scale(0.96)">
          <rect x="-64" y="-48" width="128" height="96" rx="14" fill="#FFFBEB" stroke="#FACC15" strokeWidth="3.5" />
          <line x1="-44" y1="-22" x2="36" y2="-22" stroke="#92400E" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="-44" y1="-4" x2="24" y2="-4" stroke="#B45309" strokeWidth="3.8" strokeLinecap="round" />
          <line x1="-44" y1="14" x2="10" y2="14" stroke="#B45309" strokeWidth="3.8" strokeLinecap="round" />
          <circle cx="34" cy="20" r="16" fill="#DC2626" stroke="#FACC15" strokeWidth="2.8" />
          <path d="M28,20 L32,25 L41,15" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* Feathered Backlight + Brand Yellow Shirt Hero (Shifted Slightly Right For Generous Margin!) */}
        <ellipse cx="110" cy="156" rx="62" ry="72" fill="url(#thumb13Glow)" />
        <Character2DRig x={110} y={148} scale={0.54} pose="hands_hip" expression="happy" rimGold={false} jacketColor="#1E293B" shirtColor="#FACC15" />
        {badgesAndPill}
      </svg>
    );
  }

  if (variant === "part14") {
    return (
      <svg width="530" height="550" viewBox="0 0 320 320">
        <defs>
          <radialGradient id="thumb14Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#070B14" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Grand Finale Golden Spotlight Terminating Cleanly On Grounded Horizon y=224 (32px ABOVE Bottom Pill!) */}
        <polygon points="160,64 62,224 258,224" fill="rgba(250,204,21,0.16)" />
        <ellipse cx="164" cy="224" rx="138" ry="10" fill="#000000" opacity="0.45" />
        <line x1="26" y1="224" x2="302" y2="224" stroke="#FACC15" strokeWidth="2" opacity="0.42" strokeLinecap="round" />
        {/* Floating 3-Peak Golden Crown Above Summit */}
        <g transform="translate(230, 118)">
          <polygon points="-32,15 -26,-16 -11,-2 0,-22 11,-2 26,-16 32,15" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="-32" y="15" width="64" height="9" rx="4" fill="#F59E0B" />
          <circle cx="0" cy="4" r="3.5" fill="#FFFBEB" />
        </g>
        {/* Golden Summit Pedestal Grounded Cleanly At y=224 (32px Above Pill!) */}
        <polygon points="182,224 198,178 262,178 278,224" fill="#1E293B" stroke="#FACC15" strokeWidth="3" />
        <text x="230" y="210" textAnchor="middle" fill="#FACC15" fontSize="22" fontWeight="800" fontFamily={font}>১৪</text>
        {/* Feathered Backlight + Brand Yellow Shirt Celebrating Hero */}
        <ellipse cx="100" cy="156" rx="64" ry="74" fill="url(#thumb14Glow)" />
        <Character2DRig x={100} y={146} scale={0.56} pose="victory_peak" expression="happy" rimGold={false} jacketColor="#1E293B" shirtColor="#FACC15" />
        {badgesAndPill}
      </svg>
    );
  }

  const pose: CharacterPose = "present";
  return (
    <svg width="520" height="540" viewBox="0 0 320 320">
      <circle cx="160" cy="154" r="134" fill="rgba(250,204,21,0.08)" stroke="#E63B2E" strokeWidth="3" strokeDasharray="10 8" />
      <Character2DRig x={160} y={142} scale={0.78} pose={pose} expression="determined" jacketColor="#1E293B" shirtColor="#FACC15" />
      {badgesAndPill}
    </svg>
  );
};

export const ThumbnailV3: React.FC<ThumbnailProps> = ({
  variant = "default",
  bgMedia,
  kicker = "সফলতার গোপন সূত্র • পর্ব ০৬",
  headlineTop = "কেউ দেখছে না?",
  highlightHook = "তবুও কাজ করো!",
  subHook = "হাততালি ছাড়াই এগিয়ে চলাই প্রকৃত শৃঙ্খলা",
  leftBadge = "শুধু পোস্ট ×",
  rightBadge = "নীরব কাজ ✓",
  bottomPill = "প্রকৃত শৃঙ্খলা!",
}) => {
  const pal = VARIANT_PALETTE[variant] || VARIANT_PALETTE.default;

  return (
    <div
      style={{
        position: "relative",
        width: 1280,
        height: 720,
        backgroundColor: "#070B14",
        overflow: "hidden",
      }}
    >
      {/* Episode-Distinct Radial Glow */}
      <div style={{ position: "absolute", inset: 0, background: pal.glow }} />

      {bgMedia ? (
        <>
          <Img
            src={staticFile(bgMedia)}
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: "58%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 18%",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, rgba(7,11,20,0.96) 0%, rgba(7,11,20,0.88) 48%, rgba(7,11,20,0.42) 78%, rgba(7,11,20,0.18) 100%)",
            }}
          />
        </>
      ) : (
        <div
          style={{
            position: "absolute",
            top: 38,
            right: 36,
            width: 550,
            height: 636,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <RightHeroIllustration
            variant={variant}
            leftBadge={leftBadge}
            rightBadge={rightBadge}
            bottomPill={bottomPill}
            pillStroke={pal.pillStroke}
            pillText={pal.pillText}
          />
        </div>
      )}

      {/* Top accent bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          background: pal.bar,
        }}
      />

      {/* Left Hook Column */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 52,
          bottom: 52,
          width: 710,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 30,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignSelf: "flex-start",
            alignItems: "center",
            gap: 12,
            padding: "10px 22px",
            backgroundColor: pal.kickerBg,
            borderRadius: 8,
            boxShadow: "0 10px 26px rgba(0,0,0,0.45)",
          }}
        >
          <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: "#ffffff" }} />
          <span
            style={{
              fontFamily: "'Hind Siliguri', 'Noto Sans Bengali', sans-serif",
              fontSize: 24,
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: "0px",
            }}
          >
            {kicker}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontFamily: "'Hind Siliguri', 'Noto Sans Bengali', sans-serif",
              fontSize: 66,
              fontWeight: 700,
              color: "#EAE5D9",
              lineHeight: 1.15,
              letterSpacing: "0px",
            }}
          >
            {headlineTop}
          </div>

          <div
            style={{
              display: "inline-block",
              alignSelf: "flex-start",
              backgroundColor: pal.highlightBg,
              padding: "14px 30px",
              borderRadius: 8,
              boxShadow: "0 14px 36px rgba(0,0,0,0.45)",
            }}
          >
            <span
              style={{
                fontFamily: "'Hind Siliguri', 'Noto Sans Bengali', sans-serif",
                fontSize: 74,
                fontWeight: 700,
                color: "#090D16",
                lineHeight: 1.1,
                letterSpacing: "0px",
                whiteSpace: "nowrap",
              }}
            >
              {highlightHook}
            </span>
          </div>

          <div
            style={{
              fontFamily: "'Hind Siliguri', 'Noto Sans Bengali', sans-serif",
              fontSize: 33,
              fontWeight: 600,
              color: "#CBD5E1",
              letterSpacing: "0px",
              marginTop: 6,
            }}
          >
            {subHook}
          </div>
        </div>
      </div>
    </div>
  );
};
