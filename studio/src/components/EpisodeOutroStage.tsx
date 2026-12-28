import React from "react";
import { Character2DRig } from "./Character2DRig";
import { BellIcon, CursorArrow, FourPointSparkle, RippleRing } from "./MotionProps2D";
import { IconCrown, IconSprout } from "./PureIcons2D";
import { clamp } from "../utils/animMotion";
import {
  BG_DEEP,
  Bn,
  DarkNightHill,
  EPISODE_MOODS,
  GOLD,
  GREEN,
  PAIR_Y,
  SoftAura,
  StoryBubble,
  SURFACE,
} from "./ScenePrimitives";

type HeroPose =
  | "idle_hero"
  | "cheer"
  | "raise_hand"
  | "victory_peak"
  | "hug_plan"
  | "walk_forward";

interface OutroConfig {
  topColor: string;
  hillColor: string;
  pose: HeroPose;
  bubble: string;
  bubbleW: number;
}

const OUTRO_CONFIGS: Record<number, OutroConfig> = {
  6: { topColor: "#0D0E1C", hillColor: "#141628", pose: "victory_peak", bubble: "নীরবে এগিয়ে চলুন", bubbleW: 540 },
  7: { topColor: "#160D12", hillColor: "#211419", pose: "hug_plan", bubble: "স্বপ্নকে সুরক্ষিত রাখুন", bubbleW: 580 },
  8: { topColor: "#071614", hillColor: "#0E211E", pose: "raise_hand", bubble: "প্রতিদিন লক্ষ্য লেখো", bubbleW: 560 },
  9: { topColor: "#100B22", hillColor: "#181130", pose: "idle_hero", bubble: "নিজের পাশে থাকো", bubbleW: 520 },
  10: { topColor: "#061610", hillColor: "#0C2119", pose: "walk_forward", bubble: "নীরবে বড় হও", bubbleW: 480 },
  11: { topColor: "#071220", hillColor: "#0E1C2E", pose: "victory_peak", bubble: "নিজের পথে অটল থাকো", bubbleW: 580 },
  12: { topColor: "#081024", hillColor: "#101B36", pose: "cheer", bubble: "নিজের ছন্দে এগোও", bubbleW: 540 },
  13: { topColor: "#151009", hillColor: "#21180E", pose: "raise_hand", bubble: "প্রতিশ্রুতি রক্ষা করো", bubbleW: 560 },
  14: { topColor: "#161108", hillColor: "#241A0B", pose: "victory_peak", bubble: "কাজই তোমার পরিচয়", bubbleW: 560 },
};

export const EpisodeOutroStage: React.FC<{
  episodeNum: number;
  frame: number;
  gFrame: number;
  t: number;
  fps: number;
  pop: (at?: number) => number;
}> = ({ episodeNum, frame, gFrame, t, fps, pop }) => {
  const mood = EPISODE_MOODS[episodeNum] || EPISODE_MOODS[6];
  const cfg = OUTRO_CONFIGS[episodeNum] || OUTRO_CONFIGS[6];
  const isFinale = episodeNum === 14;
  const accent = mood.accent;
  const ctaScale = Math.max(0.01, pop(0.04));
  const clicked = t >= 2.05;
  const clickDip = clamp((t - 1.92) * 8) * (1 - clamp((t - 2.15) * 6));
  const bellRot = clicked ? Math.sin((t - 2.05) * 28) * 24 : Math.sin(frame * 0.22) * 8;
  const activePose: HeroPose = clicked ? "cheer" : cfg.pose;

  return (
    <>
      <DarkNightHill gFrame={gFrame} topColor={cfg.topColor} hillColor={cfg.hillColor} />

      {/* Episode-Specific Subtle Outro Atmospheric Motif Behind Character & CTA */}
      <defs>
        <linearGradient id={`outroCone_${episodeNum}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity={isFinale ? "0.30" : "0.18"} />
          <stop offset="100%" stopColor={accent} stopOpacity="0.01" />
        </linearGradient>
      </defs>

      {isFinale ? (
        <>
          <polygon points="540,320 90,1480 990,1480" fill={`url(#outroCone_${episodeNum})`} />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const bx = 135 + i * 162;
            const by = 1340 - ((gFrame * (1.8 + (i % 3) * 0.7) + i * 195) % 860);
            return <circle key={i} cx={bx} cy={by} r={5 + (i % 3) * 2.5} fill={i % 2 === 0 ? GOLD : "#FEF08A"} opacity={0.42} />;
          })}
          <FourPointSparkle x={200} y={560} r={24 + Math.sin(gFrame * 0.2) * 5} fill={GOLD} />
          <FourPointSparkle x={890} y={540} r={22 + Math.cos(gFrame * 0.2) * 5} fill={GOLD} />
          <IconCrown x={712} y={665} scale={pop(0.18) * 0.92} />
        </>
      ) : episodeNum === 10 ? (
        <g opacity={0.34}>
          <IconSprout x={900} y={1360} scale={0.78} />
        </g>
      ) : episodeNum === 7 ? (
        <path d="M 85 1475 A 175 340 0 0 1 435 1475" fill="none" stroke={accent} strokeWidth="4" strokeDasharray="16 12" opacity={0.28} />
      ) : episodeNum === 9 ? (
        <rect x="92" y="750" width="336" height="620" rx="44" fill="none" stroke={accent} strokeWidth="4" opacity={0.22} />
      ) : episodeNum === 12 ? (
        <g opacity={0.25}>
          <line x1="70" y1="1380" x2="210" y2="1380" stroke={accent} strokeWidth="5" strokeLinecap="round" />
          <line x1="100" y1="1415" x2="250" y2="1415" stroke={GOLD} strokeWidth="4" strokeLinecap="round" />
        </g>
      ) : (
        <polygon points="265,430 85,1480 465,1480" fill={`url(#outroCone_${episodeNum})`} />
      )}

      {/* Feathered Ambient Backlight + Hero Rig (Untouched Proportions, Live Celebratory Transition On Click!) */}
      <SoftAura x={255} y={1110} rx={210} ry={290} color={accent} opacity={0.24} />
      <Character2DRig x={255} y={PAIR_Y} scale={2.9} pose={activePose} expression="happy" rimGold={false} />

      {/* Crisp Branded CTA Card (Brisk Start Entry + Interactive Click Press + Active Emerald Checked State!) */}
      <g transform={`translate(712 950) scale(${ctaScale})`}>
        <rect x="-208" y="-165" width="416" height="340" rx="36" fill={SURFACE} stroke={clicked ? GREEN : accent} strokeWidth="3.5" opacity={0.9} />
        <line x1="-155" y1="-161" x2="155" y2="-161" stroke="#FFFFFF" strokeWidth="2.5" opacity={0.22} strokeLinecap="round" />
        <BellIcon x={0} y={-92} scale={clicked ? 2.3 : 2.15} rot={bellRot} color={clicked ? GOLD : isFinale ? GOLD : accent} />
        {clicked ? <FourPointSparkle x={68} y={-115} r={16} fill={GOLD} /> : null}
        <Bn x={0} y={12} s={50} c={GOLD} w={800}>Kotha-কথা</Bn>
        <g transform={`translate(0 92) scale(${1 - clickDip * 0.08})`}>
          <rect x="-172" y="-50" width="344" height="100" rx="50" fill={clicked ? GREEN : GOLD} />
          <Bn x={-4} y={16} s={42} c={clicked ? "#FFFFFF" : BG_DEEP} w={800}>
            {episodeNum >= 8
              ? clicked ? "ফলো করো ✓" : "+ ফলো করো"
              : clicked ? "ফলো করুন ✓" : "+ ফলো করুন"}
          </Bn>
        </g>
      </g>

      {/* Click-Synced Pulse Ring Expanding Right On Button Click */}
      {t >= 1.92 ? (
        <RippleRing x={712} y={1042} r={88} progress={((t - 1.92) % 1.1) / 1.1} stroke={GREEN} spread={125} maxOpacity={0.55} />
      ) : null}

      {/* Live Gliding CursorArrow -> Taps Button Rim at Mid/Click -> Triggers Active Checked State! */}
      {t >= 0.35 ? (() => {
        const glide = clamp((t - 0.35) / 1.45);
        const ease = 1 - Math.pow(1 - glide, 3);
        const cx = 945 - ease * 96;
        const cy = 1215 - ease * 130;
        return <CursorArrow x={cx} y={cy} scale={2.75} press={clickDip} />;
      })() : null}

      {/* Top Episode-Unique Callout Bubble (Brisk Start Opacity) */}
      <StoryBubble
        x={520}
        y={250}
        w={cfg.bubbleW}
        text={cfg.bubble}
        bg={isFinale ? GOLD : SURFACE}
        border={isFinale ? GOLD : accent}
        tc={isFinale ? BG_DEEP : "#F8FAFC"}
        at={0.02}
        t={t}
        fps={fps}
        instant={t < 0.2}
      />
    </>
  );
};
