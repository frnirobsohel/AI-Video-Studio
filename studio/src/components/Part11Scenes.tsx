import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Character2DRig } from "./Character2DRig";
import { EpisodeOutroStage } from "./EpisodeOutroStage";
import { FourPointSparkle, MegaphoneIcon, RippleRing } from "./MotionProps2D";
import { clamp } from "../utils/animMotion";
import {
  BG_DEEP, BG_EMERALD, BG_STUDY, BG_TENSION, BIG_Y, BLUE, Bn, CircleMark, CloseUpBottomMask,
  DarkNightHill, DarkStudyRoom, EpisodeSceneProps, FLOOR_Y, FocusBackdrop, GOLD, GOLD_WARM,
  GREEN, INK, MED_Y, MUTED, PAIR_Y, RED, RED_SOFT, SceneFrameShell, SoftAura, StoryBubble,
  SURFACE, getBeatDynamics, useSceneMetrics,
} from "./ScenePrimitives";

const ApplauseProp: React.FC<{ x: number; y: number; scale?: number; crossed?: boolean }> = ({
  x, y, scale = 1, crossed = false,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="76" fill={SURFACE} stroke={crossed ? MUTED : GOLD} strokeWidth="6" />
    <path d="M -28 24 L -12 -32 Q -6 -42 2 -32 L -4 6 L 14 -26 Q 22 -36 28 -24 L 18 28 Q 6 42 -12 38 Z" fill={GOLD} opacity={crossed ? 0.65 : 0.95} />
    {!crossed ? (
      <>
        <line x1="-44" y1="-34" x2="-58" y2="-48" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
        <line x1="44" y1="-34" x2="58" y2="-48" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
        <line x1="0" y1="-50" x2="0" y2="-66" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
      </>
    ) : (
      <line x1="-58" y1="-58" x2="58" y2="58" stroke={RED} strokeWidth="12" strokeLinecap="round" />
    )}
  </g>
);

const ClockProp: React.FC<{ x: number; y: number; scale?: number; color?: string; angle?: number }> = ({
  x, y, scale = 1, color = GOLD, angle = 0,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="80" fill={SURFACE} stroke={color} strokeWidth="8" />
    <line x1="0" y1="0" x2={Math.sin(angle * 0.3) * 38} y2={-Math.cos(angle * 0.3) * 38} stroke={INK} strokeWidth="9" strokeLinecap="round" />
    <line x1="0" y1="0" x2={Math.sin(angle) * 58} y2={-Math.cos(angle) * 58} stroke={color} strokeWidth="7" strokeLinecap="round" />
    <circle r="9" fill={color} />
  </g>
);

const BriefcaseProp: React.FC<{ x: number; y: number; scale?: number; color?: string }> = ({
  x, y, scale = 1, color = GOLD,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M -34 -54 V -70 Q -34 -84 -18 -84 H 18 Q 34 -84 34 -70 V -54" fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" />
    <rect x="-84" y="-54" width="168" height="114" rx="20" fill={SURFACE} stroke={color} strokeWidth="7" />
    <line x1="-84" y1="-8" x2="84" y2="-8" stroke={color} strokeWidth="5" opacity={0.6} />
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

const FilterFunnelProp: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <polygon points="-86,-66 86,-66 24,14 24,68 -24,84 -24,14" fill={SURFACE} stroke={GOLD} strokeWidth="7" strokeLinejoin="round" />
    <line x1="-54" y1="-34" x2="54" y2="-34" stroke={BLUE} strokeWidth="5" strokeDasharray="10 8" />
    <circle cx="0" cy="-94" r="14" fill={GREEN} />
    <circle cx="-46" cy="-96" r="12" fill={RED} opacity={0.75} />
    <circle cx="46" cy="-96" r="12" fill={RED} opacity={0.75} />
  </g>
);

const ShieldProp: React.FC<{ x: number; y: number; scale?: number; color?: string }> = ({
  x, y, scale = 1, color = GREEN,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M 0 -86 L 76 -52 V 10 C 76 58 0 92 0 92 C 0 92 -76 58 -76 10 V -52 Z" fill={SURFACE} stroke={color} strokeWidth="8" strokeLinejoin="round" />
    <path d="M -28 4 L -8 24 L 32 -20" fill="none" stroke={color} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

const GrowthArrowProp: React.FC<{ x: number; y: number; scale?: number; color?: string }> = ({
  x, y, scale = 1, color = GREEN,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <rect x="-92" y="18" width="34" height="54" rx="7" fill="#1E293B" stroke={color} strokeWidth="4" />
    <rect x="-42" y="-12" width="34" height="84" rx="7" fill="#1E293B" stroke={color} strokeWidth="4" />
    <rect x="8" y="-44" width="34" height="116" rx="7" fill={GREEN} stroke={GOLD} strokeWidth="4" />
    <path d="M -98 10 L -18 -46 L 68 -78" fill="none" stroke={GOLD} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    <polygon points="82,-84 44,-84 64,-52" fill={GOLD} />
  </g>
);

export const Part11Scenes: React.FC<EpisodeSceneProps> = ({
  type, durationInFrames, globalStartFrame, totalDurationFrames, beatIndex, episodeNum = 11,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gFrame = globalStartFrame + frame;
  const isHook = beatIndex === 0;
  const { t, entryOpacity, entryY, entryX, cameraScale, lightBloom, p1, pop } = useSceneMetrics(frame, fps, durationInFrames, isHook, false, getBeatDynamics(type, beatIndex));

  const renderCanvas = () => {
    switch (type) {
      /* 1. HOOK: Single Continuous Animated Waiting Clock + Rotating Ring + Live Questioning Hero (Zero Hand-Blob Swap / Zero Frozen Hook!) */
      case "p11_approval_wait_hook":
        return (
          <>
            <FocusBackdrop bg="#0A0E1B" glow={GOLD} />
            <g transform={`translate(520 ${565 + Math.sin(t * 2.6) * 7})`}>
              <circle r="118" fill="rgba(250,204,21,0.06)" stroke={GOLD} strokeWidth="5" strokeDasharray="16 12" transform={`rotate(${t * 24})`} />
              <ClockProp x={0} y={0} scale={1.12} color={GOLD} angle={t * 2.8} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig
              x={520}
              y={MED_Y}
              scale={3.3}
              pose={t >= 2.1 ? "hug_plan" : "idle_hero"}
              expression="sad"
              headTilt={Math.sin(t * 2.4) * 3.5}
              rimGold={false}
            />
            <StoryBubble x={520} y={245} w={540} text="স্বীকৃতির অপেক্ষা?" t={t} fps={fps} instant />
          </>
        );

      /* 2. NOT EVERYONE GETS IT: Clear Diverging Left/Right Perspective Arrows */
      case "p11_not_everyone_gets_it":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={BLUE} />
            <g transform="translate(520 565)">
              <path d="M 0 68 V -25" fill="none" stroke={GOLD} strokeWidth="10" strokeLinecap="round" />
              <path d="M 0 -25 L -145 -68" fill="none" stroke={BLUE} strokeWidth="10" strokeLinecap="round" />
              <polygon points="-164,-74 -128,-82 -138,-50" fill={BLUE} />
              <path d="M 0 -25 L 145 -68" fill="none" stroke={GREEN} strokeWidth="10" strokeLinecap="round" />
              <polygon points="164,-74 128,-82 138,-50" fill={GREEN} />
              <circle cx="0" cy="-25" r="18" fill={GOLD} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={BLUE} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hands_hip" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="সবাই বুঝবে না" border={BLUE} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 3. NEVER POSSIBLE: Bold Red X Punch + Firm Serious Expression (Zero Happy Grin!) */
      case "p11_never_possible":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} floor={false} />
            <SoftAura x={520} y={1100} rx={290} ry={330} color={RED} opacity={0.26} />
            <Character2DRig x={520} y={BIG_Y + 15} scale={4.25} pose="stop_palm" expression="sad" rimGold={false} />
            <CloseUpBottomMask bg={BG_TENSION} />
            <CircleMark x={520} y={560} ok={false} at={0.04} t={t} fps={fps} k={1.82} />
            <StoryBubble x={520} y={255} w={540} text="কখনোই সম্ভব নয়" bg={RED} border={RED_SOFT} tc="#FFF" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 4. BUSINESS RISK VOICE: Hero Briefcase vs Cautioning Silhouette Warning Triangle */
      case "p11_business_risk_voice":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={GOLD_WARM} />
            <SoftAura x={285} y={1140} rx={210} ry={290} color={GOLD_WARM} opacity={0.20} />
            <Character2DRig x={285} y={PAIR_Y} scale={2.95} pose="hands_hip" expression="sad" rimGold={false} />
            <Character2DRig x={775} y={PAIR_Y} scale={2.9} pose="stop_palm" silhouetteOnly rimGold={false} hair="side" />
            {t < 3.04 ? (
              <BriefcaseProp x={315} y={565} scale={1.06 * pop(0.06)} color={GOLD} />
            ) : (
              <g transform={`translate(735 565) scale(${0.86 + 0.14 * pop(3.04)})`}>
                <polygon points="0,-90 -98,78 98,78" fill={SURFACE} stroke={GOLD_WARM} strokeWidth="9" strokeLinejoin="round" />
                <line x1="0" y1="-32" x2="0" y2="24" stroke={GOLD_WARM} strokeWidth="14" strokeLinecap="round" />
                <circle cx="0" cy="52" r="9" fill={GOLD_WARM} />
              </g>
            )}
            <StoryBubble x={520} y={245} w={540} text="ঝুঁকির ভয় দেখাবে" border={GOLD_WARM} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 5. WHY WORK SO HARD: Varied Centered Hero Framing (Breaks B04/B05 Duplicate Staging!) */
      case "p11_why_work_so_hard":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            {t < 3.27 ? (
              <DualGearsProp x={520} y={565} scale={1.16 * pop(0.06)} angle={gFrame * 2.6} />
            ) : (
              <g transform={`translate(520 565) scale(${0.86 + 0.14 * pop(3.27)})`}>
                <circle r="86" fill={SURFACE} stroke={RED} strokeWidth="8" />
                <path d="M -24 -22 C -24 -50 24 -50 24 -20 C 24 -2 0 2 0 20" fill="none" stroke={RED_SOFT} strokeWidth="12" strokeLinecap="round" />
                <circle cx="0" cy="42" r="8" fill={RED_SOFT} />
              </g>
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={RED} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose={t >= 3.27 ? "shrug" : "idle_hero"} expression="sad" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="এত পরিশ্রম কেন?" border={RED} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 6. LAUGH AT PLAN: Grounded hug_plan Hero (Flat Shoes!) + Well-Spaced Mocking Silhouettes */
      case "p11_laugh_at_plan":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            {t >= 1.94 ? (
              <RippleRing x={520} y={565} r={85} progress={(frame % 26) / 26} stroke={RED} spread={80} maxOpacity={0.55} />
            ) : null}
            <g transform={`translate(520 565) rotate(-6) scale(${pop(0.06)})`}>
              <rect x="-98" y="-68" width="196" height="136" rx="18" fill="#FFFBEB" stroke={GOLD_WARM} strokeWidth="7" />
              <line x1="-62" y1="-28" x2="62" y2="-28" stroke="#92400E" strokeWidth="8" strokeLinecap="round" />
              <line x1="-62" y1="6" x2="42" y2="6" stroke="#B45309" strokeWidth="7" strokeLinecap="round" />
              <line x1="-62" y1="36" x2="22" y2="36" stroke="#D97706" strokeWidth="7" strokeLinecap="round" />
            </g>
            <g opacity={0.34}>
              <Character2DRig x={160} y={PAIR_Y} scale={2.65} pose="cheer" silhouetteOnly rimGold={false} hair="short" />
              <Character2DRig x={885} y={PAIR_Y} scale={2.65} pose="cheer" silhouetteOnly rimGold={false} hair="side" />
            </g>
            <SoftAura x={520} y={1125} rx={220} ry={290} color={RED} opacity={0.24} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose="hug_plan" expression="sad" headTilt={5} sweat rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="পরিকল্পনা নিয়ে হাসি" border={RED} tc={RED_SOFT} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 7. CHANGING DECISIONS: Swaying Weathervane Signpost */
      case "p11_changing_decisions": {
        const swing = Math.sin(t * 4.2) * 18;
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={GOLD_WARM} />
            <g transform={`translate(520 565) rotate(${swing})`}>
              <line x1="-185" y1="0" x2="185" y2="0" stroke={GOLD_WARM} strokeWidth="12" strokeLinecap="round" />
              <polygon points="-195,0 -155,-24 -155,24" fill={RED} />
              <polygon points="195,0 155,-24 155,24" fill={BLUE} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={RED} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="shrug" expression="sad" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="সিদ্ধান্ত বদলাবে?" bg={RED} border={RED_SOFT} tc="#FFF" at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 8. NOT ALL ENEMIES: Wide-Spaced Hero + Distinct Warm Mentor */
      case "p11_not_all_enemies":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={BLUE} />
            {t < 3.7 ? (
              <CompassProp x={520} y={555} scale={1.12 * pop(0.06)} rot={Math.sin(t * 2) * 12} />
            ) : (
              <FilterFunnelProp x={520} y={565} scale={1.12 * (0.86 + 0.14 * pop(3.7))} />
            )}
            <SoftAura x={520} y={1100} rx={420} ry={310} color={BLUE} opacity={0.20} />
            <Character2DRig x={255} y={PAIR_Y} scale={2.95} pose="idle_hero" expression="determined" lookX={3} rimGold={false} />
            <Character2DRig x={795} y={PAIR_Y} scale={2.95} pose="hands_hip" expression="happy" jacketColor="#0F766E" shirtColor="#FDE68A" hair="bald" glasses beard lookX={-3} rimGold={false} frameOffset={16} />
            <StoryBubble x={520} y={245} w={520} text="সবাই শত্রু নয়" border={BLUE} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 9. LISTEN MISTAKES: Wide-Spaced Zero-Collision Mentor & Hero With Live Start->Mid->End Acting! */
      case "p11_listen_mistakes":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={GOLD} />
            <g transform={`translate(520 555) scale(${pop(0.06)})`}>
              <rect x="-200" y="-78" width="400" height="156" rx="22" fill={SURFACE} stroke={t >= 2.65 ? GREEN : GOLD} strokeWidth="5.5" />
              <line x1="-142" y1="-26" x2="65" y2="-26" stroke={MUTED} strokeWidth="7" strokeLinecap="round" />
              <line x1="-142" y1="16" x2="40" y2="16" stroke={t >= 2.65 ? GREEN : RED_SOFT} strokeWidth="7" strokeLinecap="round" />
              <circle cx="122" cy="0" r="34" fill={t >= 2.65 ? GREEN : RED} />
              {t >= 2.65 ? (
                <path d="M 108 0 L 118 10 L 138 -12" fill="none" stroke="#FFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <g>
                  <line x1="122" y1="-16" x2="122" y2="6" stroke="#FFF" strokeWidth="7" strokeLinecap="round" />
                  <circle cx="122" cy="18" r="4.5" fill="#FFF" />
                </g>
              )}
            </g>
            <SoftAura x={520} y={1100} rx={420} ry={310} color={t >= 2.65 ? GREEN : GOLD} opacity={0.20} />
            <Character2DRig
              x={255}
              y={PAIR_Y}
              scale={2.95}
              pose={t >= 2.65 ? "raise_hand" : t >= 1.3 ? "hug_plan" : "idle_hero"}
              expression={t >= 2.65 ? "happy" : "determined"}
              headTilt={Math.sin(t * 2.4) * 3}
              lookX={3}
              rimGold={false}
            />
            <Character2DRig
              x={795}
              y={PAIR_Y}
              scale={2.95}
              pose={t >= 1.3 ? "hands_hip" : "idle_hero"}
              expression="happy"
              jacketColor="#1E3A8A"
              shirtColor="#FACC15"
              hair="bald"
              glasses
              beard
              headTilt={-Math.sin(t * 2.4) * 3}
              lookX={-3}
              rimGold={false}
              frameOffset={18}
            />
            <StoryBubble x={520} y={245} w={560} text="ভুল ধরিয়ে দিলে শোনো" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 10. VERIFY RISK ADVICE: Magnifying Glass Inspecting Structured Checklist */
      case "p11_verify_risk_advice":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={BLUE} />
            <g transform="translate(520 565)">
              <circle cx="-18" cy="-18" r="82" fill={SURFACE} stroke={BLUE} strokeWidth="10" />
              <line x1="42" y1="42" x2="108" y2="108" stroke={GOLD} strokeWidth="16" strokeLinecap="round" />
              <path d="M -42 -16 L -22 4 L 18 -38" fill="none" stroke={GREEN} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={BLUE} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="raise_hand" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={610} text="অভিজ্ঞতার পরামর্শ যাচাই" border={BLUE} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 11. HARD TRUTH SAVES: Golden-Emerald Safety Shield */
      case "p11_hard_truth_saves":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GREEN} />
            <ShieldProp x={520} y={565} scale={1.18 * pop(0.06)} color={GREEN} />
            <FourPointSparkle x={385} y={505} r={24} fill={GOLD} />
            <FourPointSparkle x={655} y={505} r={24} fill={GREEN} />
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="victory_peak" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="কঠিন সত্য বাঁচায়" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 12. MOCKERY AND FEAR: Resolute Serious Expression Under Red Warning */
      case "p11_mockery_and_fear":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            {t < 3.43 ? (
              <g>
                <MegaphoneIcon x={520} y={565} scale={2.55 * pop(0.06)} rot={-10} color={RED} />
                <RippleRing x={625} y={540} r={48} progress={(frame % 28) / 28} stroke={RED} spread={78} maxOpacity={0.5} />
              </g>
            ) : t < 4.45 ? (
              <g transform={`translate(520 565) scale(${0.86 + 0.14 * pop(3.43)})`}>
                <polygon points="0,-92 -102,78 102,78" fill={SURFACE} stroke={GOLD_WARM} strokeWidth="9" strokeLinejoin="round" />
                <line x1="0" y1="-34" x2="0" y2="24" stroke={GOLD} strokeWidth="14" strokeLinecap="round" />
                <circle cx="0" cy="52" r="9" fill={GOLD} />
              </g>
            ) : (
              <g transform={`translate(520 565) scale(${0.86 + 0.14 * pop(4.45)})`}>
                <rect x="-112" y="-66" width="224" height="132" rx="14" fill={SURFACE} stroke={RED} strokeWidth="7" />
                <line x1="-112" y1="-22" x2="112" y2="-22" stroke={RED} strokeWidth="5" />
                <line x1="-112" y1="22" x2="112" y2="22" stroke={RED} strokeWidth="5" />
                <line x1="-38" y1="-66" x2="-38" y2="-22" stroke={RED} strokeWidth="5" />
                <line x1="38" y1="-66" x2="38" y2="-22" stroke={RED} strokeWidth="5" />
                <line x1="0" y1="-22" x2="0" y2="22" stroke={RED} strokeWidth="5" />
                <line x1="-38" y1="22" x2="-38" y2="66" stroke={RED} strokeWidth="5" />
                <line x1="38" y1="22" x2="38" y2="66" stroke={RED} strokeWidth="5" />
              </g>
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={RED} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose="hug_plan" expression="sad" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="উপহাস ও ভয়ের দেয়াল" border={RED} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 13. NOT YOUR DECISION: Firm Serious Close-Up (Zero Happy Grin!) */
      case "p11_not_your_decision":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} floor={false} />
            <ApplauseProp x={520} y={520} scale={1.12 * pop(0.06)} crossed />
            <SoftAura x={520} y={1100} rx={290} ry={330} color={RED} opacity={0.24} />
            <Character2DRig x={520} y={BIG_Y + 15} scale={4.25} pose="stop_palm" expression="sad" rimGold={false} />
            <CloseUpBottomMask bg={BG_TENSION} />
            <StoryBubble x={520} y={255} w={560} text="তাদের কথায় সিদ্ধান্ত নয়" bg={RED} border={RED_SOFT} tc="#FFF" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 14. ACCEPT VS IGNORE: Restored Top Pill + Crisp High-Contrast Mint Label + Balanced Hero */
      case "p11_accept_vs_ignore":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GOLD} />
            <g transform={`translate(285 495) scale(${pop(0.06)})`}>
              <rect x="-185" y="-82" width="370" height="164" rx="26" fill={SURFACE} stroke={GREEN} strokeWidth="6" />
              <CircleMark x={-118} y={0} ok at={0.18} t={t} fps={fps} k={0.62} />
              <Bn x={42} y={14} s={38} c="#ECFDF5">কাজের পরামর্শ</Bn>
            </g>
            {t >= 3.36 ? (
              <g transform={`translate(760 495) scale(${0.86 + 0.14 * pop(3.36)})`} opacity={0.9}>
                <rect x="-180" y="-82" width="360" height="164" rx="26" fill={SURFACE} stroke={RED} strokeWidth="6" />
                <CircleMark x={-114} y={0} ok={false} at={3.45} t={t} fps={fps} k={0.62} />
                <Bn x={42} y={14} s={38} c={RED_SOFT}>ফাঁকা উপহাস</Bn>
              </g>
            ) : null}
            {t >= 4.92 ? (
              <g>
                <FilterFunnelProp x={520} y={670} scale={0.86 * (0.86 + 0.14 * pop(4.92))} />
                <FourPointSparkle x={385} y={635} r={22} fill={GOLD} />
                <FourPointSparkle x={655} y={635} r={22} fill={GREEN} />
              </g>
            ) : null}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose="hands_hip" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={520} text="কোন কথা নেবে?" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 15. DONT EXPLAIN ALL: Wide Clearance From Silhouette + Firm Expression */
      case "p11_dont_explain_all":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            <g opacity={0.34}>
              <Character2DRig x={835} y={PAIR_Y} scale={2.75} pose="hands_hip" silhouetteOnly rimGold={false} hair="short" />
            </g>
            <CircleMark x={520} y={565} ok={false} at={0.12} t={t} fps={fps} k={1.45} />
            <SoftAura x={285} y={1140} rx={210} ry={290} color={RED} opacity={0.22} />
            <Character2DRig x={285} y={PAIR_Y} scale={2.95} pose="stop_palm" expression="sad" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="সবার কাছে ব্যাখ্যা নয়" border={RED} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 16. DEBATE STEALS WORK: Wide Separation From Silhouette + Focused Serious Expression */
      case "p11_debate_steals_work": {
        const stepX = 365 + clamp(p1 * 1.15) * 185;
        const debateFade = Math.max(0.22, 0.72 - p1 * 0.45);
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={GOLD_WARM} />
            <g opacity={debateFade}>
              <Character2DRig x={178} y={PAIR_Y} scale={2.6} pose="hands_hip" silhouetteOnly rimGold={false} hair="short" />
              <MegaphoneIcon x={265} y={585} scale={1.95} rot={-14} color={RED} />
              <RippleRing x={345} y={565} r={34} progress={(frame % 26) / 26} stroke={RED} spread={55} maxOpacity={0.5} />
            </g>
            <g transform="translate(745 565)">
              <ClockProp x={0} y={0} scale={1.18} color={GOLD} angle={t * 3.8} />
              <FourPointSparkle x={88} y={-76} r={22} fill={GOLD} />
            </g>
            <SoftAura x={stepX} y={1140} rx={210} ry={290} color={GOLD_WARM} opacity={0.20} />
            <Character2DRig x={stepX} y={PAIR_Y} scale={2.95} pose="walk_forward" expression="sad" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="বিতর্কে সময় নষ্ট" bg={RED} border={RED_SOFT} tc="#FFF" at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 17. NOT JOB TO PLEASE: High-Contrast Crisp Faces + Animated Red Slash + Live 3-Stage Hero Motion */
      case "p11_not_job_to_please": {
        const slashDraw = clamp(0.18 + p1 * 0.95);
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GOLD} />
            <g transform={`translate(520 565) scale(${pop(0.06)})`}>
              {[-165, 0, 165].map((cx, i) => (
                <g key={cx} transform={`translate(${cx} 0)`} opacity={0.9}>
                  <circle r="48" fill={SURFACE} stroke="#CBD5E1" strokeWidth="5.5" />
                  <circle cx="-14" cy="-10" r="5.5" fill="#CBD5E1" />
                  <circle cx="14" cy="-10" r="5.5" fill="#CBD5E1" />
                  <path d={i === 1 ? "M -16 14 Q 0 26 16 14" : "M -16 18 Q 0 8 16 18"} fill="none" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
                </g>
              ))}
              <line x1="-225" y1="-58" x2="225" y2="58" stroke={RED} strokeWidth="10" strokeLinecap="round" pathLength={1} strokeDashoffset={1 - slashDraw} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig
              x={520}
              y={MED_Y}
              scale={3.3}
              pose={p1 >= 0.55 ? "hands_hip" : "idle_hero"}
              expression="determined"
              headTilt={Math.sin(t * 2.2) * 3}
              rimGold={false}
            />
            <StoryBubble x={520} y={245} w={540} text="সবাইকে খুশি নয়" at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 18. REALITY CHECK GROW: 1-at-a-Time Swap (Target -> Gears -> Growth Arrow) */
      case "p11_reality_check_grow":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={GREEN} />
            {t < 4.46 ? (
              <g transform={`translate(520 565) scale(${pop(0.06)})`}>
                <circle r="86" fill={SURFACE} stroke={GREEN} strokeWidth="8" />
                <circle r="52" fill="none" stroke={GOLD} strokeWidth="7" />
                <circle r="20" fill={GOLD} />
              </g>
            ) : t < 6.35 ? (
              <DualGearsProp x={520} y={565} scale={1.18 * (0.86 + 0.14 * pop(4.46))} angle={gFrame * 2.8} />
            ) : (
              <g>
                <GrowthArrowProp x={520} y={565} scale={1.15 * (0.86 + 0.14 * pop(6.35))} color={GREEN} />
                <FourPointSparkle x={385} y={495} r={26} fill={GOLD} />
                <FourPointSparkle x={655} y={495} r={26} fill={GOLD} />
              </g>
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose="walk_forward" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={580} text="বাস্তবতা যাচাই ও এগোনো" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 19. DOUBT NOT DESTINY: Broken Red Doubt Chain */
      case "p11_doubt_not_destiny":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GOLD} />
            <g transform="translate(520 565)">
              <rect x="-215" y="-42" width="175" height="84" rx="42" fill="none" stroke={RED} strokeWidth="10" transform="rotate(-12 -125 0)" />
              <rect x="40" y="-42" width="175" height="84" rx="42" fill="none" stroke={RED} strokeWidth="10" transform="rotate(12 125 0)" />
              <FourPointSparkle x={0} y={0} r={34} fill={GOLD} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="raise_hand" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="সন্দেহে ভবিষ্যৎ নয়" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 20. DONT IGNORE REAL GAPS: High-Contrast Warning Radar + Grounded hug_plan Pose */
      case "p11_dont_ignore_real_gaps":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={BLUE} />
            <g transform="translate(520 565)">
              <circle r="108" fill={SURFACE} stroke="#7DD3FC" strokeWidth="7" />
              <circle r="64" fill="none" stroke="#7DD3FC" strokeWidth="4" strokeDasharray="10 8" opacity={0.8} />
              <line x1="0" y1="0" x2={Math.cos(t * 2.4) * 98} y2={Math.sin(t * 2.4) * 98} stroke={GOLD} strokeWidth="7" strokeLinecap="round" />
              <circle cx="48" cy="-34" r="11" fill={RED} />
              <circle cx="-42" cy="46" r="10" fill={GOLD} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={BLUE} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hug_plan" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={580} text="বাস্তব সমস্যা উপেক্ষা নয়" border={BLUE} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 21. VALUE PREPARATION: Glowing Briefcase & Sparkles (Zero Colliding Desk Behind Knees!) */
      case "p11_value_preparation":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GOLD} />
            <BriefcaseProp x={520} y={565 + Math.sin(t * 2.4) * 7} scale={1.18 * pop(0.06)} color={GOLD} />
            {t >= 1.96 ? (
              <g opacity={clamp((t - 1.96) * 3)}>
                <FourPointSparkle x={375} y={495} r={24} fill={GOLD} />
                <FourPointSparkle x={665} y={495} r={24} fill={GREEN} />
              </g>
            ) : null}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hug_plan" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="প্রস্তুতিকে গুরুত্ব দাও" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 22. HIDDEN BREAKTHROUGH: Clean Split — Hero Left + Green Rising Milestones Strictly In Open Right Space (Zero Line Skewering Neck/Chest!) */
      case "p11_hidden_breakthrough":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <path d="M 440 1120 Q 655 980 885 540" fill="none" stroke={GREEN} strokeWidth="14" strokeLinecap="round" pathLength={1} strokeDashoffset={1 - clamp(0.15 + p1 * 1.1)} />
            <g transform={`translate(540 1015) scale(${pop(0.3)})`}>
              <rect x="-14" y="-36" width="28" height="36" rx="8" fill={SURFACE} stroke={BLUE} strokeWidth="4" />
              <circle cx="0" cy="-18" r="6" fill={BLUE} />
            </g>
            {t >= 2.68 ? (
              <g transform={`translate(695 835) scale(${0.86 + 0.14 * pop(2.68)})`}>
                <rect x="-18" y="-44" width="36" height="44" rx="10" fill={SURFACE} stroke={GREEN} strokeWidth="5" />
                <circle cx="0" cy="-22" r="8" fill={GOLD} />
                <FourPointSparkle x={0} y={-68} r={22} fill={GREEN} />
              </g>
            ) : null}
            {t >= 5.23 ? (
              <g opacity={clamp((t - 5.23) * 3)}>
                <RippleRing x={885} y={540} r={42} progress={(frame % 36) / 36} stroke={GOLD} spread={85} maxOpacity={0.55} />
                <FourPointSparkle x={885} y={540} r={38} fill={GOLD} />
              </g>
            ) : null}
            <SoftAura x={245} y={1140} rx={210} ry={290} color={GREEN} opacity={0.22} />
            <Character2DRig x={245} y={PAIR_Y} scale={2.95} pose={t >= 4.2 ? "raise_hand" : "idle_hero"} expression={t >= 4.2 ? "happy" : "determined"} rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="আড়ালের আসল অগ্রগতি" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 23. BEHIND OR PREPARING: Clean Grounded Pose Swap */
      case "p11_behind_or_preparing":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GOLD} />
            {t < 2.71 ? (
              <ClockProp x={520} y={565} scale={1.18 * pop(0.06)} color={RED} angle={t * 3.2} />
            ) : (
              <g transform={`translate(520 565) scale(${0.86 + 0.14 * pop(2.71)})`}>
                <circle r="86" fill={SURFACE} stroke={GREEN} strokeWidth="6" />
                <path d="M 0 44 V -34" stroke={GREEN} strokeWidth="11" strokeLinecap="round" />
                <path d="M 0 -6 Q -54 -48 -18 -60 Q 6 -34 0 -6 Z" fill={GREEN} />
                <path d="M 0 -22 Q 54 -64 18 -76 Q -6 -50 0 -22 Z" fill="#34D399" />
                <FourPointSparkle x={-115} y={-60} r={22} fill={GOLD} />
                <FourPointSparkle x={115} y={-60} r={22} fill={GREEN} />
              </g>
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={t >= 2.71 ? GREEN : GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose={t >= 2.71 ? "hands_hip" : "hug_plan"} expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="পিছিয়ে নাকি প্রস্তুতি?" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 24. STANDALONE CLOSING HORIZON STRIDE (100% Standalone — Zero Part 12 Teaser, Zero Foot Clipping, Zero Tiny Speck!) */
      case "p11_part12_teaser": {
        const strideX = 250 + p1 * 320;
        const walkBob = Math.abs(Math.sin(t * 7.2)) * -8;
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#081322" hillColor="#0F1F36" />
            <defs>
              <linearGradient id="p11HorizonBeam" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={GOLD} stopOpacity="0.34" />
                <stop offset="100%" stopColor={GOLD} stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <polygon points="730,520 430,1480 990,1480" fill="url(#p11HorizonBeam)" />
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
      case "p11_follow_outro":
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
