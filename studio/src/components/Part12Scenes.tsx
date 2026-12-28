import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Character2DRig } from "./Character2DRig";
import { EpisodeOutroStage } from "./EpisodeOutroStage";
import { FourPointSparkle, RippleRing } from "./MotionProps2D";
import {
  IconBriefcase, IconClock, IconCompass, IconGears, IconGrowthArrow,
  IconHome, IconOpenBook, IconPlane, IconPurposeFlame, IconShield, IconTarget, IconTrophy,
} from "./PureIcons2D";
import { clamp } from "../utils/animMotion";
import {
  AthleteTrainingFigure, BG_DEEP, BG_EMERALD, BG_STUDY, BG_TENSION, BIG_Y, BLUE, CircleMark,
  CloseUpBottomMask, DarkNightHill, DarkStudyRoom, EpisodeSceneProps, FLOOR_Y, FocusBackdrop, GOLD,
  GREEN, MED_Y, MUTED, OpenDiaryVisual, PAIR_Y, RED, RED_SOFT, SceneFrameShell,
  SoftAura, StoryBubble, SURFACE, TakaCoin, getBeatDynamics, useSceneMetrics,
} from "./ScenePrimitives";

export const Part12Scenes: React.FC<EpisodeSceneProps> = ({
  type, durationInFrames, globalStartFrame, totalDurationFrames, beatIndex, episodeNum = 12,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gFrame = globalStartFrame + frame;
  const isHook = beatIndex === 0;
  const { t, entryOpacity, entryY, entryX, cameraScale, lightBloom, p1, pop } = useSceneMetrics(frame, fps, durationInFrames, isHook, false, getBeatDynamics(type, beatIndex));

  const renderCanvas = () => {
    switch (type) {
      /* 1. HOOK: Grounded Hero Watching Parallel Runners + Live Streaming Speed Chevrons (Start->Mid->End Motion!) */
      case "p12_race_left_behind_hook":
        return (
          <>
            <FocusBackdrop bg="#0A0E1B" glow={RED} />
            <g opacity={0.45}>
              <line x1="80" y1={FLOOR_Y} x2="980" y2={FLOOR_Y} stroke={GOLD} strokeWidth="4" strokeDasharray="24 18" />
            </g>
            {/* Clean Silhouettes Speeding Forward Right */}
            <g opacity={0.38}>
              <Character2DRig x={665 + p1 * 145} y={PAIR_Y} scale={2.6} pose="walk_forward" silhouetteOnly rimGold={false} hair="short" />
              <Character2DRig x={800 + p1 * 165} y={PAIR_Y} scale={2.5} pose="walk_forward" silhouetteOnly rimGold={false} hair="side" frameOffset={14} />
            </g>
            {/* Forward Speed Chevrons Streaming Right Throughout Hook */}
            <g transform={`translate(${645 + p1 * 65} 565)`} opacity={0.88}>
              <line x1="-155" y1="-26" x2="-45" y2="-26" stroke={RED_SOFT} strokeWidth="7" strokeLinecap="round" />
              <line x1="-125" y1="14" x2="-35" y2="14" stroke={GOLD} strokeWidth="7" strokeLinecap="round" />
              <polyline points="0,-42 42,0 0,42" fill="none" stroke={RED_SOFT} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
              <polyline points="48,-42 90,0 48,42" fill="none" stroke={GOLD} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <SoftAura x={285} y={1140} rx={210} ry={290} color={RED} opacity={0.22} />
            <Character2DRig
              x={285}
              y={PAIR_Y}
              scale={2.95}
              pose={t >= 1.8 ? "hug_plan" : "idle_hero"}
              expression="sad"
              headTilt={Math.sin(t * 2.2) * 3}
              sweat={t >= 2.2}
              rimGold={false}
            />
            <StoryBubble x={520} y={245} w={560} text="সবাই এগিয়ে যাচ্ছে?" border={RED} tc={RED_SOFT} t={t} fps={fps} instant />
          </>
        );

      /* 2. OTHERS MILESTONES: Split Comparison + Grounded hug_plan Pose */
      case "p12_others_milestones":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={t < 3.17 ? GOLD : t < 4.4 ? GREEN : BLUE} />
            <line x1="510" y1="430" x2="510" y2="1390" stroke={MUTED} strokeWidth="3" strokeDasharray="14 14" opacity={0.32} />
            <SoftAura x={280} y={1140} rx={210} ry={290} color={GOLD} opacity={0.20} />
            <Character2DRig x={280} y={PAIR_Y} scale={2.95} pose="hug_plan" expression="determined" lookX={3} rimGold={false} />
            <g transform="translate(730 890)">
              <rect x="-165" y="-175" width="330" height="350" rx="34" fill={SURFACE} stroke={t < 3.17 ? GOLD : t < 4.4 ? GREEN : BLUE} strokeWidth="5" opacity={0.9} />
              {[-40, 0, 40].map((dx, i) => {
                const active = (i === 0 && t < 3.17) || (i === 1 && t >= 3.17 && t < 4.4) || (i === 2 && t >= 4.4);
                return <circle key={dx} cx={dx} cy="132" r={active ? 10 : 6} fill={active ? GOLD : MUTED} opacity={active ? 1 : 0.4} />;
              })}
            </g>
            {t < 3.17 ? (
              <IconBriefcase x={730} y={865} scale={1.18 * pop(0.06)} color={GOLD} />
            ) : t < 4.4 ? (
              <IconHome x={730} y={865} scale={1.18 * (0.86 + 0.14 * pop(3.17))} color={GREEN} />
            ) : (
              <IconPlane x={730} y={865} scale={1.2 * (0.86 + 0.14 * pop(4.4))} color={BLUE} rot={-20} />
            )}
            {t < 3.17 ? (
              <StoryBubble x={520} y={245} w={500} text="নতুন ব্যবসা" border={GOLD} at={0.04} t={t} fps={fps} />
            ) : t < 4.4 ? (
              <StoryBubble x={520} y={245} w={540} text="কেউ বাড়ি কিনেছে" border={GREEN} at={3.17} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={540} text="কেউ বিদেশে গেছে" border={BLUE} at={4.4} t={t} fps={fps} />
            )}
          </>
        );

      /* 3. SOCIAL HIGHLIGHT REEL */
      case "p12_social_highlight_reel":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={BLUE} />
            <g transform={`translate(520 565) scale(${pop(0.06)})`}>
              <rect x="-132" y="-135" width="264" height="270" rx="28" fill={SURFACE} stroke={BLUE} strokeWidth="6" />
              <rect x="-102" y="-102" width="204" height="122" rx="14" fill="#1E293B" stroke={GOLD} strokeWidth="3" />
              <FourPointSparkle x={0} y={-41} r={30} fill={GOLD} />
              <path d="M -58 76 C -76 62 -82 48 -72 39 C -64 32 -58 40 -58 46 C -58 40 -52 32 -44 39 C -34 48 -40 62 -58 76 Z" fill={RED} />
              <rect x="-24" y="44" width="112" height="12" rx="6" fill={GOLD} opacity={0.85} />
              <rect x="-24" y="66" width="76" height="10" rx="5" fill={MUTED} opacity={0.55} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={BLUE} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose="hands_hip" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={580} text="সোশ্যাল মিডিয়ার সাফল্য" border={BLUE} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 4. YOUR QUIET BUILDING: Stacking Golden Foundation Bricks (Zero Colliding Desk / Zero Arm Stubs!) */
      case "p12_your_quiet_building":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={GOLD} />
            <g transform="translate(520 585)">
              <rect x="-195" y="20" width="120" height="44" rx="10" fill={SURFACE} stroke={GOLD} strokeWidth="5" opacity={pop(0.06)} />
              <rect x="-60" y="20" width="120" height="44" rx="10" fill={SURFACE} stroke={GOLD} strokeWidth="5" opacity={pop(0.25)} />
              <rect x="75" y="20" width="120" height="44" rx="10" fill={SURFACE} stroke={GOLD} strokeWidth="5" opacity={pop(0.45)} />
              {t >= 1.3 ? (
                <g opacity={clamp((t - 1.3) * 3)}>
                  <rect x="-128" y="-36" width="120" height="44" rx="10" fill={SURFACE} stroke={GREEN} strokeWidth="5" />
                  <rect x="8" y="-36" width="120" height="44" rx="10" fill={SURFACE} stroke={GREEN} strokeWidth="5" />
                </g>
              ) : null}
              {t >= 2.4 ? (
                <g transform={`translate(0 -70) scale(${0.86 + 0.14 * pop(2.4)})`}>
                  <rect x="-64" y="-22" width="128" height="44" rx="10" fill={GOLD} />
                  <FourPointSparkle x={0} y={-48} r={22} fill={GOLD} />
                </g>
              ) : null}
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose={t >= 2.4 ? "raise_hand" : "hands_hip"} expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={520} text="তুমি এখনো গড়ছ" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 5. LEARN SAVE FIX */
      case "p12_learn_save_fix":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={t < 1.36 ? BLUE : t < 3.17 ? GOLD : GREEN} />
            {t < 1.36 ? (
              <IconOpenBook x={520} y={565} scale={1.24 * pop(0.06)} color={BLUE} />
            ) : t < 3.17 ? (
              <g transform={`translate(520 565) scale(${0.86 + 0.14 * pop(1.36)})`}>
                <TakaCoin x={0} y={0} r={82} />
              </g>
            ) : (
              <g>
                <IconShield x={520} y={565} scale={1.2 * (0.86 + 0.14 * pop(3.17))} color={GREEN} ok />
                <FourPointSparkle x={385} y={505} r={22} fill={GOLD} />
                <FourPointSparkle x={655} y={505} r={22} fill={GREEN} />
              </g>
            )}
            <g transform="translate(520 715)">
              {[-48, 0, 48].map((dx, i) => {
                const done = (i === 0) || (i === 1 && t >= 1.36) || (i === 2 && t >= 3.17);
                return <circle key={dx} cx={dx} cy="0" r={done ? 9 : 6} fill={done ? GREEN : MUTED} opacity={done ? 1 : 0.35} />;
              })}
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose={t >= 3.17 ? "raise_hand" : "hands_hip"} expression="happy" rimGold={false} />
            {t < 1.36 ? (
              <StoryBubble x={520} y={245} w={480} text="নতুন শিখছ" border={BLUE} at={0.04} t={t} fps={fps} />
            ) : t < 3.17 ? (
              <StoryBubble x={520} y={245} w={480} text="অর্থ সঞ্চয়" border={GOLD} at={1.36} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={500} text="ভুল সংশোধন" border={GREEN} at={3.17} t={t} fps={fps} />
            )}
          </>
        );

      /* 6. FEELING BEHIND: Close-Up Grounded Worried Hero */
      case "p12_feeling_behind":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} floor={false} />
            <g transform={`translate(520 520) scale(${pop(0.06)})`}>
              <line x1="-220" y1="0" x2="220" y2="0" stroke={MUTED} strokeWidth="8" strokeDasharray="16 14" strokeLinecap="round" />
              <circle cx="-135" cy="0" r="22" fill={RED} stroke="#FFF" strokeWidth="4" />
              <circle cx="110" cy="0" r="18" fill={GOLD} opacity={0.55} />
              <circle cx="185" cy="0" r="18" fill={GOLD} opacity={0.85} />
            </g>
            <SoftAura x={520} y={1100} rx={290} ry={330} color={RED} opacity={0.24} />
            <Character2DRig x={520} y={BIG_Y + 20} scale={4.25} pose="hug_plan" expression="sad" headTilt={5} sweat rimGold={false} />
            <CloseUpBottomMask bg={BG_TENSION} />
            <StoryBubble x={520} y={255} w={560} text="পিছিয়ে পড়েছ মনে হয়?" border={RED} tc={RED_SOFT} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 7. SIGNATURE METAPHOR — ICEBERG COMPARISON */
      case "p12_iceberg_comparison":
        return (
          <>
            <FocusBackdrop bg="#061220" glow={BLUE} />
            <g transform="translate(610 730)">
              <line x1="-280" y1="-35" x2="280" y2="-35" stroke={BLUE} strokeWidth="6" strokeDasharray="14 10" />
              <g transform={`scale(${pop(0.06)})`}>
                <polygon points="0,-175 -96,-35 96,-35" fill="#E0F2FE" stroke={GOLD} strokeWidth="6" strokeLinejoin="round" />
                <polygon points="0,-175 0,-35 96,-35" fill="#BAE6FD" opacity={0.55} />
                {t >= 2.75 ? <FourPointSparkle x={0} y={-202} r={26} fill={GOLD} /> : null}
              </g>
              {t >= 4.7 ? (
                <g opacity={clamp((t - 4.7) * 3)}>
                  <polygon points="-96,-35 96,-35 205,122 0,240 -200,126" fill="rgba(56,189,248,0.22)" stroke={BLUE} strokeWidth="5" strokeLinejoin="round" />
                  <polygon points="0,-35 96,-35 205,122 0,240" fill="rgba(14,165,233,0.16)" />
                  <line x1="-126" y1="62" x2="126" y2="62" stroke={GOLD} strokeWidth="4" strokeDasharray="12 10" opacity={0.78} />
                  <line x1="-98" y1="126" x2="98" y2="126" stroke={GREEN} strokeWidth="4" strokeDasharray="10 8" opacity={0.82} />
                  <line x1="-54" y1="184" x2="54" y2="184" stroke={BLUE} strokeWidth="4" opacity={0.75} />
                  <FourPointSparkle x={0} y={240} r={24} fill={GOLD} />
                </g>
              ) : null}
            </g>
            <SoftAura x={255} y={1140} rx={210} ry={290} color={BLUE} opacity={0.22} />
            <Character2DRig x={255} y={PAIR_Y} scale={2.85} pose="hands_hip" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="দৃশ্যমান বনাম অদৃশ্য" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 8. YEARS OF HIDDEN PAIN: Serious Empathetic Acting (ZERO Grin/Wink On Failure & Hard Times!) + Live Start->Mid->End Motion */
      case "p12_years_of_hidden_pain":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={t < 3.83 ? GOLD : t < 5.58 ? RED : BLUE} />
            <SoftAura x={285} y={1140} rx={210} ry={290} color={t < 3.83 ? GOLD : RED} opacity={0.22} />
            <Character2DRig
              x={285}
              y={PAIR_Y}
              scale={2.95}
              pose={t < 3.83 ? "idle_hero" : t < 5.58 ? "shrug" : "hug_plan"}
              expression="sad"
              headTilt={t >= 3.83 ? 4 : -2}
              sweat={t >= 3.83}
              lookX={3}
              rimGold={false}
            />
            <g transform="translate(725 890)">
              <circle r="158" fill={SURFACE} stroke={t < 3.83 ? GOLD : t < 5.58 ? RED : BLUE} strokeWidth="5" opacity={0.88} />
            </g>
            {t < 3.83 ? (
              <IconGears x={725} y={890} scale={1.18 * pop(0.06)} angle={gFrame * 2.4} />
            ) : t < 5.58 ? (
              <CircleMark x={725} y={890} ok={false} at={3.83} t={t} fps={fps} k={1.45} />
            ) : (
              <IconClock x={725} y={890} scale={1.18 * (0.86 + 0.14 * pop(5.58))} color={BLUE} angle={t * 3.5} />
            )}
            {t < 3.83 ? (
              <StoryBubble x={520} y={245} w={500} text="বছরের পরিশ্রম" border={GOLD} at={0.04} t={t} fps={fps} />
            ) : t < 5.58 ? (
              <StoryBubble x={520} y={245} w={480} text="কত ব্যর্থতা" border={RED} tc={RED_SOFT} at={3.83} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={480} text="কঠিন সময়" border={BLUE} at={5.58} t={t} fps={fps} />
            )}
          </>
        );

      /* 9. WHY FEEL FAILED */
      case "p12_why_feel_failed":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} floor={false} />
            {t < 2.29 ? (
              <IconTrophy x={520} y={515} scale={0.95 * pop(0.06)} />
            ) : (
              <CircleMark x={520} y={520} ok={false} at={2.29} t={t} fps={fps} k={1.45} />
            )}
            <SoftAura x={520} y={1100} rx={290} ry={330} color={RED} opacity={0.24} />
            <Character2DRig x={520} y={BIG_Y + 15} scale={4.25} pose="stop_palm" expression="sad" rimGold={false} />
            <CloseUpBottomMask bg={BG_TENSION} />
            <StoryBubble x={520} y={255} w={580} text="নিজেকে ব্যর্থ ভাবছ কেন?" bg={RED} border={RED_SOFT} tc="#FFF" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 10. CHAMPION NOT ONE DAY */
      case "p12_champion_not_one_day":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GOLD} />
            <AthleteTrainingFigure x={540} y={585} phase={t * 1.15} />
            <IconTrophy x={815} y={555} scale={0.72 * pop(0.08)} />
            <SoftAura x={285} y={1140} rx={210} ry={290} color={GOLD} opacity={0.22} />
            <Character2DRig x={285} y={PAIR_Y} scale={2.95} pose="hands_hip" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="একদিনে চ্যাম্পিয়ন নয়" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 11. COUNTLESS PRACTICE: Raised Athlete + 10-Day Grid For Generous Hair Clearance */
      case "p12_countless_practice":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={GOLD} />
            <AthleteTrainingFigure x={520} y={450} phase={t * 1.45} />
            <g transform="translate(520 622) scale(0.92)">
              {Array.from({ length: 10 }, (_, i) => {
                const col = i % 5;
                const row = Math.floor(i / 5);
                const on = t >= 0.2 + i * 0.56;
                return (
                  <rect key={i} x={-210 + col * 88} y={-40 + row * 70} width="68" height="54" rx="12" fill={on ? GREEN : SURFACE} stroke={GOLD} strokeWidth="3.5" />
                );
              })}
              {t >= 4.89 ? (
                <g transform={`translate(265 -4) scale(${0.86 + 0.14 * pop(4.89)})`}>
                  <circle r="30" fill={GREEN} stroke={GOLD} strokeWidth="4" />
                  <path d="M -13 0 L -4 9 L 15 -10" fill="none" stroke="#FFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                  <FourPointSparkle x={0} y={-50} r={20} fill={GOLD} />
                </g>
              ) : null}
            </g>
            <SoftAura x={520} y={1130} rx={230} ry={290} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y + 15} scale={3.15} pose={t >= 4.89 ? "victory_peak" : "hands_hip"} expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="অসংখ্য অনুশীলন ও গড়া" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 12. YOUR PREP SEASON */
      case "p12_your_prep_season":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GOLD} />
            <g transform={`translate(520 565) scale(${pop(0.06)})`}>
              <path d="M 0 -92 L 88 -54 V 18 C 88 64 46 92 0 108 C -46 92 -88 64 -88 18 V -54 Z" fill={SURFACE} stroke={GOLD} strokeWidth="7" strokeLinejoin="round" />
              <path d="M 0 36 V -24 Q -32 -52 -10 -62 Q 6 -40 0 -24 Q 32 -52 10 -62 Q -6 -40 0 -24" fill={GREEN} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hug_plan" expression="happy" rimGold={false} />
            <FourPointSparkle x={335} y={620} r={24} fill={GOLD} />
            <FourPointSparkle x={715} y={620} r={24} fill={GREEN} />
            <StoryBubble x={520} y={245} w={560} text="তোমারও প্রস্তুতির সময়" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 13. NOT STARTED YET: Calm Reassuring Expression */
      case "p12_not_started_yet":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={t >= 3.65 ? GOLD : BLUE} />
            {t < 2.76 ? (
              <g transform={`translate(520 565) scale(${pop(0.06)})`} opacity={0.85}>
                <TakaCoin x={0} y={0} r={80} />
              </g>
            ) : t < 3.65 ? (
              <IconBriefcase x={520} y={565} scale={1.22 * (0.86 + 0.14 * pop(2.76))} color={BLUE} />
            ) : (
              <IconClock x={520} y={565} scale={1.2 * (0.86 + 0.14 * pop(3.65))} color={GOLD} angle={t * 2.2} />
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={BLUE} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose="shrug" expression="sad" rimGold={false} />
            {t < 2.76 ? (
              <StoryBubble x={520} y={245} w={500} text="আয় এখনো নয়" border={BLUE} at={0.04} t={t} fps={fps} />
            ) : t < 3.65 ? (
              <StoryBubble x={520} y={245} w={520} text="ব্যবসা শুরু নয়" border={BLUE} at={2.76} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={520} text="সময় বাকি আছে" border={GOLD} at={3.65} t={t} fps={fps} />
            )}
          </>
        );

      /* 14. MORE TO LEARN OK */
      case "p12_more_to_learn_ok":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GREEN} floor={false} />
            <g transform={`translate(520 520) scale(${pop(0.06)})`}>
              <path d="M -120 -44 L -6 -32 V 54 L -120 42 Z" fill={SURFACE} stroke={GOLD} strokeWidth="6" strokeLinejoin="round" />
              <path d="M 120 -44 L 6 -32 V 54 L 120 42 Z" fill={SURFACE} stroke={GREEN} strokeWidth="6" strokeLinejoin="round" />
              <circle cx="110" cy="-42" r="32" fill={GREEN} />
              <path d="M 96 -42 L 106 -32 L 126 -54" fill="none" stroke="#FFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
              {t >= 2.1 ? <FourPointSparkle x={-135} y={-45} r={24} fill={GOLD} /> : null}
            </g>
            <SoftAura x={520} y={1100} rx={290} ry={330} color={GREEN} opacity={0.24} />
            <Character2DRig x={520} y={BIG_Y + 15} scale={4.25} pose="cheer" expression="happy" rimGold={false} />
            <CloseUpBottomMask bg={BG_EMERALD} />
            <StoryBubble x={520} y={255} w={540} text="শেখার বাকি? তাতে কী!" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 15. TIME BECOMES GOLD: Clean Split — Grounded Hero Safely Inside Left Margin + Golden Curve Right */
      case "p12_time_becomes_gold":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <path d="M 485 1100 L 635 945 L 750 825 L 875 565" fill="none" stroke={GOLD} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDashoffset={1 - clamp(0.15 + p1 * 1.15)} />
            {t >= 1.8 ? <circle cx="635" cy="945" r={18 * (0.86 + 0.14 * pop(1.8))} fill={GREEN} stroke={GOLD} strokeWidth="5" /> : null}
            {t >= 3.8 ? <circle cx="750" cy="825" r={20 * (0.86 + 0.14 * pop(3.8))} fill={GOLD} stroke="#FFF" strokeWidth="4" /> : null}
            {t >= 5.6 ? (
              <g opacity={clamp((t - 5.6) * 3)}>
                <RippleRing x={875} y={565} r={42} progress={(frame % 36) / 36} stroke={GOLD} spread={80} maxOpacity={0.55} />
                <FourPointSparkle x={875} y={565} r={34} fill={GOLD} />
              </g>
            ) : null}
            <SoftAura x={255 + p1 * 65} y={1140} rx={210} ry={290} color={GOLD} opacity={0.22} />
            <Character2DRig x={255 + p1 * 65} y={PAIR_Y} scale={2.95} pose={t >= 3.8 ? "raise_hand" : "hands_hip"} expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={580} text="প্রতিদিনের কাজই মূল্যবান" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 16. STOP MATCHING PACE: Crisp Start Clock + Live Firm Pose Shift + Serious Expression */
      case "p12_stop_matching_pace":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            <IconClock x={520} y={565} scale={1.18 * pop(0.06)} color={RED} angle={t * 4.2} />
            {t >= 2.2 ? (
              <g transform={`translate(520 565) scale(${0.86 + 0.14 * pop(2.2)})`}>
                <line x1="-98" y1="-98" x2="98" y2="98" stroke={RED} strokeWidth="16" strokeLinecap="round" />
              </g>
            ) : null}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={RED} opacity={0.24} />
            <Character2DRig
              x={520}
              y={MED_Y}
              scale={3.3}
              pose={t >= 1.6 ? "stop_palm" : "idle_hero"}
              expression="sad"
              headTilt={Math.sin(t * 2.5) * 3}
              rimGold={false}
            />
            <StoryBubble x={520} y={245} w={540} text="অন্যের গতিতে নয়!" bg={RED} border={RED_SOFT} tc="#FFF" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 17. LEARNED MORE TODAY: Yesterday vs Today Meter + Grounded hands_hip Pose */
      case "p12_learned_more_today":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={GOLD} />
            <g transform="translate(520 605)">
              <rect x="-215" y="-110" width="430" height="190" rx="26" fill={SURFACE} stroke={GOLD} strokeWidth="4" opacity={0.9} />
              <rect x="-145" y="-12" width="76" height="68" rx="12" fill="#1E293B" stroke={MUTED} strokeWidth="4" />
              <rect
                x="65"
                y={-12 - clamp(p1 * 1.1) * 52}
                width="76"
                height={68 + clamp(p1 * 1.1) * 52}
                rx="12"
                fill={GREEN}
                opacity={0.85}
                stroke={GOLD}
                strokeWidth="4"
              />
              <path d="M -45 14 L 40 -26" fill="none" stroke={GOLD} strokeWidth="8" strokeLinecap="round" />
              <polyline points="22,-32 42,-26 36,-6" fill="none" stroke={GOLD} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            {t < 3.22 ? (
              <IconOpenBook x={235} y={565} scale={0.62 * pop(0.06)} color={GOLD} />
            ) : (
              <IconGrowthArrow x={805} y={565} scale={0.62 * (0.86 + 0.14 * pop(3.22))} color={GREEN} />
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose="hands_hip" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="গতকালের চেয়ে বেশি?" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 18. BETTER STEP TODAY: Grounded Flat-Floor Forward Stride + Clean 2-Step Plinth Right */
      case "p12_better_step_today":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={GREEN} />
            <g transform={`translate(730 ${FLOOR_Y})`}>
              <rect x="-155" y="-62" width="130" height="62" rx="10" fill="#1E293B" stroke={MUTED} strokeWidth="4" />
              <rect x="-15" y="-128" width="145" height="128" rx="10" fill={t >= 2.26 ? "#064E3B" : SURFACE} stroke={GOLD} strokeWidth="5" />
            </g>
            {t < 2.26 ? (
              <IconCompass x={730} y={760} scale={1.15 * pop(0.06)} rot={Math.sin(t * 2.5) * 14} />
            ) : (
              <g>
                <IconTarget x={730} y={760} scale={1.15 * (0.86 + 0.14 * pop(2.26))} color={GREEN} />
                {t >= 3.97 ? (
                  <g opacity={clamp((t - 3.97) * 3)}>
                    <FourPointSparkle x={600} y={690} r={22} fill={GOLD} />
                    <FourPointSparkle x={855} y={690} r={22} fill={GREEN} />
                  </g>
                ) : null}
              </g>
            )}
            <SoftAura x={285 + (t >= 2.26 ? 45 : 0)} y={1140} rx={210} ry={290} color={GREEN} opacity={0.22} />
            <Character2DRig x={285 + (t >= 2.26 ? 45 : 0)} y={PAIR_Y} scale={2.95} pose={t >= 2.26 ? "walk_forward" : "raise_hand"} expression="happy" rimGold={false} />
            {t < 2.26 ? (
              <StoryBubble x={520} y={245} w={500} text="ভালো সিদ্ধান্ত?" border={GOLD} at={0.04} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={540} text="এক ধাপ এগিয়েছ?" border={GREEN} at={2.26} t={t} fps={fps} />
            )}
          </>
        );

      /* 19. NOT STOPPED BADGE */
      case "p12_not_stopped_badge":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GREEN} />
            <CircleMark x={520} y={565} ok at={0.08} t={t} fps={fps} k={1.6} />
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="victory_peak" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="তুমি থেমে নেই!" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 20. OWN TIMELINE PATH: Clean Split — Hero Left + Parallel Paths Strictly In Open Right Space (Zero Body Skewering!) */
      case "p12_own_timeline_path":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <path d="M 450 1200 Q 670 1120 925 1020" fill="none" stroke={MUTED} strokeWidth="7" strokeDasharray="16 14" opacity={0.35} />
            <path d="M 450 1280 Q 685 1110 920 710" fill="none" stroke={GOLD} strokeWidth="12" strokeLinecap="round" pathLength={1} strokeDashoffset={1 - clamp(0.15 + p1 * 1.15)} />
            {t < 3.78 ? (
              <IconClock x={520} y={555} scale={1.16 * pop(0.06)} color={GOLD} angle={t * 2.2} />
            ) : (
              <g>
                <IconCompass x={520} y={555} scale={1.16 * (0.86 + 0.14 * pop(3.78))} rot={Math.sin(t * 2) * 10} />
                <FourPointSparkle x={385} y={485} r={22} fill={GOLD} />
                <FourPointSparkle x={655} y={485} r={22} fill={GREEN} />
              </g>
            )}
            <SoftAura x={245 + p1 * 75} y={1140} rx={210} ry={290} color={GOLD} opacity={0.22} />
            <Character2DRig x={245 + p1 * 75} y={PAIR_Y} scale={2.95} pose="walk_forward" expression="happy" rimGold={false} />
            {t < 3.78 ? (
              <StoryBubble x={520} y={245} w={520} text="সময়সূচি এক নয়" border={GOLD} at={0.04} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={540} text="তোমার পথ তোমারই" border={GREEN} at={3.78} t={t} fps={fps} />
            )}
          </>
        );

      /* 21. KEEP BELIEF STRONG: Shield -> Unique Purpose Flame Emblem (Zero Beat 18/20 Repetition!) */
      case "p12_keep_belief_strong":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            {t < 3.9 ? (
              <IconShield x={520} y={565} scale={1.22 * pop(0.06)} color={GOLD} ok />
            ) : (
              <g>
                <IconPurposeFlame x={520} y={565} scale={1.2 * (0.86 + 0.14 * pop(3.9))} color={GOLD} />
                {t >= 5.23 ? (
                  <g opacity={clamp((t - 5.23) * 3)}>
                    <FourPointSparkle x={380} y={495} r={24} fill={GOLD} />
                    <FourPointSparkle x={660} y={495} r={24} fill={GREEN} />
                  </g>
                ) : null}
              </g>
            )}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose={t >= 3.9 ? "raise_hand" : "hands_hip"} expression="determined" rimGold={false} />
            {t < 3.9 ? (
              <StoryBubble x={520} y={245} w={520} text="নিজের বিশ্বাস রাখো" border={GOLD} at={0.04} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={560} text="উদ্দেশ্য শক্তিশালী রাখো" border={GREEN} at={3.9} t={t} fps={fps} />
            )}
          </>
        );

      /* 22. PERSONAL OATH PREVIEW */
      case "p12_personal_oath_preview":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GOLD} />
            <OpenDiaryVisual x={520} y={575} scale={0.88 * pop(0.06)} progress={clamp(p1 * 1.15)} checked={t >= 5.46 ? 4 : 2} />
            {t >= 5.46 ? (
              <g transform={`translate(690 660) scale(${0.86 + 0.14 * pop(5.46)})`}>
                <circle r="30" fill={RED} stroke={GOLD} strokeWidth="5" />
                <path d="M -10 0 L -3 8 L 12 -8" fill="none" stroke="#FFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                <FourPointSparkle x={42} y={-44} r={22} fill={GOLD} />
              </g>
            ) : null}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose="hug_plan" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="নিজের সাথে অঙ্গীকার" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 23. STANDALONE CLOSING HORIZON STRIDE (100% Standalone — Zero Part 13 Teaser / Zero Tiny Speck!) */
      case "p12_part13_teaser": {
        const strideX = 250 + p1 * 320;
        const walkBob = Math.abs(Math.sin(t * 7.2)) * -8;
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#0A1228" hillColor="#121E3D" />
            <defs>
              <linearGradient id="p12HorizonBeam" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={GOLD} stopOpacity="0.34" />
                <stop offset="100%" stopColor={GOLD} stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <polygon points="730,520 430,1480 990,1480" fill="url(#p12HorizonBeam)" />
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

      /* 24. BRAND OUTRO */
      case "p12_follow_outro":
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
