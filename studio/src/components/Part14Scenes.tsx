import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Character2DRig } from "./Character2DRig";
import { EpisodeOutroStage } from "./EpisodeOutroStage";
import { FourPointSparkle, PadlockIcon, RippleRing } from "./MotionProps2D";
import {
  IconBriefcase, IconClapHands, IconClock, IconCompass, IconCrown, IconFilterFunnel,
  IconGears, IconGrowthArrow, IconLaurelStar, IconOathScroll, IconOpenBook, IconShield, IconSprout,
  IconTarget, IconTrophy,
} from "./PureIcons2D";
import { clamp } from "../utils/animMotion";
import {
  BG_DEEP, BG_EMERALD, BG_STUDY, BG_TENSION, BIG_Y, BLUE, Bn, CircleMark, CloseUpBottomMask,
  DarkNightHill, DarkStudyRoom, EpisodeSceneProps, FLOOR_Y, FocusBackdrop, GOLD, GOLD_WARM,
  GREEN, INK, MED_Y, MirrorReflectionFrame, MUTED, OpenDiaryVisual, PAIR_Y, RED,
  RED_SOFT, SceneFrameShell, SoftAura, StoryBubble, SURFACE, TakaCoin, getBeatDynamics, useSceneMetrics,
} from "./ScenePrimitives";

export const Part14Scenes: React.FC<EpisodeSceneProps> = ({
  type, durationInFrames, globalStartFrame, totalDurationFrames, beatIndex, episodeNum = 14,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gFrame = globalStartFrame + frame;
  const isHook = beatIndex === 0;
  const { t, entryOpacity, entryY, entryX, cameraScale, lightBloom, p1, pop } = useSceneMetrics(frame, fps, durationInFrames, isHook, false, getBeatDynamics(type, beatIndex));

  const renderCanvas = () => {
    switch (type) {
      /* 1. GRAND FINALE HOOK: Elevated Pedestal (45px Clear Above Subtitle Box!) + Feathered Glow + Live Mid->End Sparkles */
      case "p14_summit_question_hook":
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#0B0F1E" hillColor="#141B2D" />
            <defs>
              <linearGradient id="p14SunCone" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={GOLD} stopOpacity="0.28" />
                <stop offset="100%" stopColor={GOLD} stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <polygon points="520,380 180,1430 860,1430" fill="url(#p14SunCone)" />
            <g opacity={t < 2.2 ? 0.34 : 0.14}>
              {t < 0.7 ? (
                <IconSprout x={240} y={640} scale={0.68} />
              ) : t < 1.35 ? (
                <IconOpenBook x={800} y={640} scale={0.68} color={BLUE} />
              ) : (
                <IconGears x={240} y={640} scale={0.68} angle={gFrame * 2.5} />
              )}
              <IconShield x={800} y={790} scale={0.56} color={GOLD} ok />
            </g>
            <g opacity={t >= 1.88 ? 0.48 : 0.22}>
              <Character2DRig x={185} y={1105} scale={2.4} pose="raise_hand" silhouetteOnly rimGold={false} hair="short" />
              <Character2DRig x={855} y={1105} scale={2.4} pose="raise_hand" silhouetteOnly rimGold={false} hair="bun" frameOffset={16} />
              {t >= 2.6 ? (
                <g opacity={clamp((t - 2.6) * 3)}>
                  <circle cx="240" cy="845" r="24" fill={SURFACE} stroke={GOLD} strokeWidth="3.5" />
                  <Bn x={240} y={857} s={32} c={GOLD}>?</Bn>
                  <circle cx="800" cy="845" r="24" fill={SURFACE} stroke={GOLD} strokeWidth="3.5" />
                  <Bn x={800} y={857} s={32} c={GOLD}>?</Bn>
                </g>
              ) : null}
            </g>
            {/* Elevated Golden Summit Pedestal Cleanly 48px Above Subtitle Safe Line */}
            <polygon points="340,1425 410,1315 630,1315 700,1425" fill="#1E293B" stroke={GOLD} strokeWidth="6" />
            <Character2DRig
              x={520}
              y={MED_Y - 155 + (t >= 2.2 ? Math.abs(Math.sin(t * 5.2)) * -8 : 0)}
              scale={3.1}
              pose={t >= 2.2 ? "victory_peak" : t >= 1.1 ? "raise_hand" : "idle_hero"}
              expression="happy"
              rimGold={false}
            />
            <FourPointSparkle x={335} y={555} r={24 + Math.sin(t * 5) * 6} fill={GOLD} />
            <FourPointSparkle x={705} y={555} r={24 + Math.cos(t * 5) * 6} fill={GOLD} />
            <StoryBubble x={520} y={245} w={560} text="কীভাবে এতদূর এলে?" bg={GOLD} border={GOLD} tc={BG_DEEP} t={t} fps={fps} instant />
          </>
        );

      /* 2. NO STORY NEEDED: Crisp Speech Card With Corner Red X (Zero Faint Bracket Remnants!) */
      case "p14_no_story_needed":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GOLD} />
            <g transform={`translate(520 565) scale(${pop(0.06)})`}>
              <rect x="-165" y="-70" width="330" height="140" rx="30" fill={SURFACE} stroke={GOLD} strokeWidth="5.5" />
              <line x1="-102" y1="-16" x2="72" y2="-16" stroke={MUTED} strokeWidth="9" strokeLinecap="round" opacity={0.7} />
              <line x1="-102" y1="20" x2="36" y2="20" stroke={MUTED} strokeWidth="9" strokeLinecap="round" opacity={0.55} />
              <CircleMark x={142} y={-58} ok={false} at={0.18} t={t} fps={fps} k={0.88} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="idle_hero" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="গল্প বলতে হবে না" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 3. WORK SPEAKS LOUD: Clean Single Radiant Trophy + Golden Ripple Waves */
      case "p14_work_speaks_loud":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GOLD} />
            <RippleRing x={520} y={565} r={95} progress={(frame % 36) / 36} stroke={GOLD} spread={115} maxOpacity={0.5} />
            <IconTrophy x={520} y={565} scale={pop(0.06) * 1.24} />
            <FourPointSparkle x={365} y={480} r={24 + Math.sin(t * 4) * 4} fill={GOLD} />
            <FourPointSparkle x={675} y={480} r={24 + Math.cos(t * 4) * 4} fill={GREEN} />
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.24} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="cheer" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="কাজই কথা বলবে!" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 4. NOT HIDING IN FEAR: Bold Compass Clarity Emblem (Semantics Match "Not Hiding In Fear"!) */
      case "p14_not_hiding_in_fear":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={BLUE} />
            <IconCompass x={520} y={565} scale={pop(0.06) * 1.22} rot={Math.sin(t * 2.2) * 12} />
            {t >= 2.2 ? (
              <g opacity={clamp((t - 2.2) * 3)}>
                <FourPointSparkle x={390} y={495} r={22} fill={GOLD} />
                <FourPointSparkle x={650} y={495} r={22} fill={BLUE} />
              </g>
            ) : null}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={BLUE} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hands_hip" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="ভয়ে লুকানো নয়" border={BLUE} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 5. PROTECT TIME FOCUS: Clean 4-Step Focus Icons (No Colliding Desk, No Stray Red-Cap Silhouette, No Duplicate Padlock!) */
      case "p14_protect_time_focus":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={t < 1.25 ? GOLD : t < 2.15 ? GREEN : t < 3.6 ? BLUE : GOLD} />
            {t < 1.25 ? (
              <IconClock x={520} y={565} scale={pop(0.06) * 1.18} color={GOLD} angle={t * 3.5} />
            ) : t < 2.15 ? (
              <IconTarget x={520} y={565} scale={(0.86 + 0.14 * pop(1.25)) * 1.18} color={GREEN} />
            ) : t < 3.6 ? (
              <IconGears x={520} y={565} scale={(0.86 + 0.14 * pop(2.15)) * 1.22} angle={gFrame * 2.5} />
            ) : (
              <IconClapHands x={520} y={565} scale={(0.86 + 0.14 * pop(3.6)) * 1.18} crossed />
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose={t >= 3.6 ? "stop_palm" : "hands_hip"} expression="determined" rimGold={false} />
            {t < 1.25 ? (
              <StoryBubble x={520} y={245} w={480} text="সময় রক্ষা" border={GOLD} at={0.04} t={t} fps={fps} />
            ) : t < 2.15 ? (
              <StoryBubble x={520} y={245} w={500} text="মনোযোগ রক্ষা" border={GREEN} at={1.25} t={t} fps={fps} />
            ) : t < 3.6 ? (
              <StoryBubble x={520} y={245} w={500} text="পরিশ্রম রক্ষা" border={BLUE} at={2.15} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={540} text="অযথা আলোচনা নয়" border={GOLD} at={3.6} t={t} fps={fps} />
            )}
          </>
        );

      /* 6. NO NEED TELL ALL: Asymmetric Hero Left + Sealed Quiet Vault Right */
      case "p14_no_need_tell_all":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={BLUE} />
            <SoftAura x={285} y={1140} rx={210} ry={290} color={BLUE} opacity={0.22} />
            <Character2DRig x={285} y={PAIR_Y} scale={2.95} pose="hug_plan" expression="determined" rimGold={false} />
            <g transform={`translate(725 895) scale(${pop(0.06)})`}>
              <rect x="-155" y="-155" width="310" height="310" rx="34" fill={SURFACE} stroke={BLUE} strokeWidth="6" />
              <circle r="102" fill="none" stroke={GOLD} strokeWidth="5" strokeDasharray="14 10" opacity={0.75} />
              <PadlockIcon x={0} y={6} size={90} open={0} color={GOLD} frame={gFrame} />
              {t >= 1.9 ? <FourPointSparkle x={102} y={-88} r={22} fill={GOLD} /> : null}
            </g>
            <StoryBubble x={520} y={245} w={560} text="সবাইকে জানানো নয়" border={BLUE} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 7. CLEAR TO YOURSELF */
      case "p14_clear_to_yourself":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GREEN} />
            <MirrorReflectionFrame x={520} y={950} w={680} h={860} accent={GREEN} phase={t} />
            <IconTarget x={520} y={565} scale={pop(0.06) * 1.12} color={GREEN} />
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose="hands_hip" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="নিজের কাছে পরিষ্কার" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 8. MAKE VOWS TODAY: Wax-Sealed Golden Oath Scroll (Breaks Beat 08->09a Diary Repeat!) */
      case "p14_make_vows_today":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GOLD} floor={false} />
            <IconOathScroll x={520} y={525} scale={pop(0.06) * 1.12} />
            <SoftAura x={520} y={1100} rx={290} ry={330} color={GOLD} opacity={0.24} />
            <Character2DRig x={520} y={BIG_Y + 15} scale={4.25} pose="raise_hand" expression="determined" rimGold={false} />
            <CloseUpBottomMask bg={BG_STUDY} />
            <StoryBubble x={520} y={255} w={540} text="আজই প্রতিজ্ঞা করো" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 9. 6-STEP MONTAGE ANGLE 1: Brisk Start Diary -> FilterFunnel + Live Character Shift (Zero Desk / Zero Tiny Speck!) */
      case "p14_vow_write_less_talk":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={t < 2.08 ? GOLD : GREEN} />
            {t < 2.08 ? (
              <OpenDiaryVisual x={520} y={570} scale={0.84 * pop(0.04)} progress={clamp(0.25 + p1 * 1.4)} checked={2} />
            ) : (
              <IconFilterFunnel x={520} y={565} scale={(0.86 + 0.14 * pop(2.08)) * 1.18} />
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={t < 2.08 ? GOLD : GREEN} opacity={0.22} />
            <Character2DRig
              x={520}
              y={MED_Y}
              scale={3.25}
              pose={t >= 2.08 ? "hands_hip" : "idle_hero"}
              expression="determined"
              headTilt={Math.sin(t * 2.4) * 3}
              rimGold={false}
            />
            {t < 2.08 ? (
              <StoryBubble x={520} y={245} w={540} text="লক্ষ্য লিখে রাখবে" border={GOLD} at={0.04} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={540} text="অযথা ঘোষণা কমাবে" border={GREEN} at={2.08} t={t} fps={fps} />
            )}
          </>
        );

      /* 10. 6-STEP MONTAGE ANGLE 2 */
      case "p14_vow_learn_and_skill":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={t < 2.15 ? BLUE : GOLD} />
            <SoftAura x={285} y={1140} rx={210} ry={290} color={GOLD} opacity={0.22} />
            <Character2DRig x={285} y={PAIR_Y} scale={2.95} pose="raise_hand" expression="happy" rimGold={false} />
            <g transform="translate(725 890)">
              <rect x="-165" y="-170" width="330" height="340" rx="34" fill={SURFACE} stroke={t < 2.15 ? BLUE : GOLD} strokeWidth="5.5" />
            </g>
            {t < 2.15 ? (
              <IconOpenBook x={725} y={885} scale={pop(0.06) * 1.18} color={BLUE} />
            ) : (
              <IconGrowthArrow x={725} y={885} scale={(0.86 + 0.14 * pop(2.15)) * 1.15} color={GOLD} />
            )}
            {t < 2.15 ? (
              <StoryBubble x={520} y={245} w={540} text="প্রতিদিন নতুন শেখা" border={BLUE} at={0.04} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={560} text="নিজের দক্ষতা বাড়ানো" border={GOLD} at={2.15} t={t} fps={fps} />
            )}
          </>
        );

      /* 11. 6-STEP MONTAGE ANGLE 3: Clean Grounded Close-Up -> Wide-Spaced Zero-Collision Hero & Mentor (No Hooked Mentor Arm!) */
      case "p14_vow_fix_and_mentor":
        return (
          <>
            {t < 2.0 ? (
              <>
                <FocusBackdrop bg={BG_STUDY} glow={GREEN} floor={false} />
                <IconShield x={520} y={520} scale={pop(0.06) * 1.16} color={GREEN} ok />
                <SoftAura x={520} y={1100} rx={290} ry={330} color={GREEN} opacity={0.24} />
                <Character2DRig x={520} y={BIG_Y + 15} scale={4.25} pose="hug_plan" expression="determined" rimGold={false} />
                <CloseUpBottomMask bg={BG_STUDY} />
                <StoryBubble x={520} y={255} w={540} text="ভুল সংশোধন করবে" border={GREEN} at={0.04} t={t} fps={fps} />
              </>
            ) : (
              <>
                <DarkStudyRoom gFrame={gFrame} accent={GOLD} />
                <IconCompass x={520} y={565} scale={(0.86 + 0.14 * pop(2.0)) * 1.15} rot={Math.sin(t * 2.5) * 12} />
                <SoftAura x={520} y={1100} rx={420} ry={310} color={GOLD} opacity={0.20} />
                <Character2DRig x={255} y={PAIR_Y} scale={2.95} pose="idle_hero" expression="happy" lookX={3} rimGold={false} />
                <Character2DRig
                  x={795}
                  y={PAIR_Y}
                  scale={2.95}
                  pose="hands_hip"
                  expression="happy"
                  jacketColor="#0F766E"
                  shirtColor="#FACC15"
                  hair="bald"
                  beard
                  glasses
                  lookX={-3}
                  rimGold={false}
                  frameOffset={14}
                />
                <StoryBubble x={520} y={245} w={560} text="সঠিক মানুষের সাহায্য" border={GOLD} at={2.0} t={t} fps={fps} />
              </>
            )}
          </>
        );

      /* 12. WORK NO PRAISE */
      case "p14_work_no_praise":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            {t < 1.55 ? (
              <IconClapHands x={520} y={565} scale={pop(0.06) * 1.12} crossed />
            ) : (
              <g>
                <IconGrowthArrow x={520} y={565} scale={(0.86 + 0.14 * pop(1.55)) * 1.16} color={GREEN} />
                <FourPointSparkle x={630} y={490} r={22} fill={GOLD} />
              </g>
            )}
            <SoftAura x={285 + p1 * 235} y={1140} rx={210} ry={290} color={GREEN} opacity={0.22} />
            <Character2DRig x={285 + p1 * 235} y={PAIR_Y} scale={2.95} pose="walk_forward" expression="determined" rimGold={false} />
            {t < 1.55 ? (
              <StoryBubble x={520} y={245} w={540} text="প্রশংসা না পেলেও" border={RED} tc={RED_SOFT} at={0.04} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={540} text="কাজ চালিয়ে যাবে" border={GOLD} at={1.55} t={t} fps={fps} />
            )}
          </>
        );

      /* 13. VERIFY AND ADVANCE */
      case "p14_verify_and_advance":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GOLD} />
            <g transform="translate(325 890)">
              <rect x="-165" y="-170" width="330" height="340" rx="34" fill={SURFACE} stroke={GREEN} strokeWidth="5" />
            </g>
            <IconCompass x={325} y={885} scale={pop(0.06) * 1.15} rot={Math.sin(t * 2.2) * 14} />
            {t >= 3.0 ? (
              <g opacity={clamp((t - 3.0) * 3)}>
                <FourPointSparkle x={190} y={765} r={22} fill={GREEN} />
                <FourPointSparkle x={460} y={765} r={22} fill={GOLD} />
              </g>
            ) : null}
            <SoftAura x={745} y={1140} rx={210} ry={290} color={GREEN} opacity={0.22} />
            <Character2DRig x={745} y={PAIR_Y} scale={2.95} pose="hands_hip" expression="happy" lookX={-3} rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="বাস্তবতায় এগিয়ে যাওয়া" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 14. SILENCE NOT IDLENESS */
      case "p14_silence_not_idleness":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            {t < 3.1 ? (
              <IconClock x={520} y={565} scale={pop(0.06) * 1.18} color={RED} angle={t * 4} />
            ) : (
              <g>
                <IconGears x={520} y={565} scale={(0.86 + 0.14 * pop(3.1)) * 1.24} angle={gFrame * 3} />
                <FourPointSparkle x={400} y={485} r={22} fill={GOLD} />
                <FourPointSparkle x={640} y={485} r={22} fill={GREEN} />
              </g>
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={RED} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose={t < 3.1 ? "stop_palm" : "hands_hip"} expression="sad" rimGold={false} />
            {t < 3.1 ? (
              <StoryBubble x={520} y={245} w={560} text="নীরবতা মানে থামা নয়" border={RED} tc={RED_SOFT} at={0.04} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={540} text="কাজ বন্ধ কোরো না!" bg={RED} border={RED_SOFT} tc="#FFF" at={3.1} t={t} fps={fps} />
            )}
          </>
        );

      /* 15. EXECUTE YOUR DREAM: Distinct Target Execution Icon (Breaks B14/B15 Gears Duplicate + Zero Colliding Desk!) */
      case "p14_execute_your_dream":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={GOLD} />
            <IconTarget x={520} y={565} scale={pop(0.06) * 1.22} color={GOLD} />
            <FourPointSparkle x={385} y={495} r={22} fill={GOLD} />
            <FourPointSparkle x={655} y={495} r={22} fill={GREEN} />
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose="raise_hand" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="বাস্তবায়নের দায়িত্ব নাও" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 16. MISSING RESOURCES OK: Clean Pose Swap (Zero Floating Arm Glitch!) */
      case "p14_missing_resources_ok":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={t >= 4.3 ? GOLD : BLUE} />
            {t < 2.95 ? (
              <g>
                <TakaCoin x={520} y={565} r={82 * pop(0.06)} />
                <line x1="452" y1="497" x2="588" y2="633" stroke={RED} strokeWidth="14" strokeLinecap="round" opacity={0.85} />
              </g>
            ) : t < 4.3 ? (
              <IconBriefcase x={520} y={565} scale={(0.86 + 0.14 * pop(2.95)) * 1.18} color={BLUE} />
            ) : (
              <g>
                <IconSprout x={520} y={565} scale={(0.86 + 0.14 * pop(4.3)) * 1.2} />
                <FourPointSparkle x={410} y={485} r={22} fill={GOLD} />
                <FourPointSparkle x={630} y={485} r={22} fill={GREEN} />
              </g>
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={t >= 4.3 ? GOLD : BLUE} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose={t >= 4.3 ? "raise_hand" : "shrug"} expression={t >= 4.3 ? "happy" : "sad"} rimGold={false} />
            {t < 2.95 ? (
              <StoryBubble x={520} y={245} w={520} text="পর্যাপ্ত টাকা নেই?" border={BLUE} at={0.04} t={t} fps={fps} />
            ) : t < 4.3 ? (
              <StoryBubble x={520} y={245} w={520} text="বড় পরিচিতি নেই?" border={BLUE} at={2.95} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={520} text="তবুও শুরু সম্ভব" border={GOLD} at={4.3} t={t} fps={fps} />
            )}
          </>
        );

      /* 17. START LEARNING NOW: Brisk Start Book + Live Hero Pose Shift (Zero Tiny Speck / Zero Frozen Character!) */
      case "p14_start_learning_now":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={t < 2.65 ? GREEN : GOLD} />
            <SoftAura x={285} y={1140} rx={210} ry={290} color={t < 2.65 ? GREEN : GOLD} opacity={0.22} />
            <Character2DRig
              x={285}
              y={PAIR_Y}
              scale={2.95}
              pose={t >= 2.65 ? "raise_hand" : "hands_hip"}
              expression="happy"
              headTilt={Math.sin(t * 2.4) * 3}
              rimGold={false}
            />
            <g transform="translate(725 890)">
              <rect x="-165" y="-170" width="330" height="340" rx="34" fill={SURFACE} stroke={t < 2.65 ? GREEN : GOLD} strokeWidth="5" />
            </g>
            {t < 2.65 ? (
              <IconOpenBook x={725} y={885} scale={pop(0.04) * 1.18} color={GREEN} />
            ) : (
              <IconClock x={725} y={885} scale={(0.86 + 0.14 * pop(2.65)) * 1.16} color={GOLD} angle={t * 3.8} />
            )}
            {t < 2.65 ? (
              <StoryBubble x={520} y={245} w={520} text="আজই শেখা শুরু" border={GREEN} at={0.04} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={540} text="সময়ের সঠিক ব্যবহার" border={GOLD} at={2.65} t={t} fps={fps} />
            )}
          </>
        );

      /* 18. SMALL STEPS FUTURE: Grounded Hero Left Walking Toward Rising Golden Steps Right (Zero Floating Shoes!) */
      case "p14_small_steps_future":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            {[0, 1, 2, 3].map((i) => {
              const sx = 475 + i * 112;
              const sy = FLOOR_Y - 75 - i * 82;
              return (
                <rect key={i} x={sx} y={sy} width="92" height={FLOOR_Y - sy} rx="12" fill={i === 3 ? GOLD : "#1E293B"} stroke={GOLD} strokeWidth="5" opacity={t >= i * 0.4 ? 1 : 0.25} />
              );
            })}
            <FourPointSparkle x={860} y={FLOOR_Y - 370} r={28 + Math.sin(t * 4) * 5} fill={GOLD} />
            <SoftAura x={240 + p1 * 75} y={1140} rx={210} ry={290} color={GOLD} opacity={0.22} />
            <Character2DRig x={240 + p1 * 75} y={PAIR_Y} scale={2.95} pose="walk_forward" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="ছোট পদক্ষেপে ভবিষ্যৎ" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 19. GRAND OATH 1: Firm Serious Expression Under Red X (Zero Cheerful Grin!) */
      case "p14_grand_oath_1":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={t < 3.6 ? GOLD : RED} floor={false} />
            {t < 3.6 ? (
              <IconOathScroll x={520} y={525} scale={pop(0.06) * 1.15} />
            ) : (
              <CircleMark x={520} y={525} ok={false} at={3.6} t={t} fps={fps} k={1.4} />
            )}
            <SoftAura x={520} y={1100} rx={290} ry={330} color={t < 3.6 ? GOLD : RED} opacity={0.24} />
            <Character2DRig x={520} y={BIG_Y + 15} scale={4.25} pose={t < 3.6 ? "idle_hero" : "stop_palm"} expression={t < 3.6 ? "determined" : "sad"} rimGold={false} />
            <CloseUpBottomMask bg={BG_STUDY} />
            {t < 3.6 ? (
              <StoryBubble x={520} y={255} w={540} text="আজ প্রতিজ্ঞা করো" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={255} w={520} text="শুধু কথা নয়" bg={RED} border={RED_SOFT} tc="#FFF" at={3.6} t={t} fps={fps} />
            )}
          </>
        );

      /* 20. GRAND OATH 2: Daily Execution Clock + 7-Day Consistency Blocks (Zero Colliding Desk / Zero Bar Chart Repeat!) */
      case "p14_grand_oath_2":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={GOLD} />
            <IconClock x={520} y={525} scale={pop(0.06) * 1.12} color={GOLD} angle={t * 3.2} />
            <g transform="translate(520 690)">
              {Array.from({ length: 7 }, (_, i) => {
                const on = t >= 0.2 + i * 0.42;
                return <rect key={i} x={-196 + i * 58} y="-22" width="44" height="44" rx="10" fill={on ? GREEN : SURFACE} stroke={GOLD} strokeWidth="3.5" />;
              })}
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose="hands_hip" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="প্রতিদিন কাজ করব" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 21. GRAND OATH 3: Clean Split — Hero Left + Green Rising Curve Strictly In Open Right Space (Zero Arrow Skewering Head!) */
      case "p14_grand_oath_3":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <path d="M 455 1080 Q 675 940 875 595" fill="none" stroke={GREEN} strokeWidth="10" strokeLinecap="round" strokeDasharray="16 12" pathLength={1} strokeDashoffset={1 - clamp(0.15 + p1 * 1.15)} />
            <SoftAura x={245 + p1 * 70} y={1140} rx={210} ry={290} color={GREEN} opacity={0.22} />
            <Character2DRig x={245 + p1 * 70} y={PAIR_Y} scale={2.95} pose="walk_forward" expression="happy" rimGold={false} />
            <FourPointSparkle x={875} y={595} r={34} fill={GOLD} />
            <StoryBubble x={520} y={245} w={540} text="নীরবে নিজেকে গড়ব" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 22. LEARN FAIL RETRY: Grounded 3-Stage Resilience Acting (Zero Floating Shoes / Zero Throat Arm!) */
      case "p14_learn_fail_retry":
        return (
          <>
            <FocusBackdrop bg={t >= 1.75 && t < 2.45 ? BG_TENSION : BG_EMERALD} glow={t < 1.75 ? BLUE : t < 2.45 ? GOLD_WARM : GREEN} />
            {t < 1.75 ? (
              <IconOpenBook x={520} y={565} scale={pop(0.06) * 1.22} color={BLUE} />
            ) : t < 2.45 ? (
              <IconShield x={520} y={565} scale={(0.86 + 0.14 * pop(1.75)) * 1.18} color={GOLD_WARM} ok={false} />
            ) : (
              <OpenDiaryVisual x={520} y={575} scale={0.84 * (0.86 + 0.14 * pop(2.45))} progress={clamp((t - 2.45) * 0.9)} checked={3} />
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={t < 1.75 ? BLUE : t < 2.45 ? GOLD_WARM : GREEN} opacity={0.22} />
            <Character2DRig
              x={520}
              y={MED_Y}
              scale={3.25}
              pose={t < 1.75 ? "idle_hero" : t < 2.45 ? "hug_plan" : "hands_hip"}
              expression={t >= 1.75 && t < 2.45 ? "sad" : "determined"}
              sweat={t >= 1.75 && t < 2.45}
              rimGold={false}
            />
            {t < 1.75 ? (
              <StoryBubble x={520} y={245} w={520} text="প্রয়োজন হলে শিখব" border={BLUE} at={0.04} t={t} fps={fps} />
            ) : t < 2.45 ? (
              <StoryBubble x={520} y={245} w={460} text="ভুল করব" border={GOLD_WARM} at={1.75} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={540} text="আবার চেষ্টা করব" border={GREEN} at={2.45} t={t} fps={fps} />
            )}
          </>
        );

      /* 23. ACHIEVEMENT SPEAKS: Upgraded Grand Finale Podium Trophy + Admiring Observers + Rising Golden Confetti (Distinct From Beat 03!) */
      case "p14_achievement_speaks":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GOLD} />
            {/* Rising Golden Celebration Bokeh Particles */}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const bx = 140 + i * 160;
              const by = 1320 - ((gFrame * (2 + (i % 3) * 0.7) + i * 180) % 850);
              return <circle key={i} cx={bx} cy={by} r={5 + (i % 2) * 3} fill={i % 2 === 0 ? GOLD : "#FEF08A"} opacity={0.45} />;
            })}
            <g opacity={0.42}>
              <Character2DRig x={175} y={PAIR_Y} scale={2.5} pose="cheer" silhouetteOnly rimGold={false} hair="side" />
              <Character2DRig x={865} y={PAIR_Y} scale={2.5} pose="cheer" silhouetteOnly rimGold={false} hair="bun" frameOffset={18} />
            </g>
            <g transform={`translate(520 565) scale(${pop(0.06)})`}>
              <circle r="134" fill="rgba(250,204,21,0.08)" stroke={GOLD} strokeWidth="5" strokeDasharray="18 12" transform={`rotate(${t * 24})`} />
              <IconLaurelStar x={0} y={0} scale={1.12} />
            </g>
            <FourPointSparkle x={365} y={480} r={26} fill={GOLD} />
            <FourPointSparkle x={675} y={480} r={26} fill={GREEN} />
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.26} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="victory_peak" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="অর্জনই কথা বলবে!" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 24. FINAL CROWN PROOF: Grand Finale 3-Stage Climax + Rising Golden Bokeh + Live 3-Stage Hero Celebration! */
      case "p14_final_crown_proof": {
        const heroPose = t < 2.65 ? "hands_hip" : t < 4.35 ? "raise_hand" : "victory_peak";
        const joyBounce = t >= 4.35 ? Math.abs(Math.sin(t * 5.8)) * -10 : 0;
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#110C18" hillColor="#1C1426" />
            <defs>
              <linearGradient id="p14FinaleRays" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={GOLD} stopOpacity="0.30" />
                <stop offset="100%" stopColor={GOLD} stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <polygon points="520,560 120,1480 920,1480" fill="url(#p14FinaleRays)" />
            {/* Rising Golden Grand Finale Bokeh Particles */}
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const bx = 110 + i * 145;
              const by = 1420 - ((gFrame * (2.2 + (i % 3) * 0.8) + i * 165) % 920);
              return <circle key={i} cx={bx} cy={by} r={5 + (i % 3) * 2.5} fill={i % 2 === 0 ? GOLD : "#FEF08A"} opacity={0.48} />;
            })}
            {/* Upper Grand Finale 3-Line Manifesto Plaque (Line 1 Crisp Right From Frame 0!) */}
            <g transform="translate(520 335)">
              <rect x="-385" y="-140" width="770" height="282" rx="34" fill={SURFACE} stroke={GOLD} strokeWidth="5" opacity={0.94} />
              <line x1="-320" y1="-136" x2="320" y2="-136" stroke="#FFFFFF" strokeWidth="2.5" opacity={0.22} strokeLinecap="round" />
              <g opacity={1}>
                <circle cx="-250" cy="-76" r="11" fill={GOLD} />
                <Bn x={-214} y={-62} s={46} c={GOLD} w={800} anchor="start">লক্ষ্য নীরব রাখো</Bn>
              </g>
              <g opacity={t >= 2.55 ? 1 : 0.25}>
                <circle cx="-250" cy="4" r="11" fill={GREEN} />
                <Bn x={-214} y={18} s={46} c={GREEN} w={800} anchor="start">কাজ চালিয়ে যাও</Bn>
              </g>
              <g opacity={t >= 4.35 ? 1 : 0.20}>
                <circle cx="-250" cy="84" r="11" fill={INK} />
                <Bn x={-214} y={98} s={46} c={INK} w={800} anchor="start">অর্জনকে কথা বলতে দাও</Bn>
              </g>
            </g>
            {t < 2.65 ? (
              <IconTarget x={520} y={665} scale={pop(0.04) * 1.04} color={GOLD} />
            ) : t < 4.35 ? (
              <IconGears x={520} y={665} scale={(0.86 + 0.14 * pop(2.65)) * 1.08} angle={gFrame * 2.8} />
            ) : (
              <g>
                <RippleRing x={520} y={665} r={82} progress={(frame % 36) / 36} stroke={GOLD} spread={115} maxOpacity={0.55} />
                <IconCrown x={520} y={665} scale={(0.86 + 0.14 * pop(4.35)) * 1.18} />
                <FourPointSparkle x={365} y={590} r={26 + Math.sin(t * 5) * 5} fill={GOLD} />
                <FourPointSparkle x={675} y={590} r={26 + Math.cos(t * 5) * 5} fill={GREEN} />
              </g>
            )}
            <Character2DRig x={520} y={MED_Y + joyBounce} scale={3.25} pose={heroPose} expression="happy" rimGold={false} />
          </>
        );
      }

      /* 25. GRAND FINALE BRAND OUTRO */
      case "p14_follow_outro":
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
