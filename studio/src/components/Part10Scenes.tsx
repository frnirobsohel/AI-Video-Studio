import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Character2DRig } from "./Character2DRig";
import { EpisodeOutroStage } from "./EpisodeOutroStage";
import { FourPointSparkle, MegaphoneIcon, RippleRing } from "./MotionProps2D";
import { clamp } from "../utils/animMotion";
import {
  BG_DEEP, BG_EMERALD, BG_STUDY, BG_TENSION, BIG_Y, BLUE, Bn, CloseUpBottomMask,
  DarkNightHill, DarkStudyRoom, EpisodeSceneProps, FLOOR_Y, FocusBackdrop, GOLD, GOLD_WARM,
  GREEN, INK, MED_Y, MUTED, OpenDiaryVisual, PAIR_Y, RED, RED_SOFT,
  SceneFrameShell, SoftAura, StoryBubble, SURFACE, getBeatDynamics, useSceneMetrics,
} from "./ScenePrimitives";

const BriefcaseProp: React.FC<{ x: number; y: number; scale?: number; color?: string }> = ({
  x, y, scale = 1, color = GOLD,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M -34 -56 V -72 Q -34 -86 -18 -86 H 18 Q 34 -86 34 -72 V -56" fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" />
    <rect x="-86" y="-56" width="172" height="118" rx="20" fill={SURFACE} stroke={color} strokeWidth="7" />
    <line x1="-86" y1="-8" x2="86" y2="-8" stroke={color} strokeWidth="5" opacity={0.6} />
    <rect x="-18" y="-22" width="36" height="28" rx="7" fill={color} />
  </g>
);

const DualGearsProp: React.FC<{ x: number; y: number; scale?: number; angle?: number }> = ({
  x, y, scale = 1, angle = 0,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <g transform={`translate(-36 10) rotate(${angle})`}>
      <circle r="54" fill={SURFACE} stroke={GOLD} strokeWidth="11" strokeDasharray="19 13" />
      <circle r="20" fill={GOLD} />
    </g>
    <g transform={`translate(46 -26) rotate(${-angle * 1.4})`}>
      <circle r="38" fill={SURFACE} stroke={BLUE} strokeWidth="9" strokeDasharray="14 10" />
      <circle r="13" fill={BLUE} />
    </g>
  </g>
);

const GrowthArrowProp: React.FC<{ x: number; y: number; scale?: number; color?: string }> = ({
  x, y, scale = 1, color = GOLD,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <rect x="-92" y="18" width="34" height="54" rx="7" fill="#1E293B" stroke={color} strokeWidth="4" />
    <rect x="-42" y="-12" width="34" height="84" rx="7" fill="#1E293B" stroke={color} strokeWidth="4" />
    <rect x="8" y="-44" width="34" height="116" rx="7" fill={GREEN} stroke={color} strokeWidth="4" />
    <path d="M -98 10 L -18 -46 L 68 -78" fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    <polygon points="82,-84 44,-84 64,-52" fill={color} />
  </g>
);

const ShieldProp: React.FC<{ x: number; y: number; scale?: number; color?: string; ok?: boolean }> = ({
  x, y, scale = 1, color = GOLD, ok = true,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M 0 -86 L 76 -52 V 10 C 76 58 0 92 0 92 C 0 92 -76 58 -76 10 V -52 Z" fill={SURFACE} stroke={color} strokeWidth="8" strokeLinejoin="round" />
    {ok ? (
      <path d="M -28 4 L -8 24 L 32 -20" fill="none" stroke={GREEN} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <circle r="24" fill="none" stroke={color} strokeWidth="7" />
    )}
  </g>
);

const ApplauseCrossedProp: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="76" fill={SURFACE} stroke={MUTED} strokeWidth="6" />
    <path d="M -28 24 L -12 -32 Q -6 -42 2 -32 L -4 6 L 14 -26 Q 22 -36 28 -24 L 18 28 Q 6 42 -12 38 Z" fill={GOLD_WARM} opacity={0.85} />
    <line x1="-58" y1="-58" x2="58" y2="58" stroke={RED} strokeWidth="12" strokeLinecap="round" />
  </g>
);

const CompassProp: React.FC<{ x: number; y: number; scale?: number; rot?: number }> = ({
  x, y, scale = 1, rot = 0,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="76" fill={SURFACE} stroke={GOLD} strokeWidth="7" />
    <circle r="58" fill="none" stroke={BLUE} strokeWidth="2.5" strokeDasharray="8 8" />
    <g transform={`rotate(${rot})`}>
      <polygon points="0,-46 13,0 -13,0" fill={RED} />
      <polygon points="0,46 13,0 -13,0" fill={GOLD} />
      <circle r="7" fill={INK} />
    </g>
  </g>
);

export const Part10Scenes: React.FC<EpisodeSceneProps> = ({
  type, durationInFrames, globalStartFrame, totalDurationFrames, beatIndex, episodeNum = 10,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gFrame = globalStartFrame + frame;
  const isHook = beatIndex === 0;
  const { t, entryOpacity, entryY, entryX, cameraScale, lightBloom, p1, pop } = useSceneMetrics(frame, fps, durationInFrames, isHook, false, getBeatDynamics(type, beatIndex));

  const renderCanvas = () => {
    switch (type) {
      /* 1. HOOK: Animated Growing Underground Roots + Rising Sprout + Live Hero Motion */
      case "p10_unseen_growth_hook": {
        const rootGrow = clamp(0.18 + p1 * 0.82);
        const sproutScale = 0.72 + clamp(p1 * 1.1) * 0.35;
        return (
          <>
            <FocusBackdrop bg="#071018" glow={GREEN} />
            <g transform="translate(520 605)">
              <rect x="-285" y="-128" width="570" height="256" rx="28" fill="#0B1626" stroke={GOLD} strokeWidth="5" />
              <rect x="-282" y="-18" width="564" height="58" fill="#1C1917" opacity={0.85} />
              <rect x="-282" y="40" width="564" height="85" rx="20" fill="#14110F" opacity={0.95} />
              <path d="M -282 -18 Q -140 -26 0 -18 T 282 -18" fill="none" stroke={GREEN} strokeWidth="6" />
              <g transform={`translate(0 -18) scale(${sproutScale})`}>
                <path d="M 0 0 V -46 Q -32 -76 -10 -86 Q 6 -60 0 -46 Q 32 -76 10 -86 Q -6 -60 0 -46" fill={GREEN} />
              </g>
              <path
                d="M 0 -18 V 104 M 0 4 C -36 28 -95 36 -152 82 M 0 4 C 36 28 95 36 152 82 M 0 42 C -28 66 -68 78 -108 108 M 0 42 C 28 66 68 78 108 108 M -72 44 C -94 64 -112 88 -134 104 M 72 44 C 94 64 112 88 134 104"
                fill="none"
                stroke={GOLD}
                strokeWidth="6.5"
                strokeLinecap="round"
                pathLength={1}
                strokeDashoffset={1 - rootGrow}
              />
              <FourPointSparkle x={-162} y={84} r={14 + Math.sin(t * 4) * 4} fill={GOLD} opacity={rootGrow} />
              <FourPointSparkle x={162} y={84} r={14 + Math.cos(t * 4) * 4} fill={GREEN} opacity={rootGrow} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig
              x={520}
              y={MED_Y}
              scale={3.3}
              pose={t >= 1.8 ? "hands_hip" : "idle_hero"}
              expression="determined"
              headTilt={Math.sin(t * 2.2) * 3}
              rimGold={false}
            />
            <StoryBubble x={520} y={245} w={540} text="নীরব অগ্রগতি" border={GREEN} t={t} fps={fps} instant />
          </>
        );
      }

      /* 2. NO ONE SEES: Turned Crowd Silhouettes Well Spaced + Subdued Serious Expression */
      case "p10_no_one_sees":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={BLUE} />
            <g opacity={0.32}>
              <Character2DRig x={165} y={PAIR_Y} scale={2.7} pose="walk_forward" silhouetteOnly rimGold={false} hair="short" />
              <Character2DRig x={880} y={PAIR_Y} scale={2.7} pose="hands_hip" silhouetteOnly rimGold={false} hair="bun" />
            </g>
            <g transform="translate(520 565)">
              <path d="M -95 0 Q 0 -58 95 0 Q 0 58 -95 0 Z" fill={SURFACE} stroke={BLUE} strokeWidth="6" />
              <circle r="24" fill={MUTED} />
              <line x1="-88" y1="-56" x2="88" y2="56" stroke={RED} strokeWidth="9" strokeLinecap="round" />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={BLUE} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hug_plan" expression="sad" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="কেউ দেখতে পায় না" border={BLUE} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 3. SEED UNDERGROUND: Layered Soil Cutaway + Grounded hug_plan Pose */
      case "p10_seed_underground":
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#081214" hillColor="#141F1B" />
            <g transform={`translate(520 ${605 + Math.sin(t * 2.2) * 5})`}>
              <rect x="-245" y="-68" width="490" height="196" rx="28" fill="#1C1917" stroke={GOLD_WARM} strokeWidth="5" />
              <path d="M -242 -12 Q -120 -24 0 -12 T 242 -12" fill="none" stroke="#57534E" strokeWidth="4" opacity={0.75} />
              <path d="M -242 52 Q -95 40 35 56 T 242 48" fill="none" stroke="#44403C" strokeWidth="3.5" opacity={0.6} />
              <ellipse cx="0" cy="12" rx="34" ry="48" fill={GOLD} stroke="#78350F" strokeWidth="6" transform="rotate(-14 0 12)" />
              <path d="M -6 -16 Q 6 12 -4 40" fill="none" stroke="#FEF08A" strokeWidth="4" strokeLinecap="round" opacity={0.75} />
              {t >= 3.79 ? (
                <g opacity={pop(3.79) * 0.75}>
                  <line x1="-140" y1="-102" x2="140" y2="-102" stroke={MUTED} strokeWidth="5" strokeDasharray="16 12" strokeLinecap="round" />
                  <line x1="-88" y1="-130" x2="88" y2="-130" stroke={MUTED} strokeWidth="4" strokeDasharray="12 12" strokeLinecap="round" opacity={0.65} />
                </g>
              ) : null}
              {t >= 5.2 ? (
                <g opacity={pop(5.2)}>
                  <path
                    d="M 0 58 V 114 M 0 72 C -26 90 -58 94 -84 114 M 0 72 C 26 90 58 94 84 114"
                    fill="none"
                    stroke={GOLD}
                    strokeWidth="6"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDashoffset={1 - clamp((t - 5.2) * 0.9)}
                  />
                  <FourPointSparkle x={-98} y={102} r={18} fill={GOLD} />
                  <FourPointSparkle x={98} y={102} r={18} fill={GREEN} />
                </g>
              ) : null}
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hug_plan" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="মাটির নিচের বীজ" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 4. ROOTS BUILD BELOW: Close-Up Framing Variety + Branching Underground Roots */
      case "p10_roots_build_below": {
        const draw = clamp(0.18 + p1 * 1.15);
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GOLD} floor={false} />
            <g transform="translate(520 570)">
              <rect x="-275" y="-92" width="550" height="224" rx="26" fill="#0B1618" stroke={GREEN} strokeWidth="4.5" opacity={0.9} />
              <line x1="-272" y1="-48" x2="272" y2="-48" stroke={GREEN} strokeWidth="6" />
              <path
                d="M 0 -48 V 112 M 0 -16 C -48 16 -116 26 -178 86 M 0 -16 C 48 16 116 26 178 86 M 0 28 C -42 56 -88 76 -128 112 M 0 28 C 42 56 88 76 128 112 M -88 28 C -115 58 -155 72 -208 98 M 88 28 C 115 58 155 72 208 98"
                fill="none"
                stroke={GOLD}
                strokeWidth="8"
                strokeLinecap="round"
                pathLength={1}
                strokeDashoffset={1 - draw}
              />
              <FourPointSparkle x={-188} y={88} r={18 * draw} fill={GOLD} />
              <FourPointSparkle x={188} y={88} r={18 * draw} fill={GREEN} />
            </g>
            <SoftAura x={520} y={1100} rx={290} ry={330} color={GOLD} opacity={0.24} />
            <Character2DRig x={520} y={BIG_Y + 20} scale={4.25} pose="raise_hand" expression="happy" rimGold={false} />
            <CloseUpBottomMask bg={BG_EMERALD} />
            <StoryBubble x={520} y={245} w={560} text="শিকড় গড়ে ভেতরে" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 5. GATHER STRENGTH: Consistent Top Pill + Energy Meter Fed By Roots + Confident Stance */
      case "p10_gather_strength": {
        const pct = Math.round(25 + clamp(p1 * 1.15) * 75);
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GREEN} />
            <g transform="translate(520 570)">
              <path d="M -140 110 Q -70 70 -45 56 M 0 118 V 56 M 140 110 Q 70 70 45 56" fill="none" stroke={GOLD} strokeWidth="6" strokeLinecap="round" opacity={0.75} />
              <rect x="-240" y="-54" width="480" height="108" rx="24" fill={SURFACE} stroke={GREEN} strokeWidth="6" />
              <rect x="-222" y="-38" width={(444 * pct) / 100} height="76" rx="16" fill={GREEN} />
              <Bn x={0} y={15} s={42} c={INK}>{pct}%</Bn>
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hands_hip" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="ভেতরে শক্তি সঞ্চয়" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 6. BREAKS THE SOIL: Parallel Sapling Breaking Soil + Rising Skill Bars */
      case "p10_breaks_the_soil": {
        const rise = clamp(p1 * 1.35);
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <g transform={`translate(345 615) scale(${0.7 + pop(0.08) * 0.36})`}>
              <ellipse cx="0" cy="88" rx="98" ry="22" fill="#292524" stroke={GOLD_WARM} strokeWidth="4" />
              <path d="M 0 85 V -72" stroke={GREEN} strokeWidth="13" strokeLinecap="round" />
              <path d="M 0 -16 Q -86 -80 -32 -102 Q 8 -60 0 -16 Z" fill={GREEN} />
              <path d="M 0 -38 Q 86 -102 32 -124 Q -8 -82 0 -38 Z" fill="#34D399" />
              <FourPointSparkle x={-98} y={-76} r={22} fill={GOLD} />
            </g>
            <g transform="translate(705 605)">
              <rect x="-120" y="-92" width="240" height="184" rx="22" fill={SURFACE} stroke={GOLD} strokeWidth="5" />
              {[0, 1, 2, 3].map((i) => {
                const bh = (32 + i * 28) * clamp(rise * 1.4 - i * 0.16);
                return (
                  <rect
                    key={i}
                    x={-88 + i * 48}
                    y={66 - bh}
                    width="32"
                    height={Math.max(8, bh)}
                    rx="7"
                    fill={i === 3 ? GOLD : GREEN}
                  />
                );
              })}
              <FourPointSparkle x={88} y={-64} r={20 * rise} fill={GOLD} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.24} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="cheer" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="মাটি ভেদ করে ওঠে" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 7. HUMAN LIFE TOO: Seed Sprout -> Ascending Life Growth Arrow Swap */
      case "p10_human_life_too":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GOLD} floor={false} />
            {t < 1.2 ? (
              <g transform={`translate(520 535) scale(${pop(0.06)})`}>
                <circle r="86" fill={SURFACE} stroke={GREEN} strokeWidth="6" />
                <path d="M 0 44 V -34" stroke={GREEN} strokeWidth="10" strokeLinecap="round" />
                <path d="M 0 -6 Q -52 -46 -18 -58 Q 6 -34 0 -6 Z" fill={GREEN} />
                <path d="M 0 -20 Q 52 -60 18 -72 Q -6 -48 0 -20 Z" fill="#34D399" />
              </g>
            ) : (
              <g>
                <GrowthArrowProp x={520} y={530} scale={1.08 * (0.85 + 0.15 * pop(1.2))} color={GOLD} />
                <FourPointSparkle x={385} y={470} r={22} fill={GOLD} />
                <FourPointSparkle x={655} y={470} r={22} fill={GREEN} />
              </g>
            )}
            <SoftAura x={520} y={1100} rx={290} ry={330} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={BIG_Y + 15} scale={4.25} pose="hands_hip" expression="determined" rimGold={false} />
            <CloseUpBottomMask bg={BG_STUDY} />
            <StoryBubble x={520} y={250} w={560} text="মানুষের জীবনেও তাই" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 8. LEARNING SKILLS: Study Diary -> Skill Gears (Distinct From Beat 07 Bar Chart!) */
      case "p10_learning_skills":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={BLUE} />
            {t < 2.91 ? (
              <OpenDiaryVisual x={520} y={560} scale={0.78 * pop(0.06)} progress={clamp(t / 2.6)} checked={2} />
            ) : (
              <g>
                <DualGearsProp x={520} y={565} scale={1.22 * (0.85 + 0.15 * pop(2.91))} angle={gFrame * 2.8} />
                <FourPointSparkle x={385} y={505} r={22} fill={GOLD} />
                <FourPointSparkle x={655} y={505} r={22} fill={BLUE} />
              </g>
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={BLUE} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose={t >= 2.91 ? "raise_hand" : "idle_hero"} expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="দক্ষতা ও প্রস্তুতি" border={BLUE} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 9. RISING FROM HARDSHIP: Persistent Briefcase + Grounded Flat-Floor Hero + Clean Upper-Right Path (Zero Foot Clip / Zero Vanishing Prop!) */
      case "p10_rising_from_hardship": {
        const heroX = 240 + p1 * 140;
        const walkBob = Math.abs(Math.sin(t * 6.8)) * -6;
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#120E18" hillColor="#1D1626" />
            {/* Ascending Dawn Trail Cleanly Routed In Open Right Sky (Zero Clipping Hero's Feet Or Shoulder!) */}
            <path
              d="M 525 1040 L 665 900 L 785 815 L 925 620"
              fill="none"
              stroke={GOLD}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray="16 12"
              pathLength={1}
              strokeDashoffset={1 - clamp(0.2 + p1 * 0.9)}
            />
            <FourPointSparkle x={920} y={605} r={30 + Math.sin(t * 4.5) * 6} fill={GOLD} opacity={clamp(0.4 + p1 * 0.7)} />
            {/* Persistent Crisp Briefcase Emblem Floating Smoothly Start->End */}
            <BriefcaseProp x={520} y={555 + Math.sin(t * 2.6) * 7} scale={1.06 * pop(0.06)} color={GOLD} />
            <SoftAura x={heroX} y={1140} rx={210} ry={290} color={GOLD} opacity={0.22} />
            <Character2DRig x={heroX} y={PAIR_Y + walkBob} scale={2.95} pose="walk_forward" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="কঠিন সময় পেরিয়ে" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 10. INVISIBLE TO OTHERS: Frosted Glass Partition + Feathered Aura (Zero Hard Oval Against Divider!) */
      case "p10_invisible_to_others":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={BLUE} />
            <rect x="515" y="490" width="14" height="940" rx="7" fill={BLUE} opacity={0.35} />
            <SoftAura x={275} y={1140} rx={190} ry={280} color={BLUE} opacity={0.20} />
            <Character2DRig x={275} y={PAIR_Y} scale={2.95} pose="hands_hip" expression="determined" rimGold={false} />
            <Character2DRig x={785} y={PAIR_Y} scale={2.9} pose="shrug" silhouetteOnly rimGold={false} hair="side" />
            <StoryBubble x={520} y={245} w={560} text="বাইরে থেকে অদৃশ্য" border={BLUE} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 11. URGE TO ANNOUNCE: Megaphone Tempting Hero */
      case "p10_urge_to_announce":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={GOLD_WARM} />
            <MegaphoneIcon x={520} y={565} scale={2.8} rot={-12} color={GOLD_WARM} />
            <RippleRing x={635} y={535} r={55} progress={(frame % 32) / 32} stroke={GOLD_WARM} spread={85} maxOpacity={0.5} />
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD_WARM} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hands_hip" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="জানানোর তাড়না" border={GOLD_WARM} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 12. BRAG PROGRESS: Pure 1-at-a-Time Icon Swap */
      case "p10_brag_progress":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            {t < 0.57 ? (
              <DualGearsProp x={520} y={565} scale={1.15 * pop(0.04)} angle={gFrame * 3} />
            ) : t < 1.81 ? (
              <GrowthArrowProp x={520} y={565} scale={1.12 * (0.85 + 0.15 * pop(0.57))} color={GOLD_WARM} />
            ) : (
              <g>
                <RippleRing x={520} y={565} r={85} progress={(frame % 32) / 32} stroke={RED} spread={80} maxOpacity={0.5} />
                <g transform={`translate(520 565) scale(${0.85 + 0.15 * pop(1.81)})`}>
                  <path d="M -74 44 L -84 -32 L -32 8 L 0 -52 L 32 8 L 84 -32 L 74 44 Z" fill={SURFACE} stroke={RED} strokeWidth="8" strokeLinejoin="round" />
                  <circle cx="0" cy="-58" r="10" fill={GOLD} />
                </g>
              </g>
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={RED} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose="present" expression="smug" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="ভবিষ্যতের গল্প বলা" bg={RED} border={RED_SOFT} tc="#FFF" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 13. STORY STEALS TIME: Racing Red Clock + Grounded hug_plan Pose (Both Shoes Flat!) */
      case "p10_story_steals_time":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            <g transform={`translate(520 565) scale(${pop(0.06)})`}>
              <circle r="92" fill={SURFACE} stroke={RED} strokeWidth="9" />
              <line x1="0" y1="0" x2={Math.sin(t * 1.4) * 44} y2={-Math.cos(t * 1.4) * 44} stroke={RED_SOFT} strokeWidth="10" strokeLinecap="round" />
              <line x1="0" y1="0" x2={Math.sin(t * 5.2) * 68} y2={-Math.cos(t * 5.2) * 68} stroke={RED} strokeWidth="8" strokeLinecap="round" />
              <circle r="10" fill={GOLD} />
            </g>
            <SoftAura x={520} y={1140} rx={220} ry={290} color={RED} opacity={0.24} />
            <Character2DRig x={520} y={PAIR_Y} scale={2.95} pose="hug_plan" expression="sad" headTilt={5} sweat rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="কাজের চেয়ে গল্প বেশি?" border={RED} tc={RED_SOFT} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 14. WHEN WILL YOU GROW: Stalled Growth Bar + Question Mark */
      case "p10_when_will_you_grow":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} floor={false} />
            <g transform={`translate(520 520) scale(${pop(0.06)})`}>
              <rect x="-215" y="-56" width="430" height="112" rx="22" fill={SURFACE} stroke={RED} strokeWidth="6" />
              <rect x="-190" y="-12" width="265" height="24" rx="12" fill="#1E293B" />
              <rect x="-190" y="-12" width="46" height="24" rx="12" fill={RED} />
              <circle cx="145" cy="0" r="36" fill={RED} />
              <path d="M 134 -12 C 134 -24 156 -24 156 -10 C 156 0 145 1 145 10" fill="none" stroke="#FFF" strokeWidth="7" strokeLinecap="round" />
              <circle cx="145" cy="21" r="4.5" fill="#FFF" />
            </g>
            <SoftAura x={520} y={1100} rx={290} ry={330} color={RED} opacity={0.24} />
            <Character2DRig x={520} y={BIG_Y + 15} scale={4.25} pose="shrug" expression="sad" rimGold={false} />
            <CloseUpBottomMask bg={BG_TENSION} />
            <StoryBubble x={520} y={255} w={560} text="উন্নতি করবে কখন?" bg={RED} border={RED_SOFT} tc="#FFF" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 15. STOP PLEASING CROWD: Balanced Center-Top Crossed Applause + Firm Determined Hero */
      case "p10_stop_pleasing_crowd":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={RED} />
            <g opacity={1 - p1 * 0.35}>
              <ApplauseCrossedProp x={520 + p1 * 45} y={565} scale={1.18 * pop(0.06)} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={RED} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="stop_palm" expression="sad" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="প্রত্যাশার চাপ বাদ" border={RED} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 16. CALM WORKSPACE: Clean Sanctuary Dome Terminating Cleanly At Floor Horizon (Zero Colliding Desk Behind Knees!) */
      case "p10_calm_workspace": {
        const deepMode = t >= 2.15;
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={deepMode ? GREEN : GOLD_WARM} />
            {!deepMode ? (
              <g>
                {[
                  { x: 325, y: 555 },
                  { x: 520, y: 495 },
                  { x: 715, y: 555 },
                ].map((pt, idx) => (
                  <g key={idx} transform={`translate(${pt.x} ${pt.y + Math.sin(t * 8 + idx) * 6})`}>
                    <rect x="-56" y="-32" width="112" height="64" rx="18" fill={SURFACE} stroke={RED} strokeWidth="4.5" />
                    <circle cx="-24" cy="0" r="8" fill={RED} />
                    <rect x="-4" y="-5" width="44" height="10" rx="5" fill={MUTED} />
                  </g>
                ))}
              </g>
            ) : (
              <g opacity={clamp((t - 2.15) * 3)}>
                <path d={`M 175 ${FLOOR_Y} A 345 860 0 0 1 865 ${FLOOR_Y}`} fill="rgba(16,185,129,0.06)" stroke={GREEN} strokeWidth="7" strokeDasharray="16 10" />
                <g transform="translate(520 535)">
                  <circle r="58" fill={SURFACE} stroke={GREEN} strokeWidth="6" />
                  <path d="M -24 -8 L -8 -8 L 10 -24 V 24 L -8 8 L -24 8 Z" fill={GREEN} />
                  <line x1="18" y1="-16" x2="36" y2="16" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
                  <line x1="36" y1="-16" x2="18" y2="16" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
                </g>
                <FourPointSparkle x={330} y={535} r={22} fill={GREEN} />
                <FourPointSparkle x={710} y={535} r={22} fill={GOLD} />
              </g>
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={deepMode ? GREEN : GOLD_WARM} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose={deepMode ? "hug_plan" : "stop_palm"} expression={deepMode ? "happy" : "determined"} rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="শান্ত পরিবেশ গড়ো" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 17. LEARN PRACTICE FIX: Always-Visible Brisk 3-Stage Craft Icons + Live 3-Stage Hero Acting (Zero Missing Icon / Zero Tiny Speck!) */
      case "p10_learn_practice_fix": {
        const stage = t < 1.61 ? 1 : t < 3.2 ? 2 : 3;
        const heroPose = stage === 1 ? "idle_hero" : stage === 2 ? "hands_hip" : "raise_hand";
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={GOLD} />
            {stage === 1 ? (
              <OpenDiaryVisual x={520} y={560} scale={0.78 * pop(0.06)} progress={clamp(0.2 + t / 1.4)} checked={1} />
            ) : stage === 2 ? (
              <DualGearsProp x={520} y={565} scale={1.18 * (0.86 + 0.14 * pop(1.61))} angle={gFrame * 3.5} />
            ) : (
              <g>
                <ShieldProp x={520} y={565} scale={1.14 * (0.86 + 0.14 * pop(3.2))} color={GREEN} ok />
                <FourPointSparkle x={385} y={505} r={22 + Math.sin(t * 5) * 4} fill={GOLD} />
                <FourPointSparkle x={655} y={505} r={22 + Math.cos(t * 5) * 4} fill={GREEN} />
              </g>
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={stage === 3 ? GREEN : GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose={heroPose} expression="happy" headTilt={stage === 2 ? 3 : -2} rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="শেখা ও সংশোধন" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 18. SILENCE NOT ALONE: Calm Shield -> Crossed-Out Lone Silhouette */
      case "p10_silence_not_alone":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GOLD} />
            {t < 3.07 ? (
              <ShieldProp x={520} y={565} scale={1.12 * pop(0.06)} color={GOLD} ok={false} />
            ) : (
              <g transform={`translate(520 565) scale(${0.86 + 0.14 * pop(3.07)})`}>
                <circle r="96" fill={SURFACE} stroke={RED} strokeWidth="8" />
                <circle cx="0" cy="-24" r="24" fill={MUTED} />
                <path d="M -42 46 C -42 12 42 12 42 46 Z" fill={MUTED} />
                <line x1="-68" y1="-68" x2="68" y2="68" stroke={RED} strokeWidth="14" strokeLinecap="round" />
              </g>
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="stop_palm" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="একা থাকা নয়" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 19. TRUSTED ADVICE: Wide-Spaced Hero + Distinct Bespectacled Mentor (Zero Hand Clipping / Zero Clone!) */
      case "p10_trusted_advice":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={GOLD} />
            <g transform={`translate(520 555) scale(${pop(0.06)})`}>
              <rect x="-185" y="-74" width="370" height="148" rx="22" fill={SURFACE} stroke={GREEN} strokeWidth="5" />
              <line x1="-130" y1="-26" x2="75" y2="-26" stroke={GOLD} strokeWidth="7" strokeLinecap="round" />
              <line x1="-130" y1="12" x2="45" y2="12" stroke={MUTED} strokeWidth="6" strokeLinecap="round" />
              {t >= 2.07 ? (
                <g transform={`translate(115 0) scale(${0.86 + 0.14 * pop(2.07)})`}>
                  <circle r="32" fill={GREEN} />
                  <path d="M -14 0 L -4 10 L 16 -12" fill="none" stroke="#FFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              ) : null}
            </g>
            <SoftAura x={520} y={1100} rx={420} ry={310} color={GREEN} opacity={0.20} />
            <Character2DRig x={255} y={PAIR_Y} scale={2.95} pose={t >= 2.07 ? "raise_hand" : "idle_hero"} expression="happy" lookX={3} rimGold={false} />
            <Character2DRig x={795} y={PAIR_Y} scale={2.95} pose="hands_hip" expression="happy" jacketColor="#0F766E" shirtColor="#FDE68A" hair="bald" glasses beard lookX={-3} rimGold={false} frameOffset={16} />
            <FourPointSparkle x={525} y={760} r={24 + Math.sin(t * 4) * 4} fill={GOLD} />
            <StoryBubble x={520} y={245} w={540} text="বিশ্বস্ত পরামর্শ" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 20. FOCUS ON GOAL: Crossed Chatter -> Locked Bullseye Target */
      case "p10_focus_on_goal":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GOLD} />
            {t < 4.09 ? (
              <ApplauseCrossedProp x={520} y={565} scale={1.14 * pop(0.06)} />
            ) : (
              <g transform={`translate(520 565) scale(${0.86 + 0.14 * pop(4.09)})`}>
                <circle r="86" fill={SURFACE} stroke={GREEN} strokeWidth="8" />
                <circle r="52" fill="none" stroke={GOLD} strokeWidth="7" />
                <circle r="20" fill={GOLD} />
                <FourPointSparkle x={-125} y={-68} r={22} fill={GOLD} />
                <FourPointSparkle x={125} y={-68} r={22} fill={GREEN} />
              </g>
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose={t >= 4.09 ? "hands_hip" : "idle_hero"} expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="মনোযোগ নিজ লক্ষ্যে" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 21. SILENCE WITH WORK: Shield -> Gears -> Blooming Sapling & Skill Rise */
      case "p10_silence_with_work":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GOLD} />
            {t < 3.34 ? (
              <ShieldProp x={520} y={565} scale={1.15 * pop(0.06)} color={GOLD} ok />
            ) : t < 5.95 ? (
              <DualGearsProp x={520} y={565} scale={1.18 * (0.86 + 0.14 * pop(3.34))} angle={gFrame * 2.5} />
            ) : (
              <g transform={`translate(520 570) scale(${0.86 + 0.14 * pop(5.95)})`}>
                <g transform="translate(-145 10)">
                  <path d="M 0 65 V -45" stroke={GREEN} strokeWidth="10" strokeLinecap="round" />
                  <path d="M 0 -10 Q -58 -52 -20 -66 Q 6 -38 0 -10 Z" fill={GREEN} />
                  <path d="M 0 -24 Q 58 -66 20 -80 Q -6 -52 0 -24 Z" fill="#34D399" />
                  <path d="M 0 65 C -24 85 -46 92 -62 104 M 0 65 C 24 85 46 92 62 104" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
                </g>
                <GrowthArrowProp x={125} y={0} scale={0.92} color={GOLD} />
                <FourPointSparkle x={0} y={-78} r={24} fill={GOLD} />
              </g>
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.24} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="victory_peak" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="ভেতরে নিরলস কাজ" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 22. NOT ALL UNDERSTAND: Serious Focused Hero + Steady Compass */
      case "p10_not_all_understand":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            <SoftAura x={285} y={1140} rx={210} ry={290} color={GOLD} opacity={0.20} />
            <Character2DRig x={285} y={PAIR_Y} scale={2.95} pose="idle_hero" expression="sad" rimGold={false} />
            <Character2DRig x={775} y={PAIR_Y} scale={2.9} pose="shrug" silhouetteOnly rimGold={false} hair="short" />
            {t < 4.26 ? (
              <CompassProp x={520} y={555} scale={1.08 * pop(0.06)} rot={Math.sin(t * 2) * 8} />
            ) : (
              <g transform={`translate(775 615) scale(${0.86 + 0.14 * pop(4.26)})`}>
                <circle r="68" fill={SURFACE} stroke={RED} strokeWidth="7" />
                <path d="M -20 -18 C -20 -42 20 -42 20 -18 C 20 -2 0 0 0 18" fill="none" stroke={RED_SOFT} strokeWidth="11" strokeLinecap="round" />
                <circle cx="0" cy="36" r="7" fill={RED_SOFT} />
              </g>
            )}
            <StoryBubble x={520} y={245} w={540} text="সবাই বুঝবে না" border={RED} tc={RED_SOFT} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 23. DOUBT AND CRITICISM: Serious Composed Hero Facing Outside Critics */
      case "p10_doubt_and_criticism":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            <g opacity={0.36}>
              <Character2DRig x={165} y={PAIR_Y} scale={2.65} pose="point_right" silhouetteOnly rimGold={false} hair="short" />
              <Character2DRig x={875} y={PAIR_Y} scale={2.65} pose="point_left" silhouetteOnly rimGold={false} hair="side" />
            </g>
            {t < 1.73 ? (
              <g transform={`translate(520 565) scale(${pop(0.06)})`}>
                <circle r="90" fill={SURFACE} stroke={RED} strokeWidth="8" />
                <path d="M -26 -24 C -26 -54 26 -54 26 -22 C 26 -2 0 2 0 22" fill="none" stroke={RED_SOFT} strokeWidth="13" strokeLinecap="round" />
                <circle cx="0" cy="46" r="9" fill={RED_SOFT} />
              </g>
            ) : t < 2.88 ? (
              <g transform={`translate(520 565) scale(${0.86 + 0.14 * pop(1.73)})`}>
                <polygon points="0,-90 -100,76 100,76" fill={SURFACE} stroke={GOLD_WARM} strokeWidth="9" strokeLinejoin="round" />
                <line x1="0" y1="-34" x2="0" y2="24" stroke={GOLD} strokeWidth="14" strokeLinecap="round" />
                <circle cx="0" cy="52" r="9" fill={GOLD} />
              </g>
            ) : (
              <g>
                <MegaphoneIcon x={520} y={565} scale={2.6 * (0.86 + 0.14 * pop(2.88))} rot={-12} color={RED} />
                <RippleRing x={630} y={535} r={52} progress={(frame % 28) / 28} stroke={RED} spread={80} maxOpacity={0.55} />
              </g>
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={RED} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose="hands_hip" expression="sad" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="প্রশ্ন ও সমালোচনা" bg={RED} border={RED_SOFT} tc="#FFF" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 24. STANDALONE CLOSING HORIZON STRIDE (100% Standalone — Zero Part 11 Teaser/Spoiler!) */
      case "p10_part11_teaser": {
        const strideX = 250 + p1 * 320;
        const walkBob = Math.abs(Math.sin(t * 7.2)) * -8;
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#081612" hillColor="#10241D" />
            <defs>
              <linearGradient id="p10HorizonBeam" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={GOLD} stopOpacity="0.34" />
                <stop offset="100%" stopColor={GOLD} stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <polygon points="730,520 430,1480 990,1480" fill="url(#p10HorizonBeam)" />
            <circle cx="730" cy="520" r="64" fill={GOLD} opacity={0.88} />
            <FourPointSparkle x={730} y={520} r={24 + Math.sin(gFrame * 0.22) * 5} fill="#FEF9C3" />
            {[0, 1, 2, 3].map((i) => (
              <ellipse key={i} cx={380 + i * 115} cy={FLOOR_Y - 6} rx={36 - i * 3} ry="9" fill={GOLD} opacity={0.25 + i * 0.14} />
            ))}
            <SoftAura x={strideX} y={1140} rx={210} ry={290} color={GOLD} opacity={0.22} />
            <Character2DRig x={strideX} y={PAIR_Y + walkBob} scale={2.95} pose="walk_forward" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={250} w={540} text="পরবর্তী অধ্যায়ে..." bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 25. BRAND OUTRO */
      case "p10_follow_outro":
      default:
        return (
          <EpisodeOutroStage
            episodeNum={episodeNum}
            frame={frame}
            gFrame={gFrame}
            t={t}
            fps={fps}
            pop={pop}
          />
        );
    }
  };

  return (
    <SceneFrameShell gFrame={gFrame} totalDurationFrames={totalDurationFrames} entryOpacity={entryOpacity} entryY={entryY} entryX={entryX} cameraScale={cameraScale} lightBloom={lightBloom} episodeNum={episodeNum}>
      {renderCanvas()}
    </SceneFrameShell>
  );
};
