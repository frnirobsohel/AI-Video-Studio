import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Character2DRig } from "./Character2DRig";
import { EpisodeOutroStage } from "./EpisodeOutroStage";
import { FourPointSparkle, PadlockIcon, RippleRing } from "./MotionProps2D";
import { IconGears } from "./PureIcons2D";
import { clamp } from "../utils/animMotion";
import {
  BG_DEEP, BG_EMERALD, BG_STUDY, BG_TENSION, BIG_Y, BLUE, Bn, CircleMark, CloseUpBottomMask,
  DarkNightHill, EpisodeSceneProps, FLOOR_Y, FocusBackdrop, GOLD, GOLD_WARM,
  GREEN, MED_Y, MUTED, OpenDiaryVisual, PAIR_Y, RED, RED_SOFT, SceneFrameShell,
  SoftAura, StoryBubble, SURFACE, SwaddledBabyCradle, getBeatDynamics, useSceneMetrics,
} from "./ScenePrimitives";

export const Part7Scenes: React.FC<EpisodeSceneProps> = ({
  type, durationInFrames, globalStartFrame, totalDurationFrames, beatIndex, episodeNum = 7,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gFrame = globalStartFrame + frame;
  const isHook = beatIndex === 0;
  const instantCut = type === "p7_never_stamp";
  const { t, entryOpacity, entryY, entryX, cameraScale, lightBloom, p1, pop } = useSceneMetrics(
    frame,
    fps,
    durationInFrames,
    isHook,
    instantCut,
    getBeatDynamics(type, beatIndex)
  );

  const renderCanvas = () => {
    switch (type) {
      /* 1. SIGNATURE HOOK (0.00–5.13s): 3-Plane Multi-Layer Storm Parallax + Pulsing Lightning + Warm Cradle Glow + Ground Rain Ripples */
      case "p7_baby_in_storm": {
        const flash1 = interpolate(t, [1.55, 1.85, 2.65, 2.95], [0, 1, 0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const flash2 = interpolate(t, [3.75, 3.92, 4.25, 4.45], [0, 0.85, 0.7, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const flash = Math.max(flash1, flash2);
        const farDrift = interpolate(t, [0, 5.13], [-16, 18], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const cloudDrift = interpolate(t, [0, 5.13], [-40, 46], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const fgDrift = interpolate(t, [0, 5.13], [-68, 76], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const cradleTilt = Math.sin(t * 5.4) * 7.5;
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#080C16" hillColor="#121827" stars={false} />
            <defs>
              <radialGradient id="p7CradleWarmth" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={GOLD} stopOpacity="0.28" />
                <stop offset="55%" stopColor="#F97316" stopOpacity="0.10" />
                <stop offset="100%" stopColor="#080C16" stopOpacity="0" />
              </radialGradient>
            </defs>
            {flash > 0.05 ? <rect width="1080" height="1920" fill="#E0F2FE" opacity={flash * 0.24} /> : null}
            {/* Plane 1 (Far Background): Distant Storm Mountain Ridge Silhouette Moving Slowly */}
            <g transform={`translate(${farDrift} 0)`} opacity={0.55}>
              <path d="M -80 1480 L 140 1230 L 340 1340 L 580 1185 L 820 1320 L 1060 1210 L 1180 1480 Z" fill="#0D1424" />
            </g>
            {/* Plane 2 (Midground): Drifting Multi-Layer Storm Clouds With Soft Under-Cloud Lightning Glow (No Seam Outlines!) */}
            <g transform={`translate(${cloudDrift} 0)`}>
              {flash > 0.15 ? <ellipse cx="520" cy="545" rx="225" ry="78" fill="#BAE6FD" opacity={flash * 0.34} /> : null}
              <g fill="#1E293B" opacity={0.9}>
                <circle cx="295" cy="508" r="92" />
                <circle cx="760" cy="514" r="90" />
              </g>
              <g fill="#334155">
                <circle cx="395" cy="495" r="98" />
                <circle cx="520" cy="448" r="130" />
                <circle cx="655" cy="500" r="94" />
                <rect x="395" y="495" width="260" height="92" />
              </g>
            </g>
            {/* Dynamic Pulsing Lightning Bolt (ONLY Blazing During Flash Peaks) */}
            {flash > 0.12 ? (
              <polygon
                points="520,565 488,655 534,655 500,762 580,636 532,636"
                fill={GOLD}
                opacity={flash}
              />
            ) : null}
            {/* Midground Rain Streaks */}
            {Array.from({ length: 12 }, (_, i) => {
              const rx = 210 + i * 56;
              const ry = 575 + ((t * (480 + (i % 3) * 90) + i * 79) % 520);
              return (
                <line
                  key={i}
                  x1={rx}
                  y1={ry}
                  x2={rx - 20}
                  y2={ry + 48}
                  stroke={flash > 0.3 ? "#BAE6FD" : BLUE}
                  strokeWidth={i % 2 === 0 ? 5.5 : 3.5}
                  strokeLinecap="round"
                  opacity={0.7}
                />
              );
            })}
            {/* Warm Emotional Halo Radiating From Fragile Cradle Against Cold Storm */}
            <ellipse cx="520" cy="1300" rx="280" ry="205" fill="url(#p7CradleWarmth)" />
            {/* Tiny Rain Splash Ripples On Wet Ground Flanking Cradle */}
            {[230, 820].map((sx, idx) => {
              const rp = ((t * 1.8 + idx * 0.5) % 1);
              return <ellipse key={sx} cx={sx} cy={FLOOR_Y - 12} rx={12 + rp * 34} ry={4 + rp * 8} fill="none" stroke={BLUE} strokeWidth="3" opacity={(1 - rp) * 0.45} />;
            })}
            <SwaddledBabyCradle
              x={520}
              y={1310}
              scale={1.38}
              shielded={false}
              rockAngle={cradleTilt}
            />
            {/* Plane 3 (Foreground): Faster Parallax Foreground Rain Streaks For True Cinematic Depth */}
            <g transform={`translate(${fgDrift * 0.35} 0)`} opacity={0.34}>
              {[130, 310, 740, 930].map((fx, i) => {
                const fy = 420 + ((t * 760 + i * 190) % 920);
                return <line key={fx} x1={fx} y1={fy} x2={fx - 34} y2={fy + 96} stroke="#93C5FD" strokeWidth="7" strokeLinecap="round" />;
              })}
            </g>
            <StoryBubble x={520} y={245} w={580} text="ঝড়ের মধ্যে একা?" border={BLUE} t={t} fps={fps} instant />
          </>
        );
      }

      /* 2. INSTANT DRAMATIC PUNCH (5.13–6.50s): Emphatic Arm-Punch + Head-Shake + Feathered Glow */
      case "p7_never_stamp": {
        const shakeX = t < 0.35 ? Math.sin(t * 55) * (1 - t / 0.35) * 10 : 0;
        const headShake = interpolate(t, [0, 0.3, 0.65, 1.0, 1.35], [0, -7, 7, -4, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} floor={false} />
            <g transform={`translate(${shakeX} 0)`}>
              <SoftAura x={520} y={1080} rx={300} ry={340} color={RED} opacity={0.28} />
              <Character2DRig
                x={520}
                y={BIG_Y + 35}
                scale={4.25}
                pose={t < 0.25 ? "hands_hip" : "stop_palm"}
                expression="sad"
                headTilt={headShake}
                rimGold={false}
                frameOffset={35}
              />
              <CloseUpBottomMask bg={BG_TENSION} />
              <CircleMark x={520} y={525} ok={false} at={0.02} t={t} fps={fps} k={1.88} />
              <StoryBubble x={520} y={248} w={520} text="অবশ্যই না!" bg={RED} border={RED_SOFT} tc="#FFF" t={t} fps={fps} instant />
            </g>
          </>
        );
      }

      /* 3. CANT PROTECT SELF (6.50–11.30s — 8s): 3-Stage Minimalist Shield Fracture + Distinct Lullaby Sway + 3-Stage Worried Hero Acting */
      case "p7_cant_protect_self": {
        const enter = 1 - Math.pow(1 - clamp(frame / 10), 3);
        const crackDraw = clamp((t - 1.55) / 0.65);
        const splitP = clamp((t - 2.05) / 2.2);
        const splitX = splitP * 15;
        const splitRot = splitP * 7.5;
        const flicker = splitP > 0.2 ? 0.78 + Math.sin(t * 14) * 0.18 : 1;
        const heroPose = t < 1.55 ? "idle_hero" : t < 3.0 ? "hug_plan" : "think_hand";
        const heroReact = t >= 3.0;
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={BLUE} />
            {/* Minimalist Shield: Enters Crisp & Whole -> Cracks & Drifts Apart Synced To "সুরক্ষা করতে পারে না" */}
            <g transform={`translate(520 ${575 + (1 - enter) * 18}) scale(${0.86 + enter * 0.14})`} opacity={enter}>
              <circle r="118" fill="rgba(56,189,248,0.06)" stroke={BLUE} strokeWidth="4" strokeDasharray="14 10" opacity={0.78 - splitP * 0.25} />
              <g transform={`translate(${-splitX} 0) rotate(${-splitRot})`}>
                <path d="M 0 -72 L -56 -44 V 10 C -56 48 -30 74 0 86 L -5 18 L 4 -18 Z" fill="rgba(56,189,248,0.14)" stroke={BLUE} strokeWidth="5.5" strokeLinejoin="round" />
              </g>
              <g transform={`translate(${splitX} 0) rotate(${splitRot})`} opacity={flicker}>
                <path d="M 0 -72 L 56 -44 V 10 C 56 48 30 74 0 86 L 5 18 L -4 -18 Z" fill={crackDraw > 0.1 ? "rgba(230,59,46,0.14)" : "rgba(56,189,248,0.14)"} stroke={crackDraw > 0.1 ? RED_SOFT : BLUE} strokeWidth="5.5" strokeLinejoin="round" />
              </g>
              {crackDraw > 0.01 ? (
                <path d="M 0 -66 L -8 -18 L 8 18 L -2 76" fill="none" stroke={RED} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDashoffset={1 - crackDraw} />
              ) : null}
            </g>
            {/* Subtle Fragile Dashed Arch Over Cradle (Visual Counterpart To Beat 04's Solid Warm Sanctuary!) */}
            <path
              d="M 520 1425 A 165 180 0 0 1 850 1425"
              fill="none"
              stroke={BLUE}
              strokeWidth="4"
              strokeDasharray="10 14"
              opacity={0.38 + Math.sin(t * 4.5) * 0.14}
            />
            <SwaddledBabyCradle x={685} y={1325} scale={1.22} shielded={false} rockAngle={Math.sin(t * 2.4 + 0.6) * 6.5} />
            <SoftAura x={265} y={1140} rx={210} ry={290} color={BLUE} opacity={0.22} />
            <Character2DRig
              x={265}
              y={PAIR_Y}
              scale={2.95}
              pose={heroPose}
              expression="sad"
              headTilt={heroReact ? 6 : t >= 1.55 ? 4 : 2}
              lookX={3}
              sweat={heroReact}
              rimGold={false}
            />
            <StoryBubble x={520} y={245} w={560} text="নিজে সুরক্ষা অসম্ভব" border={BLUE} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 4. CARE & SAFE SPACE (11.30–14.87s — 12s): True 3-Stage Sanctuary Build (Start Inner Green -> Mid Check + 50% Gold Arch -> End Full Gold Arch + Bright Emerald Halo + Rising Sparkles) */
      case "p7_care_safe_space": {
        const enter = 1 - Math.pow(1 - clamp(frame / 10), 3);
        const outerDomeProg = clamp((t - 1.10) / 1.95); // 0 at Start -> 0.35 at Mid -> 1.0 at End!
        const checkDraw = clamp((t - 1.25) / 1.15); // 0 at Start -> 0.46 at Mid -> 1.0 at End!
        const rippleP = t >= 2.72 ? clamp((t - 2.72) / 1.35) : 0; // 0 at Start/Mid -> 0.53 (bright!) at End!
        const sparkRise = clamp(t / 3.4) * 58;
        const glowPulse = 0.20 + clamp(t / 3.3) * 0.14;
        return (
          <>
            <FocusBackdrop bg={BG_EMERALD} glow={GOLD} />
            <defs>
              <radialGradient id="p7SanctuaryGlow" cx="50%" cy="62%" r="48%">
                <stop offset="0%" stopColor={GOLD} stopOpacity={glowPulse} />
                <stop offset="55%" stopColor={GREEN} stopOpacity="0.11" />
                <stop offset="100%" stopColor={BG_EMERALD} stopOpacity="0" />
              </radialGradient>
              <clipPath id="p7OuterDomeReveal">
                <rect x="-215" y="-250" width={430 * outerDomeProg} height="360" />
              </clipPath>
            </defs>
            <rect width="1080" height="1920" fill="url(#p7SanctuaryGlow)" />
            {/* Minimalist Protective Shield: Empty Green (Start) -> Drawing Checkmark (Mid) -> Full Checkmark + Bright Emerald Confirmation Halo (End) */}
            <g transform={`translate(520 ${575 + (1 - enter) * 16}) scale(${0.86 + enter * 0.14})`} opacity={enter}>
              {rippleP > 0.01 && rippleP < 0.99 ? (
                <circle r={118 + rippleP * 76} fill="none" stroke={GREEN} strokeWidth="6.5" opacity={(1 - rippleP) * 0.95} />
              ) : null}
              <circle r="118" fill={`rgba(16,185,129,${0.08 + checkDraw * 0.06})`} stroke={checkDraw > 0.85 ? GOLD : GREEN} strokeWidth="5.5" />
              <path d="M 0 -58 L 50 -34 V 10 C 50 44 26 68 0 78 C -26 68 -50 44 -50 10 V -34 Z" fill="rgba(16,185,129,0.22)" stroke={GREEN} strokeWidth="6" />
              {checkDraw > 0.01 ? (
                <path d="M -18 8 L -4 22 L 22 -12" fill="none" stroke={GOLD} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDashoffset={1 - checkDraw} />
              ) : null}
            </g>
            {/* Gently Rising Warm Sanctuary Sparkles */}
            <FourPointSparkle x={320} y={905 - sparkRise} r={16 + outerDomeProg * 8} fill={GOLD} />
            <FourPointSparkle x={740} y={935 - sparkRise} r={15 + outerDomeProg * 8} fill="#FEF9C3" />
            {/* Widened Progressive Sanctuary Dome: Inner Emerald (Start) -> Outer Gold Arch Sweeping Left-to-Right (Mid ~40% -> End 100%) */}
            <g transform="translate(520 1330) scale(1.34)">
              <path d="M -166 84 A 166 192 0 0 1 166 84" fill={`rgba(16,185,129,${0.06 + outerDomeProg * 0.04})`} stroke={GREEN} strokeWidth="4.8" strokeLinecap="round" />
              {outerDomeProg > 0.01 ? (
                <g clipPath="url(#p7OuterDomeReveal)">
                  <path
                    d="M -196 84 A 196 226 0 0 1 196 84"
                    fill="rgba(250,204,21,0.06)"
                    stroke={GOLD}
                    strokeWidth="6.5"
                    strokeDasharray="18 12"
                    strokeDashoffset={-t * 44}
                  />
                </g>
              ) : null}
              <line x1="-200" y1="84" x2="200" y2="84" stroke={GOLD} strokeWidth="4" opacity={0.35 + outerDomeProg * 0.35} strokeLinecap="round" />
            </g>
            <SwaddledBabyCradle x={520} y={1330} scale={1.34} shielded={false} rockAngle={Math.sin(t * 2.2 + 0.5) * 4.5} />
            <StoryBubble x={520} y={245} w={560} text="যত্ন ও নিরাপদ আশ্রয়" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 5. TIME TO GROW (14.87–17.53s): Animated Golden Clock Progress Ring + Centered Growing Sprout */
      case "p7_time_to_grow": {
        const arcLen = 2 * Math.PI * 136;
        const clockAngle = p1 * 320;
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <g transform="translate(520 585)">
              <circle r="136" fill="rgba(250,204,21,0.07)" stroke="rgba(250,204,21,0.22)" strokeWidth="10" />
              <circle
                r="136"
                fill="none"
                stroke={GOLD}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={arcLen}
                strokeDashoffset={arcLen * (1 - clamp(p1 * 1.15))}
                transform="rotate(-90)"
              />
              {Array.from({ length: 12 }, (_, i) => (
                <line key={i} x1="0" y1="-114" x2="0" y2="-124" stroke={GOLD} strokeWidth={i % 3 === 0 ? 5 : 2.5} opacity={0.65} transform={`rotate(${i * 30})`} />
              ))}
              <line x1="0" y1="0" x2="0" y2="-92" stroke={GOLD_WARM} strokeWidth="5" strokeLinecap="round" opacity={0.55} transform={`rotate(${clockAngle})`} />
              <g transform={`translate(0 36) scale(${0.75 + p1 * 0.42})`}>
                <path d="M 0 18 V -44 Q -54 -84 -18 -98 Q 10 -62 0 -44 Q 54 -84 18 -98 Q -10 -62 0 -44" fill={GREEN} stroke="#6EE7B7" strokeWidth="3" />
                <ellipse cx="0" cy="22" rx="44" ry="12" fill="#78350F" />
              </g>
            </g>
            <SoftAura x={520} y={1110} rx={230} ry={300} color={GOLD} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="idle_hero" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="বড় হওয়ার সময়" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 6. DREAM SAME STATE (17.53–20.77s): Clean 2-Stage Morph + Sparkle Burst + Clean Natural Pose (No Temple-Fold Arm!) */
      case "p7_dream_same_state": {
        const showCradle = t < 1.32;
        const cradleOut = interpolate(t, [0.98, 1.32], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const sparkFlash = interpolate(t, [1.22, 1.36, 1.56], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const bpScale = t >= 1.38 ? pop(1.38) : 0;
        return (
          <>
            <FocusBackdrop floor={false} />
            <RippleRing x={520} y={585} r={145} progress={(frame % 42) / 42} stroke={GOLD} spread={85} maxOpacity={0.35} />
            {showCradle ? (
              <g transform={`translate(520 595) scale(${0.76 + cradleOut * 0.22})`} opacity={cradleOut}>
                <SwaddledBabyCradle x={0} y={0} scale={0.92} shielded rockAngle={Math.sin(t * 2.5) * 3} />
              </g>
            ) : (
              <g transform={`translate(520 585) scale(${bpScale})`}>
                <circle r="168" fill="rgba(250,204,21,0.08)" stroke={GOLD} strokeWidth="6" strokeDasharray="18 12" />
                <rect x="-126" y="-82" width="252" height="164" rx="22" fill="#0F172A" stroke={BLUE} strokeWidth="6" />
                <rect x="-92" y="-44" width="112" height="12" rx="6" fill={GOLD} opacity={0.88} />
                <rect x="-92" y="-14" width="164" height="10" rx="5" fill={BLUE} opacity={0.7} />
                <rect x="-92" y="14" width="132" height="10" rx="5" fill={MUTED} opacity={0.7} />
                <path d="M 68 48 V 8 Q 42 -12 58 -24 Q 72 -8 68 8 Q 92 -12 78 -24 Q 64 -8 68 8" fill={GREEN} />
              </g>
            )}
            {sparkFlash > 0.02 ? (
              <g opacity={sparkFlash}>
                <FourPointSparkle x={520} y={585} r={76 * sparkFlash} fill={GOLD} />
                <circle cx="520" cy="585" r={120 + (1 - sparkFlash) * 90} fill="none" stroke={GOLD} strokeWidth="6" opacity={sparkFlash} />
              </g>
            ) : null}
            <SoftAura x={520} y={1100} rx={290} ry={330} color={GOLD} opacity={0.24} />
            <Character2DRig
              x={520}
              y={BIG_Y + 20}
              scale={4.3}
              pose={showCradle ? "hug_plan" : "hands_hip"}
              expression="determined"
              rimGold={false}
            />
            <CloseUpBottomMask bg={BG_DEEP} />
            <StoryBubble x={520} y={245} w={560} text="নতুন স্বপ্নও তেমন" t={t} fps={fps} instant />
          </>
        );
      }

      /* 7. STARTING NEW (20.77–23.57s): Rich Open Golden Doorway + Illuminated Stepping Path */
      case "p7_starting_new": {
        const walkBob = Math.abs(Math.sin(t * 7.5)) * -10;
        const heroX = 245 + p1 * 185;
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <defs>
              <linearGradient id="p7DoorGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={GOLD} stopOpacity="0.34" />
                <stop offset="100%" stopColor={GOLD} stopOpacity="0.03" />
              </linearGradient>
            </defs>
            <g transform="translate(760 885)">
              <path d="M -135 595 V -250 A 135 135 0 0 1 135 -250 V 595 Z" fill="url(#p7DoorGlow)" stroke={GOLD} strokeWidth="6" />
              <path d="M -98 595 V -235 A 98 98 0 0 1 98 -235 V 595 Z" fill="rgba(250,204,21,0.12)" stroke="#FEF08A" strokeWidth="3" opacity={0.7} />
              <FourPointSparkle x={0} y={-205} r={30 + Math.sin(gFrame * 0.22) * 7} fill={GOLD} />
              <FourPointSparkle x={-72} y={-90} r={14} fill={GREEN} />
              <FourPointSparkle x={78} y={-120} r={16} fill="#FEF9C3" />
            </g>
            {[0, 1, 2, 3].map((i) => (
              <ellipse key={i} cx={335 + i * 110} cy={FLOOR_Y - 6} rx={36 - i * 3} ry="9" fill={GOLD} opacity={0.28 + i * 0.14} />
            ))}
            <SoftAura x={heroX} y={1140} rx={210} ry={290} color={GOLD} opacity={0.22} />
            <Character2DRig x={heroX} y={PAIR_Y + walkBob} scale={2.95} pose="walk_forward" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="নতুন শুরুর সময়" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 8. EARLY STAGE SEED (23.57–27.67s): Natural Pose (No Throat-Bar Arm!) + 10% Fragile Blueprint Card */
      case "p7_early_stage_seed":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GOLD} />
            <g transform={`translate(700 845) scale(${pop(0.08)})`}>
              <rect x="-185" y="-235" width="370" height="470" rx="26" fill={SURFACE} stroke={GOLD} strokeWidth="6" strokeDasharray="16 10" />
              <Bn x={0} y={-125} s={44} c={GOLD}>প্রাথমিক ধাপ</Bn>
              <rect x="-120" y="-42" width="240" height="20" rx="10" fill="#475569" />
              <rect x="-120" y="6" width="175" height="20" rx="10" fill="#475569" />
              <rect x="-120" y="72" width="240" height="18" rx="9" fill="#0F172A" stroke={GREEN} strokeWidth="2.5" />
              <rect x="-118" y="74" width={24 + p1 * 24} height="14" rx="7" fill={GREEN} />
              <Bn x={0} y={160} s={48} c={GREEN}>১০%</Bn>
            </g>
            <SoftAura x={260} y={1140} rx={210} ry={290} color={GOLD} opacity={0.22} />
            <Character2DRig x={260} y={PAIR_Y} scale={2.95} pose="hands_hip" expression="determined" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="শুরুটা থাকে দুর্বল" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 9. DONT KNOW HOW TO START (27.67–30.77s): Bobbing Question Marks Inside Hazy Fog Arcs */
      case "p7_dont_know_start":
        return (
          <>
            <FocusBackdrop glow={BLUE} />
            <g opacity={0.18}>
              <ellipse cx="520" cy="560" rx="340" ry="120" fill="none" stroke={BLUE} strokeWidth="4" strokeDasharray="18 14" />
            </g>
            <g transform={`translate(305 ${605 + Math.sin(t * 3.5) * 10})`} opacity={pop(0.1)}>
              <circle r="54" fill={SURFACE} stroke={BLUE} strokeWidth="5" />
              <Bn x={0} y={26} s={76} c={BLUE}>?</Bn>
            </g>
            <g transform={`translate(520 ${515 + Math.cos(t * 3.2) * 10})`} opacity={pop(0.28)}>
              <circle r="66" fill={SURFACE} stroke={GOLD} strokeWidth="6" />
              <Bn x={0} y={32} s={92} c={GOLD}>?</Bn>
            </g>
            <g transform={`translate(735 ${605 + Math.sin(t * 3.5 + 1.5) * 10})`} opacity={pop(0.46)}>
              <circle r="54" fill={SURFACE} stroke={BLUE} strokeWidth="5" />
              <Bn x={0} y={26} s={76} c={BLUE}>?</Bn>
            </g>
            <SoftAura x={520} y={1120} rx={230} ry={300} color={BLUE} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.3} pose="shrug" expression="sad" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="শুরুটা অজানা" border={BLUE} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 10. UNKNOWN OBSTACLES (30.77–34.70s — 32s): True 3-Stage Progression (Start ? + Idle -> Mid ! Snaps In + Think Hand -> End Full Shrug + Sweat + Warning Glow) */
      case "p7_unknown_obstacles": {
        const postEnter = 1 - Math.pow(1 - clamp(frame / 10), 3);
        const rightSlide = (1 - postEnter) * 28;
        const leftArrowS = t >= 1.25 ? pop(1.25) : 0;
        const midAlert = t >= 1.25;
        const endOverwhelm = t >= 2.75;
        const sway = Math.sin(t * 2.1 + 0.4) * 2.5;
        const heroPose = endOverwhelm ? "shrug" : midAlert ? "hug_plan" : "idle_hero";
        const heroTilt = endOverwhelm ? -5 : midAlert ? -3 : 4;
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            {/* Crisp 3-Stage Signpost: Right Cyan ? (Start) -> Left Coral ! Snaps In (Mid) -> Red Warning Accent Pulse (End) */}
            <g transform={`translate(520 ${585 + (1 - postEnter) * 20}) rotate(${sway})`} opacity={postEnter}>
              <rect x="-11" y="-128" width="22" height="252" rx="8" fill="#78350F" stroke={GOLD_WARM} strokeWidth="3.5" />
              {/* Right Diverging Arrow — Unknown Path (?) Crisp Right From Start */}
              <g transform={`translate(${rightSlide} 0)`}>
                <path d="M -8 -4 H 164 L 210 34 L 164 72 H -8 Z" fill={SURFACE} stroke={BLUE} strokeWidth="6" strokeLinejoin="round" />
                <Bn x={94} y={53} s={56} c={BLUE} w={800}>?</Bn>
              </g>
              {/* Left Diverging Arrow — Obstacle (!) Snaps In For Midpoint -> Glows Red At End */}
              {leftArrowS > 0.01 ? (
                <g transform={`scale(${leftArrowS})`}>
                  {endOverwhelm ? (
                    <path d="M 10 -110 H -168 L -218 -66 L -168 -22 H 10 Z" fill="rgba(230,59,46,0.16)" stroke={RED} strokeWidth="3.5" opacity={0.7} />
                  ) : null}
                  <path d="M 8 -104 H -164 L -210 -66 L -164 -28 H 8 Z" fill={SURFACE} stroke={RED} strokeWidth="6" strokeLinejoin="round" />
                  <Bn x={-94} y={-47} s={56} c={RED_SOFT} w={800}>!</Bn>
                </g>
              ) : null}
            </g>
            {/* 3-Stage Concerned Hero: Looking Right At ? (Start) -> Pondering ! With Think Hand (Mid) -> Exasperated Shrug + Sweat (End) */}
            <SoftAura x={520} y={1130} rx={230} ry={300} color={endOverwhelm ? RED : midAlert ? GOLD_WARM : GOLD} opacity={endOverwhelm ? 0.28 : 0.22} />
            <Character2DRig
              x={520}
              y={MED_Y}
              scale={3.25}
              pose={heroPose}
              expression="sad"
              headTilt={heroTilt}
              lookX={midAlert ? -3 : 3}
              sweat={endOverwhelm}
              rimGold={false}
            />
            <StoryBubble x={520} y={245} w={540} text="অজানা পথ ও বাধা" at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 11. TELLING EVERYONE EARLY (34.70–39.57s — 35s & 37s): True 3-Act Arc (Gold Cheer -> Red Shrug ?! -> Grounded Defensive Hug ?!? With Zero Bun Clipping!) */
      case "p7_telling_everyone_early": {
        const enter = 1 - Math.pow(1 - clamp(frame / 10), 3);
        const crowdReact = t >= 1.55;
        const escalated = t >= 3.05;
        const waveColor = crowdReact ? RED : GOLD;
        const badgeFloat = Math.sin(t * 3.8) * 5;
        const badgeShake = t >= 1.55 && t < 1.95 ? Math.sin((t - 1.55) * 45) * (1 - (t - 1.55) / 0.4) * 5 : 0;
        const badgeScale = crowdReact ? pop(1.55) * (escalated ? 1.07 : 1) : 0;
        const heroPose = escalated ? "hug_plan" : crowdReact ? "shrug" : "cheer";
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={crowdReact ? RED : GOLD_WARM} />
            {/* Brisk Full-Size Minimalist Broadcast Emblem With Non-Aliased Expanding Ripples */}
            <g transform={`translate(520 ${565 + (1 - enter) * 16}) scale(${0.86 + enter * 0.14})`} opacity={enter}>
              {[0, 1, 2].map((w) => {
                const p = ((t * 0.56 + w * 0.33) % 1);
                return (
                  <circle
                    key={w}
                    r={76 + p * (escalated ? 180 : 152)}
                    fill="none"
                    stroke={waveColor}
                    strokeWidth={escalated ? 5.8 : 5}
                    opacity={(1 - p) * (escalated ? 0.72 : 0.6)}
                  />
                );
              })}
              <circle r="76" fill={SURFACE} stroke={waveColor} strokeWidth="5.5" />
              <circle cx="0" cy="8" r="14" fill={GOLD} />
              <path d="M -28 -8 A 34 34 0 0 1 28 -8" fill="none" stroke={crowdReact ? RED_SOFT : GOLD} strokeWidth="6" strokeLinecap="round" />
              <path d="M -46 -22 A 56 56 0 0 1 46 -22" fill="none" stroke={crowdReact ? RED : GOLD_WARM} strokeWidth="5.5" strokeLinecap="round" opacity={0.85} />
            </g>
            <SoftAura x={270} y={1140} rx={210} ry={290} color={waveColor} opacity={escalated ? 0.28 : 0.22} />
            <Character2DRig
              x={270}
              y={PAIR_Y}
              scale={2.95}
              pose={heroPose}
              expression={crowdReact ? "sad" : "happy"}
              headTilt={escalated ? 6 : crowdReact ? Math.sin(t * 4.5) * 3.5 : Math.sin(t * 3) * 2}
              sweat={escalated}
              rimGold={false}
            />
            <Character2DRig x={775} y={PAIR_Y} scale={2.95} pose="hands_hip" silhouetteOnly rimGold={false} hair="bun" />
            {/* Escalating Reaction Badge Rendered ABOVE Character Layer & Spaced Cleanly Above Hair Bun (y=752) */}
            {crowdReact ? (
              <g transform={`translate(${775 + badgeShake} ${752 + badgeFloat}) scale(${badgeScale})`}>
                <rect x="-92" y="-42" width="184" height="84" rx="26" fill={SURFACE} stroke={RED} strokeWidth={escalated ? 6 : 5} />
                <Bn x={0} y={16} s={escalated ? 44 : 42} c={RED_SOFT} w={800}>{escalated ? "?  !  ?" : "?  !"}</Bn>
              </g>
            ) : null}
            <StoryBubble x={520} y={245} w={560} text="শুরুতেই ঘোষণা!" border={RED} tc={RED_SOFT} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 12. THREE NOISE ATTACKS (39.57–44.83s): Escalating Hero Stress Posture + Exact VO-Synced Large Pills */
      case "p7_three_noise_attacks": {
        const clutterOp = interpolate(p1, [0, 1], [0.24, 0.72], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const stagePose = t < 1.85 ? "idle_hero" : t < 3.3 ? "shrug" : "sad_slump";
        const headShake = t >= 1.85 ? Math.sin(t * 8) * 4 : Math.sin(t * 3) * 1.5;
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} />
            <g opacity={clutterOp}>
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const side = i % 2 === 0 ? -1 : 1;
                const y = 780 + Math.floor(i / 2) * 140;
                const push = p1 * 72;
                return (
                  <path
                    key={i}
                    d={`M ${520 + side * (450 - push)} ${y} L ${520 + side * (365 - push)} ${y - 20} L ${520 + side * (325 - push)} ${y + 12}`}
                    fill="none"
                    stroke={i % 3 === 0 ? GOLD_WARM : RED}
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                );
              })}
            </g>
            {/* Large, Crisp Mobile-Readable Pills Synced To Exact VO (0.00s, 1.95s, 3.35s) */}
            <StoryBubble x={520} y={255} w={500} h={108} fontSize={44} text="অপ্রয়োজনীয় প্রশ্ন" border={RED} tc={RED_SOFT} t={t} fps={fps} tail={false} instant />
            <StoryBubble x={520} y={395} w={500} h={108} fontSize={44} text="নেতিবাচক মন্তব্য" border={RED} tc={RED_SOFT} at={1.95} t={t} fps={fps} tail={false} />
            <StoryBubble x={520} y={535} w={500} h={108} fontSize={44} text="মানুষের প্রত্যাশা" border={GOLD_WARM} tc={GOLD} at={3.35} t={t} fps={fps} tail={false} />
            <SoftAura x={520} y={1120} rx={240} ry={300} color={RED} opacity={0.26} />
            <Character2DRig x={520} y={MED_Y} scale={3.2} pose={stagePose} expression="sad" headTilt={headShake} sweat={t >= 1.5} rimGold={false} />
          </>
        );
      }

      /* 13. CONFUSED LOST (44.83–46.70s): Close-Up Worried Hero With Feathered Glow */
      case "p7_confused_lost":
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={RED} floor={false} />
            <RippleRing x={520} y={880} r={210} progress={(frame % 26) / 26} stroke={RED} spread={150} maxOpacity={0.45} />
            <SoftAura x={520} y={1100} rx={300} ry={340} color={RED} opacity={0.28} />
            <Character2DRig x={520} y={BIG_Y} scale={4.35} pose="think_hand" expression="sad" headTilt={Math.sin(t * 8) * 3} sweat rimGold={false} />
            <CloseUpBottomMask bg={BG_TENSION} />
            <StoryBubble x={520} y={250} w={540} text="বিভ্রান্তির ফাঁদ!" bg={RED} border={RED_SOFT} tc="#FFF" t={t} fps={fps} instant />
          </>
        );

      /* 14. INSTEAD OF BUILDING (46.70–49.63s): Dimmed Unfinished Dream Blueprint on Left + Hero Distracted Turning Right (Breaks Beat 09 Repeat!) */
      case "p7_instead_of_building":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={RED} />
            {/* Left Side: Unfinished Glowing Dream Blueprint Paused/Crossed Out */}
            <g transform="translate(320 795)">
              <rect x="-185" y="-175" width="370" height="350" rx="28" fill={SURFACE} stroke={MUTED} strokeWidth="5" strokeDasharray="14 10" opacity={0.78} />
              <rect x="-130" y="-105" width="160" height="18" rx="9" fill={GOLD} opacity={0.45} />
              <rect x="-130" y="-65" width="235" height="16" rx="8" fill="#475569" />
              <rect x="-130" y="-30" width="190" height="16" rx="8" fill="#475569" />
              {/* Half-built blocks inside blueprint */}
              <rect x="-110" y="52" width="90" height="44" rx="8" fill="#334155" stroke={MUTED} strokeWidth="3" />
              <rect x="-6" y="52" width="90" height="44" rx="8" fill="#334155" stroke={MUTED} strokeWidth="3" />
              <CircleMark x={0} y={0} ok={false} at={0.35} t={t} fps={fps} k={1.32} />
            </g>
            {/* Right Side: Hero Walking Distractedly Away Toward Beat 15's Conversation */}
            <SoftAura x={755} y={1140} rx={210} ry={290} color={RED} opacity={0.2} />
            <Character2DRig x={720 + p1 * 55} y={PAIR_Y} scale={2.95} pose="walk_forward" expression="sad" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="কাজের বদলে..." at={0.04} t={t} fps={fps} />
          </>
        );

      /* 15. BUSY EXPLAINING (49.63–53.27s — 53s): True Draining Hourglass + Raised Top-Layer ? -> ? ? -> ? ? ? + Grounded 3-Stage Acting */
      case "p7_busy_explaining": {
        const enter = 1 - Math.pow(1 - clamp(frame / 10), 3);
        const drain = clamp(t / Math.max(2.5, durationInFrames / fps - 0.25));
        const topRem = 1 - drain * 0.84; // 1.0 (full top at Start) -> 0.16 (almost empty at End!)
        const topY = -6 - 68 * topRem;
        const topW = 46 * topRem;
        const botH = 8 + drain * 66; // 8px (tiny Start pile) -> 74px (full End pile!)
        const botW = 14 + drain * 34;
        const stage = t < 1.25 ? 1 : t < 2.40 ? 2 : 3;
        const qText = stage === 1 ? "?" : stage === 2 ? "?  ?" : "?  ?  ?";
        const heroPose = stage === 1 ? "hands_hip" : stage === 2 ? "shrug" : "think_hand";
        return (
          <>
            <FocusBackdrop bg={BG_TENSION} glow={GOLD_WARM} />
            {/* Crisp Full-Size Hourglass Visibly Draining From Start To End */}
            <g transform={`translate(520 ${570 + (1 - enter) * 16}) scale(${0.88 + enter * 0.12})`} opacity={enter}>
              <rect x="-70" y="-94" width="140" height="15" rx="7" fill={GOLD_WARM} />
              <rect x="-70" y="79" width="140" height="15" rx="7" fill={GOLD_WARM} />
              <path d="M -56 -79 H 56 L 10 0 L 56 79 H -56 L -10 0 Z" fill="rgba(15,23,42,0.88)" stroke={RED_SOFT} strokeWidth="5.5" strokeLinejoin="round" />
              {/* Top Bulb Red Sand Visibly Shrinking */}
              <polygon points={`${-topW},${topY} ${topW},${topY} 0,-6`} fill={RED} />
              {/* Continuous Animated Falling Sand Stream */}
              <line x1="0" y1="-2" x2="0" y2="74" stroke={GOLD} strokeWidth="4.5" strokeDasharray="8 6" strokeDashoffset={-t * 70} opacity={0.9} />
              {/* Bottom Bulb Red Sand Visibly Piling Up */}
              <polygon points={`${-botW},76 ${botW},76 0,${76 - botH}`} fill={RED} opacity={0.94} />
            </g>
            <SoftAura x={270} y={1145} rx={210} ry={290} color={GOLD_WARM} opacity={0.22} />
            <Character2DRig
              x={270}
              y={PAIR_Y}
              scale={2.95}
              pose={heroPose}
              expression="sad"
              headTilt={stage === 1 ? -3 : stage === 2 ? 4 : 6}
              lookX={3}
              sweat={stage >= 2}
              rimGold={false}
            />
            <Character2DRig x={785} y={PAIR_Y} scale={2.95} pose="hands_hip" silhouetteOnly rimGold={false} hair="bun" />
            {/* Progressive Floating Doubt Badge Rendered ABOVE Character Layer & Spaced Cleanly Above Hair Bun (y=752) */}
            <g transform={`translate(785 ${752 + Math.sin(t * 3.5) * 4}) scale(${(0.88 + enter * 0.12) * (stage === 3 ? 1.06 : 1)})`} opacity={enter}>
              <rect x="-90" y="-42" width="180" height="84" rx="26" fill={SURFACE} stroke={RED_SOFT} strokeWidth={stage === 3 ? 6 : 5} />
              <Bn x={0} y={16} s={44} c={RED_SOFT} w={800}>{qText}</Bn>
            </g>
            <StoryBubble x={520} y={245} w={560} text="ব্যাখ্যায় সময় নষ্ট" border={RED} tc={RED_SOFT} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 16. KEEP QUIET AT START (53.27–56.60s — 53.3s POLISH): Glowing Golden Vault Shield Seal + Padlock + Close-Up Hero */
      case "p7_keep_quiet_start":
        return (
          <>
            <FocusBackdrop floor={false} />
            <g transform="translate(520 595)">
              <circle r="168" fill="rgba(250,204,21,0.06)" stroke={GOLD} strokeWidth="4.5" strokeDasharray="18 14" opacity={0.72} />
              <circle r="126" fill={SURFACE} stroke={GOLD} strokeWidth="6" />
              <PadlockIcon x={0} y={8} size={128} open={0} color={GOLD} frame={gFrame} />
            </g>
            <SoftAura x={520} y={1110} rx={290} ry={330} color={GOLD} opacity={0.26} />
            <Character2DRig x={520} y={BIG_Y + 25} scale={4.3} pose="hug_plan" expression="determined" rimGold={false} />
            <CloseUpBottomMask bg={BG_DEEP} />
            <StoryBubble x={520} y={245} w={560} text="শুরুতেই প্রকাশ নয়" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 17. PREPARE & BUILD SKILLS (56.60–60.80s — 58s): Brisk Full-Size Rotating Gears + 50%->100% Synced Meter + Single Emerald Celebration Pulse */
      case "p7_prepare_and_skill": {
        const enter = 1 - Math.pow(1 - clamp(frame / 10), 3);
        const skillReady = t >= 2.25;
        const skillFill = interpolate(t, [0, 1.8, 2.55], [0.22, 0.56, 1.0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const pulseP = skillReady ? clamp((t - 2.25) / 1.1) : 0;
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GREEN} />
            {/* Brisk Full-Size Minimalist Gears + Clean Thicker Meter + Single Emerald Ripple On 100% */}
            <g transform={`translate(520 ${565 + (1 - enter) * 16}) scale(${0.86 + enter * 0.14})`} opacity={enter}>
              {pulseP > 0.01 && pulseP < 0.99 ? (
                <circle r={138 + pulseP * 95} fill="none" stroke={GREEN} strokeWidth="5.5" opacity={(1 - pulseP) * 0.62} />
              ) : null}
              <circle r="138" fill="rgba(16,185,129,0.07)" stroke={skillReady ? GREEN : GOLD} strokeWidth="5.5" opacity={0.9} />
              <IconGears x={0} y={-26} scale={1.12} angle={frame * 5.2} />
              <rect x="-98" y="66" width="196" height="22" rx="11" fill="#0F172A" stroke={skillReady ? GREEN : GOLD} strokeWidth="2.8" />
              <rect x="-95" y="69" width={190 * skillFill} height="16" rx="8" fill={skillReady ? GREEN : GOLD} />
              {skillReady ? (
                <>
                  <FourPointSparkle x={-164} y={-92} r={19 + Math.sin(t * 5) * 3} fill={GOLD} />
                  <FourPointSparkle x={164} y={-92} r={19 + Math.sin(t * 5) * 3} fill={GREEN} />
                </>
              ) : null}
            </g>
            <SoftAura x={520} y={1125} rx={230} ry={300} color={GREEN} opacity={0.22} />
            <Character2DRig
              x={520}
              y={MED_Y}
              scale={3.25}
              pose={skillReady ? "raise_hand" : t >= 1.15 ? "hands_hip" : "idle_hero"}
              expression="happy"
              rimGold={false}
            />
            <StoryBubble x={520} y={245} w={560} text="প্রস্তুতি ও দক্ষতা" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 18. SMALL STEPS & FIX MISTAKES (60.80–65.47s): Ascending Step-Bars + Live Red X Mistake -> Green Check Fix! */
      case "p7_small_steps_fix": {
        const fixed = t >= 3.25;
        const fixBurst = interpolate(t, [3.2, 3.38, 3.68], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GREEN} />
            {/* Ascending Step Bars Underneath Milestone Nodes (Distinct From Beat 26!) */}
            <g transform="translate(520 695)">
              {[0, 1, 2, 3].map((i) => {
                const isMistakeSlot = i === 2;
                const active = t >= 0.2 + i * 0.68;
                const isError = isMistakeSlot && active && !fixed;
                const barH = 72 + i * 48;
                const cx = -240 + i * 160;
                const topY = 45 - barH;
                const fill = isError ? RED : active ? GREEN : "#1E293B";
                return (
                  <g key={i}>
                    <rect x={cx - 46} y={topY} width="92" height={barH} rx="16" fill={SURFACE} stroke={isError ? RED : active ? GREEN : "#334155"} strokeWidth="4" />
                    <circle cx={cx} cy={topY - 48} r="40" fill={fill} stroke={isError ? RED_SOFT : GOLD} strokeWidth="5" />
                    {isError ? (
                      <path d={`M ${cx - 13} ${topY - 61} L ${cx + 13} ${topY - 35} M ${cx + 13} ${topY - 61} L ${cx - 13} ${topY - 35}`} stroke="#FFF" strokeWidth="8" strokeLinecap="round" />
                    ) : active ? (
                      <path d={`M ${cx - 14} ${topY - 46} L ${cx - 3} ${topY - 35} L ${cx + 15} ${topY - 58}`} stroke="#FFF" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    ) : null}
                  </g>
                );
              })}
              {fixBurst > 0.02 ? <FourPointSparkle x={80} y={-172} r={54 * fixBurst} fill={GOLD} /> : null}
            </g>
            <SoftAura x={520} y={1130} rx={230} ry={290} color={GREEN} opacity={0.22} />
            <Character2DRig x={520} y={MED_Y} scale={3.25} pose={fixed ? "victory_peak" : "walk_forward"} expression={fixed ? "happy" : "determined"} rimGold={false} />
            <StoryBubble x={520} y={245} w={580} text="ছোট পদক্ষেপ ও সংশোধন" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 19. SOLID FOUNDATION (65.47–69.97s): Interlocking Foundation Blocks Dropping & Locking + Hero Celebrating On Final Lock */
      case "p7_solid_foundation": {
        const tiers = [
          { y: FLOOR_Y - 56, w: 360, at: 0.12, fill: "#1E293B", stroke: GOLD },
          { y: FLOOR_Y - 122, w: 300, at: 0.9, fill: "#1E293B", stroke: GOLD },
          { y: FLOOR_Y - 188, w: 240, at: 1.7, fill: "#0F172A", stroke: GREEN },
        ];
        const crowned = t >= 2.3;
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <g transform="translate(730 0)">
              {tiers.map((tr, i) => {
                const s = t >= tr.at ? pop(tr.at) : 0;
                const dropY = (1 - s) * -35;
                return (
                  <g key={i} transform={`translate(0 ${tr.y + dropY}) scale(${s})`}>
                    <rect x={-tr.w / 2} y="-30" width={tr.w} height="60" rx="12" fill={tr.fill} stroke={tr.stroke} strokeWidth="5" />
                    <line x1={-tr.w / 2 + 28} y1="-24" x2={tr.w / 2 - 28} y2="-24" stroke="#FFFFFF" strokeWidth="2.5" opacity={0.18} strokeLinecap="round" />
                    <line x1={-tr.w / 6} y1="-28" x2={-tr.w / 6} y2="28" stroke={tr.stroke} strokeWidth="3" opacity={0.45} />
                    <line x1={tr.w / 6} y1="-28" x2={tr.w / 6} y2="28" stroke={tr.stroke} strokeWidth="3" opacity={0.45} />
                  </g>
                );
              })}
              {crowned ? (
                <g transform={`translate(0 ${FLOOR_Y - 305}) scale(${pop(2.3)})`}>
                  <rect x="-86" y="-58" width="172" height="116" rx="18" fill={SURFACE} stroke={GOLD} strokeWidth="5" />
                  <FourPointSparkle x={0} y={-4} r={28 + Math.sin(gFrame * 0.25) * 4} fill={GOLD} />
                </g>
              ) : null}
            </g>
            <SoftAura x={250} y={1140} rx={210} ry={290} color={GOLD} opacity={0.22} />
            <Character2DRig x={250} y={PAIR_Y} scale={2.95} pose={crowned ? "hug_plan" : "hands_hip"} expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="শক্ত ভিত্তি গড়ো" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 20. SHARE AT RIGHT TIME (69.97–76.53s): Unified Soft Ambient Glow + Animated Connection Pulses Into Shared Plan */
      case "p7_share_at_right_time": {
        const pulseU = (frame % 36) / 36;
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GREEN} />
            <SoftAura x={525} y={1020} rx={420} ry={340} color={GREEN} opacity={0.2} />
            <g transform={`translate(525 695) scale(${pop(0.12)})`}>
              <rect x="-155" y="-105" width="310" height="210" rx="26" fill={SURFACE} stroke={t >= 1.85 ? GREEN : GOLD} strokeWidth="6" />
              <rect x="-105" y="-55" width="140" height="16" rx="8" fill={GOLD} />
              <rect x="-105" y="-20" width="210" height="14" rx="7" fill="#64748B" />
              <rect x="-105" y="12" width="175" height="14" rx="7" fill="#64748B" />
              {t >= 1.85 ? <CircleMark x={85} y={42} ok at={1.85} t={t} fps={fps} k={0.58} /> : null}
            </g>
            <path d="M 270 980 Q 375 840 420 795" fill="none" stroke={GOLD} strokeWidth="5" strokeDasharray="12 10" opacity={0.58} />
            <path d="M 785 980 Q 680 840 630 795" fill="none" stroke={GREEN} strokeWidth="5" strokeDasharray="12 10" opacity={0.58} />
            {/* Glowing Connection Pulses Traveling Up Into Shared Blueprint */}
            <circle cx={270 + pulseU * 150} cy={980 - pulseU * 185} r="9" fill={GOLD} opacity={1 - pulseU * 0.4} />
            <circle cx={785 - pulseU * 155} cy={980 - pulseU * 185} r="9" fill={GREEN} opacity={1 - pulseU * 0.4} />
            <Character2DRig x={245} y={PAIR_Y} scale={2.95} pose="idle_hero" expression="happy" rimGold={false} />
            <Character2DRig x={805} y={PAIR_Y} scale={2.95} pose="hands_hip" jacketColor="#0F766E" shirtColor="#FDE68A" hair="bun" expression="happy" rimGold={false} frameOffset={15} />
            {t < 1.85 ? (
              <StoryBubble x={520} y={245} w={540} text="সঠিক সময় এলে..." at={0.04} t={t} fps={fps} />
            ) : (
              <StoryBubble x={520} y={245} w={580} text="সঠিক মানুষের সাথে" border={GREEN} at={1.85} t={t} fps={fps} />
            )}
          </>
        );
      }

      /* 21. PROTECT NOT ALONE (76.53–82.10s): Character-Free Graphic Trust-Network Spotlight in Stage 2 (High Variety Break!) */
      case "p7_protect_not_alone": {
        const s2 = t >= 1.95;
        return (
          <>
            <FocusBackdrop bg={s2 ? BG_EMERALD : BG_DEEP} glow={s2 ? GREEN : GOLD} floor={false} />
            {!s2 ? (
              <>
                <RippleRing x={520} y={900} r={210} progress={(frame % 26) / 26} stroke={GOLD} spread={160} maxOpacity={0.45} />
                <SoftAura x={520} y={1100} rx={290} ry={330} color={GOLD} opacity={0.26} />
                <Character2DRig x={520} y={BIG_Y + 20} scale={4.25} pose="raise_hand" expression="determined" rimGold={false} />
                <CloseUpBottomMask bg={BG_DEEP} />
                <StoryBubble x={520} y={250} w={480} text="মনে রেখো!" bg={GOLD} border={GOLD} tc={BG_DEEP} t={t} fps={fps} instant />
              </>
            ) : (
              <>
                {/* Full-Stage Character-Free Protected Dream Core & Supportive Ally Ring (Editorial Cutaway!) */}
                <SoftAura x={520} y={910} rx={360} ry={360} color={GREEN} opacity={0.24} />
                <RippleRing x={520} y={910} r={220} progress={(frame % 44) / 44} stroke={GOLD} spread={110} maxOpacity={0.42} />
                <g transform={`translate(520 910) scale(${pop(2.0)})`}>
                  <circle r="245" fill="rgba(16,185,129,0.06)" stroke={GREEN} strokeWidth="5" strokeDasharray="18 14" />
                  {/* Connecting Trust Spokes */}
                  {[0, 120, 240].map((deg) => {
                    const rad = ((deg - 90) * Math.PI) / 180;
                    const nx = Math.cos(rad) * 245;
                    const ny = Math.sin(rad) * 245;
                    return (
                      <g key={deg}>
                        <line x1="0" y1="0" x2={nx} y2={ny} stroke={GOLD} strokeWidth="6" strokeDasharray="12 10" opacity={0.72} />
                        <circle cx={nx} cy={ny} r="62" fill={SURFACE} stroke={GREEN} strokeWidth="6" />
                        <circle cx={nx} cy={ny - 12} r="17" fill={GOLD} />
                        <path d={`M ${nx - 30} ${ny + 28} A 34 26 0 0 1 ${nx + 30} ${ny + 28}`} fill={GREEN} />
                      </g>
                    );
                  })}
                  {/* Glowing Protected Dream Core at Center */}
                  <circle r="102" fill={SURFACE} stroke={GOLD} strokeWidth="8" />
                  <path d="M 0 -48 L 42 -28 V 10 C 42 38 22 58 0 68 C -22 58 -42 38 -42 10 V -28 Z" fill="rgba(250,204,21,0.18)" stroke={GOLD} strokeWidth="5" />
                  <path d="M -16 10 L -4 24 L 20 -10" fill="none" stroke={GREEN} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <StoryBubble x={520} y={245} w={580} text="সুরক্ষা ≠ একা হওয়া" border={GREEN} at={2.0} t={t} fps={fps} />
              </>
            )}
          </>
        );
      }

      /* 22. ASK MENTOR HELP (82.10–86.50s — 1:24): Clean 3-Phase Right->Left Mentor Guidance Arc + Mid-Flight Golden Orb + Radiant End Ignition */
      case "p7_ask_mentor_help": {
        const enter = 1 - Math.pow(1 - clamp(frame / 10), 3);
        // Symmetric chest-height endpoints (658,1085) -> apex (535,920) -> (412,1085), generous dark margin off faces, glasses & raised elbow!
        const arcDraw = clamp((t - 0.05) / 1.95);
        const orbU = clamp((t - 1.15) / 1.90);
        // Quadratic Bezier point along M 658 1085 Q 535 755 412 1085 (apex at u=0.5 -> x=535, y=920!)
        const inv = 1 - orbU;
        const orbX = inv * inv * 658 + 2 * inv * orbU * 535 + orbU * orbU * 412;
        const orbY = inv * inv * 1085 + 2 * inv * orbU * 755 + orbU * orbU * 1085;
        const bulbWarm = clamp((t - 1.80) / 1.10);
        const bulbLit = clamp((t - 2.95) / 0.55);
        const heroInspired = t >= 2.95;
        const breathe = bulbLit > 0.5 ? 1 + Math.sin(t * 3.6) * 0.035 : 1;
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GOLD} />
            <SoftAura x={535} y={1080} rx={420} ry={320} color={GOLD} opacity={0.16 + bulbWarm * 0.05 + bulbLit * 0.09} />
            {/* Minimalist Lightbulb: Crisp Unlit Outline (Start) -> Warm Amber Anticipation (Mid) -> Full Radiant Gold Ignition (End) */}
            <g transform={`translate(535 ${585 + (1 - enter) * 16}) scale(${(0.88 + enter * 0.12) * breathe})`} opacity={enter}>
              <circle
                r="124"
                fill={bulbLit > 0.1 ? `rgba(250,204,21,${0.16 * bulbLit})` : `rgba(250,204,21,${0.05 * bulbWarm})`}
                stroke={bulbLit > 0.3 ? GOLD : bulbWarm > 0.2 ? GOLD_WARM : "#64748B"}
                strokeWidth="5"
              />
              {/* Subtle Golden Glow Rays Radiating Once Lit At End */}
              {bulbLit > 0.15 ? (
                <g opacity={bulbLit * 0.82}>
                  {[-55, 0, 55].map((deg) => (
                    <line key={deg} x1="0" y1="-78" x2="0" y2="-104" stroke={GOLD} strokeWidth="6" strokeLinecap="round" transform={`rotate(${deg})`} />
                  ))}
                </g>
              ) : null}
              <path
                d="M -44 -14 A 46 46 0 1 1 44 -14 C 44 12 24 24 22 42 H -22 C -24 24 -44 12 -44 -14 Z"
                fill={bulbLit > 0.35 ? GOLD : bulbWarm > 0.25 ? "#422006" : "#1E293B"}
                stroke={bulbLit > 0.35 ? "#FEF08A" : bulbWarm > 0.25 ? GOLD_WARM : "#94A3B8"}
                strokeWidth="4.8"
              />
              <rect x="-18" y="45" width="36" height="12" rx="4" fill="#94A3B8" />
              <rect x="-13" y="60" width="26" height="9" rx="4" fill="#64748B" />
              {bulbLit > 0.4 ? (
                <>
                  <FourPointSparkle x={-148} y={-84} r={19 + Math.sin(t * 5) * 3} fill="#FEF9C3" />
                  <FourPointSparkle x={148} y={-84} r={19 + Math.sin(t * 5) * 3} fill={GOLD} />
                </>
              ) : null}
            </g>
            {/* Clean Right-to-Left Mentor Guidance Arc (Clear Of Faces & Raised Elbow) + Luminous Mid-Flight Golden Light Orb */}
            <path
              d="M 658 1085 Q 535 755 412 1085"
              fill="none"
              stroke={GOLD}
              strokeWidth="6"
              strokeDasharray="16 10"
              opacity={0.78 * clamp(arcDraw * 1.4)}
              pathLength={1}
              strokeDashoffset={1 - arcDraw}
            />
            {orbU > 0.02 && orbU < 0.98 ? (
              <g>
                <circle cx={orbX} cy={orbY} r="32" fill={GOLD} opacity={0.28} />
                <circle cx={orbX} cy={orbY} r="17" fill={GOLD} opacity={0.85} />
                <circle cx={orbX} cy={orbY} r="9" fill="#FEF9C3" />
              </g>
            ) : null}
            <Character2DRig
              x={265}
              y={PAIR_Y}
              scale={2.95}
              pose={heroInspired ? "raise_hand" : "idle_hero"}
              expression="happy"
              headTilt={heroInspired ? -3 : bulbWarm > 0.2 ? 4 : 1}
              lookX={3}
              rimGold={false}
            />
            <Character2DRig
              x={805}
              y={PAIR_Y}
              scale={2.95}
              pose={t >= 1.15 ? "hands_hip" : "idle_hero"}
              jacketColor="#0F766E"
              shirtColor="#FDE68A"
              hair="bald"
              glasses
              beard
              expression="happy"
              headTilt={t >= 1.15 ? -5 : -2}
              lookX={-3}
              rimGold={false}
              frameOffset={18}
            />
            <StoryBubble x={520} y={245} w={580} text="অভিজ্ঞের পরামর্শ নাও" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 23. RIGHT SUPPORT SPEED (86.50–91.97s): Exact De Casteljau Bézier Rocket + Dynamic 3-Stage Celebration + Speed Lines! */
      case "p7_right_support_speed": {
        const u = clamp((t - 0.1) / Math.max(2.2, durationInFrames / fps - 0.65));
        const p0x = 165, p0y = 785;
        const p1x = 510, p1y = 720;
        const p2x = 875, p2y = 415;
        const q0x = p0x + (p1x - p0x) * u;
        const q0y = p0y + (p1y - p0y) * u;
        const q1x = p1x + (p2x - p1x) * u;
        const q1y = p1y + (p2y - p1y) * u;
        const rx = q0x + (q1x - q0x) * u;
        const ry = q0y + (q1y - q0y) * u;
        const dx = 2 * (1 - u) * (p1x - p0x) + 2 * u * (p2x - p1x);
        const dy = 2 * (1 - u) * (p1y - p0y) + 2 * u * (p2y - p1y);
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

        // Dynamic 3-Stage Celebration Synced To Rocket Acceleration!
        const heroPose = u < 0.2 ? "idle_hero" : u < 0.6 ? "raise_hand" : "cheer";
        const mentorPose = u < 0.25 ? "hands_hip" : u < 0.65 ? "raise_hand" : "victory_peak";
        const cheerBounce = u >= 0.6 ? Math.abs(Math.sin(t * 6.5)) * -18 : 0;

        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            {/* Diagonal Golden Speed Streaks Intensifying With Rocket Speed */}
            <g opacity={0.18 + u * 0.35}>
              {[0, 1, 2, 3].map((i) => (
                <line
                  key={i}
                  x1={140 + i * 210}
                  y1={640 - i * 45}
                  x2={240 + i * 210}
                  y2={580 - i * 45}
                  stroke={i % 2 === 0 ? GOLD : GREEN}
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              ))}
            </g>
            <path d={`M ${p0x} ${p0y} Q ${p1x} ${p1y} ${p2x} ${p2y}`} fill="none" stroke="rgba(16,185,129,0.22)" strokeWidth="6" strokeDasharray="12 12" />
            {u > 0.01 ? (
              <path d={`M ${p0x} ${p0y} Q ${q0x} ${q0y} ${rx} ${ry}`} fill="none" stroke={GREEN} strokeWidth="14" strokeLinecap="round" />
            ) : null}
            {u > 0.01 ? (
              <g transform={`translate(${rx} ${ry}) rotate(${angle})`}>
                <path d="M 0 -52 L 26 18 H -26 Z" fill={GOLD} stroke="#FEF08A" strokeWidth="4" />
                <circle cx="0" cy="-10" r="9" fill={BLUE} />
                <polygon points="-10,18 10,18 0,46" fill="#F97316" opacity={0.92} />
              </g>
            ) : null}
            <SoftAura x={525} y={1140} rx={420} ry={300} color={GREEN} opacity={0.2} />
            <Character2DRig x={265} y={PAIR_Y + cheerBounce} scale={2.95} pose={heroPose} expression="happy" rimGold={false} />
            <Character2DRig x={795} y={1095 + cheerBounce * 0.75} scale={2.7} pose={mentorPose} jacketColor="#0F766E" shirtColor="#FDE68A" hair="bald" glasses beard expression="happy" rimGold={false} frameOffset={14} />
            <StoryBubble x={520} y={245} w={580} text="সঠিক সহযোগিতার গতি" bg={GREEN} border={GOLD} tc="#FFF" t={t} fps={fps} instant />
          </>
        );
      }

      /* 24. GIVE DREAM TIME (91.97–93.93s): Character-Free Emotional Close-Up of Glowing Baby Cradle Inside Orbiting Time Ring! */
      case "p7_give_dream_time": {
        const ringC = 2 * Math.PI * 295;
        return (
          <>
            <FocusBackdrop bg="#0A0F1D" glow={GOLD} floor={false} />
            <SoftAura x={520} y={910} rx={380} ry={380} color={GOLD} opacity={0.24} />
            {/* Grand Animated Golden Time Ring Encircling Heroic Close-Up Cradle */}
            <g transform="translate(520 910)">
              <circle r="295" fill="rgba(250,204,21,0.04)" stroke="rgba(250,204,21,0.18)" strokeWidth="10" />
              <circle
                r="295"
                fill="none"
                stroke={GOLD}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={ringC}
                strokeDashoffset={ringC * (1 - clamp(0.28 + p1 * 0.72))}
                transform="rotate(-90)"
              />
              {Array.from({ length: 12 }, (_, i) => (
                <line key={i} x1="0" y1="-266" x2="0" y2="-282" stroke={GOLD} strokeWidth={i % 3 === 0 ? 6 : 3} opacity={0.62} transform={`rotate(${i * 30})`} />
              ))}
              <FourPointSparkle x={-215} y={-205} r={22 + Math.sin(gFrame * 0.2) * 5} fill={GOLD} />
              <FourPointSparkle x={225} y={-195} r={18 + Math.cos(gFrame * 0.2) * 5} fill="#FEF9C3" />
            </g>
            <SwaddledBabyCradle x={520} y={940} scale={1.45} shielded rockAngle={Math.sin(t * 2.4) * 3} />
            <StoryBubble x={520} y={245} w={560} text="স্বপ্নকে সময় দাও" at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 25. BIG STARTS SMALL (93.93–98.47s): Layered Botanical Progression With Tapered Trunk, Canopy Depth & Animated Arrows */
      case "p7_big_starts_small":
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            {/* Stage 1: Glowing Seed in Rich Soil Mound */}
            <g transform={`translate(195 ${FLOOR_Y - 120}) scale(${pop(0.12)})`}>
              <ellipse cx="0" cy="52" rx="88" ry="22" fill="#000000" opacity={0.4} />
              <ellipse cx="0" cy="46" rx="82" ry="24" fill="#451A03" stroke="#92400E" strokeWidth="4" />
              <circle cx="0" cy="0" r="46" fill="rgba(250,204,21,0.18)" />
              <ellipse cx="0" cy="12" rx="34" ry="22" fill={GOLD_WARM} stroke={GOLD} strokeWidth="5" />
            </g>
            <path d={`M 290 ${FLOOR_Y - 170} Q 355 ${FLOOR_Y - 245} 415 ${FLOOR_Y - 210}`} fill="none" stroke={GOLD} strokeWidth="7" strokeDasharray="10 8" pathLength={1} strokeDashoffset={1 - clamp((t - 0.5) * 1.4)} />
            {/* Stage 2: Vibrant Sapling */}
            <g transform={`translate(480 ${FLOOR_Y - 80}) scale(${pop(0.8)})`}>
              <ellipse cx="0" cy="12" rx="72" ry="16" fill="#000000" opacity={0.38} />
              <ellipse cx="0" cy="8" rx="68" ry="18" fill="#451A03" />
              <path d="M 0 0 V -195 Q -78 -245 -24 -282 Q 16 -225 0 -195 Q 78 -245 24 -282 Q -16 -225 0 -195" fill={GREEN} stroke="#6EE7B7" strokeWidth="5" />
            </g>
            <path d={`M 565 ${FLOOR_Y - 340} Q 635 ${FLOOR_Y - 430} 690 ${FLOOR_Y - 395}`} fill="none" stroke={GOLD} strokeWidth="7" strokeDasharray="10 8" pathLength={1} strokeDashoffset={1 - clamp((t - 1.3) * 1.4)} />
            {/* Stage 3: Sculpted Tapered Trunk & Multi-Layered Emerald Canopy Tree */}
            <g transform={`translate(795 ${FLOOR_Y - 35}) scale(${pop(1.55)})`}>
              <ellipse cx="0" cy="10" rx="125" ry="22" fill="#000000" opacity={0.45} />
              <path d="M -42 0 L -22 -320 L 22 -320 L 42 0 Z" fill="#78350F" stroke="#451A03" strokeWidth="4" />
              <path d="M 4 -320 L 22 -320 L 42 0 L 14 0 Z" fill="rgba(0,0,0,0.22)" />
              <g transform={`rotate(${Math.sin(t * 1.8) * 1.6} 0 -320)`}>
                <circle cx="0" cy="-420" r="165" fill="#065F46" stroke={GOLD} strokeWidth="7" />
                <circle cx="-88" cy="-342" r="96" fill="#047857" />
                <circle cx="88" cy="-342" r="96" fill="#047857" />
                <circle cx="-26" cy="-468" r="88" fill="#10B981" opacity={0.42} />
                <FourPointSparkle x={0} y={-618} r={34 + Math.sin(gFrame * 0.2) * 7} fill={GOLD} />
              </g>
            </g>
            <StoryBubble x={520} y={245} w={580} text="ছোট থেকে বড় অর্জন" border={GREEN} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 26. SIMPLE DAILY HABIT (98.47–104.57s): Offset Right-Side 7-Day Daily Habit Calendar + Hero Left (Breaks 26–29 Totem!) */
      case "p7_simple_daily_habit":
        return (
          <>
            <FocusBackdrop bg={BG_STUDY} glow={GOLD} />
            {/* Offset Right-Side 7-Day Daily Habit Streak Calendar Card */}
            <g transform={`translate(715 860) scale(${pop(0.1)})`}>
              <rect x="-220" y="-245" width="440" height="490" rx="30" fill={SURFACE} stroke={GOLD} strokeWidth="6" />
              <rect x="-220" y="-245" width="440" height="84" rx="28" fill="rgba(250,204,21,0.14)" />
              <Bn x={0} y={-190} s={38} c={GOLD} w={800}>দৈনিক রুটিন</Bn>
              {/* 7-Day Grid Checking Off Sequentially */}
              {[0, 1, 2, 3, 4, 5, 6].map((d) => {
                const col = d % 4;
                const row = Math.floor(d / 4);
                const cx = -135 + col * 90 + (row === 1 ? 45 : 0);
                const cy = -82 + row * 125;
                const done = t >= 0.25 + d * 0.48;
                return (
                  <g key={d} transform={`translate(${cx} ${cy})`}>
                    <rect x="-34" y="-34" width="68" height="68" rx="16" fill={done ? GREEN : "#1E293B"} stroke={done ? GOLD : "#475569"} strokeWidth="4" />
                    {done ? (
                      <path d="M -13 2 L -4 12 L 15 -10" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                    ) : (
                      <Bn x={0} y={10} s={26} c={MUTED}>{d + 1}</Bn>
                    )}
                  </g>
                );
              })}
              {/* Golden Streak Progress Bar at Bottom of Calendar */}
              <rect x="-165" y="155" width="330" height="22" rx="11" fill="#0F172A" stroke={GOLD} strokeWidth="2.5" />
              <rect x="-163" y="157" width={326 * clamp(p1 * 1.15)} height="18" rx="9" fill={GOLD} />
            </g>
            <SoftAura x={255} y={1140} rx={210} ry={290} color={GOLD} opacity={0.22} />
            <Character2DRig x={255} y={PAIR_Y} scale={2.95} pose="raise_hand" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={540} text="সহজ দৈনিক অভ্যাস" at={0.04} t={t} fps={fps} />
          </>
        );

      /* 27. WRITE GOALS DIARY (104.57–107.60s): Immersive Character-Free Full-Stage Open Diary Cutaway Shot! (Eliminates 27/28 Duplicate Cheer!) */
      case "p7_write_goals_diary":
        return (
          <>
            <FocusBackdrop bg="#0A0F1E" glow={GOLD} floor={false} />
            {/* Warm Overhead Study Lamp Light Cone Illuminating Open Diary */}
            <defs>
              <radialGradient id="p7DiarySpotlight" cx="50%" cy="50%" r="48%">
                <stop offset="0%" stopColor={GOLD} stopOpacity="0.26" />
                <stop offset="60%" stopColor={GOLD_WARM} stopOpacity="0.08" />
                <stop offset="100%" stopColor="#0A0F1E" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="1080" height="1920" fill="url(#p7DiarySpotlight)" />
            {/* Midnight Desk Surface Frame Beneath Large Diary */}
            <rect x="70" y="610" width="940" height="670" rx="44" fill="#111827" stroke="rgba(250,204,21,0.34)" strokeWidth="4" />
            <OpenDiaryVisual
              x={540}
              y={945}
              scale={1.65}
              progress={clamp(p1 * 1.35)}
              checked={Math.min(4, Math.floor(clamp(p1 * 1.35) * 4.2))}
            />
            <FourPointSparkle x={205} y={690} r={24 + Math.sin(gFrame * 0.25) * 5} fill={GOLD} />
            <FourPointSparkle x={875} y={685} r={20 + Math.cos(gFrame * 0.25) * 5} fill={GREEN} />
            <StoryBubble x={520} y={245} w={500} text="দৈনিক লক্ষ্য" bg={GOLD} border={GOLD} tc={BG_DEEP} at={0.04} t={t} fps={fps} />
          </>
        );

      /* 28. HABIT CHANGES LIFE (107.60–111.73s): Golden Compass Locking True North + Confident Striding Hero (Zero Raised-Arms Monotony!) */
      case "p7_habit_changes_life": {
        const strideX = 460 + p1 * 120;
        const bob = Math.abs(Math.sin(t * 7)) * -9;
        return (
          <>
            <DarkNightHill gFrame={gFrame} />
            <g transform="translate(520 575)">
              <circle r="134" fill={SURFACE} stroke={GOLD} strokeWidth="8" />
              <Bn x={0} y={-94} s={26} c={GOLD} w={800}>N</Bn>
              <polygon points="0,-82 22,0 0,82 -22,0" fill={GOLD} transform={`rotate(${-38 + p1 * 38})`} />
              <circle r="15" fill={BG_DEEP} />
            </g>
            <SoftAura x={strideX} y={1120} rx={230} ry={300} color={GOLD} opacity={0.24} />
            <Character2DRig x={strideX} y={MED_Y + bob} scale={3.25} pose="walk_forward" expression="happy" rimGold={false} />
            <StoryBubble x={520} y={245} w={560} text="জীবনের দিক বদলায়" border={GOLD} at={0.04} t={t} fps={fps} />
          </>
        );
      }

      /* 29. STANDALONE CLOSING BRIDGE (111.73–113.47s): Exact Monotonic Walk-Cycle Math (Wide Left -> Mid Pass -> Wide Right!) */
      case "p7_part8_teaser": {
        const walkX = 390 + p1 * 210;
        const walkBob = Math.abs(Math.sin(t * 8.5)) * -14;
        // Exact monotonic linear phase: Start(f=4)=+1.57 (wide stride A) -> Mid(f=26)=3.11 (passing step) -> End(f=49)=4.71 (wide opposite stride B!)
        const walkPhaseFrames = 6.28 + (frame - 4) * 0.2792;
        const strideOffset = walkPhaseFrames - frame;
        return (
          <>
            <DarkNightHill gFrame={gFrame} topColor="#140E1C" hillColor="#1F1528" />
            <defs>
              <radialGradient id="p7DawnSun" cx="56%" cy="34%" r="44%">
                <stop offset="0%" stopColor={GOLD} stopOpacity="0.34" />
                <stop offset="55%" stopColor="#F97316" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#140E1C" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="1080" height="1920" fill="url(#p7DawnSun)" />
            {/* Illuminated Golden Sunrise Horizon & Soft Stepping Footpath */}
            <circle cx="620" cy="595" r={78 + p1 * 22} fill={GOLD} opacity={0.88} />
            <FourPointSparkle x={620} y={595} r={42 + Math.sin(gFrame * 0.28) * 9} fill="#FEF9C3" />
            <polygon points="620,680 280,1480 840,1480" fill={GOLD} opacity={0.09} />
            {[0, 1, 2, 3].map((i) => (
              <ellipse key={i} cx={370 + i * 115} cy={FLOOR_Y - 6} rx="34" ry="8" fill={GOLD} opacity={0.22 + i * 0.12} />
            ))}
            {/* Hero Actively Striding Forward With ZERO Hard Oval Halo */}
            <Character2DRig
              x={walkX}
              y={MED_Y + walkBob}
              scale={3.25}
              pose="walk_forward"
              expression="happy"
              headTilt={Math.sin(t * 7) * 3}
              rimGold={false}
              frameOffset={strideOffset}
            />
            <StoryBubble x={520} y={248} w={560} text="পরবর্তী অধ্যায়ে..." bg={GOLD} border={GOLD} tc={BG_DEEP} t={t} fps={fps} instant />
          </>
        );
      }

      /* 30. BRAND OUTRO (113.47–117.20s) */
      case "p7_follow_outro":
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
    <SceneFrameShell
      gFrame={gFrame}
      totalDurationFrames={totalDurationFrames}
      entryOpacity={entryOpacity}
      entryY={entryY}
      entryX={entryX}
      cameraScale={cameraScale}
      lightBloom={lightBloom}
      episodeNum={episodeNum}
    >
      {renderCanvas()}
    </SceneFrameShell>
  );
};
