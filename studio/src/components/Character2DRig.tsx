import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SweatDrop } from "./MotionProps2D";
import { solveArmIKDeg } from "../utils/animMotion";

export type CharacterPose =
  | "idle_hero"
  | "hold_dream"
  | "walk_forward"
  | "desk_typing"
  | "sad_slump"
  | "think_hand"
  | "point_critic"
  | "shield_dream"
  | "climb_walk"
  | "victory_peak"
  | "mentor_talk"
  | "hug_plan"
  | "reach_out"
  | "stop_palm"
  | "offer"
  | "shrug"
  | "raise_hand"
  | "point_left"
  | "present"
  | "cheer"
  | "hands_hip";

export type CharacterHair = "short" | "side" | "bun" | "cap" | "long" | "bald" | "curly";

export type CharacterExpression = "auto" | "happy" | "sad" | "smug" | "wide" | "determined";

interface CharacterProps {
  x: number;
  y: number;
  scale?: number;
  pose?: CharacterPose;
  jacketColor?: string;
  shirtColor?: string;
  rimGold?: boolean;
  silhouetteOnly?: boolean;
  outfit?: "farmer" | "modern" | "sweater";
  expression?: CharacterExpression;
  squashX?: number;
  squashY?: number;
  headTilt?: number;
  sweat?: boolean;
  lookX?: number;
  lookY?: number;
  contactShadow?: boolean;
  hair?: CharacterHair;
  hairColor?: string;
  beard?: boolean;
  glasses?: boolean;
  blindfold?: boolean;
  pantsColor?: string;
  shoeColor?: string;
  skinColor?: string;
  /** Desync idle breathing / waving cycles between characters in the same scene */
  frameOffset?: number;
}

export const Character2DRig: React.FC<CharacterProps> = ({
  x,
  y,
  scale = 1,
  pose = "idle_hero",
  jacketColor = "#1E293B",
  shirtColor = "#FACC15",
  rimGold = true,
  silhouetteOnly = false,
  outfit = "modern",
  expression = "auto",
  squashX = 1,
  squashY = 1,
  headTilt = 0,
  sweat = false,
  lookX = 0,
  lookY = 0,
  contactShadow = false,
  hair = "short",
  hairColor,
  beard = false,
  glasses = false,
  blindfold = false,
  pantsColor,
  shoeColor,
  skinColor,
  frameOffset = 0,
}) => {
  const frame = useCurrentFrame();
  const f2 = Math.floor(frame / 2) * 2; // crisp 12fps onTwos 2D animation cadence
  const fIdle = f2 + frameOffset;

  // Frame-0 safe blink: eyes only close after local frame 36
  const blink = frame >= 36 && ((((frame + frameOffset - 36) % 74) + 74) % 74) < 4 ? 0.1 : 1;
  const breathe = Math.sin(fIdle * 0.15) * 2.2;
  const headNod = Math.sin(fIdle * 0.14) * 2.6;
  const walkCycle = Math.sin(fIdle * 0.28);
  const typingCycle = Math.sin(fIdle * 0.7);

  const skin = silhouetteOnly ? "#334155" : skinColor || "#E6B89C";
  const skinShadow = silhouetteOnly ? "#1E293B" : "#C96E4F";
  const hairCol = silhouetteOnly ? "#0B1120" : hairColor || "#0F172A";
  // Reference "modern" hero look: navy blazer + gold V-neck + dark trousers
  const sweater = outfit === "sweater";
  const coat = silhouetteOnly
    ? "#1E293B"
    : outfit === "farmer"
      ? "#0F766E"
      : sweater
        ? shirtColor
        : jacketColor || "#1E293B";
  const inner = silhouetteOnly ? "#475569" : sweater ? "#F8FAFC" : shirtColor;
  const pants = silhouetteOnly ? "#0A1120" : pantsColor || (sweater ? "#14243C" : "#0B1322");
  const shoes = silhouetteOnly ? "#162033" : shoeColor || (sweater ? "#7E93AD" : "#1E293B");
  const knitShade = sweater ? "rgba(0,0,0,0.18)" : "rgba(0,0,0,0.3)";
  const inkStroke = "#0F172A";
  const rim = rimGold && !silhouetteOnly;

  // Resolve expression automatically when "auto"
  const expr: Exclude<CharacterExpression, "auto"> =
    expression !== "auto"
      ? expression
      : pose === "sad_slump"
        ? "sad"
        : pose === "victory_peak" || pose === "cheer"
          ? "happy"
          : pose === "mentor_talk" || pose === "hold_dream" || pose === "hug_plan"
            ? "determined"
            : pose === "point_critic"
              ? "smug"
              : "determined";

  // Articulated limb angles (+ 2-bone IK solver for precision gestures)
  let lShoulder = 18;
  let lElbow = 12;
  let rShoulder = -18;
  let rElbow = -12;
  let lHip = 3;
  let rHip = -3;
  let torsoLean = 0;

  switch (pose) {
    case "hold_dream": {
      const [ls, le] = solveArmIKDeg(-1, -30, 8, 8, -4, 34, 32, -1);
      const [rs, re] = solveArmIKDeg(1, 30, 8, 66, -4 + breathe * 1.1, 34, 32, -1);
      lShoulder = ls;
      lElbow = le;
      rShoulder = rs;
      rElbow = re;
      break;
    }
    case "hug_plan":
      lShoulder = 17 + breathe * 0.6;
      lElbow = -127;
      rShoulder = -17 - breathe * 0.6;
      rElbow = 127;
      break;
    case "walk_forward":
    case "climb_walk":
      lHip = walkCycle * 22;
      rHip = -walkCycle * 22;
      lShoulder = 16 + walkCycle * 20;
      lElbow = 16;
      rShoulder = -16 + walkCycle * 20;
      rElbow = -16;
      torsoLean = pose === "climb_walk" ? -8 : 3;
      break;
    case "desk_typing":
      lShoulder = -15 + typingCycle * 3;
      lElbow = 25 - typingCycle * 10;
      rShoulder = 15 + typingCycle * 3;
      rElbow = -25 - typingCycle * 10;
      torsoLean = 5;
      break;
    case "sad_slump":
      lShoulder = 12;
      lElbow = -18;
      rShoulder = -12;
      rElbow = 18;
      torsoLean = 9;
      headTilt = 5;
      break;
    case "think_hand": {
      const [rs, re] = solveArmIKDeg(1, 30, 8, 18, -14, 34, 32, -1);
      lShoulder = 30;
      lElbow = -80;
      rShoulder = rs;
      rElbow = re;
      headTilt = headTilt || -6;
      break;
    }
    case "point_critic": {
      const [rs, re] = solveArmIKDeg(1, 30, 8, 86, -4 + Math.sin(fIdle * 0.25) * 4, 34, 32, 1);
      lShoulder = 42;
      lElbow = -90;
      rShoulder = rs;
      rElbow = re;
      torsoLean = 3;
      break;
    }
    case "point_left": {
      const [ls, le] = solveArmIKDeg(-1, -30, 8, -86, -4 + Math.sin(fIdle * 0.25) * 4, 34, 32, -1);
      lShoulder = ls;
      lElbow = le;
      rShoulder = -42;
      rElbow = 90;
      torsoLean = -3;
      break;
    }
    case "shield_dream":
      lShoulder = 40;
      lElbow = -100;
      rShoulder = -40;
      rElbow = 100;
      break;
    case "victory_peak":
      lShoulder = 138 + breathe * 1.2;
      lElbow = 14;
      rShoulder = -138 - breathe * 1.2;
      rElbow = -14;
      break;
    case "cheer":
      lShoulder = 154 + Math.sin(fIdle * 0.2) * 5;
      lElbow = 12;
      rShoulder = -154 - Math.sin(fIdle * 0.2) * 5;
      rElbow = -12;
      break;
    case "mentor_talk": {
      const [rs, re] = solveArmIKDeg(1, 30, 8, 68, 12 + Math.sin(fIdle * 0.25) * 8, 34, 32, 1);
      lShoulder = 36;
      lElbow = -84;
      rShoulder = rs;
      rElbow = re;
      break;
    }
    case "reach_out":
      lShoulder = 52;
      lElbow = -12;
      rShoulder = -90 - Math.sin(fIdle * 0.2) * 3;
      rElbow = -15;
      torsoLean = 4;
      break;
    case "stop_palm":
      lShoulder = 34;
      lElbow = -80;
      rShoulder = -80;
      rElbow = -90 + Math.sin(fIdle * 0.35) * 4;
      torsoLean = -2;
      break;
    case "offer":
      lShoulder = 36;
      lElbow = -84;
      rShoulder = -70;
      rElbow = -20 + Math.sin(fIdle * 0.22) * 3;
      break;
    case "present":
      lShoulder = 42;
      lElbow = -90;
      rShoulder = -72 - Math.sin(fIdle * 0.2) * 3;
      rElbow = -28;
      break;
    case "raise_hand":
      lShoulder = 42;
      lElbow = -90;
      rShoulder = -165;
      rElbow = -20 + Math.sin(fIdle * 0.32) * 14;
      headTilt = headTilt || 3;
      break;
    case "shrug":
      lShoulder = 75 + breathe * 1.4;
      lElbow = 85;
      rShoulder = -75 - breathe * 1.4;
      rElbow = -85;
      break;
    case "hands_hip":
      lShoulder = 42;
      lElbow = -90;
      rShoulder = -42;
      rElbow = 90;
      break;
    default:
      lShoulder = 16 + breathe;
      lElbow = 12;
      rShoulder = -16 - breathe;
      rElbow = -12;
  }

  const browTilt = expr === "sad" ? -2.2 : expr === "smug" ? 1.5 : expr === "determined" ? 0.5 : expr === "happy" ? -1.4 : expr === "wide" ? -2.8 : 0;
  const eyeOpenY = expr === "wide" ? 5.0 : 4.2;
  const pupilR = expr === "wide" ? 2.8 : 3.45;
  const isHappyEyes = expr === "happy" && !blindfold;
  const auraPulse = 0.5 + Math.sin(frame * 0.1) * 0.5;

  const HeadArt = (
    <g transform={`translate(0, ${-36 + headNod * 0.35}) rotate(${headTilt})`}>
      {/* Ears */}
      <ellipse cx="-23.2" cy="0" rx="4.6" ry="6.8" fill={skinShadow} />
      <ellipse cx="23.2" cy="0" rx="4.6" ry="6.8" fill={skinShadow} />

      {/* Sculpted friendly head + soft chin */}
      <path
        d="M -22 -12 C -22 -27 22 -27 22 -12 L 21 3 C 18.5 16 8.5 19.5 0 19.5 C -8.5 19.5 -18.5 16 -21 3 Z"
        fill={skin}
      />

      {/* Hair */}
      {hair === "short" ? (
        <g>
          <path
            d="M -24 -5 C -27.5 -24 -15 -37 2 -36 C 18 -35 27.5 -22 24 -4 C 19.5 -14 13 -18 5 -17 C -2 -23 -14 -19 -24 -5 Z"
            fill={hairCol}
          />
          {!silhouetteOnly ? (
            <path
              d="M -14 -24 C -6 -30 6 -30 14 -24"
              fill="none"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          ) : null}
        </g>
      ) : null}
      {hair === "curly" ? (
        <g>
          {/* Curly crown silhouette (scalloped cloud cap like the reference sheet) */}
          <g fill={hairCol}>
            <circle cx="-19" cy="-17" r="7.2" />
            <circle cx="-19.5" cy="-25" r="7.6" />
            <circle cx="-11" cy="-31" r="7.8" />
            <circle cx="-1" cy="-34" r="8.2" />
            <circle cx="9.5" cy="-32" r="8" />
            <circle cx="17.5" cy="-26" r="7.4" />
            <circle cx="21.5" cy="-18" r="6.6" />
            <path d="M -23.5 -10 C -25 -22 -14 -32 0 -32 C 15 -32 25 -22 24 -10 C 20 -15 14 -17.5 8 -16.8 C 4 -19.5 -3 -20 -7 -16.8 C -13 -18.5 -20 -15.5 -23.5 -10 Z" />
          </g>
          {!silhouetteOnly ? (
            <g fill="rgba(255,255,255,0.14)">
              <circle cx="-11.5" cy="-31.5" r="2.6" />
              <circle cx="1.5" cy="-35" r="2.8" />
              <circle cx="13" cy="-30.5" r="2.4" />
              <circle cx="-19" cy="-22.5" r="2" />
            </g>
          ) : null}
          {/* Curl hint lines on forehead */}
          <path d="M -14 -11 Q -11 -16 -7.5 -12 M -3 -13 Q 0.5 -17.5 4.5 -12.5 M 9 -12.5 Q 12.5 -16 15.5 -10.5" fill="none" stroke={silhouetteOnly ? "rgba(148,163,184,0.25)" : "rgba(255,255,255,0.10)"} strokeWidth="1.6" strokeLinecap="round" />
        </g>
      ) : null}
      {hair === "side" ? (
        <g>
          <path d="M -24.5 -3 C -29 -24 -13 -37 5 -35 C 20 -33 28 -20 24 -3 C 21 -13 13 -19 2 -19 C -8 -22 -17 -17 -24.5 -3 Z" fill={hairCol} />
          <path d="M -22 -8 C -17 -20 -5 -25 7 -23 C -3 -21 -12 -15 -18 -7 Z" fill="rgba(255,255,255,0.22)" />
        </g>
      ) : null}
      {hair === "bun" ? (
        <g>
          <circle cx="1" cy="-39" r="10.5" fill={hairCol} />
          <circle cx="-2.5" cy="-42" r="3" fill="rgba(255,255,255,0.16)" />
          <path d="M -24.5 -5 C -28 -24 -15 -35 2 -34 C 18 -33 28 -22 24.5 -4 C 20 -14 13 -18 5 -17 C -2 -23 -14 -19 -24.5 -5 Z" fill={hairCol} />
        </g>
      ) : null}
      {hair === "cap" ? (
        <g>
          <path d="M -25 -8 C -26 -30 25 -32 25 -8 Z" fill="#E63B2E" />
          <path d="M -27 -9 Q 2 -15 35 -8 Q 30 -1 22 -3 L -26 -3 Z" fill="#B91C1C" />
          <circle cx="0" cy="-28" r="3.4" fill="#FACC15" />
        </g>
      ) : null}
      {hair === "long" ? (
        <g>
          <path d="M -24.5 -5 C -28 -24 -15 -37 2 -36 C 18 -35 28 -22 24.5 -4 C 20 -14 13 -18 5 -17 C -2 -23 -14 -19 -24.5 -5 Z" fill={hairCol} />
          <path d="M -24 0 C -29 10 -28 20 -23 25 C -20 16 -21 8 -20 -2 Z" fill={hairCol} />
          <path d="M 24 0 C 29 10 28 20 23 25 C 20 16 21 8 20 -2 Z" fill={hairCol} />
        </g>
      ) : null}
      {hair === "bald" ? (
        <g>
          <path d="M -24 -6 C -22 -12 -19 -13 -16 -12 L -16 -5 Z" fill={hairCol} />
          <path d="M 24 -6 C 22 -12 19 -13 16 -12 L 16 -5 Z" fill={hairCol} />
          <path d="M -8 -22 Q 0 -26 8 -22" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      ) : null}

      {/* Beard drawn under mouth */}
      {beard && !silhouetteOnly ? (
        <path
          d="M -22.5 2 C -21 17 -11 25 0 25 C 11 25 21 17 22.5 2 C 16 11 8 14 0 14 C -8 14 -16 11 -22.5 2 Z"
          fill={hairCol}
        />
      ) : null}

      {!silhouetteOnly ? (
        <>
          {/* Soft warm cheek blush */}
          <ellipse cx="-14.5" cy="5.5" rx="4.2" ry="2.2" fill="#F43F5E" opacity="0.16" />
          <ellipse cx="14.5" cy="5.5" rx="4.2" ry="2.2" fill="#F43F5E" opacity="0.16" />

          {/* Natural curved eyebrows (never angry scowl by default) */}
          <path
            d={`M -15.2 ${-12.2 - browTilt * 0.7} Q -9.8 ${-14.6 + browTilt * 0.2} -4.6 ${-12.2 + browTilt * 0.7}`}
            fill="none"
            stroke={hairCol}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d={`M 4.6 ${-12.2 + browTilt * 0.7} Q 9.8 ${-14.6 + browTilt * 0.2} 15.2 ${-12.2 - browTilt * 0.7}`}
            fill="none"
            stroke={hairCol}
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Eyes */}
          {isHappyEyes ? (
            <>
              <path d="M -14.2 -2.2 Q -9.5 -7.8 -4.8 -2.2" fill="none" stroke={inkStroke} strokeWidth="2.6" strokeLinecap="round" />
              <path d="M 4.8 -2.2 Q 9.5 -7.8 14.2 -2.2" fill="none" stroke={inkStroke} strokeWidth="2.6" strokeLinecap="round" />
            </>
          ) : (
            <>
              {/* Left eye with expressive upper lid + rich iris */}
              <ellipse cx="-9.5" cy="-3" rx="4.6" ry={eyeOpenY * blink} fill="#FFFFFF" />
              <circle cx={-9.5 + lookX * 1.4} cy={-2.8 + lookY * 1.3} r={pupilR * blink} fill="#1E293B" />
              <circle cx={-10.5 + lookX * 1.4} cy={-4.0 + lookY * 1.3} r={1.15 * blink} fill="#FFFFFF" />
              <circle cx={-8.4 + lookX * 1.4} cy={-1.8 + lookY * 1.3} r={0.55 * blink} fill="#FFFFFF" opacity={0.75} />
              <path
                d={`M -14.3 ${-3.8 - (eyeOpenY - 4.2) * 0.5} Q -9.5 ${-8.4 - (eyeOpenY - 4.2) * 0.7} -4.7 ${-3.8 - (eyeOpenY - 4.2) * 0.5}`}
                fill="none"
                stroke={inkStroke}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {/* Right eye with expressive upper lid + rich iris */}
              <ellipse cx="9.5" cy="-3" rx="4.6" ry={eyeOpenY * blink} fill="#FFFFFF" />
              <circle cx={9.5 + lookX * 1.4} cy={-2.8 + lookY * 1.3} r={pupilR * blink} fill="#1E293B" />
              <circle cx={8.5 + lookX * 1.4} cy={-4.0 + lookY * 1.3} r={1.15 * blink} fill="#FFFFFF" />
              <circle cx={10.6 + lookX * 1.4} cy={-1.8 + lookY * 1.3} r={0.55 * blink} fill="#FFFFFF" opacity={0.75} />
              <path
                d={`M 4.7 ${-3.8 - (eyeOpenY - 4.2) * 0.5} Q 9.5 ${-8.4 - (eyeOpenY - 4.2) * 0.7} 14.3 ${-3.8 - (eyeOpenY - 4.2) * 0.5}`}
                fill="none"
                stroke={inkStroke}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {/* Smug half-lids */}
              {expr === "smug" ? (
                <>
                  <path d="M -14.6 -8.4 L -4.2 -8.4 L -4.2 -3.4 Q -9.5 -5.2 -14.6 -3.4 Z" fill={skin} />
                  <line x1="-14.6" y1="-3.5" x2="-4.2" y2="-3.5" stroke={inkStroke} strokeWidth="1.6" />
                  <path d="M 4.2 -8.4 L 14.6 -8.4 L 14.6 -3.4 Q 9.5 -5.2 4.2 -3.4 Z" fill={skin} />
                  <line x1="4.2" y1="-3.5" x2="14.6" y2="-3.5" stroke={inkStroke} strokeWidth="1.6" />
                </>
              ) : null}
            </>
          )}

          {/* Glasses */}
          {glasses ? (
            <g stroke="#F8FAFC" strokeWidth="1.8" fill="none" opacity="0.92">
              <circle cx="-9.5" cy="-2.5" r="8" />
              <circle cx="9.5" cy="-2.5" r="8" />
              <line x1="-1.5" y1="-2.5" x2="1.5" y2="-2.5" />
            </g>
          ) : null}

          {/* Blindfold */}
          {blindfold ? (
            <g>
              <rect x="-25.5" y="-9.5" width="51" height="12.5" rx="4" fill="#E63B2E" stroke="#7F1D1D" strokeWidth="1.4" />
              <path d="M 24 -4 Q 31 -8 32 2 L 28 4 Q 27 -1 23 0 Z" fill="#B91C1C" />
            </g>
          ) : null}

          {/* Delicate Nose */}
          <path d="M 0 -1.5 Q -1.5 2.5 1.4 3.6" fill="none" stroke="rgba(168,92,62,0.58)" strokeWidth="1.7" strokeLinecap="round" />

          {/* Expressive Mouth */}
          {expr === "wide" ? (
            <ellipse cx="0" cy="10.4" rx="3.8" ry="4.8" fill="#7F1D1D" stroke="rgba(124,45,18,0.45)" strokeWidth="1.1" />
          ) : expr === "happy" ? (
            <g>
              <path d="M -7.6 6.8 Q 0 8.2 7.6 6.8 Q 6.4 15.2 0 15.2 Q -6.4 15.2 -7.6 6.8 Z" fill="#7F1D1D" />
              <path d="M -6.2 7.3 Q 0 8.5 6.2 7.3 L 5.2 9.6 Q 0 10.6 -5.2 9.6 Z" fill="#FFFFFF" />
              <ellipse cx="0" cy="13.4" rx="3.6" ry="1.4" fill="#FB7185" opacity={0.75} />
            </g>
          ) : expr === "smug" ? (
            <g>
              <path d="M -5.8 9.6 Q 0.8 13.2 7.8 6.8" fill="none" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          ) : expr === "sad" ? (
            <path d="M -6 11.8 Q 0 8.4 6 11.8" fill="none" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" />
          ) : (
            <g>
              <path d="M -6 8.8 Q 0 13.4 6 8.8" fill="none" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M -2.2 13.4 Q 0 14.3 2.2 13.4" fill="none" stroke={skinShadow} strokeWidth="1.1" strokeLinecap="round" opacity={0.55} />
            </g>
          )}

          {/* Mustache when bearded */}
          {beard ? <path d="M -7.5 6.6 Q 0 4 7.5 6.6 Q 0 8.6 -7.5 6.6 Z" fill={hairCol} /> : null}
        </>
      ) : null}

      {/* Animated Sweat Drop When Stressed */}
      {sweat && !silhouetteOnly ? <SweatDrop x={20} y={-14 + ((frame + frameOffset) % 22) * 0.95} scale={0.82} /> : null}
    </g>
  );

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * squashX}, ${scale * squashY})`}>
      {/* Soft Ground Contact Shadow (grounded physical weight) */}
      {contactShadow && !silhouetteOnly ? (
        <>
          <ellipse cx="0" cy="139" rx="52" ry="10" fill="rgba(0,0,0,0.34)" />
          <ellipse cx="0" cy="138" rx="38" ry="6.5" fill="rgba(0,0,0,0.5)" />
        </>
      ) : null}

      {/* Clean Golden Backlight Aura (matches Part 1-3 signature silhouette) */}
      {rimGold && !silhouetteOnly ? (
        <ellipse cx="0" cy="14" rx="76" ry="108" fill="#FACC15" opacity={0.09 + auraPulse * 0.03} />
      ) : null}

      <g transform={`rotate(${torsoLean}) translate(0, ${breathe * 0.55})`}>
        {/* Legs + Shoes (Left toe outward left, Right toe outward right) */}
        <g transform={`translate(-14, 72) rotate(${lHip})`}>
          <path d="M -10 -4 L -10 56 Q 0 58 10 56 L 10 -4 Z" fill={pants} />
          <path d="M 4 -2 L 4 56 L 10 56 L 10 -4 Z" fill="rgba(0,0,0,0.22)" />
          <path d="M 7 53 Q 13 65 3 67.5 L -14 67.5 Q -22 67.5 -20.5 60 Q -19 54.5 -8 54 Z" fill={shoes} stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
          <path d="M 8 66.5 L -19 66.5" stroke="rgba(255,255,255,0.22)" strokeWidth="1.6" strokeLinecap="round" />
        </g>
        <g transform={`translate(14, 72) rotate(${rHip})`}>
          <path d="M -10 -4 L -10 56 Q 0 58 10 56 L 10 -4 Z" fill={pants} />
          <path d="M 4 -2 L 4 56 L 10 56 L 10 -4 Z" fill="rgba(0,0,0,0.22)" />
          <path d="M -7 53 Q -13 65 -3 67.5 L 14 67.5 Q 22 67.5 20.5 60 Q 19 54.5 8 54 Z" fill={shoes} stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
          <path d="M -8 66.5 L 19 66.5" stroke="rgba(255,255,255,0.22)" strokeWidth="1.6" strokeLinecap="round" />
        </g>

        {/* Tailored Torso / Jacket */}
        <path
          d="M -29 -8 C -32 8 -35 48 -36.5 75 Q -36.5 81 -28 81.5 L 28 81.5 Q 36.5 81 36.5 75 C 35 48 32 8 29 -8 Q 15 -15.5 0 -12 Q -15 -15.5 -29 -8 Z"
          fill={coat}
          stroke={rim ? "rgba(250,204,21,0.42)" : silhouetteOnly ? "rgba(148,163,184,0.22)" : "rgba(15,23,42,0.5)"}
          strokeWidth="1.5"
        />
        {/* Right-side cel shade */}
        {!silhouetteOnly ? (
          <path d="M 11 -11 C 24 -8 30 10 32.5 44 L 36.5 75 Q 36.5 81 28 81.5 L 14 81.5 C 19 52 19 18 11 -11 Z" fill="rgba(0,0,0,0.22)" />
        ) : null}

        {outfit === "farmer" && !silhouetteOnly ? (
          <>
            <path d="M -29 -8 L -12 -12 L -8 81 L -33 81 Z" fill="#E63B2E" opacity="0.9" />
            <line x1="-26" y1="10" x2="-12" y2="8" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
            <line x1="-26" y1="28" x2="-11" y2="26" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
            <line x1="-25" y1="46" x2="-10" y2="44" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
            <path d="M -8 -10 L 8 -10 L 2 24 L -2 24 Z" fill="#134E4A" />
          </>
        ) : sweater ? (
          <>
            {/* White tee peeking under crew neck */}
            <path d="M -11 -10 Q 0 -1 11 -10 L 9 1 Q 0 6 -9 1 Z" fill={silhouetteOnly ? "#64748B" : inner} />
            {/* Ribbed crew collar of the knit sweater */}
            <path d="M -19 -8 Q -15 -1 -11 -3 Q 0 6 11 -3 Q 15 -1 19 -8 L 16 -12 Q 12 -6 8 -7 Q 0 1 -8 -7 Q -12 -6 -16 -12 Z" fill={silhouetteOnly ? "#334155" : "rgba(0,0,0,0.20)"} />
            {!silhouetteOnly ? (
              <>
                {/* Ribbed hem + cuffs */}
                <path d="M -36 68 Q 0 74 36 68 L 36 77 Q 36 81 28 81.5 L -28 81.5 Q -36 81 -36 77 Z" fill="rgba(0,0,0,0.20)" />
                {[-26, -18, -10, -2, 6, 14, 22].map((rx) => (
                  <line key={rx} x1={rx} y1="71" x2={rx} y2="80" stroke="rgba(0,0,0,0.22)" strokeWidth="1.5" strokeLinecap="round" />
                ))}
                {/* Soft knit fold highlights */}
                <path d="M -22 4 Q -24 26 -23 48" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M 14 6 Q 17 22 17 40" fill="none" stroke="rgba(0,0,0,0.16)" strokeWidth="2.2" strokeLinecap="round" />
                {/* Raglan shoulder seams */}
                <path d="M -15 -9 Q -22 -2 -28 14 M 15 -9 Q 22 -2 28 14" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="1.8" strokeLinecap="round" />
              </>
            ) : null}
          </>
        ) : (
          <>
            {/* Shirt V + Inner Shadow */}
            <path d="M -9.5 -11.5 L 9.5 -11.5 L 0 40 Z" fill={inner} />
            <path d="M 2 -11.5 L 9.5 -11.5 L 0 40 Z" fill="rgba(0,0,0,0.2)" />
            {/* Lapels */}
            <path d="M -9.5 -11.5 L -22 -7.5 L -5 33 L 0 40 Z" fill="#0B1120" opacity="0.55" />
            <path d="M 9.5 -11.5 L 22 -7.5 L 5 33 L 0 40 Z" fill="#0B1120" opacity="0.68" />
            <path d="M -22 -7.5 L -5 33 M 22 -7.5 L 5 33" stroke="rgba(255,255,255,0.1)" strokeWidth="1.2" fill="none" />
            {/* Subtle buttons + pocket line */}
            <circle cx="4" cy="50" r="2.1" fill="rgba(255,255,255,0.22)" />
            <circle cx="4" cy="62" r="2.1" fill="rgba(255,255,255,0.22)" />
            <line x1="-30" y1="58" x2="-16" y2="60" stroke="rgba(255,255,255,0.12)" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}

        {/* Left Arm (back arm) */}
        <g transform={`translate(-30, 7) rotate(${lShoulder})`}>
          <line x1="0" y1="1" x2="0" y2="32" stroke={coat} strokeWidth="14.5" strokeLinecap="round" />
          <line x1="0" y1="29.5" x2="0" y2="32" stroke={knitShade} strokeWidth="12" strokeLinecap="round" />
          <g transform={`translate(0, 33) rotate(${lElbow})`}>
            <line x1="0" y1="0" x2="0" y2="29" stroke={skin} strokeWidth="10.6" strokeLinecap="round" />
            <circle cx="0" cy="33" r="7.2" fill={skin} />
            <path d="M -4.5 31 Q -8 34 -4.5 38.5" fill="none" stroke={skinShadow} strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>

        {/* Right Arm (front arm) */}
        <g transform={`translate(30, 7) rotate(${rShoulder})`}>
          <line x1="0" y1="1" x2="0" y2="32" stroke={coat} strokeWidth="14.5" strokeLinecap="round" />
          <line x1="0" y1="29.5" x2="0" y2="32" stroke={knitShade} strokeWidth="12" strokeLinecap="round" />
          <line x1="5" y1="2" x2="5" y2="26" stroke="rgba(255,255,255,0.08)" strokeWidth="2.4" strokeLinecap="round" />
          <g transform={`translate(0, 33) rotate(${rElbow})`}>
            <line x1="0" y1="0" x2="0" y2="29" stroke={skin} strokeWidth="10.6" strokeLinecap="round" />
            <circle cx="0" cy="33" r="7.2" fill={skin} />
            <path d="M 4.5 31 Q 8 34 4.5 38.5" fill="none" stroke={skinShadow} strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>

        {/* Neck + Head */}
        <rect x="-7.5" y="-24" width="15" height="15" rx="4.5" fill={skinShadow} />
        {HeadArt}
      </g>
    </g>
  );
};
