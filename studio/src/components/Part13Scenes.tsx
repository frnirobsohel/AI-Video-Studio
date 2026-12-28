import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Character2DRig } from "./Character2DRig";
import { EpisodeOutroStage } from "./EpisodeOutroStage";
import { FourPointSparkle, RippleRing } from "./MotionProps2D";
import {
  IconBriefcase, IconClapHands, IconCompass, IconGears, IconGrowthArrow, IconHeart,
  IconHome, IconOathScroll, IconOpenBook, IconPrayerRays, IconShield, IconTarget, IconTrophy,
} from "./PureIcons2D";
import { clamp } from "../utils/animMotion";
import {
  BG_DEEP, BG_EMERALD, BG_STUDY, BG_TENSION, BIG_Y, BLUE, Bn, CircleMark, CloseUpBottomMask,
  DarkNightHill, DarkStudyRoom, EpisodeSceneProps, FLOOR_Y, FocusBackdrop, GOLD, GOLD_WARM,
  GREEN, MED_Y, MirrorReflectionFrame, MUTED, OpenDiaryVisual, PAIR_Y, RED,
  RED_SOFT, SceneFrameShell, SoftAura, StoryBubble, SURFACE, TakaCoin, getBeatDynamics, useSceneMetrics,
} from "./ScenePrimitives";

export const Part13Scenes: React.FC<EpisodeSceneProps> = ({
  type, durationInFrames, globalStartFrame, totalDurationFrames, beatIndex, episodeNum = 13,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gFrame = globalStartFrame + frame;
  const isHook = beatIndex === 0;
  const { t, entryOpacity, entryY, entryX, cameraScale, lightBloom, p1, pop } = useSceneMetrics(frame, fps, durationInFrames, isHook, false, getBeatDynamics(type, beatIndex));

  const renderCanvas = () => {
    switch (type) {
      /* 1. HOOK: Live Tilting Balance Scale + Bright Left Icon + Grounded Hero (Zero Frozen Start->Mid / Zero Wink!) */
      case "p13_change_vs_praise_hook": {
        const tilt = t >= 3.45 ? 8 : Math.sin(t * 2.2) * 5;
        return (
          <>
            <FocusBackdrop bg="#0A0E1B" glow={t >= 3.45 ? GREEN : GOLD} />
            <g transform="translate(520 565)">
              <g transform={`rotate(${tilt} 0 68)`}>
                <line x1="-220" y1="68" x2="220" y2="68" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" opacity={0.68} />
              </g>
              <polygon points="0,68 -16,96 16,96" fill={GOLD} opacity={0.85} />
              <g opacity={t >= 3.45 ? 0.35 : 0.94}>
                <IconClapHands x={-165} y={-8} scale={0.82} crossed={t >= 3.45} />
              </g>
              {t < 3.45 ? (
                <g transform={`translate(0 ${-16 + Math.sin(t * 2.6) * 7})`}>
                  <circle r="54" fill={SURFACE} stroke={GOLD} strokeWidth="6" />
                  <Bn x={0} y={24} s={68} c={GOLD} w={800}>?</Bn>
                </g>
              ) : null}
              <g opacity={t >= 3.45 ? 1 : 0.94}>
                <g transform={`translate(165 -8) scale(${t >= 3.45 ? 0.96 * (0.86 + 0.14 * pop(3.45)) : 0.82})`}>
                  <circle r="102" fill={GREEN} opacity={0.14} />
                  <circle r="86" fill={SURFACE} stroke="#34D399" strokeWidth="6.5" />
                  <IconGrowthArrow x={0} y={-2} scale={0.62} color={GREEN} />
                </g>
                {t >= 3.45 ? (
                  <>
                    <FourPointSparkle x={95} y={-82} r={22} fill={GOLD} />
                    <FourPointSparkle x={235} y={-72} r={22} fill={GREEN} />
                  </>
                ) : null}
              </g>
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={t >= 3.45 ? GREEN : GOLD} opacity={0.22} />
            <Character2DRig
              x={520}
              y={MED_Y}
              scale={3.3}
              pose={t >= 3.45 ? "raise_hand" : t >= 1.6 ? "hands_hip" : "idle_hero"}
              expression="determined"
              headTilt={Math.sin(t * 2.2) * 3}
              rimGold={false}
            />
            {t < 3.45 ? (
              <StoryBubble x={520} y={245} w={540} text="একটা প্রশ্ন করি?" border={GOLD} t={t} fps={fps} instant />
            ) : (
              <StoryBubble x={520} y={245} w={560} text="জীবন পরিবর্তনের জন্য?" border={GREEN} at={3.45} t={t} fps={fps} />
            )}
          </>
        );
      }

      /* 2. HONEST MIRROR ANSWER: Wide Frame + Grounded hug_plan Pose */
      case "p13_honest_mirror_answer":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={t < 2.65 ? RED : BLUE} floor={false} />
            {t >= 2.65 ? (
              <g opacity={clamp((t - 2.65) * 3)}>
                <MirrorReflectionFrame x={520} y={910} w={740} h={940} accent={BLUE} phase={t} />
              </g>
            ) : (
              <IconClapHands x={520} y={530} scale={pop(0.06) * 1.12} crossed />
            )}
            <SoftAura x={520} y={1100} rx={290} ry={330} color={t < 2.65 ? RED : BLUE} opacity={0.22} />
            <Character2DRig x={520} y={BIG_Y + 15} scale={4.25} pose={t >= 2.65 ? "hug_plan" : "idle_hero"} expression="determined" rimGold={false} />
            <CloseUpBottomMask bg={BG_STUDY} />
            {t < 2.65 ? (
              <StoryBubble x={520} y={255} w={540} text="নাকি শুধু প্রশংসা?" border={RED} tc={RED_SOFT} at={0.04} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={255} w={540} text="নিজের কাছে সৎ উত্তর" border={BLUE} at={2.65} t={t} fps={fps} />
            )}
          </>
        );

      /* 3. PLAN BECOMES OATH: Grounded hug_plan Pose */
      case "p13_plan_becomes_oath":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GOLD} />
            <g transform={`translate(0 ${Math.sin(t * 2.2) * 5})`}>
              <OpenDiaryVisual x={520} y={575} scale={0.86 * pop(0.06)} progress={clamp(p1 * 1.15)} checked={t >= 3.0 ? 4 : 2} />
              {t >= 3.0 ? (
                <g opacity={clamp((t - 3.0) * 3)}>
                  <FourPointSparkle x={315} y={480} r={24} fill={GREEN} />
                  <FourPointSparkle x={725} y={480} r={24} fill={GOLD} />
                </g>
              ) : null}
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose="hug_plan" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="মূল্যবান হলে অঙ্গীকার" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 4. OATH SCROLL SEAL */
      case "p13_oath_scroll_seal":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GOLD} />
            <IconOathScroll x={520} y={565} scale={pop(0.06) * 1.25} />
            <FourPointSparkle x={385} y={490} r={22} fill={GOLD} />
            <FourPointSparkle x={655} y={490} r={22} fill={GREEN} />
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hug_plan" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="নিজের সাথে অঙ্গীকার" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 5. BIZ FAMILY FREEDOM */
      case "p13_biz_family_freedom":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={t < 1.15 ? GOLD : t < 3.05 ? GREEN : GOLD} />
            <SoftAura x={285} y={1140} rx={210} ry={290} color={GOLD} opacity={0.20} />
            <Character2DRig x={285} y={PAIR_Y} scale={2.95} pose="hands_hip" expression="determined" rimGold={false} />
            <g transform="translate(725 890)">
              <rect x="-165" y="-175" width="330" height="350" rx="34" fill={SURFACE} stroke={t < 1.15 ? GOLD : t < 3.05 ? GREEN : GOLD} strokeWidth="5" opacity={0.9} />
              {[-42, 0, 42].map((dx, i) => {
                const active = (i === 0 && t < 1.15) || (i === 1 && t >= 1.15 && t < 3.05) || (i === 2 && t >= 3.05);
                return <circle key={dx} cx={dx} cy="132" r={active ? 10 : 6} fill={active ? GOLD : MUTED} opacity={active ? 1 : 0.35} />;
              })}
            </g>
            {t < 1.15 ? (
              <IconBriefcase x={725} y={865} scale={pop(0.06) * 1.16} color={GOLD} />
            ) : t < 3.05 ? (
              <IconHome x={725} y={865} scale={(0.86 + 0.14 * pop(1.15)) * 1.16} color={GREEN} />
            ) : (
              <g>
                <TakaCoin x={725} y={865} r={82 * (0.86 + 0.14 * pop(3.05))} />
                <FourPointSparkle x={615} y={785} r={22} fill={GOLD} />
                <FourPointSparkle x={835} y={785} r={22} fill={GREEN} />
              </g>
            )}
            {t < 1.15 ? (
              <StoryBubble x={520} y={245} w={500} text="নিজের ব্যবসা" border={GOLD} at={0.04} t={t} fps={fps} />
            ) : t < 3.05 ? (
              <StoryBubble x={520} y={245} w={540} text="পরিবারের দায়িত্ব" border={GREEN} at={1.15} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={540} text="আর্থিক স্বাধীনতা" border={GOLD} at={3.05} t={t} fps={fps} />
            )}
          </>
        );

      /* 6. BRIGHT FUTURE CRAFT: Clean Split — Hero Left + Golden Rising Sun Path Strictly In Open Right Space (Zero Beam Slicing Head!) */
      case "p13_bright_future_craft":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <path d="M 455 1090 Q 655 950 855 560" fill="none" stroke={GOLD} strokeWidth="10" strokeLinecap="round" strokeDasharray="16 12" pathLength={1} strokeDashoffset={1 - clamp(0.15 + p1 * 1.15)} />
            <circle cx="855" cy="560" r="88" fill={GOLD} opacity={0.22} />
            <circle cx="855" cy="560" r="54" fill={GOLD} />
            <FourPointSparkle x={735} y={495} r={24} fill={GOLD} />
            <SoftAura x={245 + p1 * 70} y={1140} rx={210} ry={290} color={GOLD} opacity={0.22} />
            <Character2DRig x={245 + p1 * 70} y={PAIR_Y} scale={2.95} pose="walk_forward" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="নিজের যোগ্যতায় ভবিষ্যৎ" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 7. NOT JUST WORDS: Clean Large Speech Card + Corner Red X + Firm Serious Acting (Live Start->Mid->End!) */
      case "p13_not_just_words":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            <g transform={`translate(520 565) scale(${pop(0.06)})`}>
              <rect x="-175" y="-74" width="350" height="148" rx="34" fill={SURFACE} stroke={RED} strokeWidth="5.5" />
              <line x1="-105" y1="-16" x2="85" y2="-16" stroke={MUTED} strokeWidth="9" strokeLinecap="round" opacity={0.7} />
              <line x1="-105" y1="22" x2="45" y2="22" stroke={MUTED} strokeWidth="9" strokeLinecap="round" opacity={0.55} />
              <CircleMark x={150} y={-62} ok={false} at={0.18} t={t} fps={fps} k={0.92} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={RED} opacity={0.24} />
            <Character2DRig
              x={520}
              y={MED_Y}
              scale={3.3}
              pose={p1 >= 0.45 ? "stop_palm" : "idle_hero"}
              expression="sad"
              headTilt={Math.sin(t * 2.4) * 3}
              rimGold={false}
            />
            <StoryBubble x={520} y={245} w={540} text="মুখে বলার বিষয় নয়" bg={RED} border={RED_SOFT} tc="#FFF" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 8. THREE CORE GEARS */
      case "p13_three_core_gears":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={t >= 3.85 ? GREEN : GOLD} />
            {t < 2.65 ? (
              <IconHeart x={520} y={555} scale={pop(0.06) * 1.18} color={RED} />
            ) : t < 3.85 ? (
              <IconShield x={520} y={555} scale={(0.86 + 0.14 * pop(2.65)) * 1.18} color={GOLD} ok />
            ) : (
              <IconGears x={520} y={555} scale={(0.86 + 0.14 * pop(3.85)) * 1.22} angle={gFrame * 2.4} />
            )}
            <g transform="translate(520 705)">
              {[-56, 0, 56].map((dx, i) => {
                const done = i === 0 || (i === 1 && t >= 2.65) || (i === 2 && t >= 3.85);
                return <circle key={dx} cx={dx} cy="0" r={done ? 10 : 6} fill={done ? GOLD : MUTED} opacity={done ? 1 : 0.35} />;
              })}
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose="victory_peak" expression="happy" rimGold={false} />
            {t < 2.65 ? (
              <StoryBubble x={520} y={245} w={480} text="আন্তরিকতা" border={GOLD} at={0.04} t={t} fps={fps} />
            ) : t < 3.85 ? (
              <StoryBubble x={520} y={245} w={480} text="দায়িত্ববোধ" border={GOLD} at={2.65} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={520} text="প্রতিদিনের কাজ" border={GREEN} at={3.85} t={t} fps={fps} />
            )}
          </>
        );

      /* 9. PRAYER AND DIARY: Instant Crisp Transition At t=4.65s (ZERO Ghost Pill Or Missing Icon!) */
      case "p13_prayer_and_diary":
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#08101C" hillColor="#0F172A" />
            <defs>
              <linearGradient id="p13CalmBeam" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={GOLD} stopOpacity="0.22" />
                <stop offset="100%" stopColor={GOLD} stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon points="520,340 220,1480 820,1480" fill="url(#p13CalmBeam)" opacity={t < 4.65 ? 0.95 : 0.45} />
            {t < 4.65 ? (
              <g>
                <IconPrayerRays x={520} y={565} scale={pop(0.06) * 1.22} />
                <FourPointSparkle x={405} y={485} r={20} fill={GOLD} />
                <FourPointSparkle x={635} y={485} r={20} fill={GOLD} />
              </g>
            ) : (
              <g>
                <OpenDiaryVisual x={520} y={585} scale={0.86 * (0.86 + 0.14 * pop(4.65))} progress={clamp(0.25 + (t - 4.65) * 0.55)} checked={3} />
                <FourPointSparkle x={735} y={480} r={22} fill={GOLD} />
              </g>
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose="hug_plan" expression="happy" rimGold={false} />
            {t < 4.65 ? (
              <StoryBubble x={520} y={245} w={520} text="নীরব প্রার্থনা" border={GOLD} at={0.04} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={520} text="নিজের ডায়েরি" border={GREEN} t={t} fps={fps} instant />
            )}
          </>
        );

      /* 10. WISE MENTOR GUIDE: Wide-Spaced Hero & Mentor (Zero Twin Ovals / Zero Throat-Bar Arm!) */
      case "p13_wise_mentor_guide":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={BLUE} />
            <g transform={`translate(520 555) scale(${pop(0.06)})`}>
              <rect x="-200" y="-76" width="400" height="152" rx="22" fill={SURFACE} stroke={BLUE} strokeWidth="5" />
              <path d="M -145 28 Q -40 -42 35 10 T 145 -26" fill="none" stroke={GOLD} strokeWidth="8" strokeLinecap="round" pathLength={1} strokeDashoffset={1 - clamp((t - 0.3) * 0.4)} />
              <circle cx="-145" cy="28" r="11" fill={BLUE} />
              {t >= 3.0 ? (
                <g transform={`translate(145 -26) scale(${0.86 + 0.14 * pop(3.0)})`}>
                  <circle r="16" fill={GREEN} />
                  <FourPointSparkle x={0} y={-34} r={18} fill={GOLD} />
                </g>
              ) : null}
            </g>
            <SoftAura x={520} y={1100} rx={420} ry={310} color={BLUE} opacity={0.20} />
            <Character2DRig x={255} y={PAIR_Y} scale={2.95} pose={t >= 3.0 ? "raise_hand" : "idle_hero"} expression="happy" lookX={3} rimGold={false} />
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
              frameOffset={18}
            />
            <FourPointSparkle x={520} y={760} r={24} fill={GOLD} />
            <StoryBubble x={520} y={245} w={560} text="অভিজ্ঞ মানুষের সাথে" border={BLUE} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 11. NO PRAISE SHOWING: Crisp Unobscured ClapHands + Corner Red X + Firm Serious Expression (ZERO Grin/Wink!) */
      case "p13_no_praise_showing":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} floor={false} />
            <g transform={`translate(520 530) scale(${pop(0.06)})`}>
              <IconClapHands x={0} y={0} scale={1.15} crossed={false} />
              <CircleMark x={74} y={-68} ok={false} at={0.18} t={t} fps={fps} k={0.78} />
            </g>
            <SoftAura x={520} y={1100} rx={290} ry={330} color={RED} opacity={0.26} />
            <Character2DRig x={520} y={BIG_Y + 15} scale={4.25} pose="stop_palm" expression="sad" rimGold={false} />
            <CloseUpBottomMask bg={BG_TENSION} />
            <StoryBubble x={520} y={255} w={540} text="প্রশংসার জন্য নয়!" bg={RED} border={RED_SOFT} tc="#FFF" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 12. BELIEF GIVES POWER */
      case "p13_belief_gives_power":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GOLD} />
            <g transform={`translate(520 565) scale(${pop(0.06)})`}>
              <RippleRing x={0} y={0} r={88} progress={(frame % 36) / 36} stroke={GOLD} spread={68} maxOpacity={0.45} />
              <circle r="96" fill={SURFACE} stroke={GOLD} strokeWidth="7" />
              <polygon points="8,-58 -36,8 4,8 -10,58 38,-10 -2,-10" fill={GOLD} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="raise_hand" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="বিশ্বাস মানসিক শক্তি" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 13. FOUR ACTION PILLARS: Asymmetric Split Variety (Breaks 4-Beat Centered Stack!) */
      case "p13_four_action_pillars":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={t < 3.4 ? GOLD : t < 4.25 ? BLUE : t < 6.0 ? GREEN : GOLD} />
            <SoftAura x={275} y={1140} rx={210} ry={290} color={GOLD} opacity={0.20} />
            <Character2DRig x={275} y={PAIR_Y} scale={2.95} pose={t >= 6.0 ? "raise_hand" : "hands_hip"} expression="happy" rimGold={false} />
            <g transform="translate(725 875)">
              <rect x="-175" y="-175" width="350" height="350" rx="34" fill={SURFACE} stroke={GOLD} strokeWidth="5" opacity={0.9} />
              {[0, 1, 2, 3].map((i) => {
                const on = (i === 0) || (i === 1 && t >= 3.4) || (i === 2 && t >= 4.25) || (i === 3 && t >= 6.0);
                return <rect key={i} x={-136 + i * 72} y="120" width="56" height="14" rx="7" fill={on ? (i === 3 ? GOLD : GREEN) : MUTED} opacity={on ? 1 : 0.35} />;
              })}
            </g>
            {t < 3.4 ? (
              <IconOathScroll x={725} y={845} scale={pop(0.06) * 1.1} />
            ) : t < 4.25 ? (
              <IconOpenBook x={725} y={845} scale={(0.86 + 0.14 * pop(3.4)) * 1.15} color={BLUE} />
            ) : t < 6.0 ? (
              <IconCompass x={725} y={845} scale={(0.86 + 0.14 * pop(4.25)) * 1.12} rot={Math.sin(t * 2.8) * 14} />
            ) : (
              <IconGears x={725} y={845} scale={(0.86 + 0.14 * pop(6.0)) * 1.16} angle={gFrame * 2.6} />
            )}
            {t < 3.4 ? (
              <StoryBubble x={520} y={245} w={520} text="সঠিক পরিকল্পনা" border={GOLD} at={0.04} t={t} fps={fps} />
            ) : t < 4.25 ? (
              <StoryBubble x={520} y={245} w={500} text="নিজের দক্ষতা" border={BLUE} at={3.4} t={t} fps={fps} />
            ) : t < 6.0 ? (
              <StoryBubble x={520} y={245} w={520} text="সঠিক সিদ্ধান্ত" border={GREEN} at={4.25} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={540} text="ধারাবাহিক পরিশ্রম" border={GOLD} at={6.0} t={t} fps={fps} />
            )}
          </>
        );

      /* 14. PROMISE TO SELF: Wax-Sealed Golden Oath Emblem (Distinct From Shield, Zero Colliding Desk, Live Start->End!) */
      case "p13_promise_to_self":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GOLD} />
            <g transform={`translate(520 565) scale(${pop(0.06)})`}>
              <IconOathScroll x={0} y={0} scale={1.18} />
              {t >= 2.1 ? (
                <g transform={`translate(95 65) scale(${0.86 + 0.14 * pop(2.1)})`}>
                  <circle r="32" fill={GREEN} stroke={GOLD} strokeWidth="5" />
                  <path d="M -12 0 L -3 10 L 14 -10" fill="none" stroke="#FFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              ) : null}
              <FourPointSparkle x={-130} y={-55} r={20 + Math.sin(t * 4) * 4} fill={GOLD} />
              <FourPointSparkle x={130} y={-55} r={20 + Math.cos(t * 4) * 4} fill={GREEN} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig
              x={520}
              y={MED_Y}
              scale={3.25}
              pose={t >= 2.1 ? "raise_hand" : "hug_plan"}
              expression="determined"
              headTilt={Math.sin(t * 2.2) * 3}
              rimGold={false}
            />
            <StoryBubble x={520} y={245} w={560} text="নিজেকে প্রতিশ্রুতি দাও" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 15. NO QUIT LEARN */
      case "p13_no_quit_learn":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={t < 2.6 ? GOLD : GREEN} />
            {t < 2.6 ? (
              <IconShield x={520} y={565} scale={pop(0.06) * 1.18} color={GOLD} ok />
            ) : (
              <IconOpenBook x={520} y={565} scale={(0.86 + 0.14 * pop(2.6)) * 1.22} color={GREEN} />
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose={t < 2.6 ? "hug_plan" : "raise_hand"} expression="determined" rimGold={false} />
            {t < 2.6 ? (
              <StoryBubble x={520} y={245} w={520} text="হাল ছাড়ব না" border={GOLD} at={0.04} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={540} text="ভুল করলে শিখব" border={GREEN} at={2.6} t={t} fps={fps} />
            )}
          </>
        );

      /* 16. ADAPT NEVER STOP: Clean Split — Hero Left + Obstacle & Green Reroute Strictly In Open Right Space (Zero Neck Skewering / Zero Stray Cheek Box!) */
      case "p13_adapt_never_stop":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <rect x="615" y="965" width="96" height="64" rx="14" fill="#1E293B" stroke={RED} strokeWidth="5" opacity={0.85} />
            <path d="M 455 1120 Q 570 980 610 890 Q 685 835 760 885 T 920 560" fill="none" stroke={GREEN} strokeWidth="14" strokeLinecap="round" pathLength={1} strokeDashoffset={1 - clamp(0.15 + p1 * 1.15)} />
            <FourPointSparkle x={920} y={560} r={34} fill={GOLD} />
            <SoftAura x={245 + p1 * 70} y={1140} rx={210} ry={290} color={GREEN} opacity={0.22} />
            <Character2DRig x={245 + p1 * 70} y={PAIR_Y} scale={2.95} pose="walk_forward" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="উন্নতির চেষ্টা অবিরাম" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 17. YOUR OWN DUTY: Larger Harmonious Golden Torch + SoftAura (Zero Flat-Sliced Dome!) */
      case "p13_your_own_duty":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GOLD} floor={false} />
            <g transform={`translate(520 560) scale(${pop(0.06) * 1.25})`}>
              <RippleRing x={0} y={-24} r={44} progress={(frame % 36) / 36} stroke={GOLD} spread={68} maxOpacity={0.45} />
              <path d="M 0 -76 C 36 -38 38 0 0 18 C -38 0 -36 -38 0 -76 Z" fill={GOLD} />
              <path d="M 0 -46 C 18 -24 18 0 0 12 C -18 0 -18 -24 0 -46 Z" fill="#FFFBEB" />
              <rect x="-14" y="18" width="28" height="46" rx="8" fill={GOLD_WARM} />
            </g>
            <SoftAura x={520} y={1100} rx={290} ry={330} color={GOLD} opacity={0.24} />
            <Character2DRig x={520} y={BIG_Y + 38} scale={4.1} pose="raise_hand" expression="determined" rimGold={false} />
            <CloseUpBottomMask bg={BG_STUDY} />
            <StoryBubble x={520} y={255} w={540} text="দায়িত্ব শুধু তোমারই" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 18. NO NEED EXPLAIN: Clean Gears -> Target Stride (Zero Colliding Desk!) */
      case "p13_no_need_explain":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            {t < 4.3 ? (
              <>
                <IconGears x={520} y={565} scale={pop(0.06) * 1.2} angle={gFrame * 2.2} />
                <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
                <Character2DRig x={520} y={MED_Y} scale={3.25} pose="hands_hip" expression="determined" rimGold={false} />
              </>
            ) : (
              <>
                <IconTarget x={520} y={565} scale={(0.86 + 0.14 * pop(4.3)) * 1.15} color={GREEN} />
                <FourPointSparkle x={405} y={485} r={22} fill={GOLD} />
                <FourPointSparkle x={635} y={485} r={22} fill={GREEN} />
                <SoftAura x={295 + clamp((t - 4.3) / 4) * 210} y={1140} rx={210} ry={290} color={GREEN} opacity={0.22} />
                <Character2DRig x={295 + clamp((t - 4.3) / 4) * 210} y={PAIR_Y} scale={2.95} pose="walk_forward" expression="happy" rimGold={false} />
              </>
            )}
            {t < 4.3 ? (
              <StoryBubble x={520} y={245} w={540} text="অঙ্গীকার কাজে রূপ" border={GOLD} at={0.04} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={560} text="বোঝানোর প্রয়োজন নেই" border={GREEN} at={4.3} t={t} fps={fps} />
            )}
          </>
        );

      /* 19. WORK SPEAKS FOR YOU: Clean Single Radiant Trophy + Ripple (Zero Colliding Side Boxes!) */
      case "p13_work_speaks_for_you":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GOLD} />
            <RippleRing x={520} y={565} r={96} progress={(frame % 36) / 36} stroke={GOLD} spread={110} maxOpacity={0.5} />
            <IconTrophy x={520} y={565} scale={pop(0.06) * 1.24} />
            <FourPointSparkle x={365} y={475} r={24 + Math.sin(t * 4) * 4} fill={GOLD} />
            <FourPointSparkle x={675} y={475} r={24 + Math.cos(t * 4) * 4} fill={GREEN} />
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.24} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="cheer" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="কাজই কথা বলবে!" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 20. STANDALONE CLOSING HORIZON STRIDE (100% Standalone — Zero Part 14 Teaser / Zero Tiny Speck!) */
      case "p13_finale_teaser": {
        const strideX = 250 + p1 * 320;
        const walkBob = Math.abs(Math.sin(t * 7.2)) * -8;
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#151009" hillColor="#21180E" />
            <defs>
              <linearGradient id="p13HorizonBeam" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={GOLD} stopOpacity="0.34" />
                <stop offset="100%" stopColor={GOLD} stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <polygon points="730,520 430,1480 990,1480" fill="url(#p13HorizonBeam)" />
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

      /* 21. BRAND OUTRO */
      case "p13_follow_outro":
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
