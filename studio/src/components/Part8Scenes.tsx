import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Character2DRig } from "./Character2DRig";
import { EpisodeOutroStage } from "./EpisodeOutroStage";
import { FourPointSparkle, RippleRing } from "./MotionProps2D";
import { clamp } from "../utils/animMotion";
import {
  BG_DEEP, BG_EMERALD, BG_STUDY, BG_TENSION, BIG_Y, BLUE, Bn, CircleMark, CloseUpBottomMask,
  DarkNightHill, DarkStudyRoom, EpisodeSceneProps, FLOOR_Y, FocusBackdrop, GOLD, GOLD_WARM,
  GREEN, INK, MED_Y, MUTED, OpenDiaryVisual, PAIR_Y, RED, RED_SOFT,
  SceneFrameShell, SoftAura, StoryBubble, SURFACE, TakaCoin, getBeatDynamics, useSceneMetrics,
} from "./ScenePrimitives";

export const Part8Scenes: React.FC<EpisodeSceneProps> = ({
  type, durationInFrames, globalStartFrame, totalDurationFrames, beatIndex, episodeNum = 8,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gFrame = globalStartFrame + frame;
  const isHook = beatIndex === 0;
  const { t, entryOpacity, entryY, entryX, cameraScale, lightBloom, p1, pop } = useSceneMetrics(frame, fps, durationInFrames, isHook, false, getBeatDynamics(type, beatIndex));

  const renderCanvas = () => {
    switch (type) {
      /* 1. SIGNATURE HOOK: Fading Golden Star-Balloon + Rotating Dashed Ring + Concerned Hero (Live Motion Start->End) */
      case "p8_dream_fades_hook": {
        const fade = interpolate(p1, [0, 1], [1, 0.36], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#110B16" hillColor="#191021" />
            <g transform={`translate(520 ${585 - p1 * 68})`} opacity={fade}>
              <circle r="134" fill="rgba(250,204,21,0.07)" />
              <circle r="115" fill="rgba(250,204,21,0.14)" stroke={GOLD} strokeWidth="6" strokeDasharray="18 12" transform={`rotate(${t * 28})`} />
              <FourPointSparkle x={0} y={0} r={54 + Math.sin(t * 4) * 5} fill={GOLD} />
              <line x1="0" y1="115" x2="0" y2="178" stroke={GOLD} strokeWidth="4" strokeDasharray="8 8" />
              {[-82, -38, 42, 86].map((dx, i) => (
                <circle
                  key={dx}
                  cx={dx}
                  cy={-95 - ((gFrame * 2.4 + i * 28) % 95)}
                  r={5 - (i % 2)}
                  fill={GOLD}
                  opacity={0.78 - (((gFrame * 2.4 + i * 28) % 95) / 110)}
                />
              ))}
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={RED} opacity={0.20} />
            <Character2DRig
              x={520}
              y={MED_Y}
              scale={3.3}
              pose={t >= 1.55 ? "hug_plan" : "idle_hero"}
              expression="sad"
              headTilt={Math.sin(t * 2.4) * 3.5}
              rimGold={false}
            />
            <StoryBubble x={520} y={245} w={560} text="স্বপ্ন হারিয়ে যায়!" border={RED} tc={RED_SOFT} t={t} fps={fps} instant />
          </>
        );
      }

      /* 2. DAILY REMEMBER & ACT: Clean Morning Reminder Card + Serious Focused Expression */
      case "p8_daily_remember_act":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} />
            <g transform={`translate(520 510) scale(${pop(0.06)})`}>
              <rect x="-275" y="-110" width="550" height="220" rx="28" fill={SURFACE} stroke={GOLD} strokeWidth="6" />
              <Bn x={0} y={-20} s={46} c={GOLD}>প্রতিদিন মনে রাখা</Bn>
              <Bn x={0} y={50} s={40} c={GREEN}>+ বাস্তবায়নের চেষ্টা</Bn>
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.20} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose={p1 > 0.5 ? "hands_hip" : "idle_hero"} expression="sad" headTilt={Math.sin(t * 2.2) * 2.5} rimGold={false} />
          </>
        );

      /* 3. BIG PROMISES: Dreamy Quote Bubble */
      case "p8_big_promises":
        return (
          <>
            <FocusBackdrop glow={GOLD_WARM} />
            <FourPointSparkle x={235} y={395} r={24 + Math.sin(gFrame * 0.2) * 5} fill={GOLD} />
            <FourPointSparkle x={805} y={435} r={20 + Math.cos(gFrame * 0.22) * 5} fill="#FEF9C3" />
            <StoryBubble x={520} y={420} w={560} h={114} fontSize={44} text="“একদিন বড় হব!”" border={GOLD} at={0.05} t={t} fps={fps} />
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="cheer" expression="happy" rimGold={false} />
          </>
        );

      /* 4. BIZ & FINANCIAL FREEDOM: High Arc of Taka Coins Cleanly Above Confident Hands-On-Hips Hero */
      case "p8_biz_freedom":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            {[0, 1, 2, 3, 4].map((i) => {
              const cx = 190 + i * 165;
              const arcY = 560 - Math.sin((i / 4) * Math.PI) * 105 + Math.sin(t * 3.2 + i) * 14;
              return <TakaCoin key={i} x={cx} y={arcY} r={36} />;
            })}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose={p1 > 0.55 ? "raise_hand" : "hands_hip"} expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="ব্যবসা ও স্বাধীনতা" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 5. LIFE UPGRADE: Split Layout — Hero Left + Rising Golden Growth Curve Cleanly In Open Right Space */
      case "p8_life_upgrade":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GREEN} />
            <g>
              <path
                d="M 470 960 L 635 805 L 725 845 L 920 510"
                fill="none"
                stroke={GOLD}
                strokeWidth="16"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDashoffset={1 - clamp(0.18 + p1 * 1.15)}
              />
              {p1 > 0.65 ? <FourPointSparkle x={920} y={495} r={28 + Math.sin(t * 5) * 5} fill={GOLD} /> : null}
            </g>
            <SoftAura x={255} y={1140} rx={210} ry={290} color={GREEN} opacity={0.22} />
            <Character2DRig x={245 + p1 * 45} y={PAIR_Y} scale={2.95} pose="walk_forward" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="জীবনে বড় বদল" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 6. FORGOTTEN DREAM: Empty Dashed Circle With "?" + Fading Calendar Sheets */
      case "p8_forgotten_dream":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            <g opacity={interpolate(p1, [0, 1], [0.55, 0.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
              <rect x={225 - p1 * 45} y={480 + p1 * 70} width="72" height="84" rx="10" fill={SURFACE} stroke={MUTED} strokeWidth="4" transform="rotate(-14 260 520)" />
              <rect x={765 + p1 * 45} y={505 + p1 * 65} width="72" height="84" rx="10" fill={SURFACE} stroke={MUTED} strokeWidth="4" transform="rotate(16 800 545)" />
            </g>
            <g transform="translate(520 580)">
              <circle r="122" fill="rgba(230,59,46,0.06)" stroke={MUTED} strokeWidth="7" strokeDasharray="20 14" />
              <Bn x={0} y={30} s={104} c={RED_SOFT}>?</Bn>
            </g>
            <SoftAura x={520} y={1140} rx={220} ry={290} color={RED} opacity={0.22} />
            <Character2DRig x={520} y={PAIR_Y} scale={2.95} pose="shrug" expression="sad" sweat rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="মনেই থাকে না!" bg={RED} border={RED_SOFT} tc="#FFF" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 7. DAILY NOISE BURIES GOAL: Grounded Shrug/Hug Pose (Both Shoes 100% Flat On Floor!) */
      case "p8_daily_noise_buries":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            <StoryBubble x={520} y={335} w={420} h={104} fontSize={36} text="ছোটখাটো সমস্যা" border={RED} tc={RED_SOFT} at={1.75} t={t} fps={fps} />
            <StoryBubble x={260} y={510} w={390} h={104} fontSize={36} text="দৈনন্দিন ব্যস্ততা" border={GOLD_WARM} at={0.08} t={t} fps={fps} />
            <StoryBubble x={780} y={510} w={390} h={104} fontSize={36} text="অপ্রয়োজনীয় কাজ" border={MUTED} at={3.3} t={t} fps={fps} />
            <SoftAura x={520} y={1130} rx={230} ry={300} color={RED} opacity={0.24} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose={t >= 1.75 ? "hug_plan" : "shrug"} expression="sad" headTilt={Math.sin(t * 4.5) * 3.5} sweat rimGold={false} />
          </>
        );

      /* 8. LOST TRUE GOAL: Close-Up Spotlight Around Faded Target (Clean Grounded hug_plan — Zero Throat-Bar Arm!) */
      case "p8_lost_true_goal":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={GOLD_WARM} floor={false} />
            <circle cx="520" cy="590" r="108" fill="none" stroke={RED} strokeWidth="10" opacity={0.85} />
            <circle cx="520" cy="590" r="60" fill="none" stroke={GOLD} strokeWidth="8" opacity={0.75} />
            <circle cx="520" cy="590" r="20" fill={RED} />
            <SoftAura x={520} y={1100} rx={290} ry={330} color={GOLD_WARM} opacity={0.24} />
            <Character2DRig x={520} y={BIG_Y + 20} scale={4.3} pose="hug_plan" expression="sad" headTilt={Math.sin(t * 2.5) * 3} rimGold={false} />
            <CloseUpBottomMask bg={BG_TENSION} />
            <StoryBubble x={520} y={245} w={540} text="আসল লক্ষ্য!" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 9. SMALL HABIT TODAY: 5-Day Habit Calendar Ticking Green */
      case "p8_small_habit_today":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={GREEN} />
            <g transform="translate(520 570)">
              {[0, 1, 2, 3, 4].map((idx) => {
                const done = t >= 0.2 + idx * 0.42;
                return (
                  <g key={idx} transform={`translate(${(idx - 2) * 124} 0)`}>
                    <rect x="-48" y="-56" width="96" height="112" rx="18" fill={done ? "#064E3B" : SURFACE} stroke={done ? GREEN : GOLD} strokeWidth="5" />
                    <rect x="-48" y="-56" width="96" height="24" rx="10" fill={done ? GREEN : "#334155"} />
                    {done ? (
                      <path d="M -18 14 L -4 28 L 22 -4" stroke="#FFF" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    ) : (
                      <circle cx="0" cy="14" r="12" fill="none" stroke={MUTED} strokeWidth="4" />
                    )}
                  </g>
                );
              })}
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="raise_hand" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="ছোট অভ্যাস গড়ো" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 10. MORNING WRITE DIARY: Clean Vertical Separation (Diary Above, Hero Grounded Below With Live Pose Shift — Zero Hand Overlap!) */
      case "p8_morning_write_diary":
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#17121E" hillColor="#211829" />
            <circle cx="845" cy="405" r="70" fill={GOLD} opacity={0.78} />
            <FourPointSparkle x={845} y={405} r={26 + Math.sin(gFrame * 0.2) * 5} fill="#FEF9C3" />
            <OpenDiaryVisual
              x={520}
              y={575}
              scale={0.96}
              progress={clamp(0.15 + p1 * 1.15)}
              checked={Math.min(3, Math.floor(clamp(0.15 + p1 * 1.15) * 4))}
            />
            <SoftAura x={520} y={1145} rx={220} ry={290} color={GOLD} opacity={0.22} />
            <Character2DRig
              x={520}
              y={PAIR_Y}
              scale={2.95}
              pose={p1 >= 0.52 ? "raise_hand" : "hands_hip"}
              expression="happy"
              headTilt={Math.sin(t * 2.2) * 2.5}
              rimGold={false}
            />
            <StoryBubble x={520} y={245} w={560} text="সকালে লক্ষ্য লেখো" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 11. FUTURE VISION Q: 2 Vision Question Cards */
      case "p8_future_vision_q":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GOLD} />
            <g transform={`translate(275 455) scale(${pop(0.06)})`}>
              <rect x="-185" y="-110" width="370" height="220" rx="26" fill={SURFACE} stroke={GOLD} strokeWidth="6" />
              <Bn x={0} y={16} s={46} c={GOLD}>কী হতে চাও?</Bn>
            </g>
            {t >= 1.85 ? (
              <g transform={`translate(765 455) scale(${pop(1.9)})`}>
                <rect x="-185" y="-110" width="370" height="220" rx="26" fill={SURFACE} stroke={GREEN} strokeWidth="6" />
                <Bn x={0} y={16} s={44} c={GREEN}>কী অর্জন করবে?</Bn>
              </g>
            ) : null}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.20} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose={t >= 1.85 ? "raise_hand" : "hands_hip"} expression="determined" rimGold={false} />
          </>
        );

      /* 12. TODAY ACTION Q: Elevated Checklist Card "আজকের করণীয়" */
      case "p8_today_action_q":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GREEN} />
            <g transform={`translate(520 455) scale(${pop(0.06)})`}>
              <rect x="-270" y="-138" width="540" height="276" rx="28" fill={SURFACE} stroke={GREEN} strokeWidth="6" />
              <Bn x={0} y={-58} s={46} c={GOLD}>আজকের করণীয়</Bn>
              {[0, 1, 2].map((i) => {
                const ticked = t >= 0.45 + i * 0.75;
                return (
                  <g key={i} transform={`translate(-190 ${2 + i * 52})`}>
                    <circle cx="0" cy="0" r="15" fill={ticked ? GREEN : "none"} stroke={ticked ? GREEN : MUTED} strokeWidth="4" />
                    {ticked ? <path d="M -6 1 L -1 6 L 7 -5" stroke="#FFF" strokeWidth="4.5" fill="none" strokeLinecap="round" /> : null}
                    <rect x="32" y="-10" width={315 - i * 45} height="20" rx="10" fill={ticked ? GREEN : "#475569"} />
                  </g>
                );
              })}
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hug_plan" expression="determined" rimGold={false} />
          </>
        );

      /* 13. WRITE CLEARLY: Vague Thought Mist Transforming Into Crisp OpenDiaryVisual Ink Lines */
      case "p8_write_clearly": {
        const mistOp = interpolate(p1, [0, 0.75], [0.85, 0.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const diaryOp = interpolate(p1, [0.15, 0.85], [0.25, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <>
            <FocusBackdrop floor={false} />
            <g transform={`translate(${245 - p1 * 35} 560)`} opacity={mistOp} fill="#475569">
              <circle cx="-48" cy="12" r="54" />
              <circle cx="10" cy="-16" r="68" />
              <circle cx="64" cy="14" r="48" />
            </g>
            <g opacity={diaryOp}>
              <OpenDiaryVisual x={545} y={565} scale={0.92} progress={clamp(p1 * 1.45)} checked={3} />
            </g>
            <SoftAura x={520} y={1100} rx={290} ry={330} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={BIG_Y + 30} scale={4.3} pose="raise_hand" expression="happy" rimGold={false} />
            <CloseUpBottomMask bg={BG_DEEP} />
            <StoryBubble x={520} y={245} w={540} text="পরিষ্কারভাবে লেখো" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 14. NOT JUST BIG DREAM: Serious Expression + Unobstructed Text With Corner Red X Badge */
      case "p8_not_just_big_dream":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            <g transform={`translate(520 485) scale(${pop(0.06)})`}>
              <rect x="-250" y="-102" width="500" height="204" rx="30" fill={SURFACE} stroke={RED} strokeWidth="6" />
              <Bn x={0} y={18} s={50} c={GOLD}>শুধু বড় স্বপ্ন</Bn>
              <CircleMark x={215} y={-88} ok={false} at={0.85} t={t} fps={fps} k={0.92} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={RED} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="stop_palm" expression="sad" rimGold={false} />
          </>
        );

      /* 15. ONE SMALL TASK: Generous Icon-To-Text Gap Inside Clean Action Card */
      case "p8_one_small_task":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GREEN} />
            <g transform={`translate(520 465) scale(${pop(0.06)})`}>
              <rect x="-285" y="-110" width="570" height="220" rx="28" fill={SURFACE} stroke={GREEN} strokeWidth="7" />
              <CircleMark x={-198} y={0} ok at={0.25} t={t} fps={fps} k={0.78} />
              <Bn x={56} y={18} s={46} c={GOLD}>আজকের ১টি কাজ</Bn>
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="idle_hero" expression="happy" rimGold={false} />
          </>
        );

      /* 16. WEB DEVELOPER EXAMPLE: Glowing Code Laptop (`</>`) Beside Hero */
      case "p8_web_dev_example":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={BLUE} />
            <g transform={`translate(690 935) scale(${pop(0.08)})`}>
              <rect x="-200" y="-205" width="400" height="290" rx="22" fill="#0B1325" stroke={BLUE} strokeWidth="7" />
              <Bn x={0} y={-78} s={60} c={BLUE}>&lt;/&gt;</Bn>
              <rect x="-150" y="-22" width="220" height="18" rx="9" fill={GOLD} />
              <rect x="-150" y="16" width="280" height="18" rx="9" fill={GREEN} />
              <rect x="-150" y="54" width="175" height="18" rx="9" fill="#64748B" />
              <path d="M -235 90 H 235 L 210 122 H -210 Z" fill="#334155" />
            </g>
            <SoftAura x={245} y={1140} rx={210} ry={290} color={BLUE} opacity={0.22} />
            <Character2DRig x={245} y={PAIR_Y} scale={2.95} pose="hands_hip" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="ওয়েব ডেভেলপার" border={BLUE} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 17. TOPIC & PRACTICE: Larger Mobile-Readable Sub-Labels + Clean Grounded Pose */
      case "p8_topic_and_practice":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={BLUE} />
            <g transform={`translate(275 455) scale(${pop(0.06)})`}>
              <rect x="-185" y="-114" width="370" height="228" rx="26" fill={SURFACE} stroke={BLUE} strokeWidth="6" />
              <Bn x={0} y={-14} s={46} c={BLUE}>কী শিখবে?</Bn>
              <Bn x={0} y={54} s={40} c={INK}>টপিক ঠিক করো</Bn>
            </g>
            {t >= 1.35 ? (
              <g transform={`translate(765 455) scale(${pop(1.4)})`}>
                <rect x="-185" y="-114" width="370" height="228" rx="26" fill={SURFACE} stroke={GOLD} strokeWidth="6" />
                <Bn x={0} y={-14} s={46} c={GOLD}>কতক্ষণ চর্চা?</Bn>
                <Bn x={0} y={54} s={40} c={INK}>সময় নির্দিষ্ট করো</Bn>
              </g>
            ) : null}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={BLUE} opacity={0.20} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose={t >= 1.35 ? "hands_hip" : "idle_hero"} expression="determined" rimGold={false} />
          </>
        );

      /* 18. PROBLEM TO SOLVE: Pure Visual Code-Puzzle Card + Green Check */
      case "p8_problem_to_solve":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GREEN} />
            <g transform={`translate(520 580) scale(${pop(0.08)})`}>
              <rect x="-220" y="-102" width="440" height="204" rx="28" fill={SURFACE} stroke={GOLD} strokeWidth="6" />
              <rect x="-165" y="-44" width="88" height="88" rx="18" fill="#1E293B" stroke={BLUE} strokeWidth="5" />
              <circle cx="-76" cy="0" r="18" fill={BLUE} />
              <rect x="-52" y="-44" width="88" height="88" rx="18" fill="#1E293B" stroke={GOLD} strokeWidth="5" />
              <CircleMark x={135} y={0} ok at={0.6} t={t} fps={fps} k={0.82} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hands_hip" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="সমস্যার সমাধান" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 19. NIGHT REVIEW: Minimalist Night Review Checklist Card (Breaks Diary Repetition) + Clean Grounded Pose */
      case "p8_night_review":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={GOLD} />
            <g transform="translate(215 340)">
              <circle r="54" fill={GOLD} opacity={0.9} />
              <circle cx="22" cy="-12" r="46" fill={BG_STUDY} />
            </g>
            <g transform={`translate(690 740) scale(${pop(0.06)})`}>
              <rect x="-215" y="-230" width="430" height="460" rx="30" fill={SURFACE} stroke={GOLD} strokeWidth="6" />
              <Bn x={0} y={-148} s={44} c={GOLD}>রাতের রিভিউ</Bn>
              {[0, 1, 2, 3].map((i) => {
                const done = i < 3 || p1 > 0.65;
                return (
                  <g key={i} transform={`translate(-155 ${-64 + i * 76})`}>
                    <circle cx="0" cy="0" r="18" fill={done ? GREEN : "none"} stroke={done ? GREEN : GOLD} strokeWidth="4" />
                    {done ? <path d="M -7 1 L -1 7 L 8 -6" stroke="#FFF" strokeWidth="4.5" fill="none" strokeLinecap="round" /> : null}
                    <rect x="34" y="-11" width={260 - i * 28} height="22" rx="11" fill={done ? "#334155" : "#1E293B"} />
                  </g>
                );
              })}
            </g>
            <SoftAura x={255} y={1140} rx={210} ry={290} color={GOLD} opacity={0.22} />
            <Character2DRig x={255} y={PAIR_Y} scale={2.95} pose="hug_plan" expression="determined" headTilt={Math.sin(t * 2.2) * 2.5} rimGold={false} />
          </>
        );

      /* 20. WINS & GAPS: Instant Start Card + Live Character Shift (Zero Blank Start!) */
      case "p8_wins_and_gaps":
        return (
          <>
            <FocusBackdrop />
            <g transform={`translate(275 455) scale(${pop(0.04)})`}>
              <rect x="-185" y="-114" width="370" height="228" rx="26" fill={SURFACE} stroke={GREEN} strokeWidth="6" />
              <CircleMark x={0} y={-28} ok at={0.08} t={t} fps={fps} k={0.76} />
              <Bn x={0} y={76} s={40} c={GREEN}>কী পারলে</Bn>
            </g>
            {t >= 1.55 ? (
              <g transform={`translate(765 455) scale(${pop(1.6)})`}>
                <rect x="-185" y="-114" width="370" height="228" rx="26" fill={SURFACE} stroke={RED} strokeWidth="6" />
                <CircleMark x={0} y={-28} ok={false} at={1.65} t={t} fps={fps} k={0.76} />
                <Bn x={0} y={76} s={40} c={RED_SOFT}>কোথায় ঘাটতি</Bn>
              </g>
            ) : null}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={t >= 1.55 ? GOLD : GREEN} opacity={0.22} />
            <Character2DRig
              x={520}
              y={MED_Y}
              scale={3.3}
              pose={t >= 1.55 ? "hands_hip" : "idle_hero"}
              expression="determined"
              headTilt={t >= 1.55 ? 4 : -3}
              rimGold={false}
            />
          </>
        );

      /* 21. TOMORROW BETTER: Split Layout — Hero Left + Rising Sunrise Curve Cleanly In Open Right Space (Zero Hand Clipping!) */
      case "p8_tomorrow_better":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <circle cx="845" cy="445" r="72" fill={GOLD} opacity={0.85} />
            <path
              d="M 465 960 L 635 815 L 730 855 L 910 535"
              fill="none"
              stroke={GREEN}
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDashoffset={1 - clamp(0.18 + p1 * 1.15)}
            />
            <SoftAura x={255} y={1140} rx={210} ry={290} color={GREEN} opacity={0.22} />
            <Character2DRig x={255} y={PAIR_Y} scale={2.95} pose={p1 > 0.55 ? "raise_hand" : "hands_hip"} expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="আগামীকাল আরও ভালো" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 22. PURPOSE NOT JUST DREAM: Waist-Up Close-Up -> Scrolling Phone vs Focused Diary Contrast */
      case "p8_purpose_not_dream": {
        const s2 = t >= 1.25;
        const scrollShift = (gFrame * 3.5) % 90;
        return (
          <>
            <FocusBackdrop floor={s2} />
            {!s2 ? (
              <>
                <RippleRing x={520} y={890} r={210} progress={(frame % 30) / 30} stroke={GOLD} spread={155} maxOpacity={0.42} />
                <SoftAura x={520} y={1100} rx={290} ry={330} color={GOLD} opacity={0.24} />
                <Character2DRig x={520} y={BIG_Y} scale={4.3} pose="raise_hand" expression="determined" rimGold={false} />
                <CloseUpBottomMask bg={BG_DEEP} />
                <StoryBubble x={520} y={250} w={480} text="মনে রেখো!" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} instant />
              </>
            ) : (
              <>
                <g transform={`translate(285 575) scale(${pop(1.3)})`} opacity={0.85}>
                  <rect x="-112" y="-165" width="224" height="330" rx="28" fill="#0F172A" stroke={RED} strokeWidth="6" />
                  {[0, 1, 2].map((i) => (
                    <rect key={i} x="-82" y={-115 + ((i * 78 + scrollShift) % 210)} width="164" height="46" rx="12" fill="#334155" opacity={0.7} />
                  ))}
                  <CircleMark x={92} y={-135} ok={false} at={1.55} t={t} fps={fps} k={0.72} />
                </g>
                <g transform={`translate(735 575) scale(${pop(1.4)})`}>
                  <OpenDiaryVisual x={0} y={0} scale={0.78} progress={clamp((t - 1.3) * 0.7)} checked={3} />
                  <CircleMark x={175} y={-110} ok at={1.75} t={t} fps={fps} k={0.72} />
                </g>
                <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
                <Character2DRig x={520} y={MED_Y} scale={3.25} pose="idle_hero" expression="determined" rimGold={false} />
                <StoryBubble x={520} y={245} w={580} text="শুধু স্বপ্ন দেখা নয়" border={GOLD} at={1.28} t={t} fps={fps} />
              </>
            )}
          </>
        );
      }

      /* 23. ALIGN WORK & DREAM: Dual Interlocked Turning Gears */
      case "p8_align_work_dream":
        return (
          <>
            <FocusBackdrop />
            <g transform={`translate(365 465) rotate(${gFrame * 1.1})`}>
              <circle r="144" fill="rgba(250,204,21,0.10)" stroke={GOLD} strokeWidth="14" strokeDasharray="34 22" />
              <circle r="96" fill={SURFACE} stroke={GOLD} strokeWidth="5" />
            </g>
            <Bn x={365} y={482} s={50} c={GOLD}>স্বপ্ন</Bn>
            <g transform={`translate(665 545) rotate(${-gFrame * 1.1})`}>
              <circle r="144" fill="rgba(16,185,129,0.10)" stroke={GREEN} strokeWidth="14" strokeDasharray="34 22" />
              <circle r="96" fill={SURFACE} stroke={GREEN} strokeWidth="5" />
            </g>
            <Bn x={665} y={562} s={50} c={GREEN}>কাজ</Bn>
            <CircleMark x={515} y={505} ok at={0.4} t={t} fps={fps} k={0.74} />
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hands_hip" expression="happy" rimGold={false} />
          </>
        );

      /* 24. WORD-SYNCED 3 PILLARS: 3 Pillar Badges */
      case "p8_three_pillars_diary":
        return (
          <>
            <FocusBackdrop bg="#0A0F1E" glow={GOLD} />
            <StoryBubble x={520} y={345} w={360} h={108} fontSize={38} text="পরিষ্কার প্ল্যান" bg={BLUE} border={BLUE} tc={BG_DEEP} at={1.65} t={t} fps={fps} />
            <StoryBubble x={215} y={525} w={310} h={108} fontSize={38} text="ডায়েরিতে" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.06} t={t} fps={fps} />
            <StoryBubble x={815} y={525} w={310} h={108} fontSize={38} text="কাজে প্রকাশ" bg={GREEN} border={GREEN} tc="#FFF" at={3.3} t={t} fps={fps} />
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="victory_peak" expression="happy" rimGold={false} />
          </>
        );

      /* 25. SMALL STEPS FOUNDATION: Stepping-Stone Path With Generous Hero Clearance */
      case "p8_small_steps_base":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            {[0, 1, 2, 3, 4].map((i) => {
              const sp = t >= 0.08 + i * 0.45 ? pop(0.08 + i * 0.45) : 0;
              const sx = 478 + i * 106;
              const sy = FLOOR_Y - 70 - i * 85;
              return (
                <g key={i} transform={`translate(${sx} ${sy}) scale(${sp})`}>
                  <rect x="-42" y="0" width="84" height={FLOOR_Y - sy} rx="12" fill={i === 4 ? GOLD : "#1E293B"} stroke={GOLD} strokeWidth="5" />
                </g>
              );
            })}
            <FourPointSparkle x={902} y={FLOOR_Y - 465} r={34 + Math.sin(gFrame * 0.25) * 6} fill={GOLD} />
            <SoftAura x={248} y={1140} rx={210} ry={290} color={GOLD} opacity={0.22} />
            <Character2DRig x={248} y={PAIR_Y} scale={2.95} pose="hands_hip" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={580} text="ছোট পদক্ষেপে বড় বদল" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 26. WRITING ALONE NOT ENOUGH: Serious Cautionary Close-Up (Zero Grin!) */
      case "p8_writing_not_enough":
        return (
          <>
            <FocusBackdrop floor={false} />
            <g opacity={0.34}>
              <OpenDiaryVisual x={520} y={575} scale={0.85} progress={1} checked={2} />
            </g>
            <CircleMark x={520} y={575} ok={false} at={0.45} t={t} fps={fps} k={1.45} />
            <SoftAura x={520} y={1100} rx={290} ry={330} color={RED} opacity={0.24} />
            <Character2DRig x={520} y={BIG_Y + 25} scale={4.3} pose="stop_palm" expression="sad" rimGold={false} />
            <CloseUpBottomMask bg={BG_DEEP} />
            <StoryBubble x={520} y={245} w={560} text="শুধু লেখাই যথেষ্ট নয়" border={RED} tc={RED_SOFT} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 27. INNER MIND TALK: Radiating Thought Waves + Clean Grounded Pose */
      case "p8_inner_mind_talk":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={BLUE} />
            <RippleRing x={520} y={670} r={145} progress={(frame % 36) / 36} stroke={BLUE} spread={175} maxOpacity={0.48} />
            <RippleRing x={520} y={670} r={145} progress={((frame + 18) % 36) / 36} stroke={GOLD} spread={145} maxOpacity={0.34} />
            <SoftAura x={520} y={1120} rx={230} ry={300} color={BLUE} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hug_plan" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="মনের সাথে কথা" border={BLUE} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 28. CONFIDENCE EFFECT: Clean Growing Confidence Bar (Zero Arbitrary % Label!) */
      case "p8_confidence_effect": {
        const fillRatio = clamp(0.32 + p1 * 0.68);
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <g transform="translate(520 575)">
              <rect x="-235" y="-44" width="470" height="88" rx="24" fill={SURFACE} stroke={GOLD} strokeWidth="6" />
              <rect x="-220" y="-30" width={440 * fillRatio} height="60" rx="16" fill={GREEN} />
              <FourPointSparkle x={-220 + 440 * fillRatio} y={0} r={20 + Math.sin(gFrame * 0.25) * 4} fill={GOLD} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose={p1 > 0.55 ? "raise_hand" : "hands_hip"} expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="আত্মবিশ্বাসের শক্তি" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 29. STANDALONE CLOSING HORIZON STRIDE (100% Standalone — Zero Part 09 Mirror/Spoiler!) */
      case "p8_part9_teaser": {
        const strideX = 250 + p1 * 320;
        const walkBob = Math.abs(Math.sin(t * 7.2)) * -8;
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#0A1416" hillColor="#132225" />
            <defs>
              <linearGradient id="p8HorizonBeam" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={GOLD} stopOpacity="0.34" />
                <stop offset="100%" stopColor={GOLD} stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <polygon points="730,520 430,1480 990,1480" fill="url(#p8HorizonBeam)" />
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

      /* 30. BRAND OUTRO */
      case "p8_follow_outro":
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
