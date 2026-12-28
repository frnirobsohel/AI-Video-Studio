import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Character2DRig } from "./Character2DRig";
import { BellIcon, CursorArrow, FourPointSparkle, GlowOrb, IconCross, KeyIcon, MegaphoneIcon, PadlockIcon, RippleRing } from "./MotionProps2D";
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

// Dark Cinematic + Golden Light Minimalist Palette (Series Identity Locked)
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
  fontSize?: number;
}> = ({
  x,
  y,
  w = 680,
  h = 128,
  text,
  at = 0.12,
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
  const s = instant ? 1 : spring({ frame: Math.max(0, (t - at) * fps), fps, config: { damping: 14, stiffness: 170 } });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {tail ? <path d={`M -22 ${h / 2 - 4} L 0 ${h / 2 + 34} L 22 ${h / 2 - 4} Z`} fill={bg} stroke={border} strokeWidth="3.5" strokeLinejoin="round" /> : null}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="32" fill={bg} stroke={border} strokeWidth="3.5" />
      {tail ? <rect x="-20" y={h / 2 - 8} width="40" height="10" fill={bg} /> : null}
      <Bn x={0} y={16} s={fontSize} c={tc}>
        {text}
      </Bn>
    </g>
  );
};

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

const CloseUpBottomMask: React.FC<{ bg?: string }> = ({ bg = BG_DEEP }) => (
  <g>
    <rect x="0" y="1510" width="1080" height="410" fill={bg} />
    <rect x="0" y="1430" width="1080" height="82" fill={bg} opacity={0.55} />
    <rect x="0" y="1472" width="1080" height="42" fill={bg} opacity={0.82} />
    <line x1="140" y1="1512" x2="940" y2="1512" stroke={GOLD} strokeWidth="2" opacity={0.22} strokeLinecap="round" />
  </g>
);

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

const GlowBulb: React.FC<{ x: number; y: number; scale?: number; lit?: boolean; t: number; fps: number; at?: number; instant?: boolean }> = ({
  x,
  y,
  scale = 1,
  lit = true,
  t,
  fps,
  at = 0.15,
  instant = false,
}) => {
  const s = (instant ? 1 : spring({ frame: Math.max(0, (t - at) * fps), fps, config: { damping: 14 } })) * scale;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {lit ? <circle r="126" fill={GOLD} opacity={0.16 + Math.sin(t * 4) * 0.04} /> : null}
      <circle r="68" fill={lit ? GOLD : "#334155"} stroke={lit ? "#FEF08A" : "#475569"} strokeWidth="4" />
      {lit ? (
        <>
          <path d="M -18 28 L -10 -6 L 0 10 L 10 -6 L 18 28" fill="none" stroke="#92400E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-18" cy="-22" r="14" fill="#FEF9C3" opacity={0.85} />
        </>
      ) : (
        <path d="M -20 -18 L 20 22 M 20 -18 L -20 22" stroke={RED} strokeWidth="7" strokeLinecap="round" />
      )}
      <rect x="-32" y="58" width="64" height="46" rx="12" fill="#475569" />
      <line x1="-22" y1="74" x2="22" y2="74" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
      <line x1="-18" y1="88" x2="18" y2="88" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
};

export const Part5DisciplineScene: React.FC<SceneProps> = ({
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

  const entryOpacity = isHook ? 1 : interpolate(t, [0, 0.18], [0.62, 1], { extrapolateRight: "clamp" });
  const p1 = interpolate(frame, [isHook ? 0 : 2, Math.max(24, durationInFrames - 8)], [isHook ? 0.3 : 0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pop = (at = 0.15) => (isHook && at <= 0.2 ? 1 : spring({ frame: Math.max(0, (t - at) * fps), fps, config: { damping: 14, stiffness: 165 } }));
  const globalPct = Math.min(100, (gFrame / Math.max(1, totalDurationFrames)) * 100);

  // Calibrated 1080x1920 vertical anchors (zero subtitle collisions!)
  const MED_Y = 1050;  // scale 3.55 -> feet at 1545
  const PAIR_Y = 1106; // scale 3.15 -> feet at 1545
  const BIG_Y = 1295;  // scale 4.65 -> cleanly masked above 1510

  const renderCanvas = () => {
    switch (type) {
      /* 1. HOOK (Frame 0 Instant): Study Room + Hero + Golden Globe of World-Changing Inventions */
      case "p5_inventions_hook":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} />
            <g transform={`translate(540 ${580 + Math.sin(gFrame * 0.08) * 10})`}>
              <circle r="136" fill={GOLD} opacity={0.12} />
              <circle r="92" fill="rgba(56,189,248,0.14)" stroke={GOLD} strokeWidth="6" />
              <ellipse rx="92" ry="34" fill="none" stroke={GOLD} strokeWidth="3.5" opacity={0.65} />
              <ellipse rx="38" ry="92" fill="none" stroke={GOLD} strokeWidth="3.5" opacity={0.65} />
              <line x1="-92" y1="0" x2="92" y2="0" stroke={GOLD} strokeWidth="3" opacity={0.5} />
              <FourPointSparkle x={-118} y={-76} r={24 + Math.sin(gFrame * 0.2) * 5} fill={GOLD} />
              <FourPointSparkle x={122} y={-64} r={20 + Math.cos(gFrame * 0.2) * 4} fill={BLUE} />
            </g>
            <Character2DRig x={540} y={MED_Y} scale={3.55} pose="think_hand" expression="determined" />
            <StoryBubble x={540} y={280} w={780} text="পৃথিবী বদলে দেওয়া আবিষ্কার!" t={t} fps={fps} instant />
          </>
        );

      /* 2. YEARS OF SILENT WORK: Hero at Grounded Desk under Golden Lamp + Year Counter */
      case "p5_years_silent_work": {
        const yearNum = t < 1.1 ? "১ বছর" : t < 2.2 ? "৩ বছর" : "৫+ বছর";
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} />
            {/* Overhead warm lamp cone */}
            <polygon points="540,460 220,1545 860,1545" fill={GOLD} opacity={0.07} />
            <path d="M 465 460 H 615 L 585 412 H 495 Z" fill="#1E293B" stroke={GOLD} strokeWidth="4" />
            {/* Minimalist Year Counter Pill */}
            <g transform={`translate(540 595) scale(${pop(0.15)})`}>
              <rect x="-150" y="-58" width="300" height="116" rx="22" fill={SURFACE} stroke={GOLD} strokeWidth="5" />
              <Bn x={0} y={18} s={54} c={GOLD}>{yearNum}</Bn>
            </g>
            <Character2DRig x={340} y={PAIR_Y} scale={3.12} pose="hug_plan" expression="determined" />
            {/* Grounded Workshop Desk */}
            <rect x="540" y="1285" width="20" height={FLOOR_Y - 1285} rx="6" fill="#451A03" />
            <rect x="850" y="1285" width="20" height={FLOOR_Y - 1285} rx="6" fill="#451A03" />
            <rect x="505" y="1255" width="400" height="32" rx="10" fill="#78350F" stroke={GOLD} strokeWidth="4" />
            <rect x="580" y="1215" width="160" height="40" rx="8" fill="#1E293B" stroke={GOLD} strokeWidth="3.5" />
            <FourPointSparkle x={660} y={1175} r={22 + Math.sin(gFrame * 0.25) * 5} fill={GOLD} />
            <StoryBubble x={540} y={270} w={760} text="বছরের পর বছর নীরব কাজ" at={0.12} t={t} fps={fps} />
          </>
        );
      }

      /* 3. WAIST-UP CLOSE-UP: Thomas Edison Vintage Inventor Portrait */
      case "p5_edison_portrait":
        return (
          <>
            <FocusBackdrop bg="#110E0B" glow={GOLD_WARM} floor={false} />
            <circle cx="540" cy="870" r="320" fill="rgba(250,204,21,0.08)" stroke={GOLD} strokeWidth="4" strokeDasharray="18 14" />
            <GlowBulb x={540} y={595} scale={0.9} lit t={t} fps={fps} at={0.2} />
            <Character2DRig x={540} y={BIG_Y + 35} scale={4.55} pose="hands_hip" jacketColor="#334155" shirtColor="#EAE5D9" hair="side" glasses beard expression="determined" />
            <CloseUpBottomMask bg="#110E0B" />
            <StoryBubble x={540} y={290} w={580} text="থমাস এডিসন" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.1} t={t} fps={fps} />
          </>
        );

      /* 4. LIGHTBULB EVOLUTION: Failed Dim Bulbs -> Blazing Golden Tungsten Lightbulb */
      case "p5_lightbulb_evolution":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <GlowBulb x={225} y={660} scale={0.72} lit={false} t={t} fps={fps} at={0.12} />
            <GlowBulb x={435} y={660} scale={0.72} lit={false} t={t} fps={fps} at={0.35} />
            <GlowBulb x={745} y={635} scale={1.45} lit t={t} fps={fps} at={0.75} />
            <FourPointSparkle x={590} y={520} r={28 + Math.sin(gFrame * 0.25) * 6} fill={GOLD} />
            <FourPointSparkle x={895} y={530} r={24 + Math.cos(gFrame * 0.25) * 5} fill="#FEF9C3" />
            <Character2DRig x={540} y={MED_Y} scale={3.45} pose="cheer" expression="happy" />
            <StoryBubble x={540} y={280} w={720} text="বৈদ্যুতিক বাতির গল্প" at={0.15} t={t} fps={fps} />
          </>
        );

      /* 5. WAIST-UP CLOSE-UP + GOLDEN KEY & LESSON BOOK */
      case "p5_important_lesson":
        return (
          <>
            <FocusBackdrop floor={false} />
            <KeyIcon x={540} y={660} scale={3.7} rot={-6 + Math.sin(gFrame * 0.1) * 4} color={GOLD} frame={gFrame} />
            <FourPointSparkle x={325} y={615} r={24 + Math.sin(gFrame * 0.2) * 5} fill={GOLD} />
            <FourPointSparkle x={755} y={690} r={20 + Math.cos(gFrame * 0.2) * 5} fill={GOLD} />
            <Character2DRig x={540} y={BIG_Y + 35} scale={4.55} pose="raise_hand" expression="determined" />
            <CloseUpBottomMask bg={BG_DEEP} />
            <StoryBubble x={540} y={290} w={660} text="গুরুত্বপূর্ণ শিক্ষা" at={0.15} t={t} fps={fps} />
          </>
        );

      /* 6. DREAM CLOUD CROSSED OUT RIGHT ON "স্বপ্ন দেখলে হয় না" (+1.85s) */
      case "p5_not_just_dream":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            {/* Dream cloud floating cleanly above Hero */}
            <g transform={`translate(540 ${620 + Math.sin(gFrame * 0.08) * 10})`} opacity={t >= 1.85 ? 0.35 : 0.92}>
              <circle cx="-110" cy="18" r="74" fill="#1E293B" stroke={GOLD} strokeWidth="5" />
              <circle cx="0" cy="-24" r="96" fill="#1E293B" stroke={GOLD} strokeWidth="5" />
              <circle cx="110" cy="18" r="74" fill="#1E293B" stroke={GOLD} strokeWidth="5" />
              <rect x="-110" y="18" width="220" height="74" fill="#1E293B" />
              <Bn x={0} y={14} s={48} c={GOLD}>স্বপ্ন</Bn>
            </g>
            <CircleMark x={540} y={615} ok={false} at={1.85} t={t} fps={fps} k={1.5} />
            <Character2DRig x={540} y={MED_Y} scale={3.5} pose="stop_palm" expression="determined" />
            <StoryBubble x={540} y={280} w={740} text="শুধু স্বপ্ন দেখলে হয় না" border={RED} tc={RED_SOFT} at={0.12} t={t} fps={fps} />
          </>
        );

      /* 7. PERSISTENCE: Hero Climbing Steadily Up Golden Steps Toward Summit Star */
      case "p5_stick_to_dream": {
        const climb = clamp(t / Math.max(2.0, durationInFrames / fps - 0.35));
        const stepIdx = Math.min(3, Math.floor(climb * 3.8));
        const heroX = 225 + climb * 580;
        const heroY = FLOOR_Y - stepIdx * 130 - 372;
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <circle cx="870" cy="360" r="88" fill={GOLD} opacity={0.85} />
            <FourPointSparkle x={870} y={360} r={42 + Math.sin(gFrame * 0.22) * 8} fill="#FEF9C3" />
            <path
              d={`M 80 ${FLOOR_Y} H 320 V ${FLOOR_Y - 130} H 560 V ${FLOOR_Y - 260} H 800 V ${FLOOR_Y - 390} H 1000 V ${FLOOR_Y} Z`}
              fill="#1E293B"
              stroke={GOLD}
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <Character2DRig x={heroX} y={heroY} scale={2.65} pose="climb_walk" expression="determined" />
            <StoryBubble x={430} y={290} w={680} text="স্বপ্নের পেছনে লেগে থাকো" border={GREEN} at={0.1} t={t} fps={fps} />
          </>
        );
      }

      /* 8. WAIST-UP CLOSE-UP: Mirror Reflection ("একবার নিজের জীবনের দিকে তাকিয়ে দেখো") */
      case "p5_look_own_life":
        return (
          <>
            <FocusBackdrop floor={false} />
            <rect x="240" y="490" width="600" height="960" rx="300" fill="rgba(56,189,248,0.06)" stroke={GOLD} strokeWidth="8" />
            <RippleRing x={540} y={920} r={220} progress={(frame % 42) / 42} stroke={GOLD} spread={150} maxOpacity={0.35} />
            <Character2DRig x={540} y={BIG_Y} scale={4.6} pose="think_hand" expression="determined" />
            <CloseUpBottomMask bg={BG_DEEP} />
            <StoryBubble x={540} y={280} w={740} text="নিজের জীবনের দিকে তাকাও" at={0.1} t={t} fps={fps} />
          </>
        );

      /* 9. STAGGERED 2-GOAL STAGE: Business (+0.3s) & New Skill (+2.45s) */
      case "p5_biz_and_skill":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={GREEN} />
            {/* Left Goal Card: Business Storefront pops right on "ব্যবসা" */}
            <g transform={`translate(285 655) scale(${pop(0.3)})`}>
              <rect x="-180" y="-115" width="360" height="230" rx="26" fill={SURFACE} stroke={GREEN} strokeWidth="6" />
              <path d="M -95 -38 L -75 -78 H 75 L 95 -38 Z" fill={GREEN} />
              <rect x="-80" y="-38" width="160" height="90" rx="10" fill="#064E3B" stroke={GOLD} strokeWidth="4" />
              <Bn x={0} y={92} s={40} c={GOLD}>নতুন ব্যবসা</Bn>
            </g>
            {/* Right Goal Card: Skill Badge pops right on "নতুন কোনো দক্ষতা" (+2.4s) */}
            {t >= 2.35 ? (
              <g transform={`translate(795 655) scale(${pop(2.38)})`}>
                <rect x="-180" y="-115" width="360" height="230" rx="26" fill={SURFACE} stroke={BLUE} strokeWidth="6" />
                <circle cx="0" cy="-22" r="46" fill="rgba(56,189,248,0.18)" stroke={BLUE} strokeWidth="7" strokeDasharray="16 10" />
                <circle cx="0" cy="-22" r="18" fill={GOLD} />
                <Bn x={0} y={92} s={40} c={BLUE}>নতুন দক্ষতা</Bn>
              </g>
            ) : null}
            <Character2DRig x={540} y={MED_Y} scale={3.45} pose="hug_plan" expression="happy" />
            <StoryBubble x={540} y={280} w={740} text="ব্যবসা ও নতুন দক্ষতা" border={GREEN} at={0.12} t={t} fps={fps} />
          </>
        );

      /* 10. BIG LIFE TRANSFORMATION: Rising Golden Arrow Behind Joyful Hero */
      case "p5_big_life_change": {
        const lift = clamp(p1 * 1.4);
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            {/* Bold Rising Golden Arrow Path */}
            <path
              d="M 180 1240 L 420 1000 L 580 1080 L 865 620"
              fill="none"
              stroke={GOLD}
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDashoffset={1 - lift}
            />
            {lift > 0.8 ? <polygon points="865,570 818,648 912,648" fill={GOLD} /> : null}
            <FourPointSparkle x={865} y={530} r={32 + Math.sin(gFrame * 0.25) * 6} fill={GOLD} />
            <Character2DRig x={540} y={MED_Y} scale={3.5} pose="victory_peak" expression="happy" />
            <StoryBubble x={540} y={280} w={700} text="জীবনে বড় পরিবর্তন" border={GOLD} at={0.15} t={t} fps={fps} />
          </>
        );
      }

      /* 11. CHAT-BUBBLE OVERLOAD: Endless Talk Bubbles + "কাজ শুরু: ০%" Bar Cleanly ABOVE Characters (zero leg overlap!) */
      case "p5_talk_overload":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            <Character2DRig x={285} y={PAIR_Y} scale={3.1} pose="point_right" expression="happy" />
            <Character2DRig x={800} y={PAIR_Y} scale={3.1} pose="hands_hip" silhouetteOnly rimGold={false} hair="side" />
            {/* Stacking distraction chat bubbles cleanly spaced above heads */}
            <StoryBubble x={540} y={455} w={500} h={94} fontSize={38} text="“দারুণ পরিকল্পনা!”" border={MUTED} at={0.45} t={t} fps={fps} tail={false} />
            <StoryBubble x={540} y={568} w={520} h={94} fontSize={38} text="“শিগগিরি শুরু করব!”" border={GOLD_WARM} at={1.85} t={t} fps={fps} tail={false} />
            <StoryBubble x={540} y={681} w={480} h={94} fontSize={38} text="“অনেক বড় কিছু!”" border={RED} tc={RED_SOFT} at={3.2} t={t} fps={fps} tail={false} />
            {/* Empty 0% Work Meter cleanly centered between bubbles and heads */}
            <g transform={`translate(540 808) scale(${pop(1.0)})`}>
              <rect x="-250" y="-32" width="500" height="64" rx="18" fill={SURFACE} stroke={RED} strokeWidth="5" />
              <rect x="-242" y="-24" width="22" height="48" rx="12" fill={RED} />
              <Bn x={15} y={13} s={36} c={RED_SOFT}>কাজ শুরু: ০%</Bn>
            </g>
            <StoryBubble x={540} y={265} w={720} text="শুধু আলোচনায় ব্যস্ত?" bg={RED} border={RED_SOFT} tc="#FFFFFF" at={0.12} t={t} fps={fps} />
          </>
        );

      /* 12. DRAINING HOURGLASS: Giant Golden Hourglass Running Out Beside Worried Hero */
      case "p5_no_time_to_act": {
        const drain = clamp(p1 * 1.15);
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={GOLD_WARM} />
            {/* Grounded Minimalist Hourglass */}
            <g transform="translate(345 1070)">
              <rect x="-155" y="-325" width="310" height="28" rx="10" fill={GOLD} />
              <rect x="-155" y="447" width="310" height="28" rx="10" fill={GOLD} />
              <path d="M -135 -297 L -18 75 L -135 447 H 135 L 18 75 L 135 -297 Z" fill="rgba(17,24,39,0.85)" stroke={GOLD} strokeWidth="9" strokeLinejoin="round" />
              {/* Top sand shrinking */}
              <polygon points={`${-105 * (1 - drain * 0.78)},${-230 + drain * 240} ${105 * (1 - drain * 0.78)},${-230 + drain * 240} 0,68`} fill={GOLD_WARM} opacity={0.85} />
              {/* Falling thin sand stream */}
              <line x1="0" y1="75" x2="0" y2="435" stroke={GOLD} strokeWidth="7" strokeDasharray="12 10" />
              {/* Bottom sand pile rising */}
              <polygon points={`-115,442 115,442 0,${435 - drain * 210}`} fill={GOLD} opacity={0.9} />
            </g>
            <Character2DRig x={770} y={PAIR_Y} scale={3.15} pose="think_hand" expression="sad" sweat />
            <StoryBubble x={540} y={280} w={740} text="বাস্তবায়নের সময় কখন?" border={RED} tc={RED_SOFT} at={0.12} t={t} fps={fps} />
          </>
        );
      }

      /* 13. WORD-SYNCED 3-OPINION STAGE: "বিশ্বাস?" (+0.45s), "প্রশংসা?" (+2.05s), "সন্দেহ?" (+3.50s) */
      case "p5_three_opinions":
        return (
          <>
            <FocusBackdrop glow={BLUE} />
            <StoryBubble x={235} y={670} w={340} h={112} fontSize={40} text="বিশ্বাস করল?" border={BLUE} at={0.4} t={t} fps={fps} />
            <StoryBubble x={540} y={495} w={360} h={112} fontSize={40} text="প্রশংসা করল?" border={GREEN} at={2.0} t={t} fps={fps} />
            <StoryBubble x={845} y={670} w={340} h={112} fontSize={40} text="সন্দেহ করল?" border={RED} tc={RED_SOFT} at={3.45} t={t} fps={fps} />
            <Character2DRig x={540} y={MED_Y} scale={3.45} pose="shrug" expression="sad" sweat />
            <StoryBubble x={540} y={270} w={760} text="অন্যের মতামত নিয়ে চিন্তা?" at={0.1} t={t} fps={fps} />
          </>
        );

      /* 14. SLIPPING CLOCK: Rapidly Spinning Clock Hands Above Slumped Hero */
      case "p5_time_slipping":
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#140B12" hillColor="#1D1019" stars={false} />
            <g transform="translate(540 640)">
              <circle r="175" fill={SURFACE} stroke={RED} strokeWidth="12" />
              <circle r="142" fill="none" stroke={GOLD} strokeWidth="3" strokeDasharray="8 22" opacity={0.6} />
              {/* Fast spinning clock hands */}
              <line
                x1="0"
                y1="0"
                x2={Math.sin(t * 4.5) * 110}
                y2={-Math.cos(t * 4.5) * 110}
                stroke={GOLD}
                strokeWidth="12"
                strokeLinecap="round"
              />
              <line
                x1="0"
                y1="0"
                x2={Math.sin(t * 1.1) * 76}
                y2={-Math.cos(t * 1.1) * 76}
                stroke={RED}
                strokeWidth="14"
                strokeLinecap="round"
              />
              <circle r="14" fill={GOLD} />
            </g>
            <Character2DRig x={540} y={PAIR_Y} scale={3.15} pose="sad_slump" expression="sad" sweat />
            <StoryBubble x={540} y={280} w={780} text="মূল্যবান সময় চলে যাচ্ছে!" bg={RED} border={RED_SOFT} tc="#FFFFFF" at={0.12} t={t} fps={fps} />
          </>
        );

      /* 15. 2-STAGE EVOLVING SCENE: "মনে রেখো!" (0–1.25s) -> Stop Explaining to Crowd (+1.3s, Red X at +3.1s) */
      case "p5_not_your_job_prove": {
        const stage2 = t >= 1.25;
        return (
          <>
            <FocusBackdrop bg={stage2 ? BG_TENSION : BG_DEEP} glow={stage2 ? RED : GOLD} />
            {!stage2 ? (
              <>
                <RippleRing x={540} y={960} r={220} progress={(frame % 26) / 26} stroke={GOLD} spread={170} maxOpacity={0.48} />
                <Character2DRig x={540} y={MED_Y} scale={3.55} pose="raise_hand" expression="determined" />
                <StoryBubble x={540} y={290} w={540} text="মনে রেখো!" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
              </>
            ) : (
              <>
                <Character2DRig x={275} y={PAIR_Y} scale={3.1} pose="stop_palm" expression="determined" />
                <Character2DRig x={815} y={PAIR_Y} scale={3.1} pose="hands_hip" silhouetteOnly rimGold={false} hair="cap" />
                <CircleMark x={540} y={630} ok={false} at={3.05} t={t} fps={fps} k={1.55} />
                <StoryBubble x={540} y={280} w={780} text="বোঝানো তোমার দায়িত্ব নয়" bg={RED} border={RED_SOFT} tc="#FFFFFF" at={1.3} t={t} fps={fps} />
              </>
            )}
          </>
        );
      }

      /* 16. 7-DAY GOLDEN ACTION STREAK: Daily Checkmarks Lighting Up Across 5.73s */
      case "p5_daily_action_streak":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GREEN} />
            {/* Clean 7-Day Streak Row */}
            <g transform="translate(540 615)">
              <rect x="-460" y="-92" width="920" height="184" rx="28" fill={SURFACE} stroke={GOLD} strokeWidth="5" />
              {["১", "২", "৩", "৪", "৫", "৬", "৭"].map((d, idx) => {
                const active = t >= 0.45 + idx * 0.65;
                const s = active ? spring({ frame: Math.max(0, (t - (0.45 + idx * 0.65)) * fps), fps, config: { damping: 12 } }) : 1;
                const cx = -360 + idx * 120;
                return (
                  <g key={d} transform={`translate(${cx} 0) scale(${active ? 0.9 + s * 0.12 : 1})`}>
                    <circle r="44" fill={active ? GREEN : "#1E293B"} stroke={active ? GOLD : "#475569"} strokeWidth="4" />
                    {active ? (
                      <path d="M -16 2 L -4 14 L 18 -12" stroke="#FFFFFF" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    ) : (
                      <Bn x={0} y={14} s={34} c={MUTED}>{d}</Bn>
                    )}
                  </g>
                );
              })}
            </g>
            <Character2DRig x={540} y={MED_Y} scale={3.5} pose="hug_plan" expression="determined" />
            <StoryBubble x={540} y={280} w={760} text="প্রতিদিনের নিরলস কাজ" border={GREEN} at={0.12} t={t} fps={fps} />
          </>
        );

      /* 17. CLOSED BIG GATE: "আজ হয়তো তোমার হাতে বড় কোনো সুযোগ নেই" */
      case "p5_no_big_chance_yet":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            {/* Grounded Closed Tall Door */}
            <g transform={`translate(715 1135) scale(${pop(0.12)})`}>
              <rect x="-175" y="-375" width="350" height="785" rx="22" fill={SURFACE} stroke={GOLD} strokeWidth="8" />
              <line x1="0" y1="-375" x2="0" y2="410" stroke={GOLD} strokeWidth="5" opacity={0.45} />
              <PadlockIcon x={0} y={20} size={115} open={0} color={GOLD} frame={gFrame} />
            </g>
            <Character2DRig x={305} y={PAIR_Y} scale={3.15} pose="idle_hero" expression="determined" />
            <StoryBubble x={540} y={280} w={700} text="আজ বড় সুযোগ নেই?" at={0.1} t={t} fps={fps} />
          </>
        );

      /* 18. WORD-SYNCED 3-ZERO CARDS: "টাকা নেই" (+0.25s), "পরিচিতি নেই" (+1.5s), "অভিজ্ঞতা নেই" (+2.55s) */
      case "p5_missing_resources":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            {[
              { label: "টাকা নেই", sym: "৳", x: 215, y: 690, at: 0.22 },
              { label: "পরিচিতি নেই", sym: "০", x: 540, y: 520, at: 1.45 },
              { label: "অভিজ্ঞতা নেই", sym: "★", x: 865, y: 690, at: 2.5 },
            ].map((item) => (
              <g key={item.label} transform={`translate(${item.x} ${item.y}) scale(${t >= item.at ? pop(item.at) : 0})`}>
                <rect x="-148" y="-82" width="296" height="164" rx="24" fill={SURFACE} stroke={RED} strokeWidth="5" />
                <Bn x={0} y={-8} s={48} c={RED_SOFT}>{item.sym}</Bn>
                <Bn x={0} y={54} s={34} c={INK}>{item.label}</Bn>
              </g>
            ))}
            <Character2DRig x={540} y={MED_Y} scale={3.4} pose="hands_hip" expression="determined" />
            <StoryBubble x={540} y={265} w={780} text="টাকা, পরিচিতি বা অভিজ্ঞতা নেই" border={RED} at={0.08} t={t} fps={fps} />
          </>
        );

      /* 19. 2-STAGE GROWTH: Open Glowing Book (+0.2s) -> Rising Skill Bars (+3.15s) */
      case "p5_start_learning_today":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GREEN} />
            {/* Left Open Glowing Book */}
            <g transform={`translate(320 655) scale(${pop(0.2)})`}>
              <rect x="-185" y="-110" width="370" height="220" rx="24" fill={SURFACE} stroke={GOLD} strokeWidth="6" />
              <path d="M -115 -35 Q -55 -60 0 -35 Q 55 -60 115 -35 V 55 Q 55 30 0 55 Q -55 30 -115 55 Z" fill="rgba(250,204,21,0.18)" stroke={GOLD} strokeWidth="5" />
              <line x1="0" y1="-35" x2="0" y2="55" stroke={GOLD} strokeWidth="4" />
              <Bn x={0} y={96} s={36} c={GOLD}>শেখা শুরু</Bn>
            </g>
            {/* Right Rising Skill Bar Chart pops cleanly at +2.85s right before "নিজের দক্ষতা বাড়াতে পারো" */}
            {t >= 2.8 ? (
              <g transform={`translate(760 655) scale(${pop(2.85)})`}>
                <rect x="-185" y="-110" width="370" height="220" rx="24" fill={SURFACE} stroke={GREEN} strokeWidth="6" />
                {[0, 1, 2, 3].map((i) => {
                  const bh = 32 + i * 26;
                  return <rect key={i} x={-105 + i * 62} y={50 - bh} width="40" height={bh} rx="8" fill={i === 3 ? GOLD : GREEN} />;
                })}
                <Bn x={0} y={96} s={36} c={GREEN}>দক্ষতা বৃদ্ধি</Bn>
              </g>
            ) : null}
            <Character2DRig x={540} y={MED_Y} scale={3.45} pose="cheer" expression="happy" />
            {t < 2.85 ? (
              <StoryBubble x={540} y={280} w={740} text="আজ থেকেই শেখা শুরু করো" border={GOLD} at={0.12} t={t} fps={fps} />
            ) : (
              <StoryBubble x={540} y={280} w={700} text="নিজের দক্ষতা বাড়াও!" border={GREEN} at={2.85} t={t} fps={fps} />
            )}
          </>
        );

      /* 20. BRICK-BY-BRICK FOUNDATION: Tall Monumental Golden Bricks + Rising Future Blueprint Spire */
      case "p5_foundation_bricks":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            {/* 6 Bold Golden Bricks + Glowing Rising Tower Outline grounded at FLOOR_Y = 1545 */}
            {[
              { x: 525, y: FLOOR_Y - 102, at: 0.15 },
              { x: 705, y: FLOOR_Y - 102, at: 0.5 },
              { x: 885, y: FLOOR_Y - 102, at: 0.85 },
              { x: 615, y: FLOOR_Y - 212, at: 1.3 },
              { x: 795, y: FLOOR_Y - 212, at: 1.75 },
              { x: 705, y: FLOOR_Y - 322, at: 2.25 },
            ].map((bk, idx) => {
              const sp = t >= bk.at ? spring({ frame: Math.max(0, (t - bk.at) * fps), fps, config: { damping: 14 } }) : 0;
              return (
                <g key={idx} transform={`translate(${bk.x} ${bk.y - (1 - sp) * 80}) scale(${sp})`}>
                  <rect x="-86" y="0" width="172" height="98" rx="14" fill={idx === 5 ? GOLD : "#1E293B"} stroke={GOLD} strokeWidth="5.5" />
                </g>
              );
            })}
            {/* Faint Glowing Future Spire Rising Above Foundation */}
            <path
              d={`M 605 ${FLOOR_Y - 335} L 705 ${FLOOR_Y - 760} L 805 ${FLOOR_Y - 335}`}
              fill="rgba(250,204,21,0.06)"
              stroke={GOLD}
              strokeWidth="4"
              strokeDasharray="18 14"
              opacity={clamp(p1 * 1.3)}
            />
            <FourPointSparkle x={705} y={FLOOR_Y - 785} r={34 + Math.sin(gFrame * 0.25) * 6} fill={GOLD} />
            <Character2DRig x={245} y={PAIR_Y} scale={3.12} pose="victory_peak" expression="happy" />
            <StoryBubble x={540} y={280} w={740} text="ভবিষ্যতের মজবুত ভিত্তি" border={GOLD} at={0.12} t={t} fps={fps} />
          </>
        );

      /* 21. WAIST-UP CLOSE-UP + MUTED MEGAPHONE CROSSED OUT ON "বড় হওয়া যায় না" */
      case "p5_no_announcement_grow":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} floor={false} />
            <MegaphoneIcon x={540} y={645} scale={3.2} rot={-10} color={MUTED} />
            <IconCross x={540} y={645} size={175} color={RED} progress={clamp((t - 1.35) * 1.45)} strokeWidth={7} />
            <Character2DRig x={540} y={BIG_Y + 35} scale={4.55} pose="stop_palm" expression="determined" />
            <CloseUpBottomMask bg={BG_TENSION} />
            <StoryBubble x={540} y={280} w={760} text="ঘোষণায় বড় হওয়া যায় না" bg={RED} border={RED_SOFT} tc="#FFFFFF" at={0.12} t={t} fps={fps} />
          </>
        );

      /* 22. SILENT CRAFT: Illuminated Golden Monument Tower Beside Proud Hero */
      case "p5_do_great_work": {
        const rise = clamp(p1 * 1.45);
        const floors = Math.min(6, Math.floor(rise * 6) + 1);
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            {Array.from({ length: floors }, (_, i) => (
              <g key={i}>
                <rect x={600 + i * 10} y={FLOOR_Y - 108 - i * 108} width={340 - i * 20} height="98" rx="12" fill="#1E293B" stroke={GOLD} strokeWidth="5" />
                {[0, 1, 2].map((j) => (
                  <rect key={j} x={642 + i * 10 + j * 86} y={FLOOR_Y - 82 - i * 108} width="46" height="44" rx="6" fill={GOLD} opacity={0.85} />
                ))}
              </g>
            ))}
            {rise > 0.7 ? <FourPointSparkle x={770} y={FLOOR_Y - floors * 108 - 48} r={38 + Math.sin(gFrame * 0.22) * 8} fill={GOLD} /> : null}
            <Character2DRig x={300} y={PAIR_Y} scale={3.15} pose="victory_peak" expression="happy" />
            <StoryBubble x={540} y={280} w={740} text="বড় হওয়ার মতো কাজ করো" border={GREEN} at={0.1} t={t} fps={fps} />
          </>
        );
      }

      /* 23. 2-STAGE EVOLVING SCENE: "আরেকটা প্রশ্ন" (0–1.45s) -> Solo Hero Under Desk Lamp (+1.5s) */
      case "p5_work_when_alone": {
        const solo = t >= 1.45;
        const fadeCrowd = interpolate(t, [1.55, 2.75], [0.45, 0.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} />
            {solo ? <polygon points="540,465 250,1545 830,1545" fill={GOLD} opacity={0.1} /> : null}
            {solo ? (
              <>
                <g opacity={fadeCrowd}>
                  <Character2DRig x={190} y={1145} scale={2.8} pose="idle_hero" silhouetteOnly rimGold={false} hair="side" />
                  <Character2DRig x={890} y={1145} scale={2.8} pose="idle_hero" silhouetteOnly rimGold={false} hair="bun" />
                </g>
                <Character2DRig x={540} y={MED_Y} scale={3.5} pose="hug_plan" expression="determined" />
                <StoryBubble x={540} y={280} w={740} text="পাশে কেউ না থাকলেও?" at={1.5} t={t} fps={fps} />
              </>
            ) : (
              <>
                <RippleRing x={540} y={960} r={220} progress={(frame % 30) / 30} stroke={GOLD} spread={160} maxOpacity={0.45} />
                <Character2DRig x={540} y={MED_Y} scale={3.55} pose="think_hand" expression="determined" />
                <StoryBubble x={540} y={290} w={580} text="আরেকটা প্রশ্ন" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.05} t={t} fps={fps} />
              </>
            )}
          </>
        );
      }

      /* 24. 2-STAGE RESOLVE: Empty Praise Dims Out (0–1.75s) -> Hero Keeps Climbing Golden Stairs (+1.8s) */
      case "p5_no_praise_keep_going": {
        const climbStage = t >= 1.75;
        const climb = clamp((t - 1.75) / 2.6);
        const stepIdx = Math.min(3, Math.floor(climb * 3.8));
        const heroX = 215 + climb * 600;
        const heroY = FLOOR_Y - stepIdx * 135 - 372;
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            {!climbStage ? (
              <>
                <g transform="translate(540 615)" opacity={0.35}>
                  <FourPointSparkle x={-95} y={20} r={34} fill={MUTED} />
                  <FourPointSparkle x={0} y={-28} r={46} fill={MUTED} />
                  <FourPointSparkle x={95} y={20} r={34} fill={MUTED} />
                </g>
                <CircleMark x={540} y={615} ok={false} at={0.45} t={t} fps={fps} k={1.35} />
                <Character2DRig x={540} y={MED_Y} scale={3.45} pose="hands_hip" expression="determined" />
                <StoryBubble x={540} y={280} w={680} text="প্রশংসা না থাকলেও..." border={MUTED} at={0.08} t={t} fps={fps} />
              </>
            ) : (
              <>
                <circle cx="875" cy="360" r="88" fill={GOLD} opacity={0.85} />
                <FourPointSparkle x={875} y={360} r={42 + Math.sin(gFrame * 0.25) * 8} fill="#FEF9C3" />
                <path
                  d={`M 80 ${FLOOR_Y} H 320 V ${FLOOR_Y - 135} H 560 V ${FLOOR_Y - 270} H 800 V ${FLOOR_Y - 405} H 1000 V ${FLOOR_Y} Z`}
                  fill="#1E293B"
                  stroke={GOLD}
                  strokeWidth="6"
                  strokeLinejoin="round"
                />
                <Character2DRig x={heroX} y={heroY} scale={2.65} pose="victory_peak" expression="determined" />
                <StoryBubble x={430} y={290} w={740} text="তবুও কি পরিশ্রম করে যাবে?" border={GOLD} at={1.8} t={t} fps={fps} />
              </>
            )}
          </>
        );
      }

      /* 25. GOLDEN DISCIPLINE SHIELD: Regal Shield Framing Hero From Behind (zero knee-tip overlap!) */
      case "p5_true_discipline_shield":
        return (
          <>
            <FocusBackdrop bg="#0A0F1E" glow={GOLD} />
            <g transform={`translate(540 1015) scale(${pop(0.15)})`}>
              <path
                d="M 0 -465 L 350 -335 V 125 C 350 345 160 475 0 530 C -160 475 -350 345 -350 125 V -335 Z"
                fill="rgba(250,204,21,0.07)"
                stroke={GOLD}
                strokeWidth="10"
                strokeLinejoin="round"
              />
              <FourPointSparkle x={0} y={-505} r={34 + Math.sin(gFrame * 0.22) * 7} fill={GOLD} />
            </g>
            <Character2DRig x={540} y={MED_Y} scale={3.5} pose="hug_plan" expression="determined" />
            <StoryBubble x={540} y={270} w={720} text="প্রকৃত শৃঙ্খলার পরিচয়" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.12} t={t} fps={fps} />
          </>
        );

      /* 26. PART 6 TEASER */
      case "p5_part6_teaser":
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#1A0F14" hillColor="#261318" />
            <Character2DRig x={320} y={PAIR_Y} scale={3.2} pose="climb_walk" expression="happy" />
            <PadlockIcon x={760} y={960} size={150} open={p1} color={GOLD} frame={gFrame} />
            <StoryBubble x={540} y={300} w={720} text="জানবে পরবর্তী পর্বে!" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.05} t={t} fps={fps} />
          </>
        );

      /* 27. BRAND OUTRO: Kotha-কথা Follow CTA */
      case "p5_follow_outro":
      default:
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#120D1A" hillColor="#191326" />
            <Character2DRig x={320} y={PAIR_Y} scale={3.25} pose="cheer" expression="happy" />
            <g transform={`translate(755 960) scale(${pop(0.32)})`}>
              <BellIcon x={0} y={-145} scale={2.4} rot={Math.sin(gFrame * 0.3) * 10} color={GOLD} />
              <Bn x={0} y={-10} s={58} c={GOLD}>Kotha-কথা</Bn>
              <rect x="-185" y="45" width="370" height="110" rx="55" fill={GOLD} />
              <Bn x={0} y={118} s={50} c={BG_DEEP}>+ ফলো করুন</Bn>
            </g>
            {t > 0.65 ? <CursorArrow x={860} y={1130 - pop(0.7) * 48} scale={3.1} press={clamp((t - 1.05) * 4)} /> : null}
            <RippleRing x={755} y={1060} r={90} progress={(frame % 36) / 36} stroke={GOLD} spread={120} maxOpacity={0.5} />
            <StoryBubble x={540} y={290} w={720} text="যুক্ত থাকুন প্রতিদিন" at={0.1} t={t} fps={fps} />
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

      {/* Soft Radial Edge Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 50% 45%, transparent 52%, rgba(0,0,0,0.42) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Sparse Floating Golden Dust */}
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
