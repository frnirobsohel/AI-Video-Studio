import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Character2DRig } from "./Character2DRig";
import { BellIcon, CursorArrow, FourPointSparkle, GlowOrb, IconCross, KeyIcon, MegaphoneIcon, PadlockIcon, RippleRing, WarningTriangle } from "./MotionProps2D";
import { clamp } from "../utils/animMotion";

interface SceneProps {
  type: string;
  label: string;
  title: string;
  durationInFrames: number;
  globalStartFrame: number;
  totalDurationFrames: number;
  beatIndex: number;
  totalBeats: number;
}

const FONT = "'Hind Siliguri', 'Noto Sans Bengali', sans-serif";
const LATIN_FONT = "'Plus Jakarta Sans', sans-serif";

// Dark Cinematic + Golden Light Minimalist Palette
const BG_DEEP = "#070B14";
const BG_STUDY = "#0C1222";
const BG_TENSION = "#140B12";
const BG_EMERALD = "#071412";
const FLOOR_DARK = "#0A101D";
const SURFACE = "#111827";
const INK = "#F8FAFC";
const MUTED = "#94A3B8";
const GOLD = "#FACC15";
const GOLD_WARM = "#F59E0B";
const RED = "#E63B2E";
const RED_SOFT = "#FCA5A5";
const GREEN = "#10B981";
const BLUE = "#38BDF8";

// Sparse subtle ambient dust (strictly minimalist)
const DUST = Array.from({ length: 12 }, (_, i) => ({
  x: ((i * 197 + 75) % 940) + 70,
  y0: (i * 271) % 1920,
  r: 2 + (i % 3) * 1.2,
  speed: 0.55 + (i % 4) * 0.3,
  op: 0.14 + (i % 3) * 0.06,
}));

const FLOOR_Y = 1545;

const Bn: React.FC<{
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

/** Clean minimalist dark speech/story bubble with dialogue-synced pop(t, at) */
const StoryBubble: React.FC<{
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
}> = ({
  x,
  y,
  w = 680,
  h = 128,
  text,
  at = 0.15,
  t,
  fps,
  bg = SURFACE,
  border = GOLD,
  tc = INK,
  tail = true,
  instant = false,
}) => {
  if (!instant && t < at) return null;
  const s = instant ? 1 : spring({ frame: Math.max(0, (t - at) * fps), fps, config: { damping: 14, stiffness: 170 } });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {tail ? <path d={`M -22 ${h / 2 - 4} L 0 ${h / 2 + 34} L 22 ${h / 2 - 4} Z`} fill={bg} stroke={border} strokeWidth="3.5" strokeLinejoin="round" /> : null}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="32" fill={bg} stroke={border} strokeWidth="3.5" />
      {tail ? <rect x="-20" y={h / 2 - 8} width="40" height="10" fill={bg} /> : null}
      <Bn x={0} y={17} s={48} c={tc}>
        {text}
      </Bn>
    </g>
  );
};

/** Bold minimalist Check/Cross circular stamp */
const CircleMark: React.FC<{ x: number; y: number; ok?: boolean; at?: number; t: number; fps: number; k?: number }> = ({
  x,
  y,
  ok = false,
  at = 0.2,
  t,
  fps,
  k = 1,
}) => {
  if (t < at) return null;
  const s = spring({ frame: Math.max(0, (t - at) * fps), fps, config: { damping: 12, stiffness: 190 } }) * k;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="64" fill={ok ? GREEN : RED} />
      <path
        d={ok ? "M -26 2 L -6 22 L 30 -20" : "M -24 -24 L 24 24 M 24 -24 L -24 24"}
        stroke="#FFFFFF"
        strokeWidth="14"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
};

/** Clean lower stage cover for Waist-Up Close-Up beats so torsos NEVER poke awkwardly behind subtitles */
const CloseUpBottomMask: React.FC<{ bg?: string }> = ({ bg = BG_DEEP }) => (
  <g>
    <rect x="0" y="1510" width="1080" height="410" fill={bg} />
    <rect x="0" y="1430" width="1080" height="82" fill={bg} opacity={0.55} />
    <rect x="0" y="1472" width="1080" height="42" fill={bg} opacity={0.82} />
    <line x1="140" y1="1512" x2="940" y2="1512" stroke={GOLD} strokeWidth="2" opacity={0.22} strokeLinecap="round" />
  </g>
);

/** Minimalist Dark Study Room backdrop (2-3 simple calm shapes, zero clutter) */
const DarkStudyRoom: React.FC<{ gFrame: number; accent?: string }> = ({ gFrame, accent = GOLD }) => (
  <g>
    <rect width="1080" height="1920" fill={BG_STUDY} />
    <circle cx="540" cy="940" r="480" fill={accent} opacity={0.07} />
    <g transform="translate(86 350)" opacity={0.55}>
      <rect width="230" height="290" rx="14" fill="#091326" stroke="rgba(250,204,21,0.28)" strokeWidth="6" />
      <path d="M 115 0 V 290 M 0 145 H 230" stroke="rgba(250,204,21,0.22)" strokeWidth="4" />
      <circle cx={68 + Math.sin(gFrame * 0.02) * 8} cy="72" r="24" fill={GOLD} opacity={0.75} />
    </g>
    <g transform={`translate(970 ${FLOOR_Y})`} opacity={0.45}>
      <path d="M 0 -75 Q -76 -168 -18 -225 Q 4 -158 0 -75 Q 20 -195 72 -200 Q 70 -115 0 -75" fill="#14532D" />
      <path d="M -42 -78 H 42 L 28 0 H -28 Z" fill="#78350F" />
    </g>
    <rect y={FLOOR_Y} width="1080" height={1920 - FLOOR_Y} fill={FLOOR_DARK} />
    <line x1="0" y1={FLOOR_Y} x2="1080" y2={FLOOR_Y} stroke={accent} strokeWidth="3" opacity={0.28} />
  </g>
);

/** Minimalist Night Sky + Curved Hill backdrop */
const DarkNightHill: React.FC<{ gFrame: number; topColor?: string; hillColor?: string; stars?: boolean }> = ({
  gFrame,
  topColor = "#080D1B",
  hillColor = "#0D1526",
  stars = true,
}) => (
  <g>
    <rect width="1080" height="1920" fill={topColor} />
    <circle cx="540" cy="840" r="460" fill={GOLD} opacity={0.06} />
    {stars
      ? Array.from({ length: 18 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 389 + 55) % 1020}
            cy={((i * 193) % 720) + 120}
            r={2.5 + Math.sin(gFrame * 0.08 + i) * 1.4}
            fill={i % 3 === 0 ? GOLD : "#FFFFFF"}
            opacity={0.38}
          />
        ))
      : null}
    <path d={`M 0 ${FLOOR_Y + 12} Q 300 ${FLOOR_Y - 62} 620 ${FLOOR_Y + 6} T 1080 ${FLOOR_Y - 12} V 1920 H 0 Z`} fill={hillColor} />
  </g>
);

/** Minimalist Focus Spotlight backdrop */
const FocusBackdrop: React.FC<{ bg?: string; glow?: string; floor?: boolean }> = ({
  bg = BG_DEEP,
  glow = GOLD,
  floor = true,
}) => (
  <g>
    <rect width="1080" height="1920" fill={bg} />
    <circle cx="540" cy="960" r="470" fill={glow} opacity={0.08} />
    {floor ? (
      <>
        <rect y={FLOOR_Y} width="1080" height={1920 - FLOOR_Y} fill={FLOOR_DARK} />
        <line x1="90" y1={FLOOR_Y} x2="990" y2={FLOOR_Y} stroke={glow} strokeWidth="2.5" opacity={0.28} strokeLinecap="round" />
      </>
    ) : null}
  </g>
);

/** Bangladeshi Taka Gold Coin (৳) */
const TakaCoin: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 46 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={GOLD} stroke="#B45309" strokeWidth="8" />
    <circle r={r * 0.76} fill="none" stroke="#FEF08A" strokeWidth="2.5" opacity={0.7} />
    <Bn x={0} y={r * 0.36} s={r * 1.05} c="#78350F" w={800}>
      ৳
    </Bn>
  </g>
);

/** Minimalist Warm Glowing Idea Bulb */
const GlowBulb: React.FC<{ x: number; y: number; t: number; fps: number; at?: number; instant?: boolean }> = ({
  x,
  y,
  t,
  fps,
  at = 0.2,
  instant = false,
}) => {
  const s = instant ? 1 : spring({ frame: Math.max(0, (t - at) * fps), fps, config: { damping: 14 } });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="118" fill={GOLD} opacity={0.14 + Math.sin(t * 4) * 0.04} />
      <circle r="68" fill={GOLD} />
      <circle cx="-18" cy="-22" r="16" fill="#FEF9C3" opacity={0.8} />
      <rect x="-32" y="58" width="64" height="46" rx="12" fill="#475569" />
      <line x1="-22" y1="74" x2="22" y2="74" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
      <line x1="-18" y1="88" x2="18" y2="88" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
};

export const Part4WisdomScene: React.FC<SceneProps> = ({
  type,
  durationInFrames,
  globalStartFrame,
  totalDurationFrames,
  beatIndex,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const gFrame = globalStartFrame + frame;
  const isHook = beatIndex === 0;

  // Smooth entry fade (Frame 0 Hook & rapid 1.13s punchline locked at opacity 1!)
  const entryOpacity = isHook || type === "strict_never_x" ? 1 : interpolate(t, [0, 0.18], [0.6, 1], { extrapolateRight: "clamp" });
  const p1 = interpolate(frame, [isHook ? 0 : 2, Math.max(24, durationInFrames - 8)], [isHook ? 0.3 : 0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pop = (at = 0.15) => (isHook && at <= 0.2 ? 1 : spring({ frame: Math.max(0, (t - at) * fps), fps, config: { damping: 14, stiffness: 165 } }));
  const globalPct = Math.min(100, (gFrame / Math.max(1, totalDurationFrames)) * 100);

  // Calibrated native 1080x1920 vertical anchors (zero subtitle collisions!)
  const MED_Y = 1050;  // scale 3.55 -> feet at 1545
  const PAIR_Y = 1106; // scale 3.15 -> feet at 1545
  const BIG_Y = 1295;  // scale 4.65 -> head/shoulders fill mid-stage; lower torso cleanly masked above 1510

  const renderCanvas = () => {
    switch (type) {
      /* 1. HOOK: Dark Study Room + Hero + glowing bulb + 2 curious silhouettes (instant Frame 0!) */
      case "share_every_plan_q":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} />
            <Character2DRig x={200} y={1135} scale={2.95} pose="shrug" silhouetteOnly rimGold={false} hair="side" frameOffset={4} />
            <Character2DRig x={880} y={1135} scale={2.95} pose="point_left" silhouetteOnly rimGold={false} hair="bun" frameOffset={11} />
            <Character2DRig x={540} y={MED_Y} scale={3.55} pose="hug_plan" expression="determined" />
            <GlowBulb x={540} y={565} t={t} fps={fps} instant />
            <StoryBubble x={540} y={280} w={760} text="সবাইকে কি বলা উচিত?" t={t} fps={fps} instant />
          </>
        );

      /* 2. WAIST-UP CLOSE-UP: Instant 1.13s crimson punchline + red X + clean bottom mask */
      case "strict_never_x":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} floor={false} />
            <Character2DRig x={540} y={BIG_Y} scale={4.65} pose="stop_palm" expression="determined" />
            <CloseUpBottomMask bg={BG_TENSION} />
            <CircleMark x={540} y={620} ok={false} at={0.02} t={t} fps={fps} k={2.15} />
            <StoryBubble x={540} y={290} w={540} text="একদমই না!" bg={RED} border={RED_SOFT} tc="#FFFFFF" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 3. WIDE: Hero holding glowing orb separated by clean crimson divider from confused crowd */
      case "cant_understand_wall":
        return (
          <>
            <FocusBackdrop />
            <Character2DRig x={285} y={PAIR_Y} scale={3.15} pose="hug_plan" expression="determined" />
            <GlowOrb x={285} y={615 + Math.sin(gFrame * 0.1) * 12} r={54} frame={gFrame} />
            <rect x="530" y="450" width="20" height={FLOOR_Y - 450} rx="10" fill="rgba(230,59,46,0.22)" stroke={RED} strokeWidth="4" />
            <Character2DRig x={785} y={PAIR_Y} scale={3.1} pose="shrug" silhouetteOnly rimGold={false} hair="cap" frameOffset={6} />
            <Bn x={785} y={650} s={120} c={RED_SOFT} opacity={pop(0.2)}>?</Bn>
            <StoryBubble x={540} y={280} w={760} text="সবাই স্বপ্ন বুঝবে না" border={RED} at={0.18} t={t} fps={fps} />
          </>
        );

      /* 4. WIDE: Hero holding dream orb vs 2 distracted phone-watchers + mid-beat indifference pings */
      case "no_need_to_care":
        return (
          <>
            <FocusBackdrop glow={BLUE} />
            <Character2DRig x={255} y={PAIR_Y} scale={3.12} pose="hug_plan" expression="determined" />
            <GlowOrb x={255} y={610 + Math.sin(gFrame * 0.1) * 10} r={46} frame={gFrame} />
            <Character2DRig x={675} y={1135} scale={2.95} pose="hands_hip" silhouetteOnly rimGold={false} hair="side" frameOffset={4} />
            <Character2DRig x={890} y={1135} scale={2.95} pose="idle_hero" silhouetteOnly rimGold={false} hair="bun" frameOffset={10} />
            {/* Glowing minimalist phones cleanly at reading height */}
            {[625, 840].map((px, idx) => (
              <g key={idx} transform={`translate(${px} 1185) rotate(-10)`}>
                <rect x="-30" y="-50" width="60" height="100" rx="12" fill={SURFACE} stroke={BLUE} strokeWidth="5" />
                <line x1="-16" y1="-20" x2="16" y2="-20" stroke={BLUE} strokeWidth="6" strokeLinecap="round" />
                <line x1="-16" y1="0" x2="10" y2="0" stroke={MUTED} strokeWidth="5" strokeLinecap="round" />
              </g>
            ))}
            {/* Timed mid-beat visual reaction right on "প্রয়োজনও অনুভব করবে না" (+2.15s) */}
            {t >= 2.15 ? (
              <g transform={`translate(780 ${690 + Math.sin(gFrame * 0.12) * 8}) scale(${pop(2.15)})`}>
                <rect x="-118" y="-44" width="236" height="84" rx="28" fill={SURFACE} stroke={BLUE} strokeWidth="4" />
                {[-38, 0, 38].map((dx, i) => (
                  <circle key={dx} cx={dx} cy={-2} r={10} fill={BLUE} opacity={0.45 + ((Math.floor(gFrame / 7) + i) % 3 === 0 ? 0.55 : 0)} />
                ))}
              </g>
            ) : null}
            <StoryBubble x={540} y={280} w={780} text="কেউ বোঝার প্রয়োজন ভাববে না" border={BLUE} at={0.18} t={t} fps={fps} />
          </>
        );

      /* 5. EVOLVING STORY SCENE (Merged #05+#06): Hero reflects ("একবার ভেবে দেখো") -> Storefront rises smoothly */
      case "start_biz_announcement": {
        const revealBiz = interpolate(t, [1.25, 1.85], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const heroX = interpolate(revealBiz, [0, 1], [540, 820]);
        const heroScale = interpolate(revealBiz, [0, 1], [3.55, 2.9]);
        const heroY = interpolate(revealBiz, [0, 1], [MED_Y, 1140]);
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            {t < 1.65 ? (
              <RippleRing x={540} y={960} r={220} progress={(frame % 42) / 42} stroke={GOLD} spread={160} maxOpacity={0.32 * (1 - revealBiz)} />
            ) : null}
            {t >= 1.35 ? (
              <g transform={`translate(390 1120) scale(${pop(1.38)})`}>
                {/* Storefront foundation step */}
                <rect x="-270" y="405" width="540" height="24" rx="8" fill="#1E293B" />
                <rect x="-250" y="-120" width="500" height="528" rx="18" fill={SURFACE} stroke={GREEN} strokeWidth="7" />
                {/* Striped architectural awning */}
                <path d="M -285 -120 L -235 -245 H 235 L 285 -120 Z" fill={GREEN} />
                {[-150, -50, 50, 150].map((ax) => (
                  <line key={ax} x1={ax * 0.85} y1="-245" x2={ax} y2="-120" stroke="#064E3B" strokeWidth="14" opacity={0.5} />
                ))}
                {/* Glowing shop door + warm lit display window */}
                <rect x="-195" y="125" width="165" height="280" rx="12" fill="#064E3B" stroke={GOLD} strokeWidth="4.5" />
                <circle cx="-60" cy="272" r="10" fill={GOLD} />
                <rect x="20" y="125" width="180" height="165" rx="12" fill="rgba(250,204,21,0.16)" stroke={GOLD} strokeWidth="4" />
                <line x1="24" y1="205" x2="196" y2="205" stroke={GOLD} strokeWidth="3" opacity={0.45} />
                <line x1="110" y1="128" x2="110" y2="286" stroke={GOLD} strokeWidth="3" opacity={0.45} />
                <Bn x={0} y={-20} s={56} c={GOLD}>আমার ব্যবসা</Bn>
              </g>
            ) : null}
            <Character2DRig
              x={heroX}
              y={heroY}
              scale={heroScale}
              pose={t < 1.45 ? "think_hand" : "cheer"}
              expression={t < 1.45 ? "determined" : "happy"}
            />
            {t < 1.4 ? (
              <StoryBubble x={540} y={280} w={620} text="একবার ভেবে দেখো" at={0.05} t={t} fps={fps} />
            ) : (
              <StoryBubble x={540} y={280} w={680} text="নিজের ব্যবসা শুরু করব!" border={GREEN} at={1.4} t={t} fps={fps} />
            )}
          </>
        );
      }

      /* 7. WAIST-UP CLOSE-UP: Critic warning + red plunging risk chart filling mid-stage */
      case "crowd_warns_risk":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} floor={false} />
            {/* Minimalist plunging risk line right above critic (zero dead space!) */}
            <path
              d="M 270 550 L 440 620 L 530 570 L 790 735"
              fill="none"
              stroke={RED}
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDashoffset={1 - clamp(p1 * 1.5)}
            />
            <WarningTriangle x={790} y={620} size={86} frame={gFrame} />
            <Character2DRig x={500} y={BIG_Y} scale={4.65} pose="point_left" jacketColor="#334155" shirtColor="#94A3B8" hair="bald" glasses expression="smug" rimGold={false} />
            <CloseUpBottomMask bg={BG_TENSION} />
            <StoryBubble x={540} y={310} w={640} h={146} text="ব্যবসায় অনেক ঝুঁকি!" bg={RED} border={RED_SOFT} tc="#FFFFFF" at={0.18} t={t} fps={fps} />
          </>
        );

      /* 8. WIDE: Falling Bangladeshi ৳ Coins + Joyful Hero */
      case "financial_freedom_goal":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <TakaCoin key={i} x={120 + i * 140} y={((t * 250 + i * 190) % 920) + 320} r={42} />
            ))}
            <Character2DRig x={540} y={MED_Y} scale={3.5} pose="victory_peak" expression="happy" />
            <StoryBubble x={540} y={280} w={740} text="আর্থিক স্বাধীনতা চাই!" border={GREEN} at={0.25} t={t} fps={fps} />
          </>
        );

      /* 9. WAIST-UP CLOSE-UP: Skeptic + shrinking dream circle in upper-mid stage (zero dead space!) */
      case "limit_small_dream":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={GOLD_WARM} floor={false} />
            {/* Shrinking dream circle squeezed by red caliper bars above skeptic */}
            <circle cx={540} cy={650} r={148 - clamp(p1) * 44} fill="rgba(250,204,21,0.08)" stroke={GOLD} strokeWidth="8" strokeDasharray="22 14" />
            <rect x={374 + clamp(p1) * 52} y={510} width="16" height="280" rx="8" fill={RED} />
            <rect x={690 - clamp(p1) * 52} y={510} width="16" height="280" rx="8" fill={RED} />
            <Character2DRig x={540} y={BIG_Y} scale={4.65} pose="hands_hip" jacketColor="#475569" shirtColor="#CBD5E1" hair="bun" expression="smug" rimGold={false} />
            <CloseUpBottomMask bg={BG_TENSION} />
            <StoryBubble x={540} y={310} w={760} h={146} text="এত বড় স্বপ্ন দেখার দরকার কী?" border={RED} tc={RED_SOFT} at={0.18} t={t} fps={fps} />
          </>
        );

      /* 10. WAIST-UP CLOSE-UP + HUGE GOLDEN KEY (balanced, cleanly masked above subtitle) */
      case "important_truth_key":
        return (
          <>
            <FocusBackdrop floor={false} />
            <KeyIcon x={540} y={665} scale={3.8} rot={-8 + Math.sin(gFrame * 0.1) * 4} color={GOLD} frame={gFrame} />
            <FourPointSparkle x={330} y={620} r={24 + Math.sin(gFrame * 0.2) * 6} fill={GOLD} />
            <FourPointSparkle x={755} y={695} r={20 + Math.cos(gFrame * 0.2) * 5} fill={GOLD} />
            <Character2DRig x={540} y={BIG_Y + 35} scale={4.55} pose="raise_hand" expression="determined" />
            <CloseUpBottomMask bg={BG_DEEP} />
            <StoryBubble x={540} y={290} w={720} text="একটা বিষয় মনে রাখা জরুরি" at={0.22} t={t} fps={fps} />
          </>
        );

      /* 10. DARK STUDY ROOM: Hero & Bearded Mentor + Exact Word-Synced Green Checkmark on "শত্রু হয়ে যায় না" */
      case "critic_not_enemy":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={BLUE} />
            <Character2DRig x={300} y={PAIR_Y} scale={3.15} pose="idle_hero" expression="determined" />
            <Character2DRig x={770} y={PAIR_Y} scale={3.15} pose="hands_hip" jacketColor="#334155" shirtColor={BLUE} hair="side" glasses beard rimGold={false} />
            {t < 2.45 ? (
              <g transform={`translate(540 610) scale(${pop(0.35)})`}>
                <circle r="54" fill="rgba(250,204,21,0.14)" stroke={GOLD} strokeWidth="5" />
                <Bn x={0} y={20} s={64} c={GOLD}>?</Bn>
              </g>
            ) : (
              <CircleMark x={540} y={610} ok at={2.5} t={t} fps={fps} k={1.45} />
            )}
            {t < 2.45 ? (
              <StoryBubble x={540} y={280} w={740} text="পরিকল্পনার সমালোচনা?" border={GOLD} at={0.12} t={t} fps={fps} />
            ) : (
              <StoryBubble x={540} y={280} w={740} text="সমালোচক মানেই শত্রু নয়" border={GREEN} at={2.45} t={t} fps={fps} />
            )}
          </>
        );

      /* 12. NIGHT ROAD: Bearded Elder pointing LEFT with glowing lantern beam (zero right-edge clipping!) */
      case "experience_warning_lamp":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <Character2DRig x={250 + p1 * 55} y={PAIR_Y} scale={3.12} pose="walk_forward" expression="determined" />
            <Character2DRig x={800} y={PAIR_Y} scale={3.12} pose="point_left" jacketColor="#334155" shirtColor={GOLD} hair="bald" glasses beard />
            {/* Glowing Brass Lantern hanging from Mentor's left hand pointing toward pothole */}
            <polygon points="565,1095 405,1540 645,1540" fill={GOLD} opacity={0.18} />
            <g transform="translate(565 1095)">
              <rect x="-24" y="-32" width="48" height="64" rx="12" fill={GOLD} stroke="#B45309" strokeWidth="6" />
              <circle r="14" fill="#FEF9C3" />
            </g>
            <ellipse cx="525" cy={FLOOR_Y} rx="86" ry="22" fill={BG_DEEP} stroke={GOLD} strokeWidth="6" />
            <StoryBubble x={540} y={280} w={760} text="অভিজ্ঞতা থেকে সতর্কতা" at={0.2} t={t} fps={fps} />
          </>
        );

      /* 13. WIDE CONTRAST: Snug Dashed Red Cage + Twinkling Open Stars Outside */
      case "narrow_cage_judge":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            {/* Open starry sky outside the cramped cage */}
            <FourPointSparkle x={200} y={530} r={24 + Math.sin(gFrame * 0.2) * 5} fill={GOLD} />
            <FourPointSparkle x={880} y={560} r={20 + Math.cos(gFrame * 0.2) * 4} fill={GOLD} />
            <FourPointSparkle x={540} y={480} r={28 + Math.sin(gFrame * 0.18) * 5} fill={GOLD} />
            {/* Cramped restrictive cage snugly framing critic */}
            <rect x="315" y="750" width="450" height={FLOOR_Y - 750} rx="26" fill="rgba(230,59,46,0.07)" stroke={RED} strokeWidth="10" strokeDasharray="34 22" />
            <Character2DRig x={540} y={PAIR_Y} scale={3.12} pose="think_hand" jacketColor="#475569" shirtColor="#94A3B8" expression="sad" hair="cap" rimGold={false} />
            <StoryBubble x={540} y={280} w={780} text="নিজের গণ্ডি দিয়ে বিচার করে" border={RED} tc={RED_SOFT} at={0.2} t={t} fps={fps} />
          </>
        );

      /* 14. WIDE + SWEEPING MAGNIFYING GLASS: Zero clipped right arm + clean face framing */
      case "learn_to_read_people":
        return (
          <>
            <FocusBackdrop />
            <Character2DRig x={290} y={PAIR_Y} scale={3.12} pose="sad_slump" jacketColor="#475569" shirtColor="#94A3B8" expression="sad" rimGold={false} />
            <Character2DRig x={790} y={PAIR_Y} scale={3.12} pose="hands_hip" jacketColor="#0F766E" shirtColor={GOLD} hair="bun" expression="happy" />
            <g transform={`translate(${540 + Math.sin(t * 2.2) * 230} 820)`}>
              <circle r="136" fill="rgba(250,204,21,0.12)" stroke={GOLD} strokeWidth="20" />
              <line x1="98" y1="98" x2="196" y2="196" stroke={GOLD_WARM} strokeWidth="30" strokeLinecap="round" />
            </g>
            <StoryBubble x={540} y={280} w={640} text="মানুষ চিনতে শেখো!" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.06} t={t} fps={fps} />
          </>
        );

      /* 15. DARK STUDY ROOM: Hero & Advisor beside grounded table (with legs + blueprint) + glowing bulb */
      case "right_circle_share":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} />
            <Character2DRig x={285} y={PAIR_Y} scale={3.12} pose="hug_plan" expression="happy" />
            <Character2DRig x={795} y={PAIR_Y} scale={3.12} pose="hands_hip" jacketColor="#0F766E" shirtColor={GOLD} hair="bun" expression="happy" />
            {/* Grounded wooden study table with legs + glowing plan sheet */}
            <rect x="440" y="1302" width="18" height={FLOOR_Y - 1302} rx="6" fill="#451A03" />
            <rect x="622" y="1302" width="18" height={FLOOR_Y - 1302} rx="6" fill="#451A03" />
            <rect x="408" y="1276" width="264" height="28" rx="10" fill="#78350F" stroke={GOLD} strokeWidth="4" />
            <rect x="466" y="1258" width="148" height="18" rx="6" fill={GOLD} opacity={0.85} />
            <GlowBulb x={540} y={660} t={t} fps={fps} at={0.35} />
            <StoryBubble x={540} y={280} w={720} text="সঠিক মানুষের সাথে ভাগ করো" at={0.25} t={t} fps={fps} />
          </>
        );

      /* 15. NEW SPLIT BEAT: Rejecting empty praise ("যারা শুধু তোমার প্রশংসা করবে না") */
      case "not_just_flattery":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={GOLD_WARM} />
            <Character2DRig x={305} y={PAIR_Y} scale={3.12} pose="hands_hip" expression="determined" />
            <Character2DRig x={775} y={PAIR_Y} scale={3.12} pose="cheer" jacketColor="#475569" shirtColor="#94A3B8" hair="side" expression="happy" rimGold={false} />
            {/* Empty golden praise stars stamped out with red X right on "করবে না" */}
            <g transform={`translate(540 620) scale(${pop(0.35)})`} opacity={t >= 1.4 ? 0.35 : 0.95}>
              <FourPointSparkle x={-82} y={20} r={34} fill={GOLD} />
              <FourPointSparkle x={0} y={-28} r={46} fill={GOLD} />
              <FourPointSparkle x={82} y={20} r={34} fill={GOLD} />
            </g>
            <CircleMark x={540} y={620} ok={false} at={1.42} t={t} fps={fps} k={1.45} />
            <StoryBubble x={540} y={280} w={660} text="শুধু প্রশংসা নয়!" border={RED} tc={RED_SOFT} at={0.08} t={t} fps={fps} />
          </>
        );

      /* 16. CONCRETE STORY PROP: Plan Document Sheet with Red Mistake Circle ("প্রয়োজনে ভুলগুলোও ধরিয়ে দেবে") */
      case "truth_over_flattery":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GREEN} />
            <g transform={`translate(445 880) scale(${pop(0.05)})`}>
              <rect x="-270" y="-270" width="540" height="510" rx="28" fill="#1E293B" stroke={GOLD} strokeWidth="6" />
              {[-180, -100, 60, 140].map((ly) => (
                <rect key={ly} x="-210" y={ly} width="420" height="24" rx="12" fill="#475569" />
              ))}
              <rect x="-210" y="-20" width="420" height="24" rx="12" fill={RED} />
              {t > 0.25 ? (
                <ellipse
                  cy="-8"
                  rx="246"
                  ry="52"
                  fill="none"
                  stroke={RED}
                  strokeWidth="12"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={1 - clamp((t - 0.25) * 1.4)}
                />
              ) : null}
            </g>
            <Character2DRig x={845} y={1145} scale={2.85} pose="point_left" jacketColor="#0F766E" shirtColor={GOLD} hair="bun" expression="determined" />
            <StoryBubble x={540} y={280} w={680} text="প্রয়োজনে ভুল ধরিয়ে দেবে" border={GREEN} at={0.05} t={t} fps={fps} />
          </>
        );

      /* 17. STAGGERED CONTRAST: Cleanly Spaced Blindfolded Yes-Men + Word-Synced Red X on "সমর্থন না করে" */
      case "reject_blind_yes":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            <Character2DRig x={185} y={1175} scale={2.65} pose="cheer" jacketColor="#475569" shirtColor="#94A3B8" blindfold rimGold={false} />
            <Character2DRig x={895} y={1175} scale={2.65} pose="cheer" jacketColor="#475569" shirtColor="#94A3B8" blindfold hair="side" rimGold={false} />
            <Character2DRig x={540} y={PAIR_Y} scale={3.15} pose="hands_hip" expression="determined" />
            <StoryBubble x={540} y={320} w={740} text="“সব ঠিক!” “দারুণ!”" border={MUTED} at={0.12} t={t} fps={fps} />
            <CircleMark x={540} y={620} ok={false} at={1.75} t={t} fps={fps} k={1.55} />
          </>
        );

      /* 18. CONCRETE PRACTICAL QUESTIONS: 3 Staggered Checklist Bubbles + Hero */
      case "reality_check_scale":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GREEN} />
            {["খরচ কত?", "ক্রেতা কারা?", "ঝুঁকি কী?"].map((q, idx) => (
              <g key={q}>
                <StoryBubble x={615} y={270 + idx * 188} w={580} h={124} text={q} border={GREEN} tail={false} at={0.12 + idx * 0.6} t={t} fps={fps} />
                <CircleMark x={215} y={270 + idx * 188} ok at={0.24 + idx * 0.6} t={t} fps={fps} k={0.9} />
              </g>
            ))}
            <Character2DRig x={540} y={1100} scale={3.18} pose="think_hand" expression="determined" />
          </>
        );

      /* 19. EVOLVING STORY SCENE (Merged #19+#20): "মনে রেখো!" -> Dark Raincloud descends on "ভুল মানুষের মন্তব্য" */
      case "wrong_person_detour": {
        const isStorm = t >= 1.15;
        const stormP = spring({ frame: Math.max(0, (t - 1.15) * fps), fps, config: { damping: 14, stiffness: 150 } });
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor={isStorm ? "#0D111C" : "#080D1B"} hillColor={isStorm ? "#141926" : "#0D1526"} stars={!isStorm} />
            {!isStorm ? (
              <RippleRing x={540} y={960} r={220} progress={(frame % 26) / 26} stroke={GOLD} spread={170} maxOpacity={0.45} />
            ) : null}
            <Character2DRig
              x={540}
              y={PAIR_Y}
              scale={3.15}
              pose={isStorm ? "sad_slump" : "raise_hand"}
              expression={isStorm ? "sad" : "determined"}
              sweat={isStorm}
            />
            {isStorm ? (
              <>
                <g transform={`translate(${Math.sin(t * 3) * 14} ${-220 * (1 - stormP)})`} fill="#334155">
                  <circle cx="420" cy="600" r="105" />
                  <circle cx="550" cy="555" r="135" />
                  <circle cx="685" cy="605" r="95" />
                  <rect x="420" y="600" width="265" height="100" />
                </g>
                {Array.from({ length: 10 }, (_, i) => (
                  <line
                    key={i}
                    x1={380 + i * 36}
                    y1={720 + ((t * 420 + i * 79) % 210)}
                    x2={370 + i * 36}
                    y2={760 + ((t * 420 + i * 79) % 210)}
                    stroke={BLUE}
                    strokeWidth="7"
                    strokeLinecap="round"
                    opacity={0.75 * stormP}
                  />
                ))}
              </>
            ) : null}
            {!isStorm ? (
              <StoryBubble x={540} y={290} w={540} text="মনে রেখো!" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
            ) : (
              <StoryBubble x={540} y={280} w={680} text="একটি ভুল মন্তব্য" bg={RED} border={RED_SOFT} tc="#FFFFFF" at={1.18} t={t} fps={fps} />
            )}
          </>
        );
      }

      /* 21. KINETIC STEP-BY-STEP STAIR CLIMB: Cleanly terminated above subtitle zone! */
      case "right_mentor_rocket": {
        const climb = clamp(t / Math.max(2.5, durationInFrames / fps - 0.6));
        const stepIdx = Math.min(3, Math.floor(climb * 3.8));
        const stairBaseY = FLOOR_Y;
        const heroClimbX = 210 + climb * 650;
        const heroClimbY = stairBaseY - stepIdx * 145 - 372;
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <circle cx="880" cy="340" r="95" fill={GOLD} opacity={0.85} />
            <FourPointSparkle x={880} y={340} r={44 + Math.sin(gFrame * 0.2) * 8} fill="#FEF9C3" />
            {/* 4 Ascending Golden Stairs cleanly grounded at FLOOR_Y = 1545 (zero bleed behind subtitle!) */}
            <path
              d={`M 80 ${FLOOR_Y} H 320 V ${FLOOR_Y - 145} H 560 V ${FLOOR_Y - 290} H 800 V ${FLOOR_Y - 435} H 1000 V ${FLOOR_Y} Z`}
              fill="#1E293B"
              stroke={GOLD}
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <Character2DRig x={heroClimbX} y={heroClimbY} scale={2.65} pose="victory_peak" expression="happy" />
            <StoryBubble x={430} y={300} w={660} text="সঠিক পরামর্শ" bg={GREEN} border={GOLD} tc="#FFFFFF" at={0.2} t={t} fps={fps} />
          </>
        );
      }

      /* 22. WAIST-UP CLOSE-UP + GOLDEN PADLOCK (balanced & cleanly masked above subtitle) */
      case "no_need_broadcast":
        return (
          <>
            <FocusBackdrop floor={false} />
            <PadlockIcon x={540} y={665} size={146} open={0} color={GOLD} frame={gFrame} />
            <Character2DRig x={540} y={BIG_Y + 35} scale={4.55} pose="hug_plan" expression="determined" />
            <CloseUpBottomMask bg={BG_DEEP} />
            <StoryBubble x={540} y={280} w={760} text="সব কথা সবাইকে নয়" at={0.2} t={t} fps={fps} />
          </>
        );

      /* 22. EVOLVING 3-MENTOR SCENE (Merged #23+#24): "যোগ্য মানুষ বেছে নাও" -> Word-Synced "অভিজ্ঞতা / সততা / পরামর্শ" */
      case "three_mentor_traits":
        return (
          <>
            <FocusBackdrop />
            {[
              { label: "অভিজ্ঞতা", x: 205, y: 740, pose: "hands_hip" as const, jacket: "#334155", hair: "bald" as const, glasses: true, beard: true, at: 2.25 },
              { label: "সততা", x: 540, y: 540, pose: "hug_plan" as const, jacket: "#0F766E", hair: "bun" as const, glasses: false, beard: false, at: 3.1 },
              { label: "পরামর্শ", x: 875, y: 740, pose: "idle_hero" as const, jacket: "#1D4ED8", hair: "side" as const, glasses: true, beard: false, at: 3.75 },
            ].map((m) => (
              <g key={m.label}>
                <Character2DRig x={m.x} y={1155} scale={2.8} pose={m.pose} jacketColor={m.jacket} shirtColor={GOLD} hair={m.hair} glasses={m.glasses} beard={m.beard} expression="happy" />
                <StoryBubble x={m.x} y={m.y} w={300} h={110} text={m.label} bg={GOLD} border={GOLD} tc={BG_DEEP} at={m.at} t={t} fps={fps} />
              </g>
            ))}
            {t < 1.8 ? (
              <>
                <CircleMark x={540} y={560} ok at={0.45} t={t} fps={fps} k={1.25} />
                <StoryBubble x={540} y={260} w={680} text="যোগ্য মানুষ বেছে নাও" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.08} t={t} fps={fps} />
              </>
            ) : (
              <StoryBubble x={540} y={260} w={680} text="যে ৩টি গুণ দেখবে" at={1.82} t={t} fps={fps} />
            )}
          </>
        );

      /* 23. GROUNDED GOLDEN BALANCE SCALE: No early "স্বপ্ন" spoiler; tips on "সেটাই সব নয়" (+2.45s)! */
      case "trust_vs_share": {
        const shiftP = interpolate(t, [2.25, 2.85], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const tilt = interpolate(shiftP, [0, 1], [-8, 5]) + Math.sin(t * 2.2) * 2.5;
        return (
          <>
            <FocusBackdrop />
            <g transform={`translate(540 1125) scale(${pop(0.12)})`}>
              <path d="M 0 -380 V 420 M -175 420 H 175" fill="none" stroke={GOLD} strokeWidth="22" strokeLinecap="round" />
              <g transform={`translate(0 -300) rotate(${tilt})`}>
                <path d="M -290 0 H 290" fill="none" stroke={GOLD} strokeWidth="22" strokeLinecap="round" />
                <path d="M -290 0 L -385 245 Q -290 330 -195 245 Z" fill="rgba(56,189,248,0.16)" stroke={BLUE} strokeWidth="14" strokeLinejoin="round" />
                <path
                  d="M 290 0 L 195 245 Q 290 330 385 245 Z"
                  fill={shiftP > 0.4 ? "rgba(250,204,21,0.22)" : "rgba(250,204,21,0.08)"}
                  stroke={GOLD}
                  strokeWidth="14"
                  strokeLinejoin="round"
                />
                <Bn x={-290} y={262} s={44} c={BLUE}>বিশ্বাস</Bn>
                <Bn x={290} y={268} s={shiftP > 0.4 ? 72 : 56} c={GOLD}>?</Bn>
              </g>
            </g>
            {t >= 2.4 ? (
              <>
                <FourPointSparkle x={830} y={760} r={28 + Math.sin(gFrame * 0.25) * 6} fill={GOLD} />
                <StoryBubble x={540} y={280} w={760} text="সেটাই সব নয়..." border={GOLD} at={2.4} t={t} fps={fps} />
              </>
            ) : (
              <StoryBubble x={540} y={280} w={760} text="কাকে বিশ্বাস করছ?" border={BLUE} at={0.12} t={t} fps={fps} />
            )}
          </>
        );
      }

      /* 26. DARK STUDY ROOM + WAIST-UP CLOSE-UP + GLOWING ORB (cleanly masked above subtitle) */
      case "speak_dream_carefully":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} />
            <Character2DRig x={540} y={BIG_Y} scale={4.65} pose="hug_plan" expression="determined" />
            <CloseUpBottomMask bg={BG_STUDY} />
            <GlowOrb x={540} y={635 + Math.sin(gFrame * 0.1) * 12} r={54} frame={gFrame} />
            <StoryBubble x={540} y={280} w={760} text="স্বপ্নটা কাকে বলছ?" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.2} t={t} fps={fps} />
          </>
        );

      /* 25. HISTORY LEDGER PAGE: Evenly paced writing lines across 4.73s! */
      case "history_silent_giants":
        return (
          <>
            <FocusBackdrop bg="#110E0B" glow={GOLD_WARM} />
            <g transform={`translate(410 885) scale(${pop(0.12)})`}>
              <rect x="-250" y="-310" width="500" height="620" rx="22" fill="#1C1917" stroke={GOLD} strokeWidth="6" />
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const lw = clamp((t - 0.15 - i * 0.55) * 1.8) * 380;
                return <rect key={i} x="-190" y={-220 + i * 84} width={lw} height="22" rx="11" fill={i === 0 ? GOLD : "#78716C"} />;
              })}
            </g>
            <Character2DRig x={845} y={1145} scale={2.85} pose="hands_hip" jacketColor="#334155" shirtColor={GOLD} hair="bald" glasses beard />
            <StoryBubble x={540} y={270} w={660} text="ইতিহাস আমাদের শেখায়" at={0.18} t={t} fps={fps} />
          </>
        );

      /* 26. STARRY NIGHT SKYSCRAPER: 8-Story Tower + Word-Synced Muted Megaphone on "ঘোষণা দেওয়ার প্রয়োজন হয় না" */
      case "build_without_noise": {
        const floors = Math.min(8, Math.floor(t * 2.1) + 1);
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#060B18" hillColor="#0D1526" />
            {Array.from({ length: floors }, (_, i) => (
              <g key={i}>
                <rect x={580 + i * 8} y={FLOOR_Y - 102 - i * 102} width={380 - i * 16} height="94" rx="8" fill="#1E293B" stroke={GOLD} strokeWidth="4" />
                {[0, 1, 2].map((j) => (
                  <rect key={j} x={624 + i * 8 + j * 94} y={FLOOR_Y - 78 - i * 102} width="50" height="44" rx="6" fill={GOLD} opacity={0.85} />
                ))}
              </g>
            ))}
            {/* Subtle muted megaphone emblem crosses out right when "ঘোষণা" (+1.83s) is spoken */}
            <g opacity={0.88}>
              <MegaphoneIcon x={270} y={660} scale={2.2} rot={-12} color={MUTED} />
              <IconCross x={270} y={660} size={116} color={RED} progress={clamp((t - 1.65) * 1.4)} strokeWidth={5} />
            </g>
            <Character2DRig x={270} y={PAIR_Y} scale={3.15} pose="idle_hero" expression="happy" />
            <StoryBubble x={460} y={290} w={740} text="নীরবে কাজ, বড় সৃষ্টি" border={GREEN} at={0.22} t={t} fps={fps} />
          </>
        );
      }

      /* 27. WARM DAWN TEASER: "জানবে পরবর্তী পর্বে!" */
      case "part5_finale_teaser":
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#1A0F14" hillColor="#261318" />
            <Character2DRig x={320} y={PAIR_Y} scale={3.2} pose="climb_walk" expression="happy" />
            <PadlockIcon x={760} y={960} size={150} open={p1} color={GOLD} frame={gFrame} />
            <StoryBubble x={540} y={300} w={720} text="জানবে পরবর্তী পর্বে!" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.05} t={t} fps={fps} />
          </>
        );

      /* 30. BRAND OUTRO: Joyful Hero + Staggered "+ ফলো করুন" Button & Cursor Click */
      case "follow_page_dock":
      default:
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#120D1A" hillColor="#191326" />
            <Character2DRig x={320} y={PAIR_Y} scale={3.25} pose="cheer" expression="happy" />
            <g transform={`translate(755 960) scale(${pop(0.35)})`}>
              <BellIcon x={0} y={-145} scale={2.4} rot={Math.sin(gFrame * 0.3) * 10} color={GOLD} />
              <Bn x={0} y={-10} s={58} c={GOLD}>Kotha-কথা</Bn>
              <rect x="-185" y="45" width="370" height="110" rx="55" fill={GOLD} />
              <Bn x={0} y={118} s={50} c={BG_DEEP}>+ ফলো করুন</Bn>
            </g>
            {t > 0.7 ? <CursorArrow x={860} y={1130 - pop(0.75) * 48} scale={3.1} press={clamp((t - 1.1) * 4)} /> : null}
            <RippleRing x={755} y={1060} r={90} progress={(frame % 36) / 36} stroke={GOLD} spread={120} maxOpacity={0.5} />
            <StoryBubble x={540} y={290} w={720} text="যুক্ত থাকুন প্রতিদিন" at={0.12} t={t} fps={fps} />
          </>
        );
    }
  };

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        backgroundColor: BG_DEEP,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ opacity: entryOpacity }}>
        {renderCanvas()}
      </svg>

      {/* Soft Radial Edge Vignette (CSS only — zero SVG ID collisions) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 50% 45%, transparent 52%, rgba(0,0,0,0.42) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Sparse Soft Floating Golden Dust */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {DUST.map((pt, idx) => {
          const y = (((pt.y0 - gFrame * pt.speed) % 1920) + 1920) % 1920;
          return (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: pt.x,
                top: y,
                width: pt.r * 2,
                height: pt.r * 2,
                borderRadius: 999,
                backgroundColor: GOLD,
                opacity: pt.op,
              }}
            />
          );
        })}
      </div>

      {/* Top Hairline Progress Scrubber */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 6, backgroundColor: "rgba(255,255,255,0.07)" }}>
        <div style={{ width: `${globalPct}%`, height: "100%", backgroundColor: GOLD }} />
      </div>

      {/* Subtle Brand Watermark */}
      <div style={{ position: "absolute", top: 44, right: 42, opacity: 0.36 }}>
        <span style={{ fontFamily: `${FONT}, ${LATIN_FONT}`, fontSize: 24, fontWeight: 700, color: GOLD, letterSpacing: "0px" }}>
          Kotha-কথা
        </span>
      </div>
    </div>
  );
};
