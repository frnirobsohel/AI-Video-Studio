import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Character2DRig } from "./Character2DRig";
import { EpisodeOutroStage } from "./EpisodeOutroStage";
import { FourPointSparkle, IconCross, MegaphoneIcon, RippleRing } from "./MotionProps2D";
import { clamp } from "../utils/animMotion";
import {
  BG_DEEP, BG_EMERALD, BG_STUDY, BG_TENSION, BIG_Y, BLUE, Bn, CircleMark, CloseUpBottomMask,
  DarkNightHill, DarkStudyRoom, EpisodeSceneProps, FLOOR_Y, FocusBackdrop, GOLD, GOLD_WARM,
  GREEN, MED_Y, MirrorReflectionFrame, MUTED, PAIR_Y, RED, RED_SOFT,
  SceneFrameShell, SoftAura, StoryBubble, SURFACE, getBeatDynamics, useSceneMetrics,
} from "./ScenePrimitives";

export const Part9Scenes: React.FC<EpisodeSceneProps> = ({
  type, durationInFrames, globalStartFrame, totalDurationFrames, beatIndex, episodeNum = 9,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gFrame = globalStartFrame + frame;
  const isHook = beatIndex === 0;
  const { t, entryOpacity, entryY, entryX, cameraScale, lightBloom, p1, pop } = useSceneMetrics(frame, fps, durationInFrames, isHook, false, getBeatDynamics(type, beatIndex));

  const renderCanvas = () => {
    switch (type) {
      /* 1. SIGNATURE HOOK: Wide Framed Mirror + Rotating '?' Emblem + Live Character Reaction (Zero Border Clip / Zero Throat Arm!) */
      case "p9_question_hook":
        return (
          <>
            <FocusBackdrop floor={false} glow={BLUE} />
            <MirrorReflectionFrame x={520} y={910} w={740} h={960} accent={GOLD} phase={t} />
            <RippleRing x={520} y={535} r={96} progress={(frame % 40) / 40} stroke={GOLD} spread={85} maxOpacity={0.45} />
            <g transform={`translate(520 ${535 + Math.sin(t * 2.8) * 10})`}>
              <circle r="88" fill="rgba(250,204,21,0.10)" stroke={GOLD} strokeWidth="5" strokeDasharray="16 10" transform={`rotate(${t * 32})`} />
              <circle r="62" fill={SURFACE} stroke={GOLD} strokeWidth="6" />
              <Bn x={0} y={26} s={78} c={GOLD} w={800}>?</Bn>
            </g>
            <SoftAura x={520} y={1100} rx={290} ry={330} color={GOLD} opacity={0.22} />
            <Character2DRig
              x={520}
              y={BIG_Y + 15}
              scale={4.25}
              pose={t >= 1.55 ? "hug_plan" : "idle_hero"}
              expression="determined"
              headTilt={Math.sin(t * 2.2) * 3.5}
              rimGold={false}
            />
            <CloseUpBottomMask bg={BG_DEEP} />
            <StoryBubble x={520} y={245} w={540} text="একটা প্রশ্ন করি?" t={t} fps={fps} instant />
          </>
        );

      /* 2. DEFEATING SELF IN MIND: Clean Chest-Cropped Mirror Composition (Matches B01/B09 — Zero Bottom Rail Cutting Legs!) */
      case "p9_defeating_self":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} floor={false} />
            <MirrorReflectionFrame x={520} y={910} w={740} h={940} accent={RED} phase={t} />
            <g opacity={0.26}>
              <path d="M 300 600 L 400 695 L 365 775 L 455 850" fill="none" stroke={RED_SOFT} strokeWidth="4" opacity={0.65} strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <g transform={`translate(520 ${545 + Math.sin(t * 2.4) * 6})`} fill="#273244" stroke={RED} strokeWidth="4">
              <circle cx="-86" cy="14" r="64" />
              <circle cx="0" cy="-18" r="84" />
              <circle cx="86" cy="14" r="60" />
              <rect x="-86" y="14" width="172" height="62" stroke="none" />
              <path d="M -10 18 L -28 56 L 2 56 L -14 96" fill="none" stroke={RED_SOFT} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <SoftAura x={520} y={1100} rx={290} ry={330} color={RED} opacity={0.24} />
            <Character2DRig x={520} y={BIG_Y + 15} scale={4.25} pose="hug_plan" expression="sad" headTilt={5} sweat rimGold={false} />
            <CloseUpBottomMask bg={BG_TENSION} />
            <StoryBubble x={520} y={245} w={560} text="নিজেকে হারাচ্ছ?" bg={RED} border={RED_SOFT} tc="#FFF" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 3. NEGATIVE TALK 1: Clean Open Canvas (No Repetitive Mirror Border Slicing Pills!) + Grounded Hero */
      case "p9_neg_talk_1":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            <StoryBubble x={520} y={365} w={560} h={108} fontSize={40} text="“আমার দ্বারা হবে না”" border={RED} tc={RED_SOFT} at={0.08} t={t} fps={fps} tail={false} />
            <StoryBubble x={520} y={515} w={540} h={108} fontSize={40} text="“আমি যোগ্য নই”" border={RED} tc={RED_SOFT} at={2.2} t={t} fps={fps} tail={false} />
            <SoftAura x={520} y={1125} rx={230} ry={300} color={RED} opacity={0.24} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose={t >= 2.2 ? "hug_plan" : "shrug"} expression="sad" headTilt={4} sweat rimGold={false} />
          </>
        );

      /* 4. NEGATIVE TALK 2: Clean Open Canvas (Zero Border Clipping!) + Grounded Hero */
      case "p9_neg_talk_2":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            <StoryBubble x={520} y={365} w={540} h={108} fontSize={40} text="“ভাগ্য ভালো নয়”" border={RED} tc={RED_SOFT} at={0.08} t={t} fps={fps} tail={false} />
            <StoryBubble x={520} y={515} w={560} h={108} fontSize={40} text="“পর্যাপ্ত টাকা নেই”" border={RED} tc={RED_SOFT} at={1.7} t={t} fps={fps} tail={false} />
            <SoftAura x={520} y={1125} rx={230} ry={300} color={RED} opacity={0.24} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose="shrug" expression="sad" sweat rimGold={false} />
          </>
        );

      /* 5. BEFORE OTHERS DISCOURAGE YOU: Grounded Hero + Clean Neutral Silhouette (No Mushroom Cap!) */
      case "p9_before_others":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={GOLD_WARM} />
            <SoftAura x={285} y={1140} rx={210} ry={290} color={RED} opacity={0.22} />
            <Character2DRig x={285} y={PAIR_Y} scale={2.95} pose="hug_plan" expression="sad" headTilt={4} rimGold={false} />
            <Character2DRig x={775} y={PAIR_Y} scale={2.9} pose="hands_hip" silhouetteOnly rimGold={false} hair="short" />
            <line x1="650" y1="900" x2="465" y2="900" stroke={MUTED} strokeWidth="5" strokeDasharray="12 12" opacity={0.4} />
            <CircleMark x={285} y={585} ok={false} at={0.75} t={t} fps={fps} k={1.25} />
            <StoryBubble x={520} y={245} w={560} text="আগেই হার মানা?" border={RED} tc={RED_SOFT} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 6. HOW MOVE FORWARD: Generous Margin From Left Border AND Red Barricade */
      case "p9_how_move_forward":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <g transform="translate(755 1050)">
              <rect x="-100" y="0" width="22" height={FLOOR_Y - 1050} rx="6" fill="#475569" />
              <rect x="78" y="0" width="22" height={FLOOR_Y - 1050} rx="6" fill="#475569" />
              <rect x="-124" y="-56" width="248" height="68" rx="14" fill={RED} stroke={RED_SOFT} strokeWidth="5" />
              {[-82, -26, 30, 84].map((sx) => (
                <path key={sx} d={`M ${sx - 18} -52 L ${sx + 8} 8`} stroke="#FFF" strokeWidth="14" opacity={0.88} />
              ))}
              <circle cx="0" cy="-126" r="46" fill={SURFACE} stroke={RED} strokeWidth="7" />
              <rect x="-26" y="-134" width="52" height="16" rx="6" fill={RED_SOFT} />
            </g>
            <SoftAura x={295} y={1140} rx={210} ry={290} color={RED} opacity={0.22} />
            <Character2DRig x={295} y={PAIR_Y} scale={2.95} pose="shrug" expression="sad" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="এগোবে কীভাবে?" border={RED} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 7. INNER VOICE POWER: Two Connected Mind Cards + Serious Thoughtful Expression */
      case "p9_inner_voice_power":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={BLUE} />
            {t >= 1.9 ? (
              <line x1="445" y1="535" x2="595" y2="535" stroke={GOLD} strokeWidth="8" strokeDasharray="14 10" strokeLinecap="round" opacity={pop(1.9)} />
            ) : null}
            <g transform={`translate(275 535) scale(${pop(0.06)})`}>
              <rect x="-175" y="-98" width="350" height="196" rx="26" fill={SURFACE} stroke={BLUE} strokeWidth="6" />
              <Bn x={0} y={16} s={46} c={BLUE}>তোমার চিন্তা</Bn>
            </g>
            {t >= 2.2 ? (
              <g transform={`translate(765 535) scale(${pop(2.25)})`}>
                <rect x="-175" y="-98" width="350" height="196" rx="26" fill={SURFACE} stroke={GOLD} strokeWidth="6" />
                <Bn x={0} y={16} s={46} c={GOLD}>তোমার সিদ্ধান্ত</Bn>
              </g>
            ) : null}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={BLUE} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose={t >= 2.2 ? "hands_hip" : "idle_hero"} expression="sad" rimGold={false} />
          </>
        );

      /* 8. AFFECTS ACTIONS: Dual Interlocking Gears + Serious Focused Expression */
      case "p9_affects_actions":
        return (
          <>
            <FocusBackdrop glow={GOLD} />
            <g transform={`translate(455 575) rotate(${gFrame * 1.5})`}>
              <circle r="92" fill="rgba(250,204,21,0.10)" stroke={GOLD} strokeWidth="14" strokeDasharray="30 20" />
              <circle r="34" fill={GOLD} />
            </g>
            <g transform={`translate(610 535) rotate(${-gFrame * 2.1})`}>
              <circle r="62" fill="rgba(56,189,248,0.10)" stroke={BLUE} strokeWidth="11" strokeDasharray="22 15" />
              <circle r="22" fill={BLUE} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hands_hip" expression="sad" rimGold={false} />
            <StoryBubble x={520} y={245} w={520} text="কাজেও প্রভাব" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 9. CHANGE TONE: Mirror Reflection Flipping Red -> Emerald Toggle */
      case "p9_change_tone": {
        const flipped = clamp(p1 * 1.65);
        const mirrorColor = flipped > 0.5 ? GREEN : RED;
        return (
          <>
            <FocusBackdrop bg={flipped > 0.5 ? BG_EMERALD : BG_TENSION} glow={mirrorColor} floor={false} />
            <MirrorReflectionFrame x={520} y={910} w={740} h={940} accent={mirrorColor} phase={t} />
            <g transform="translate(520 535)">
              <rect x="-150" y="-58" width="300" height="116" rx="58" fill={flipped > 0.5 ? GREEN : "#7F1D1D"} stroke={GOLD} strokeWidth="6" />
              <circle cx={interpolate(flipped, [0, 1], [-82, 82])} cy="0" r="42" fill={GOLD} />
              {flipped > 0.55 ? <FourPointSparkle x={185} y={-55} r={24} fill={GOLD} /> : null}
            </g>
            <SoftAura x={520} y={1100} rx={290} ry={330} color={mirrorColor} opacity={0.24} />
            <Character2DRig x={520} y={BIG_Y + 20} scale={4.25} pose={flipped > 0.5 ? "raise_hand" : "idle_hero"} expression={flipped > 0.5 ? "happy" : "determined"} rimGold={false} />
            <CloseUpBottomMask bg={flipped > 0.5 ? BG_EMERALD : BG_TENSION} />
            <StoryBubble x={520} y={245} w={540} text="ধরন বদলে ফেলো!" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 10. CAN LEARN STILL: Clean Open Canvas (No Mirror Border Cutting Pills!) */
      case "p9_can_learn_still":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={GREEN} />
            <StoryBubble x={520} y={365} w={480} h={108} fontSize={42} text="“আমি শিখছি”" border={BLUE} tc={BLUE} at={0.08} t={t} fps={fps} tail={false} />
            <StoryBubble x={520} y={515} w={540} h={108} fontSize={42} text="“আমি উন্নতি করছি”" border={GREEN} tc={GREEN} at={2.2} t={t} fps={fps} tail={false} />
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose={t >= 2.2 ? "raise_hand" : "hug_plan"} expression="happy" rimGold={false} />
          </>
        );

      /* 11. START WITH WHAT HAVE: Grounded Flat-Floor Stride Toward Open Notebook Plinth (Zero Levitation!) */
      case "p9_start_with_what_have": {
        const walkBob = Math.abs(Math.sin(t * 7.2)) * -7;
        const heroX = 285 + p1 * 155;
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            {/* Clean Right-Side First-Step Action Plinth + Open Notebook */}
            <g transform={`translate(755 ${FLOOR_Y})`}>
              <rect x="-155" y="-128" width="310" height="128" rx="14" fill="#1E293B" stroke={GOLD} strokeWidth="6" />
              <g transform="translate(0 -162)">
                <rect x="-66" y="-32" width="64" height="64" rx="8" fill="#FFFBEB" stroke={GOLD} strokeWidth="3.5" />
                <rect x="2" y="-32" width="64" height="64" rx="8" fill="#FEF3C7" stroke={GOLD} strokeWidth="3.5" />
                <line x1="-50" y1="-10" x2="-16" y2="-10" stroke="#92400E" strokeWidth="4.5" strokeLinecap="round" />
                <line x1="-50" y1="10" x2="-22" y2="10" stroke="#92400E" strokeWidth="4.5" strokeLinecap="round" />
              </g>
              <FourPointSparkle x={0} y={-235} r={22 + Math.sin(t * 4) * 5} fill={GOLD} />
            </g>
            <SoftAura x={heroX} y={1140} rx={210} ry={290} color={GREEN} opacity={0.22} />
            <Character2DRig x={heroX} y={PAIR_Y + walkBob} scale={2.95} pose="walk_forward" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="এখনই শুরু করব" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 12. LEARN FROM MISTAKE: Red X -> Green Lesson Transformation */
      case "p9_learn_from_mistake":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GOLD} />
            <g transform="translate(285 520)">
              <CircleMark x={0} y={0} ok={false} at={0.08} t={t} fps={fps} k={1.18} />
              <Bn x={0} y={116} s={40} c={RED_SOFT}>ভুল</Bn>
            </g>
            <path d="M 405 520 H 625" stroke={GOLD} strokeWidth="12" strokeLinecap="round" pathLength={1} strokeDashoffset={1 - clamp((t - 1.2) * 1.4)} />
            {t >= 1.8 ? (
              <g transform={`translate(755 520) scale(${pop(1.85)})`}>
                <CircleMark x={0} y={0} ok at={1.85} t={t} fps={fps} k={1.18} />
                <Bn x={0} y={116} s={40} c={GREEN}>শিক্ষা</Bn>
              </g>
            ) : null}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose={t >= 1.8 ? "cheer" : "hands_hip"} expression="happy" rimGold={false} />
          </>
        );

      /* 13. PSYCHOLOGY SELF-TALK: Authoritative Glass Card */
      case "p9_psychology_selftalk":
        return (
          <>
            <FocusBackdrop bg="#0A0F1E" glow={GOLD} />
            <g transform={`translate(520 500) scale(${pop(0.06)})`}>
              <rect x="-295" y="-128" width="590" height="256" rx="34" fill={SURFACE} stroke={GOLD} strokeWidth="8" />
              <Bn x={0} y={-44} s={34} c={MUTED}>মনোবিজ্ঞানের সূত্র</Bn>
              <Bn x={0} y={24} s={58} c={GOLD}>সেলফ-টক</Bn>
              <Bn x={0} y={82} s={34} c={BLUE}>Positive Self-Talk</Bn>
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="raise_hand" expression="happy" rimGold={false} />
          </>
        );

      /* 14. CLEAR TRUTH WARN: Calm Attentive Close-Up */
      case "p9_clear_truth_warn":
        return (
          <>
            <FocusBackdrop floor={false} />
            <RippleRing x={520} y={890} r={210} progress={(frame % 32) / 32} stroke={GOLD} spread={155} maxOpacity={0.42} />
            <SoftAura x={520} y={1100} rx={290} ry={330} color={GOLD} opacity={0.24} />
            <Character2DRig x={520} y={BIG_Y + 15} scale={4.3} pose="hands_hip" expression="determined" rimGold={false} />
            <CloseUpBottomMask bg={BG_DEEP} />
            <StoryBubble x={520} y={245} w={540} text="পরিষ্কার বুঝে রাখো" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 15. NICE WORDS ALONE NO: Unobstructed Text + Corner Red X Badge + Serious Expression */
      case "p9_nice_words_alone_no":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            <g transform={`translate(520 485) scale(${pop(0.06)})`}>
              <rect x="-270" y="-62" width="540" height="124" rx="30" fill={SURFACE} stroke={RED} strokeWidth="6" />
              <Bn x={0} y={16} s={44} c={RED_SOFT}>“আমি সেরা! সফল!”</Bn>
              <CircleMark x={245} y={-55} ok={false} at={1.15} t={t} fps={fps} k={0.9} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={RED} opacity={0.24} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="stop_palm" expression="sad" rimGold={false} />
          </>
        );

      /* 16. BELIEF & ACTION MATCH: Interlocking Puzzle Blocks */
      case "p9_belief_action_match": {
        const lock = clamp(p1 * 1.5);
        const gap = (1 - lock) * 75;
        return (
          <>
            <FocusBackdrop />
            <g transform={`translate(${370 - gap} 525)`}>
              <rect x="-145" y="-92" width="290" height="184" rx="24" fill={SURFACE} stroke={BLUE} strokeWidth="7" />
              <circle cx="145" cy="0" r="36" fill={BLUE} />
              <Bn x={-12} y={16} s={48} c={BLUE}>বিশ্বাস</Bn>
            </g>
            <g transform={`translate(${660 + gap} 525)`}>
              <rect x="-145" y="-92" width="290" height="184" rx="24" fill={SURFACE} stroke={GREEN} strokeWidth="7" />
              <Bn x={18} y={16} s={48} c={GREEN}>কাজ</Bn>
            </g>
            {lock > 0.9 ? <FourPointSparkle x={520} y={415} r={28} fill={GOLD} /> : null}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hands_hip" expression="happy" rimGold={false} />
          </>
        );
      }

      /* 17. SAY SKILLED: Book + Ascending Skill Bars */
      case "p9_say_skilled":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={BLUE} />
            <g transform="translate(520 565)">
              <rect x="-235" y="-74" width="470" height="148" rx="26" fill={SURFACE} stroke={BLUE} strokeWidth="6" />
              <rect x="-202" y="-34" width="38" height="68" rx="6" fill="#FFFBEB" stroke={GOLD} strokeWidth="3.5" />
              <rect x="-162" y="-34" width="38" height="68" rx="6" fill="#FEF3C7" stroke={GOLD} strokeWidth="3.5" />
              {[0, 1, 2, 3, 4].map((i) => {
                const bh = 28 + i * 14;
                const on = t >= 0.2 + i * 0.4;
                return (
                  <rect
                    key={i}
                    x={-90 + i * 62}
                    y={44 - bh}
                    width="44"
                    height={bh}
                    rx="8"
                    fill={on ? (i === 4 ? GOLD : BLUE) : "#1E293B"}
                  />
                );
              })}
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={BLUE} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="cheer" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={520} text="দক্ষ হতে চাইলে" border={BLUE} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 18. GIVE DAILY TIME: Clean Minimalist Ticking Clock (Zero Colliding Desk Behind Knees!) */
      case "p9_give_daily_time":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GREEN} floor={false} />
            <g transform="translate(520 560)">
              <circle r="124" fill="rgba(16,185,129,0.08)" stroke={GREEN} strokeWidth="10" />
              <line x1="0" y1="0" x2={Math.sin(t * 0.7) * 52} y2={-Math.cos(t * 0.7) * 52} stroke={GOLD} strokeWidth="11" strokeLinecap="round" />
              <line x1="0" y1="0" x2={Math.sin(t * 2.8) * 78} y2={-Math.cos(t * 2.8) * 78} stroke={GREEN} strokeWidth="9" strokeLinecap="round" />
              <circle r="12" fill={GOLD} />
            </g>
            <SoftAura x={520} y={1100} rx={290} ry={330} color={GREEN} opacity={0.24} />
            <Character2DRig x={520} y={BIG_Y + 20} scale={4.25} pose="idle_hero" expression="determined" rimGold={false} />
            <CloseUpBottomMask bg={BG_EMERALD} />
            <StoryBubble x={520} y={245} w={560} text="প্রতিদিন সময় দাও" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 19. SAY CHANGE LIFE: Glowing Rising Horizon Sunburst Ring + Star (Non-Empty Canvas!) */
      case "p9_say_change_life":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <g transform="translate(520 565)">
              <circle r="124" fill="rgba(250,204,21,0.08)" stroke={GOLD} strokeWidth="5" strokeDasharray="18 12" transform={`rotate(${t * 22})`} />
              <FourPointSparkle x={0} y={0} r={54 + Math.sin(gFrame * 0.2) * 8} fill={GOLD} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.24} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="victory_peak" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="জীবন বদলাতে চাইলে" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 20. TAKE BOLD DECISIONS: Single Bold Choice Card */
      case "p9_take_bold_decisions":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GREEN} />
            <g transform={`translate(520 515) scale(${pop(0.06)})`}>
              <rect x="-255" y="-102" width="510" height="204" rx="28" fill={SURFACE} stroke={GOLD} strokeWidth="7" />
              <CircleMark x={-162} y={0} ok at={0.25} t={t} fps={fps} k={0.82} />
              <Bn x={48} y={16} s={46} c={GOLD}>সঠিক সিদ্ধান্ত</Bn>
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="walk_forward" expression="determined" rimGold={false} />
          </>
        );

      /* 21. DONT WAIT FOR PRAISE: Serious Close-Up + Star-Rating Card With Red Corner X */
      case "p9_dont_wait_praise":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} floor={false} />
            <g transform={`translate(520 570) scale(${pop(0.06)})`}>
              <rect x="-175" y="-76" width="350" height="152" rx="26" fill={SURFACE} stroke={RED} strokeWidth="5.5" />
              {[-82, 0, 82].map((sx) => (
                <FourPointSparkle key={sx} x={sx} y={0} r={24} fill={MUTED} />
              ))}
              <CircleMark x={150} y={-64} ok={false} at={0.25} t={t} fps={fps} k={0.88} />
            </g>
            <SoftAura x={520} y={1100} rx={290} ry={330} color={RED} opacity={0.24} />
            <Character2DRig x={520} y={BIG_Y + 20} scale={4.25} pose="stop_palm" expression="sad" rimGold={false} />
            <CloseUpBottomMask bg={BG_TENSION} />
            <StoryBubble x={520} y={245} w={560} text="প্রশংসার অপেক্ষা নয়" bg={RED} border={RED_SOFT} tc="#FFF" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 22. ACCEPT WEAKNESS & BELIEVE STRENGTH: Crisp Start Left Card + Live Hero Shift (Zero Blank Start!) */
      case "p9_accept_and_believe":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GOLD} />
            <g transform={`translate(275 535) scale(${pop(0.04)})`}>
              <rect x="-175" y="-102" width="350" height="204" rx="26" fill={SURFACE} stroke={BLUE} strokeWidth="6" />
              <Bn x={0} y={16} s={42} c={BLUE}>দুর্বলতা স্বীকার</Bn>
            </g>
            {t >= 1.85 ? (
              <g transform={`translate(765 535) scale(${pop(1.9)})`}>
                <rect x="-175" y="-102" width="350" height="204" rx="26" fill={SURFACE} stroke={GOLD} strokeWidth="6" />
                <Bn x={0} y={16} s={42} c={GOLD}>সামর্থ্যে বিশ্বাস</Bn>
              </g>
            ) : null}
            <SoftAura x={520} y={1120} rx={230} ry={300} color={t >= 1.85 ? GOLD : BLUE} opacity={0.22} />
            <Character2DRig
              x={520}
              y={MED_Y}
              scale={3.3}
              pose={t >= 1.85 ? "hands_hip" : "idle_hero"}
              expression="determined"
              headTilt={t >= 1.85 ? 4 : -3}
              rimGold={false}
            />
          </>
        );

      /* 23. IMPROVE BIT BY BIT: Grounded Flat-Floor Hero Left + Ascending +1% / +10% / +100% Flag Curve Right (Zero Floating Feet or Tag Clipping!) */
      case "p9_improve_bit_by_bit": {
        const prog = clamp(t / Math.max(2.2, durationInFrames / fps - 0.5));
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <path d={`M 420 ${FLOOR_Y} Q 680 ${FLOOR_Y - 190} 955 ${FLOOR_Y - 430} V ${FLOOR_Y} Z`} fill="#1E293B" stroke={GOLD} strokeWidth="6" />
            {[
              { x: 520, y: FLOOR_Y - 82, lbl: "+১%" },
              { x: 695, y: FLOOR_Y - 210, lbl: "+১০%" },
              { x: 845, y: FLOOR_Y - 355, lbl: "+১০০%" },
            ].map((f, i) => (
              <g key={f.lbl} transform={`translate(${f.x} ${f.y}) scale(${t >= 0.15 + i * 0.75 ? pop(0.15 + i * 0.75) : 0})`}>
                <line x1="0" y1="0" x2="0" y2="-75" stroke={GOLD} strokeWidth="6" />
                <rect x="0" y="-75" width="118" height="44" rx="8" fill={i === 2 ? GOLD : GREEN} />
                <Bn x={59} y={-44} s={28} c={i === 2 ? BG_DEEP : "#FFF"}>{f.lbl}</Bn>
              </g>
            ))}
            <SoftAura x={240 + prog * 95} y={1140} rx={210} ry={290} color={GREEN} opacity={0.22} />
            <Character2DRig x={240 + prog * 95} y={PAIR_Y} scale={2.95} pose="walk_forward" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="প্রতিদিন একটু উন্নতি" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 24. THOUGHTS UNCONTROLLED: High-Contrast Thought Cloud + Grounded hug_plan Pose */
      case "p9_thoughts_uncontrolled":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={BLUE} />
            <g transform={`translate(${520 + Math.sin(t * 1.8) * 32} 560)`} opacity={0.95}>
              <circle cx="-95" cy="12" r="64" fill="#1E293B" stroke="#7DD3FC" strokeWidth="6" />
              <circle cx="0" cy="-18" r="82" fill="#1E293B" stroke="#7DD3FC" strokeWidth="6" />
              <circle cx="95" cy="12" r="64" fill="#1E293B" stroke="#7DD3FC" strokeWidth="6" />
              <path d="M -88 12 Q -52 -16 -18 12 T 52 12 T 92 -2" fill="none" stroke={BLUE} strokeWidth="7" strokeLinecap="round" />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={BLUE} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hug_plan" expression="determined" rimGold={false} />
            {t < 1.2 ? (
              <StoryBubble x={520} y={245} w={480} text="মনে রেখো!" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} instant />
            ) : (
              <StoryBubble x={520} y={245} w={560} text="চিন্তার নিয়ন্ত্রণ" border={BLUE} at={1.25} t={t} fps={fps} />
            )}
          </>
        );

      /* 25. CHOOSE YOUR RESPONSE */
      case "p9_choose_your_response":
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GREEN} />
            <CircleMark x={520} y={580} ok at={0.12} t={t} fps={fps} k={1.55} />
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="raise_hand" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="কাজ তোমার হাতে" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 26. MIND POWER PLUS: Pulsing Minimalist Mind Waveform */
      case "p9_mind_power_plus":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} />
            <g transform="translate(520 575)">
              <rect x="-230" y="-75" width="460" height="150" rx="28" fill={SURFACE} stroke={GOLD} strokeWidth="6" />
              {[-150, -100, -50, 0, 50, 100, 150].map((bx, i) => {
                const bh = 28 + Math.abs(Math.sin(t * 4.5 + i * 0.9)) * 68;
                return <rect key={bx} x={bx - 12} y={-bh / 2} width="24" height={bh} rx="12" fill={i % 2 === 0 ? GOLD : BLUE} />;
              })}
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hands_hip" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={520} text="মনের আসল শক্তি" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 27. SILENCE ADVANTAGE: Crisp Bright Megaphone + Golden Cross */
      case "p9_silence_advantage":
        return (
          <>
            <FocusBackdrop bg="#0A0F1E" glow={GOLD} floor={false} />
            <MegaphoneIcon x={520} y={590} scale={2.8} rot={-10} color="#CBD5E1" />
            <IconCross x={520} y={590} size={145} color={GOLD} progress={clamp(p1 * 1.6)} strokeWidth={6} />
            <SoftAura x={520} y={1100} rx={290} ry={330} color={GOLD} opacity={0.24} />
            <Character2DRig x={520} y={BIG_Y + 20} scale={4.25} pose="idle_hero" expression="happy" rimGold={false} />
            <CloseUpBottomMask bg="#0A0F1E" />
            <StoryBubble x={520} y={245} w={540} text="নীরবতার সুবিধা" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 28. AWAY FROM PRESSURE: Glass Soundproof Dome Deflecting Noise Waves */
      case "p9_away_from_pressure":
        return (
          <>
            <FocusBackdrop bg="#0A0F1E" glow={BLUE} />
            <path d={`M 200 ${FLOOR_Y} A 320 860 0 0 1 840 ${FLOOR_Y} Z`} fill="rgba(56,189,248,0.06)" stroke={BLUE} strokeWidth="8" />
            <path d="M 105 740 Q 140 790 105 840 M 140 720 Q 180 790 140 860" fill="none" stroke={RED} strokeWidth="8" strokeLinecap="round" opacity={0.75} />
            <path d="M 935 740 Q 900 790 935 840 M 900 720 Q 860 790 900 860" fill="none" stroke={RED} strokeWidth="8" strokeLinecap="round" opacity={0.75} />
            <SoftAura x={520} y={1120} rx={230} ry={300} color={BLUE} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="hug_plan" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="চাপ থেকে দূরে" border={BLUE} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 29. DEEP FOCUS WORK: Clean Bullseye Focus Target (Zero Colliding Desk Behind Knees!) */
      case "p9_deep_focus_work":
        return (
          <>
            <DarkStudyRoom gFrame={gFrame} accent={GREEN} />
            <g transform="translate(520 570)">
              <circle r="120" fill="rgba(16,185,129,0.07)" stroke={GREEN} strokeWidth="9" />
              <circle r="66" fill="none" stroke={GOLD} strokeWidth="8" />
              <circle r="20" fill={GOLD} />
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose={p1 > 0.5 ? "hands_hip" : "idle_hero"} expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="গভীর মনোযোগ" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 30. HOW SILENCE HELPS: Calm Zen Acoustic Rings + Forward Stride */
      case "p9_how_silence_helps":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <g transform="translate(520 580)">
              <circle r="118" fill="rgba(16,185,129,0.06)" stroke={GREEN} strokeWidth="5" strokeDasharray="16 12" transform={`rotate(${t * 18})`} />
              <RippleRing x={0} y={0} r={55} progress={(frame % 44) / 44} stroke={GREEN} spread={85} maxOpacity={0.44} />
              <FourPointSparkle x={0} y={0} r={34 + Math.sin(gFrame * 0.2) * 6} fill={GOLD} />
            </g>
            <SoftAura x={320 + p1 * 180} y={1140} rx={210} ry={290} color={GREEN} opacity={0.22} />
            <Character2DRig x={320 + p1 * 180} y={PAIR_Y} scale={2.95} pose="walk_forward" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="নীরবতার শক্তি" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 31. STANDALONE CLOSING HORIZON STRIDE (100% Standalone — Zero Part 10 Window/Sprout Spoiler, Zero Tiny Speck!) */
      case "p9_part10_teaser": {
        const strideX = 285 + p1 * 285;
        const walkBob = Math.abs(Math.sin(t * 7.2)) * -8;
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#0E0B1E" hillColor="#17122D" />
            <defs>
              <linearGradient id="p9HorizonBeam" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={GOLD} stopOpacity="0.34" />
                <stop offset="100%" stopColor={GOLD} stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <polygon points="730,520 430,1480 990,1480" fill="url(#p9HorizonBeam)" />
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

      /* 32. BRAND OUTRO */
      case "p9_follow_outro":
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
