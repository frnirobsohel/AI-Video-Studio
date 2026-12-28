import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Character2DRig } from "./Character2DRig";
import { EpisodeOutroStage } from "./EpisodeOutroStage";
import { FourPointSparkle, MegaphoneIcon, RippleRing } from "./MotionProps2D";
import { clamp } from "../utils/animMotion";
import {
  BG_DEEP, BG_EMERALD, BG_STUDY, BG_TENSION, BIG_Y, BLUE, Bn, CircleMark, CloseUpBottomMask,
  DarkNightHill, DarkStudyRoom, EmptyAuditoriumSeats, EpisodeSceneProps, FLOOR_Y, FocusBackdrop,
  GOLD, GOLD_WARM, GREEN, LateNightDesk, MED_Y, MUTED, PAIR_Y, RED, RED_SOFT, SceneFrameShell,
  StoryBubble, SURFACE, SwaddledBabyCradle, getBeatDynamics, useSceneMetrics,
} from "./ScenePrimitives";

export const Part6Scenes: React.FC<EpisodeSceneProps> = ({
  type, durationInFrames, globalStartFrame, totalDurationFrames, beatIndex, episodeNum = 6,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gFrame = globalStartFrame + frame;
  const isHook = beatIndex === 0;
  const { t, entryOpacity, entryY, entryX, cameraScale, lightBloom, p1, pop } = useSceneMetrics(frame, fps, durationInFrames, isHook, false, getBeatDynamics(type, beatIndex));

  const renderCanvas = () => {
    switch (type) {
      /* 1. SIGNATURE HOOK: Empty Dark Auditorium Seats + Volumetric Stage Spotlight Beam on Solo Hero */
      case "p6_no_eyes_no_praise":
        return (
          <>
            <FocusBackdrop bg="#080C17" glow={GOLD} />
            <defs>
              <linearGradient id="p6StageBeam" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={GOLD} stopOpacity="0.28" />
                <stop offset="55%" stopColor={GOLD} stopOpacity="0.11" />
                <stop offset="100%" stopColor={GOLD} stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <EmptyAuditoriumSeats opacity={0.78} />
            <polygon points="520,378 210,1480 830,1480" fill="url(#p6StageBeam)" />
            <ellipse cx="520" cy={FLOOR_Y + 2} rx="270" ry="26" fill={GOLD} opacity={0.14} />
            <rect x="492" y="346" width="56" height="22" rx="6" fill="#1E293B" stroke={GOLD} strokeWidth="3" />
            <ellipse cx="520" cy="374" rx="22" ry="7" fill={GOLD} opacity={0.92} />
            <Character2DRig x={520} y={MED_Y} scale={3.35} pose="idle_hero" expression="determined" />
            <StoryBubble x={520} y={245} w={560} text="কেউ দেখছে না?" t={t} fps={fps} instant />
          </>
        );

      /* 2. ALONE NO CHEER: Side Silhouettes Fading Out Beside Solo Hero */
      case "p6_alone_no_cheer": {
        const fade = interpolate(t, [0.2, 2.2], [0.42, 0.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={BLUE} />
            <g opacity={fade}>
              <Character2DRig x={195} y={1095} scale={2.7} pose="cheer" silhouetteOnly rimGold={false} hair="side" />
              <Character2DRig x={840} y={1095} scale={2.7} pose="cheer" silhouetteOnly rimGold={false} hair="bun" />
            </g>
            <Character2DRig x={520} y={MED_Y} scale={3.35} pose="walk_forward" expression="determined" />
            <StoryBubble x={520} y={245} w={540} text="পাশে কেউ নেই" border={BLUE} at={0.12} t={t} fps={fps} />
          </>
        );
      }

      /* 3. DAILY GOAL WORK (Wide Late-Night Workspace): LateNightDesk + Wall Clock + 5 Pure Check Blocks */
      case "p6_daily_goal_work":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GREEN} />
            {/* Minimalist Late-Night Wall Clock (01:15) */}
            <g transform="translate(875 430)" opacity={0.82}>
              <circle r="48" fill={SURFACE} stroke={GOLD} strokeWidth="5" />
              <line x1="0" y1="0" x2="14" y2="-22" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
              <line x1="0" y1="0" x2="28" y2="4" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
              <circle r="5" fill={GOLD} />
            </g>
            <g transform="translate(520 555)">
              {[0, 1, 2, 3, 4].map((i) => {
                const on = t >= 0.2 + i * 0.45;
                return (
                  <g key={i} transform={`translate(${-240 + i * 120} 0)`}>
                    <rect x="-44" y="-44" width="88" height="88" rx="18" fill={on ? GREEN : SURFACE} stroke={GOLD} strokeWidth="5" />
                    {on ? <path d="M -16 2 L -4 14 L 18 -12" stroke="#FFF" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
                  </g>
                );
              })}
            </g>
            <Character2DRig x={320} y={PAIR_Y} scale={2.95} pose="victory_peak" expression="determined" />
            <LateNightDesk x={560} y={1350} progress={0.22 + clamp(p1 * 1.1) * 0.72}  phase={t} />
            <StoryBubble x={520} y={245} w={560} text="তবুও কি কাজ?" border={GREEN} at={0.12} t={t} fps={fps} />
          </>
        );

      /* 4. LOST DRIVE WITHOUT PRAISE: Pure Visual Draining Energy Battery Bar (Zero Duplicate Text!) */
      case "p6_lost_drive_praise": {
        const pct = Math.max(12, 85 - clamp(p1 * 1.2) * 73);
        const activeBars = Math.max(1, Math.ceil(pct / 20));
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            <g transform="translate(520 570)">
              <rect x="-215" y="-60" width="430" height="120" rx="22" fill={SURFACE} stroke={MUTED} strokeWidth="7" />
              <rect x="215" y="-26" width="24" height="52" rx="7" fill={MUTED} />
              {[0, 1, 2, 3, 4].map((i) => {
                const lit = i < activeBars;
                const fill = activeBars <= 2 ? RED : GOLD_WARM;
                return (
                  <rect
                    key={i}
                    x={-192 + i * 78}
                    y="-40"
                    width="64"
                    height="80"
                    rx="12"
                    fill={lit ? fill : "#1E293B"}
                    opacity={lit ? 1 : 0.35}
                  />
                );
              })}
              {/* Subtle Low-Battery Bolt Warning Icon */}
              <polygon points="8,-26 -14,4 2,4 -8,28 16,-4 0,-4" fill="#FFFFFF" opacity={pct < 40 ? 0.92 : 0.35} />
            </g>
            <Character2DRig x={520} y={PAIR_Y} scale={2.95} pose="sad_slump" expression="sad" sweat />
            <StoryBubble x={520} y={245} w={580} text="আগ্রহ হারিয়ে যায়?" bg={RED} border={RED_SOFT} tc="#FFF" at={0.14} t={t} fps={fps} />
          </>
        );
      }

      /* 5. CLOSE-UP: Ask Yourself Mirror Pause */
      case "p6_ask_yourself":
        return (
          <>
            <FocusBackdrop floor={false} />
            <RippleRing x={520} y={890} r={210} progress={(frame % 36) / 36} stroke={GOLD} spread={150} maxOpacity={0.4} />
            <Character2DRig x={520} y={BIG_Y} scale={4.35} pose="think_hand" expression="determined" />
            <CloseUpBottomMask bg={BG_DEEP} />
            <StoryBubble x={520} y={255} w={560} text="নিজেকে প্রশ্ন করো" at={0.08} t={t} fps={fps} />
          </>
        );

      /* 6. REAL DREAM GOAL: Golden Bullseye Target With Arrow Locked Center */
      case "p6_real_dream_goal":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <g transform="translate(520 575)">
              <circle r="118" fill={SURFACE} stroke={GOLD} strokeWidth="8" />
              <circle r="74" fill="none" stroke={GREEN} strokeWidth="8" />
              <circle r="28" fill={GOLD} />
              <line x1={160 - clamp(p1 * 1.8) * 140} y1={-110 + clamp(p1 * 1.8) * 98} x2={22} y2={-14} stroke={GREEN} strokeWidth="10" strokeLinecap="round" />
            </g>
            <Character2DRig x={520} y={MED_Y} scale={3.35} pose="hands_hip" expression="happy" />
            <StoryBubble x={520} y={245} w={560} text="সত্যিই স্বপ্ন পূরণ?" border={GREEN} at={0.1} t={t} fps={fps} />
          </>
        );

      /* 7. SHOWOFF PLAN: Hero Talking Through Megaphone to Crowd */
      case "p6_showoff_plan":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={GOLD_WARM} />
            <Character2DRig x={265} y={PAIR_Y} scale={2.95} pose="point_right" expression="happy" />
            <Character2DRig x={765} y={PAIR_Y} scale={2.95} pose="hands_hip" silhouetteOnly rimGold={false} hair="cap" />
            <MegaphoneIcon x={515} y={590} scale={2.6} rot={-8} color={GOLD_WARM} />
            <StoryBubble x={520} y={245} w={540} text="নাকি শুধু দেখানো?" border={RED} tc={RED_SOFT} at={0.14} t={t} fps={fps} />
          </>
        );

      /* 8. HUGE DIFFERENCE (Lesson #33 Zero-Redundancy): Split Comparison Cards ONLY — No Redundant Top Bubble! */
      case "p6_huge_difference":
        return (
          <>
            <FocusBackdrop />
            <g transform={`translate(275 445) scale(${pop(0.1)})`}>
              <rect x="-185" y="-108" width="370" height="216" rx="28" fill={SURFACE} stroke={GREEN} strokeWidth="6" />
              <circle cx="0" cy="-36" r="28" fill="none" stroke={GREEN} strokeWidth="5" />
              <circle cx="0" cy="-36" r="10" fill={GOLD} />
              <Bn x={0} y={58} s={48} c={GREEN}>আসল স্বপ্ন</Bn>
            </g>
            <g transform={`translate(520 445) scale(${pop(0.2)})`}>
              <circle r="38" fill={GOLD} />
              <Bn x={0} y={13} s={34} c={BG_DEEP} w={800}>VS</Bn>
            </g>
            <g transform={`translate(765 445) scale(${pop(0.28)})`}>
              <rect x="-185" y="-108" width="370" height="216" rx="28" fill={SURFACE} stroke={RED} strokeWidth="6" />
              <MegaphoneIcon x={0} y={-36} scale={0.78} rot={-8} color={RED_SOFT} />
              <Bn x={0} y={58} s={48} c={RED_SOFT}>শুধু দেখানো</Bn>
            </g>
            <Character2DRig x={520} y={MED_Y} scale={3.35} pose="idle_hero" expression="determined" />
          </>
        );

      /* 9. SOCIAL MEDIA ANNOUNCE (Lesson #33 + Brief): Excited Announcement + Rising Likes While Desk Stays Untouched */
      case "p6_social_announce": {
        const likesRise = interpolate(t, [0.85, 4.2], [0, -78], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const heartOp = interpolate(t, [0.85, 1.35, 4.1, 4.7], [0, 0.92, 0.85, 0.35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={BLUE} />
            {/* Untouched Late-Night Desk in Background-Bottom */}
            <g opacity={0.84}>
              <LateNightDesk x={355} y={1350} progress={0.07} phase={t} />
            </g>
            <Character2DRig x={245} y={PAIR_Y} scale={2.95} pose="cheer" expression="happy" />
            {/* Prominent Social Phone Showing Announcement + Enthusiastic Popping Likes (Zero Redundant Top Bubble!) */}
            <g transform={`translate(730 665) scale(${pop(0.12)})`}>
              <rect x="-185" y="-295" width="370" height="590" rx="36" fill={SURFACE} stroke={BLUE} strokeWidth="8" />
              <rect x="-52" y="-266" width="104" height="12" rx="6" fill="#334155" />
              <rect x="-148" y="-225" width="296" height="172" rx="18" fill="#1E293B" stroke={GOLD} strokeWidth="4" />
              <Bn x={0} y={-126} s={40} c={GOLD}>“নতুন শুরু!”</Bn>
              <rect x="-148" y="-20" width="225" height="20" rx="10" fill="#475569" />
              <rect x="-148" y="20" width="165" height="20" rx="10" fill="#475569" />
              {/* Popping Likes Pill */}
              <g transform={`translate(0 150) scale(${pop(0.85)})`}>
                <rect x="-132" y="-42" width="264" height="84" rx="42" fill={RED} />
                <Bn x={0} y={14} s={36} c="#FFF">♥ ১২৫ লাইক</Bn>
              </g>
              {/* Floating Hearts Rising */}
              {t >= 0.85 ? (
                <g opacity={heartOp}>
                  <Bn x={-110} y={85 + likesRise} s={34} c={RED_SOFT}>♥</Bn>
                  <Bn x={112} y={110 + likesRise * 1.15} s={40} c={RED}>♥</Bn>
                  <Bn x={55} y={60 + likesRise * 0.8} s={28} c={GOLD}>♥</Bn>
                </g>
              ) : null}
            </g>
          </>
        );
      }

      /* 10. POSTS & TALK (Lesson #33 Zero-Redundancy): Staggered Quotes ONLY — No Redundant Top Bubble! */
      case "p6_posts_and_talk":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={GOLD_WARM} />
            <StoryBubble x={520} y={345} w={540} h={104} fontSize={40} text="“পোস্ট করে দিলাম!”" border={BLUE} at={0.18} t={t} fps={fps} tail={false} />
            <StoryBubble x={520} y={500} w={580} h={104} fontSize={40} text="“ভবিষ্যতে বড় হব!”" border={GOLD_WARM} at={1.45} t={t} fps={fps} tail={false} />
            <RippleRing x={520} y={420} r={215} progress={(frame % 42) / 42} stroke={GOLD_WARM} spread={120} maxOpacity={0.28} />
            <Character2DRig x={520} y={MED_Y} scale={3.35} pose="point_right" expression="happy" />
          </>
        );

      /* 11. HYPE FADES: Plunging Red Hype Crash Graph + Dying Hearts Above Slumped Hero */
      case "p6_hype_fades": {
        const lineP = clamp(p1 * 1.4);
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#140B12" hillColor="#1D1019" stars={false} />
            {/* Subtle Chart Reference Lines */}
            <g opacity={0.18}>
              <line x1="175" y1="490" x2="865" y2="490" stroke={MUTED} strokeWidth="3" strokeDasharray="10 10" />
              <line x1="175" y1="600" x2="865" y2="600" stroke={MUTED} strokeWidth="3" strokeDasharray="10 10" />
              <line x1="175" y1="710" x2="865" y2="710" stroke={MUTED} strokeWidth="3" strokeDasharray="10 10" />
            </g>
            <path d="M 190 520 L 400 485 L 600 615 L 830 715" fill="none" stroke={RED} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDashoffset={1 - lineP} />
            {lineP > 0.85 ? (
              <g opacity={clamp((lineP - 0.85) * 6.5)}>
                <circle cx="830" cy="715" r="14" fill={RED} stroke="#FFFFFF" strokeWidth="4" />
                <path d="M 800 726 L 838 718 L 822 686" fill="none" stroke={RED} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            ) : null}
            <g opacity={interpolate(p1, [0, 1], [0.75, 0.14], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
              <Bn x={320} y={540 + p1 * 110} s={34} c={MUTED}>♥</Bn>
              <Bn x={710} y={575 + p1 * 130} s={30} c={MUTED}>♥</Bn>
            </g>
            <Character2DRig x={520} y={PAIR_Y} scale={2.95} pose="sad_slump" expression="sad" sweat />
            <StoryBubble x={520} y={245} w={560} text="উৎসাহ হারিয়ে যায়" bg={RED} border={RED_SOFT} tc="#FFF" at={0.12} t={t} fps={fps} />
          </>
        );
      }

      /* 12. PLAN STUCK IN SAME SPOT (Lesson #33 + Brief): Unfinished LateNightDesk + 0% Blueprint Card — No Redundant Top Bubble! */
      case "p6_plan_stuck_spot":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            <LateNightDesk x={560} y={1350} progress={0.05} showPhone  phase={t} />
            <g transform={`translate(690 675) scale(${pop(0.1)})`}>
              <rect x="-185" y="-215" width="370" height="430" rx="26" fill="#1E293B" stroke={MUTED} strokeWidth="6" strokeDasharray="16 12" />
              <Bn x={0} y={-95} s={46} c={MUTED}>পরিকল্পনা</Bn>
              <rect x="-120" y="-12" width="240" height="20" rx="10" fill="#475569" />
              <rect x="-120" y="30" width="180" height="20" rx="10" fill="#475569" />
              <rect x="-120" y="88" width="240" height="18" rx="9" fill="#0F172A" stroke={RED} strokeWidth="3" />
              <Bn x={0} y={162} s={44} c={RED_SOFT}>অগ্রগতি: ০%</Bn>
            </g>
            <Character2DRig x={250} y={PAIR_Y} scale={2.95} pose="shrug" expression="sad" />
          </>
        );

      /* 13. SILENT BUILDERS (Late-Night Workspace Hero Shot): LateNightDesk + Clock + Warm Focused Cone */
      case "p6_silent_builders":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} />
            <g transform="translate(865 445)" opacity={0.82}>
              <circle r="48" fill={SURFACE} stroke={GOLD} strokeWidth="5" />
              <line x1="0" y1="0" x2="22" y2="-16" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
              <line x1="0" y1="0" x2="4" y2="-32" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
              <circle r="5" fill={GOLD} />
            </g>
            <Character2DRig x={295} y={PAIR_Y} scale={2.95} pose="walk_forward" expression="determined" />
            <LateNightDesk x={565} y={1350} progress={0.25 + clamp(p1 * 1.15) * 0.72}  phase={t} />
            <FourPointSparkle x={595} y={1285} r={24 + Math.sin(gFrame * 0.25) * 5} fill={GOLD} />
            <StoryBubble x={520} y={245} w={560} text="নীরবে নিজেকে গড়া" border={GOLD} at={0.12} t={t} fps={fps} />
          </>
        );

      /* 14. LEARN DAILY (Close-Up Framing Contrast): Glowing Open Book Above Eager Hero */
      case "p6_learn_daily":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GREEN} floor={false} />
            <g transform={`translate(520 555) scale(${pop(0.12)})`}>
              <rect x="-195" y="-105" width="390" height="210" rx="26" fill={SURFACE} stroke={GOLD} strokeWidth="6" />
              <path d="M -120 -32 Q -60 -58 0 -32 Q 60 -58 120 -32 V 54 Q 60 28 0 54 Q -60 28 -120 54 Z" fill="rgba(250,204,21,0.18)" stroke={GOLD} strokeWidth="5" />
              <line x1="0" y1="-32" x2="0" y2="54" stroke={GOLD} strokeWidth="4" />
            </g>
            <Character2DRig x={520} y={BIG_Y + 25} scale={4.3} pose="think_hand" expression="happy" />
            <CloseUpBottomMask bg={BG_EMERALD} />
            <StoryBubble x={520} y={245} w={520} text="দৈনিক শেখা" border={GREEN} at={0.1} t={t} fps={fps} />
          </>
        );

      /* 15. FIX MISTAKES & USE TIME (Lesson #33 Zero-Redundancy): 2 Word-Synced Cards ONLY — Spotless Canvas! */
      case "p6_fix_and_time":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GREEN} />
            <g transform={`translate(275 455) scale(${pop(0.15)})`}>
              <rect x="-185" y="-114" width="370" height="228" rx="26" fill={SURFACE} stroke={GREEN} strokeWidth="6" />
              <CircleMark x={0} y={-28} ok at={0.25} t={t} fps={fps} k={0.76} />
              <Bn x={0} y={76} s={40} c={GREEN}>ভুল সংশোধন</Bn>
            </g>
            {t >= 1.75 ? (
              <g transform={`translate(765 455) scale(${pop(1.8)})`}>
                <rect x="-185" y="-114" width="370" height="228" rx="26" fill={SURFACE} stroke={GOLD} strokeWidth="6" />
                <circle cx="0" cy="-28" r="44" fill="none" stroke={GOLD} strokeWidth="6" />
                <line x1="0" y1="-28" x2="0" y2="-56" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
                <line x1="0" y1="-28" x2="24" y2="-28" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
                <Bn x={0} y={76} s={38} c={GOLD}>সময়ের মূল্য</Bn>
              </g>
            ) : null}
            <Character2DRig x={520} y={MED_Y} scale={3.35} pose="hands_hip" expression="determined" />
          </>
        );

      /* 16. GROW SKILLS: Rising 4-Bar Emerald-Gold Chart Above Cheerful Hero */
      case "p6_grow_skills":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GREEN} />
            <g transform="translate(520 605)">
              {[0, 1, 2, 3].map((i) => {
                const bh = (56 + i * 48) * clamp(p1 * 1.4 - i * 0.12);
                return <rect key={i} x={-200 + i * 110} y={115 - bh} width="72" height={bh} rx="14" fill={i === 3 ? GOLD : GREEN} />;
              })}
            </g>
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="victory_peak" expression="happy" />
            <StoryBubble x={520} y={245} w={540} text="দক্ষতা বৃদ্ধি" border={GREEN} at={0.12} t={t} fps={fps} />
          </>
        );

      /* 17. NO AUDIENCE NEEDED: Empty Auditorium Backdrop + Muted Stars Crossed Out */
      case "p6_no_audience_needed":
        return (
          <>
            <FocusBackdrop />
            <EmptyAuditoriumSeats opacity={0.42} />
            <g transform="translate(520 580)" opacity={0.32}>
              <FourPointSparkle x={-105} y={14} r={34} fill={MUTED} />
              <FourPointSparkle x={0} y={-26} r={46} fill={MUTED} />
              <FourPointSparkle x={105} y={14} r={34} fill={MUTED} />
            </g>
            <CircleMark x={520} y={580} ok={false} at={1.8} t={t} fps={fps} k={1.35} />
            <Character2DRig x={520} y={MED_Y} scale={3.35} pose="idle_hero" expression="determined" />
            <StoryBubble x={520} y={245} w={560} text="হাততালি লাগে না" at={0.14} t={t} fps={fps} />
          </>
        );

      /* 18. 2-STAGE: "মনে রেখো!" -> Radiant Discipline Compass + LateNightDesk Silhouette */
      case "p6_true_discipline_unseen": {
        const s2 = t >= 1.25;
        return (
          <>
            <FocusBackdrop bg="#0A0F1E" glow={GOLD} />
            {!s2 ? (
              <>
                <RippleRing x={520} y={910} r={210} progress={(frame % 26) / 26} stroke={GOLD} spread={160} maxOpacity={0.48} />
                <Character2DRig x={520} y={MED_Y} scale={3.35} pose="raise_hand" expression="determined" />
                <StoryBubble x={520} y={255} w={480} text="মনে রেখো!" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
              </>
            ) : (
              <>
                <g transform={`translate(520 570) scale(${pop(1.3)})`}>
                  <circle r="130" fill="rgba(250,204,21,0.09)" stroke={GOLD} strokeWidth="8" />
                  <polygon points="0,-96 24,0 0,96 -24,0" fill={GOLD} />
                  <circle r="16" fill={BG_DEEP} />
                </g>
                <Character2DRig x={520} y={MED_Y} scale={3.35} pose="hug_plan" expression="determined" />
                <StoryBubble x={520} y={245} w={560} text="প্রকৃত শৃঙ্খলা" bg={GOLD} border={GOLD} tc={BG_DEEP} at={1.3} t={t} fps={fps} />
              </>
            )}
          </>
        );
      }

      /* 19. OWN DUTY DONE: Close-Up Green Check + Confident Hero */
      case "p6_own_duty_done":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GREEN} floor={false} />
            <CircleMark x={520} y={580} ok at={0.18} t={t} fps={fps} k={1.65} />
            <Character2DRig x={520} y={BIG_Y + 20} scale={4.3} pose="raise_hand" expression="happy" />
            <CloseUpBottomMask bg={BG_EMERALD} />
            <StoryBubble x={520} y={245} w={540} text="দায়িত্ব পালন" border={GREEN} at={0.1} t={t} fps={fps} />
          </>
        );

      /* 20. ACCOUNTABILITY NEEDED: Hero & Bearded Advisor Facing Calmly */
      case "p6_accountability_need":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={BLUE} />
            <Character2DRig x={285} y={PAIR_Y} scale={2.95} pose="idle_hero" expression="determined" />
            <Character2DRig x={755} y={PAIR_Y} scale={2.95} pose="hands_hip" jacketColor="#0F766E" shirtColor={GOLD} hair="bald" glasses beard expression="happy" />
            <CircleMark x={520} y={570} ok at={0.55} t={t} fps={fps} k={1.25} />
            <StoryBubble x={520} y={245} w={540} text="সঠিক জবাবদিহি" border={BLUE} at={0.12} t={t} fps={fps} />
          </>
        );

      /* 21. TRUSTED MENTOR PROGRESS: Pure Visual Progress Checklist Shared With Mentor (Clean Clearance) */
      case "p6_trusted_mentor":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GOLD} />
            <g transform={`translate(380 790) scale(${pop(0.15)})`}>
              <rect x="-225" y="-225" width="450" height="420" rx="26" fill="#1E293B" stroke={GOLD} strokeWidth="6" />
              {[0, 1, 2].map((i) => (
                <g key={i} transform={`translate(-152 ${-112 + i * 105})`}>
                  <circle cx="0" cy="0" r="22" fill={GREEN} />
                  <path d="M -8 1 L -2 7 L 9 -6" stroke="#FFF" strokeWidth="5" fill="none" strokeLinecap="round" />
                  <rect x="44" y="-11" width={240 - i * 26} height="22" rx="11" fill={i === 0 ? GOLD : "#94A3B8"} />
                </g>
              ))}
            </g>
            <Character2DRig x={820} y={1095} scale={2.75} pose="point_left" jacketColor="#334155" shirtColor={GOLD} hair="bald" glasses beard expression="happy" />
            <StoryBubble x={520} y={245} w={560} text="বিশ্বস্ত মেন্টর" at={0.14} t={t} fps={fps} />
          </>
        );

      /* 22. DON'T WORK FOR EYES: Close-Up Stop Palm + Red X */
      case "p6_dont_work_for_eyes":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} floor={false} />
            <CircleMark x={520} y={580} ok={false} at={0.18} t={t} fps={fps} k={1.75} />
            <Character2DRig x={520} y={BIG_Y + 20} scale={4.3} pose="stop_palm" expression="determined" />
            <CloseUpBottomMask bg={BG_TENSION} />
            <StoryBubble x={520} y={245} w={580} text="দেখানোর কাজ নয়" bg={RED} border={RED_SOFT} tc="#FFF" at={0.1} t={t} fps={fps} />
          </>
        );

      /* 23. OWN FUTURE ON SHOULDERS: Hero Holding Glowing Future Crown Badge */
      case "p6_own_future_shoulder":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <g transform="translate(520 570)">
              <path d="M -115 45 L -95 -45 L -35 5 L 0 -65 L 35 5 L 95 -45 L 115 45 Z" fill="rgba(250,204,21,0.18)" stroke={GOLD} strokeWidth="7" strokeLinejoin="round" />
            </g>
            <Character2DRig x={520} y={MED_Y} scale={3.35} pose="hands_hip" expression="determined" />
            <StoryBubble x={520} y={245} w={580} text="দায়িত্ব নিজের কাঁধে" border={GOLD} at={0.12} t={t} fps={fps} />
          </>
        );

      /* 24. CROWD GONE -> YOU STOP: Silhouettes Fade -> Hero Freezes Slumped */
      case "p6_crowd_gone_stop": {
        const gone = t >= 2.4;
        const fade = interpolate(t, [1.8, 3.0], [0.55, 0.06], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            <g opacity={fade}>
              <Character2DRig x={195} y={1095} scale={2.7} pose="cheer" silhouetteOnly rimGold={false} hair="side" />
              <Character2DRig x={845} y={1095} scale={2.7} pose="cheer" silhouetteOnly rimGold={false} hair="bun" />
            </g>
            <Character2DRig x={520} y={PAIR_Y} scale={2.95} pose={gone ? "sad_slump" : "point_right"} expression={gone ? "sad" : "happy"} sweat={gone} />
            {gone ? <CircleMark x={520} y={580} ok={false} at={2.5} t={t} fps={fps} k={1.4} /> : null}
            <StoryBubble x={520} y={245} w={580} text="মানুষ গেলে থেমে যাবে" border={RED} tc={RED_SOFT} at={0.14} t={t} fps={fps} />
          </>
        );
      }

      /* 25. GOAL DRIVEN CLIMB: Solo Hero Striding Forward Along Illuminated Summit Trail */
      case "p6_goal_driven_climb": {
        const progress = clamp(t / Math.max(2.5, durationInFrames / fps - 0.5));
        const heroX = 225 + progress * 530;
        const heroY = FLOOR_Y - progress * 255 - 380;
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <circle cx="835" cy="370" r="84" fill={GOLD} opacity={0.88} />
            <FourPointSparkle x={835} y={370} r={40 + Math.sin(gFrame * 0.22) * 8} fill="#FEF9C3" />
            <path d={`M 60 ${FLOOR_Y} L 960 ${FLOOR_Y - 310} V ${FLOOR_Y} Z`} fill="#1E293B" stroke={GOLD} strokeWidth="6" strokeLinejoin="round" />
            <Character2DRig x={heroX} y={heroY} scale={2.6} pose="climb_walk" expression="happy" />
            <StoryBubble x={420} y={255} w={580} text="কেউ না দেখলেও এগোবে!" bg={GREEN} border={GOLD} tc="#FFF" at={0.15} t={t} fps={fps} />
          </>
        );
      }

      /* 26. HOW PROTECT DREAM: Close-Up Curious Hero + Open Golden Bell-Jar */
      case "p6_how_protect_dream":
        return (
          <>
            <FocusBackdrop floor={false} />
            <g transform="translate(520 570)">
              <path d="M -95 75 A 95 115 0 0 1 95 75 Z" fill="rgba(250,204,21,0.10)" stroke={GOLD} strokeWidth="6" />
              <rect x="-112" y="75" width="224" height="20" rx="8" fill={GOLD} />
              <Bn x={0} y={26} s={68} c={GOLD}>?</Bn>
            </g>
            <Character2DRig x={520} y={BIG_Y + 25} scale={4.3} pose="think_hand" expression="determined" />
            <CloseUpBottomMask bg={BG_DEEP} />
            <StoryBubble x={520} y={245} w={560} text="স্বপ্ন রক্ষা কীভাবে?" at={0.1} t={t} fps={fps} />
          </>
        );

      /* 27. FRAGILE TINY DREAM: Tiny Sprout Under Glass Dome Transitioning Toward Fragile Newborn Dream */
      case "p6_fragile_tiny_dream":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={GREEN} />
            <g transform="translate(520 620)">
              <circle r="158" fill="rgba(250,204,21,0.07)" />
              <path d="M -125 80 A 125 150 0 0 1 125 80 Z" fill="rgba(56,189,248,0.10)" stroke={BLUE} strokeWidth="6" />
              <rect x="-145" y="80" width="290" height="22" rx="10" fill={GOLD} />
              <path d="M 0 80 V 14 Q -40 -18 -14 -42 Q 10 -12 0 14 Q 40 -16 16 -44 Q -6 -14 0 14" fill={GREEN} stroke={GREEN} strokeWidth="4" />
            </g>
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hug_plan" expression="determined" />
            <StoryBubble x={520} y={245} w={560} text="ছোট ও দুর্বল স্বপ্ন" border={BLUE} at={0.12} t={t} fps={fps} />
          </>
        );

      /* 28. CLEAN PART 7 TRANSITION TEASER: Warm Glowing SwaddledBabyCradle Sanctuary Preview */
      case "p6_part7_teaser":
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#140E1A" hillColor="#1F1424" />
            <RippleRing x={715} y={960} r={145} progress={(frame % 42) / 42} stroke={GOLD} spread={90} maxOpacity={0.38} />
            <Character2DRig x={295} y={PAIR_Y} scale={2.95} pose="walk_forward" expression="happy" />
            <SwaddledBabyCradle x={715} y={960} scale={1.12} shielded rockAngle={Math.sin(t * 2.4) * 4} />
            <FourPointSparkle x={715} y={735} r={24 + Math.sin(gFrame * 0.25) * 6} fill={GOLD} />
            <StoryBubble x={520} y={255} w={580} text="জানবে পর্ব ০৭-এ!" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.05} t={t} fps={fps} />
          </>
        );

      /* 29. BRAND OUTRO */
      case "p6_follow_outro":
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
