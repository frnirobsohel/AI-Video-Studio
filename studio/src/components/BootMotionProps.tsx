import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { onTwos } from "./EditorialProps";

/**
 * 1. Animated Finger & Tactile Power Switch + Shockwave Pulse
 */
export const PowerButtonPressSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const f2 = onTwos(frame, 2);
  const pressY = interpolate(frame, [4, 16, 28], [-34, 6, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ringR = 54 + ((frame * 2.8) % 62);
  const ringOp = interpolate((frame * 2.8) % 62, [0, 62], [0.9, 0]);
  const sparkX = (f2 * 10) % 180;

  return (
    <svg width="600" height="380" viewBox="0 0 600 380">
      {/* Circuit Traces Radiating Out */}
      <polyline points="300,250 130,250 90,290 40,290" fill="none" stroke="#38bdf8" strokeWidth="5" strokeDasharray="10 8" opacity="0.65" />
      <polyline points="300,250 470,250 510,290 560,290" fill="none" stroke="#FACC15" strokeWidth="5" strokeDasharray="10 8" opacity="0.65" />
      <circle cx={Math.max(40, 300 - sparkX * 1.4)} cy="250" r="7" fill="#38bdf8" />
      <circle cx={Math.min(560, 300 + sparkX * 1.4)} cy="250" r="7" fill="#FACC15" />

      {/* Chassis Deck */}
      <rect x="110" y="210" width="380" height="84" rx="14" fill="#14171C" stroke="#334155" strokeWidth="5" />
      {/* Shockwave Ring */}
      <circle cx="300" cy="212" r={ringR} fill="none" stroke="#FACC15" strokeWidth="4" opacity={ringOp} />
      {/* Power Button Socket & Glowing Cap */}
      <ellipse cx="300" cy="216" rx="54" ry="18" fill="#0F172A" stroke="#E63B2E" strokeWidth="4" />
      <ellipse cx="300" cy={210 + Math.max(0, pressY * 0.4)} rx="42" ry="13" fill="#E63B2E" />
      {/* Power Icon */}
      <path d="M 288 208 A 14 14 0 1 0 312 208" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <line x1="300" y1="196" x2="300" y2="210" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />

      {/* Animated Descending Hand / Finger */}
      <g transform={`translate(0, ${pressY})`}>
        <rect x="276" y="42" width="48" height="145" rx="24" fill="#D9A07E" stroke="#14171C" strokeWidth="5" />
        <rect x="286" y="148" width="28" height="26" rx="12" fill="#F4C7AD" />
        {/* Sleeve */}
        <path d="M 262 12 L 338 12 L 328 68 L 272 68 Z" fill="#2E4AE8" stroke="#14171C" strokeWidth="5" />
      </g>
    </svg>
  );
};

/**
 * 2. Sleeping Dark Laptop + Floating Zzz / X-Ray Circuit Scan
 */
export const SleepLaptopXraySVG: React.FC<{ frame: number; mode: "dark" | "xray"; lineInk?: string }> = ({ frame, mode, lineInk = "#475569" }) => {
  const f2 = onTwos(frame, 2);
  const scanX = interpolate((frame * 5) % 440, [0, 440], [90, 500]);
  const zFloat = (f2 * 1.4) % 45;
  const gearRot = f2 * 3.5;

  return (
    <svg width="620" height="400" viewBox="0 0 620 400">
      {/* Desk Baseline */}
      <line x1="40" y1="350" x2="580" y2="350" stroke={lineInk} strokeWidth="6" />
      {/* Laptop Screen Frame */}
      <rect x="115" y="75" width="390" height="235" rx="10" fill="#0B0E14" stroke="#334155" strokeWidth="8" />
      {/* Laptop Base */}
      <polygon points="80,310 540,310 565,346 55,346" fill="#1e293b" stroke="#14171C" strokeWidth="5" />

      {mode === "dark" ? (
        <>
          <rect x="135" y="95" width="350" height="195" fill="#05070A" />
          <text x="310" y="200" textAnchor="middle" fill="#334155" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono">
            [ DISPLAY OFF ]
          </text>
          {/* Floating Sleep Zzz */}
          <text x="485" y={115 - zFloat * 0.6} fill="#94a3b8" fontSize="34" fontWeight="900" fontFamily="JetBrains Mono" opacity={1 - zFloat / 50}>
            z
          </text>
          <text x="520" y={85 - zFloat * 0.9} fill="#FACC15" fontSize="46" fontWeight="900" fontFamily="JetBrains Mono" opacity={1 - zFloat / 50}>
            Z
          </text>
        </>
      ) : (
        <>
          {/* Hidden Internal Gears + Traces Inside X-Ray Window */}
          <rect x="135" y="95" width="350" height="195" fill="#14171C" />
          <g transform={`translate(245, 192) rotate(${gearRot})`}>
            <circle cx="0" cy="0" r="44" fill="none" stroke="#E63B2E" strokeWidth="14" strokeDasharray="16 10" />
            <circle cx="0" cy="0" r="18" fill="#FACC15" />
          </g>
          <g transform={`translate(365, 192) rotate(${-gearRot * 1.2})`}>
            <circle cx="0" cy="0" r="36" fill="none" stroke="#38bdf8" strokeWidth="12" strokeDasharray="14 9" />
            <circle cx="0" cy="0" r="14" fill="#4ade80" />
          </g>
          {/* Animated X-Ray Scanner Beam */}
          <line x1={scanX} y1="62" x2={scanX} y2="322" stroke="#FACC15" strokeWidth="6" />
          <rect x={scanX - 24} y="62" width="48" height="260" fill="rgba(250,204,21,0.14)" />
        </>
      )}
    </svg>
  );
};

/**
 * 3. CPU Core Waking Up on POWER_GOOD Strike
 */
export const CpuDieAwakenSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const f2 = onTwos(frame, 2);
  const pulse = 1 + Math.abs(Math.sin(frame * 0.2)) * 0.08;
  const rot = f2 * 2.4;

  return (
    <svg width="520" height="400" viewBox="0 0 520 400">
      {/* Pins All Around */}
      {[120, 165, 210, 255].map((py, idx) => (
        <g key={idx}>
          <rect x="82" y={py} width="42" height="14" rx="3" fill="#FACC15" />
          <rect x="396" y={py} width="42" height="14" rx="3" fill="#FACC15" />
        </g>
      ))}
      {[170, 215, 260, 305, 350].map((px, idx) => (
        <g key={idx}>
          <rect x={px - 7} y="48" width="14" height="42" rx="3" fill="#38bdf8" />
          <rect x={px - 7} y="302" width="14" height="42" rx="3" fill="#38bdf8" />
        </g>
      ))}
      {/* Main CPU Substrate */}
      <rect x="122" y="88" width="276" height="216" rx="18" fill="#0F172A" stroke="#E63B2E" strokeWidth="8" />
      {/* Rotating Clock Halo */}
      <g transform={`translate(260, 196) rotate(${rot})`}>
        <circle cx="0" cy="0" r="80" fill="none" stroke="#4ade80" strokeWidth="4" strokeDasharray="14 10" />
      </g>
      {/* Inner Silicon Core */}
      <g transform={`translate(260, 196) scale(${pulse}) translate(-260, -196)`}>
        <rect x="200" y="144" width="120" height="104" rx="10" fill="#E63B2E" stroke="#FACC15" strokeWidth="4" />
        <text x="260" y="198" textAnchor="middle" fill="#ffffff" fontSize="34" fontWeight="900" fontFamily="JetBrains Mono">CPU</text>
        <text x="260" y="226" textAnchor="middle" fill="#FACC15" fontSize="14" fontWeight="900" fontFamily="JetBrains Mono">ACTIVE ⚡</text>
      </g>
    </svg>
  );
};

/**
 * 4. Striped Barrier Gate Slamming Shut in Front of Direct OS Launch
 */
export const WindowsBarrierHaltSVG: React.FC<{ frame: number; lineInk?: string }> = ({ frame, lineInk = "#14171C" }) => {
    const armDrop = spring({ frame: Math.max(0, frame - 4), fps: 30, config: { damping: 11, stiffness: 200 } });
  const angle = interpolate(armDrop, [0, 1], [-58, 0]);
  const runnerX = interpolate(frame, [0, 30], [20, 195], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <svg width="620" height="360" viewBox="0 0 620 360">
      <line x1="20" y1="310" x2="600" y2="310" stroke={lineInk} strokeWidth="6" />
      {/* Target Windows Gate */}
      <rect x="360" y="100" width="210" height="190" rx="8" fill="#14171C" stroke="#2E4AE8" strokeWidth="6" />
      <text x="465" y="180" textAnchor="middle" fill="#38bdf8" fontSize="30" fontWeight="900" fontFamily="Plus Jakarta Sans">WINDOWS</text>
      <rect x="415" y="202" width="100" height="34" rx="4" fill="#E63B2E" />
      <text x="465" y="225" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="900" fontFamily="JetBrains Mono">HALTED!</text>

      {/* Running Data/Signal Character */}
      <g transform={`translate(${runnerX}, 178)`}>
        <circle cx="30" cy="24" r="18" fill="#2E4AE8" stroke={lineInk} strokeWidth="4" />
        <line x1="30" y1="42" x2="30" y2="92" stroke={lineInk} strokeWidth="8" strokeLinecap="round" />
        <line x1="30" y1="92" x2="12" y2="128" stroke={lineInk} strokeWidth="7" strokeLinecap="round" />
        <line x1="30" y1="92" x2="48" y2="124" stroke={lineInk} strokeWidth="7" strokeLinecap="round" />
        <line x1="30" y1="56" x2="60" y2="48" stroke="#E63B2E" strokeWidth="7" strokeLinecap="round" />
      </g>

      {/* Gate Post & Dropping Barrier Arm */}
      <rect x="285" y="210" width="32" height="100" fill="#14171C" />
      <g transform={`translate(300, 224) rotate(${angle})`}>
        <rect x="-12" y="-12" width="230" height="22" rx="6" fill="#E63B2E" stroke="#14171C" strokeWidth="4" />
        {[24, 72, 120, 168].map((sx, i) => (
          <polygon key={i} points={`${sx},-10 ${sx + 22},-10 ${sx + 10},8 ${sx - 12},8`} fill="#FACC15" />
        ))}
      </g>
      <circle cx="300" cy="224" r="14" fill="#FACC15" stroke="#14171C" strokeWidth="4" />
    </svg>
  );
};

/**
 * 5. Illustrated Shop Inventory Check: Animated Padlock + Key + Hardware Crates
 */
export const ShopItemsAnimSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const s1 = spring({ frame, fps: 30, config: { damping: 14, stiffness: 180 } });
  const s2 = spring({ frame: Math.max(0, frame - 8), fps: 30, config: { damping: 14, stiffness: 180 } });
  const s3 = spring({ frame: Math.max(0, frame - 16), fps: 30, config: { damping: 14, stiffness: 180 } });
  const keyRot = interpolate(s2, [0, 1], [-45, 0]);
  const shackleLift = interpolate(s1, [0, 1], [0, -14]);

  return (
    <svg width="1440" height="290" viewBox="0 0 1440 290">
      {/* 01 Padlock */}
      <g transform={`translate(220, 145) scale(${s1}) translate(-220, -145)`}>
        <rect x="80" y="25" width="320" height="240" rx="10" fill="#FFFFFF" stroke="#E63B2E" strokeWidth="6" />
        <path d={`M 205 ${115 + shackleLift} A 35 35 0 0 1 275 ${115 + shackleLift} L 275 135`} fill="none" stroke="#14171C" strokeWidth="14" strokeLinecap="round" />
        <rect x="190" y="130" width="100" height="80" rx="8" fill="#E63B2E" />
        <circle cx="240" cy="166" r="10" fill="#FACC15" />
        <text x="240" y="246" textAnchor="middle" fill="#14171C" fontSize="26" fontWeight="800" fontFamily="Hind Siliguri">তালা ✓ SECURITY</text>
      </g>

      {/* 02 Golden Key */}
      <g transform={`translate(720, 145) scale(${s2}) translate(-720, -145)`}>
        <rect x="560" y="25" width="320" height="240" rx="10" fill="#FFFFFF" stroke="#2E4AE8" strokeWidth="6" />
        <g transform={`translate(720, 140) rotate(${keyRot})`}>
          <circle cx="-44" cy="0" r="28" fill="none" stroke="#FACC15" strokeWidth="14" />
          <line x1="-16" y1="0" x2="66" y2="0" stroke="#14171C" strokeWidth="14" strokeLinecap="round" />
          <line x1="34" y1="0" x2="34" y2="24" stroke="#14171C" strokeWidth="10" />
          <line x1="56" y1="0" x2="56" y2="24" stroke="#14171C" strokeWidth="10" />
        </g>
        <text x="720" y="246" textAnchor="middle" fill="#14171C" fontSize="26" fontWeight="800" fontFamily="Hind Siliguri">চাবি ✓ POWER KEY</text>
      </g>

      {/* 03 Stock Crates */}
      <g transform={`translate(1200, 145) scale(${s3}) translate(-1200, -145)`}>
        <rect x="1040" y="25" width="320" height="240" rx="10" fill="#FFFFFF" stroke="#10b981" strokeWidth="6" />
        <rect x="1125" y="115" width="66" height="60" rx="4" fill="#2E4AE8" stroke="#14171C" strokeWidth="4" />
        <rect x="1205" y="95" width="66" height="80" rx="4" fill="#10b981" stroke="#14171C" strokeWidth="4" />
        <rect x="1162" y="60" width="66" height="54" rx="4" fill="#FACC15" stroke="#14171C" strokeWidth="4" />
        <text x="1200" y="246" textAnchor="middle" fill="#14171C" fontSize="26" fontWeight="800" fontFamily="Hind Siliguri">মালপত্র ✓ INVENTORY</text>
      </g>
    </svg>
  );
};

/**
 * 6. BIOS / UEFI Socketed Microchip with Laser Beam & Pin Signals
 */
export const MicrochipPulseSVG: React.FC<{ frame: number; variant: "bios" | "uefi" }> = ({ frame, variant }) => {
  const scanY = interpolate((frame * 4.5) % 190, [0, 190], [65, 255]);
  const isUefi = variant === "uefi";

  return (
    <svg width="560" height="340" viewBox="0 0 560 340">
      {/* PCB Socket Background */}
      <rect x="80" y="40" width="400" height="260" rx="14" fill="#0F172A" stroke={isUefi ? "#38bdf8" : "#FACC15"} strokeWidth="6" />
      {/* Gold/Silver IC Pins */}
      {[100, 145, 190, 235].map((py, idx) => {
        const activePin = Math.floor(frame / 5) % 4 === idx;
        return (
          <g key={idx}>
            <rect x="44" y={py} width="36" height="16" rx="2" fill={activePin ? "#4ade80" : "#FACC15"} />
            <rect x="480" y={py} width="36" height="16" rx="2" fill={activePin ? "#4ade80" : "#FACC15"} />
          </g>
        );
      })}
      {/* Silicon Package */}
      <rect x="120" y="65" width="320" height="210" rx="8" fill={isUefi ? "#2E4AE8" : "#14171C"} stroke="#EAE5D9" strokeWidth="3" />
      <text x="280" y="165" textAnchor="middle" fill="#ffffff" fontSize="68" fontWeight="900" fontFamily="JetBrains Mono">
        {isUefi ? "UEFI" : "BIOS"}
      </text>
      <text x="280" y="208" textAnchor="middle" fill="#FACC15" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono">
        {isUefi ? "64-BIT • GPT • SECURE BOOT ✓" : "BASIC INPUT/OUTPUT ROM"}
      </text>
      {/* Moving Scan Beam */}
      <line x1="126" y1={scanY} x2="434" y2={scanY} stroke="#E63B2E" strokeWidth="5" />
    </svg>
  );
};

/**
 * 7. Animated Station Master + Moving OS Express Locomotive on Tracks
 */
export const BootloaderTrainSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const f2 = onTwos(frame, 2);
  const trainX = interpolate(frame, [0, 76], [-80, 165], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const armWave = Math.sin(f2 * 0.25) * 18;
  const wheelRot = f2 * 8;

  return (
    <svg width="700" height="360" viewBox="0 0 700 360">
      {/* Railroad Tracks & Ties */}
      <rect x="20" y="294" width="660" height="10" fill="#64748b" />
      {[40, 100, 160, 220, 280, 340, 400, 460, 520, 580, 640].map((tx, i) => (
        <rect key={i} x={tx} y="302" width="24" height="14" fill="#475569" />
      ))}

      {/* Signal Post + Green Light */}
      <rect x="615" y="95" width="12" height="200" fill="#94a3b8" />
      <rect x="595" y="70" width="52" height="44" rx="6" fill="#14171C" stroke="#4ade80" strokeWidth="4" />
      <circle cx="621" cy="92" r="11" fill="#4ade80" />

      {/* Station Master with Flag */}
      <g transform="translate(515, 165)">
        <rect x="18" y="54" width="38" height="72" rx="6" fill="#2E4AE8" stroke="#14171C" strokeWidth="4" />
        <circle cx="37" cy="28" r="20" fill="#D9A07E" stroke="#14171C" strokeWidth="4" />
        <rect x="16" y="4" width="42" height="14" rx="4" fill="#14171C" />
        <rect x="22" y="0" width="30" height="8" fill="#FACC15" />
        <g transform={`rotate(${armWave} 22 68)`}>
          <line x1="22" y1="68" x2="-24" y2="42" stroke="#2E4AE8" strokeWidth="10" strokeLinecap="round" />
          <polygon points="-24,42 -58,28 -52,60" fill="#4ade80" stroke="#14171C" strokeWidth="3" />
        </g>
      </g>

      {/* Moving OS Express Train */}
      <g transform={`translate(${trainX}, 0)`}>
        {/* Smoke Puffs */}
        <circle cx="290" cy={112 - (f2 % 20)} r="12" fill="rgba(234,229,217,0.45)" />
        <circle cx="265" cy={96 - (f2 % 25)} r="16" fill="rgba(234,229,217,0.28)" />
        {/* Coach Car: OS KERNEL */}
        <rect x="30" y="185" width="145" height="86" rx="8" fill="#2E4AE8" stroke="#FACC15" strokeWidth="5" />
        <text x="102" y="236" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="900" fontFamily="JetBrains Mono">KERNEL</text>
        <line x1="175" y1="252" x2="195" y2="252" stroke="#FACC15" strokeWidth="8" />
        {/* Locomotive Engine */}
        <rect x="195" y="160" width="145" height="112" rx="10" fill="#E63B2E" stroke="#FACC15" strokeWidth="5" />
        <rect x="285" y="128" width="24" height="34" fill="#14171C" />
        <rect x="210" y="176" width="54" height="36" rx="4" fill="#FACC15" />
        <text x="270" y="248" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="900" fontFamily="JetBrains Mono">BOOTLOADER</text>
        {/* Turning Wheels */}
        {[65, 138, 225, 305].map((wx, i) => (
          <g key={i} transform={`translate(${wx}, 280) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="18" fill="#14171C" stroke="#FACC15" strokeWidth="5" />
            <line x1="-12" y1="0" x2="12" y2="0" stroke="#EAE5D9" strokeWidth="3" />
          </g>
        ))}
      </g>
    </svg>
  );
};

/**
 * 8. Animated Crates Conveyor From Storage -> RAM Table
 */
export const OsCratesConveyorSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const roll = (frame * 5) % 160;
  return (
    <svg width="640" height="320" viewBox="0 0 640 320">
      {/* Warehouse Left */}
      <polygon points="30,115 110,60 190,115 190,255 30,255" fill="#14171C" stroke="#E63B2E" strokeWidth="5" />
      <text x="110" y="200" textAnchor="middle" fill="#FACC15" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono">SSD</text>
      {/* Conveyor Track */}
      <rect x="190" y="230" width="265" height="22" rx="10" fill="#334155" stroke="#14171C" strokeWidth="4" />
      {[220, 280, 340, 400].map((rx, idx) => (
        <circle key={idx} cx={rx} cy="241" r="6" fill="#FACC15" />
      ))}
      {/* Moving Crates */}
      {[0, 1].map((idx) => {
        const cx = 200 + ((roll + idx * 125) % 230);
        return (
          <g key={idx} transform={`translate(${cx}, 168)`}>
            <rect x="0" y="0" width="66" height="58" rx="6" fill={idx === 0 ? "#2E4AE8" : "#10b981"} stroke="#14171C" strokeWidth="4" />
            <text x="33" y="36" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="900" fontFamily="JetBrains Mono">
              {idx === 0 ? "OS" : "SYS"}
            </text>
          </g>
        );
      })}
      {/* Target RAM Table Right */}
      <rect x="455" y="195" width="160" height="20" rx="4" fill="#2E4AE8" stroke="#14171C" strokeWidth="4" />
      <rect x="475" y="215" width="14" height="56" fill="#475569" />
      <rect x="580" y="215" width="14" height="56" fill="#475569" />
      <text x="535" y="176" textAnchor="middle" fill="#2E4AE8" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono">RAM ✓</text>
    </svg>
  );
};

/**
 * 9. Hardware ↔ Translator Gears ↔ OS Speech Exchange
 */
export const TranslatorGearsSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const f2 = onTwos(frame, 2);
  const g1 = f2 * 3;
  const g2 = -f2 * 3.8;

  return (
    <svg width="640" height="330" viewBox="0 0 640 330">
      {/* Left Hardware Bubble */}
      <rect x="20" y="45" width="185" height="115" rx="14" fill="#14171C" stroke="#E63B2E" strokeWidth="5" />
      <text x="112" y="96" textAnchor="middle" fill="#E63B2E" fontSize="18" fontWeight="900" fontFamily="JetBrains Mono">HARDWARE</text>
      <text x="112" y="130" textAnchor="middle" fill="#FACC15" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono">01001101</text>

      {/* Center Interlocking Translator Gears */}
      <g transform={`translate(285, 195) rotate(${g1})`}>
        <circle cx="0" cy="0" r="50" fill="none" stroke="#FACC15" strokeWidth="18" strokeDasharray="18 10" />
        <circle cx="0" cy="0" r="26" fill="#2E4AE8" />
      </g>
      <g transform={`translate(362, 130) rotate(${g2})`}>
        <circle cx="0" cy="0" r="40" fill="none" stroke="#38bdf8" strokeWidth="15" strokeDasharray="14 9" />
        <circle cx="0" cy="0" r="18" fill="#E63B2E" />
      </g>
      <rect x="235" y="265" width="175" height="38" rx="6" fill="#14171C" stroke="#FACC15" strokeWidth="3" />
      <text x="322" y="290" textAnchor="middle" fill="#4ade80" fontSize="16" fontWeight="900" fontFamily="JetBrains Mono">DRIVER ENGINE</text>

      {/* Right OS Bubble */}
      <rect x="435" y="45" width="185" height="115" rx="14" fill="#2E4AE8" stroke="#EAE5D9" strokeWidth="5" />
      <text x="527" y="96" textAnchor="middle" fill="#FACC15" fontSize="18" fontWeight="900" fontFamily="JetBrains Mono">OS KERNEL</text>
      <text x="527" y="130" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="900" fontFamily="Hind Siliguri">"বুঝতে পেরেছি ✓"</text>
    </svg>
  );
};

/**
 * 10. Animated Physical Mouse Gliding + Screen Cursor
 */
export const MouseHidDriveSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const f2 = onTwos(frame, 2);
  const handOffset = Math.sin(f2 * 0.22) * 32;
  const curX = interpolate(frame, [4, 52], [45, 225], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <svg width="620" height="340" viewBox="0 0 620 340">
      {/* Mini Wireframe Screen */}
      <rect x="275" y="30" width="320" height="225" rx="10" fill="#0F172A" stroke="#38bdf8" strokeWidth="6" />
      <rect x="295" y="50" width="280" height="24" rx="4" fill="#1e293b" />
      <polygon
        points={`${295 + curX},100 ${295 + curX},165 ${314 + curX},150 ${328 + curX},180 ${342 + curX},174 ${328 + curX},144 ${352 + curX},144`}
        fill="#FACC15"
        stroke="#14171C"
        strokeWidth="3"
      />
      <text x="435" y="236" textAnchor="middle" fill="#38bdf8" fontSize="16" fontWeight="900" fontFamily="JetBrains Mono">HID X:{Math.round(320 + curX)}</text>

      {/* Signal Cable */}
      <path d={`M ${135 + handOffset} 245 Q 200 285 275 190`} fill="none" stroke="#4ade80" strokeWidth="5" strokeDasharray="10 8" />

      {/* Sliding Physical Mouse */}
      <g transform={`translate(${handOffset}, 0)`}>
        <rect x="75" y="130" width="96" height="145" rx="48" fill="#14171C" stroke="#38bdf8" strokeWidth="6" />
        <line x1="77" y1="194" x2="169" y2="194" stroke="#334155" strokeWidth="4" />
        <line x1="123" y1="132" x2="123" y2="194" stroke="#334155" strokeWidth="4" />
        <rect x="116" y="148" width="14" height="32" rx="7" fill="#E63B2E" />
      </g>
    </svg>
  );
};

/**
 * 11. Animated Thumping Studio Speaker Cone + Radiating Wave Arcs
 */
export const SpeakerConePulseSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const thump = 1 + Math.abs(Math.sin(frame * 0.35)) * 0.14;
  const waveShift = (frame * 4) % 45;

  return (
    <svg width="580" height="340" viewBox="0 0 580 340">
      {/* Cabinet */}
      <rect x="40" y="35" width="230" height="270" rx="14" fill="#14171C" stroke="#E63B2E" strokeWidth="6" />
      {/* Tweeter */}
      <circle cx="155" cy="92" r="24" fill="#1e293b" stroke="#38bdf8" strokeWidth="4" />
      <circle cx="155" cy="92" r="9" fill="#FACC15" />
      {/* Thumping Woofer */}
      <g transform={`translate(155, 208) scale(${thump}) translate(-155, -208)`}>
        <circle cx="155" cy="208" r="64" fill="#0F172A" stroke="#4ade80" strokeWidth="6" />
        <circle cx="155" cy="208" r="42" fill="#1e293b" stroke="#E63B2E" strokeWidth="4" />
        <circle cx="155" cy="208" r="18" fill="#FACC15" />
      </g>

      {/* Radiating Soundwave Arcs */}
      {[0, 1, 2].map((i) => {
        const dx = 310 + i * 56 + waveShift * 0.5;
        return (
          <path
            key={i}
            d={`M ${dx} ${120 - i * 24} Q ${dx + 45} 170 ${dx} ${220 + i * 24}`}
            fill="none"
            stroke={i === 1 ? "#E63B2E" : "#10b981"}
            strokeWidth="12"
            strokeLinecap="round"
            opacity={0.95 - i * 0.22}
          />
        );
      })}
    </svg>
  );
};

/**
 * 12. Spinning Mechanical HDD Platter + Frantic Actuator Read Arm
 */
export const HddPlatterSpinSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const f2 = onTwos(frame, 2);
  const diskRot = f2 * 6;
  const armSweep = -24 + Math.sin(f2 * 0.32) * 16;

  return (
    <svg width="560" height="360" viewBox="0 0 560 360">
      {/* Drive Metal Enclosure */}
      <rect x="85" y="25" width="370" height="310" rx="18" fill="#1e293b" stroke="#E63B2E" strokeWidth="6" />
      {/* Spinning Magnetic Platter */}
      <g transform={`translate(245, 165) rotate(${diskRot})`}>
        <circle cx="0" cy="0" r="112" fill="#0F172A" stroke="#94a3b8" strokeWidth="6" />
        <circle cx="0" cy="0" r="78" fill="none" stroke="rgba(250,204,21,0.35)" strokeWidth="3" strokeDasharray="16 12" />
        <circle cx="0" cy="0" r="46" fill="none" stroke="rgba(56,189,248,0.4)" strokeWidth="3" />
        <circle cx="0" cy="-78" r="8" fill="#E63B2E" />
        <circle cx="0" cy="0" r="24" fill="#94a3b8" stroke="#14171C" strokeWidth="5" />
      </g>
      {/* Swinging Actuator Read/Write Arm */}
      <g transform={`translate(390, 280) rotate(${armSweep})`}>
        <polygon points="-14,0 14,0 4,-170 -6,-170" fill="#FACC15" stroke="#14171C" strokeWidth="4" />
        <circle cx="0" cy="0" r="22" fill="#E63B2E" stroke="#ffffff" strokeWidth="4" />
      </g>
      <text x="270" y="318" textAnchor="middle" fill="#FACC15" fontSize="18" fontWeight="900" fontFamily="JetBrains Mono">
        SEEK DELAY • 5400 RPM HDD
      </text>
    </svg>
  );
};

/**
 * 13. Startup Apps Pile-Up Crowding Boot Funnel
 */
export const StartupTrafficFunnelSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const f2 = onTwos(frame, 2);
  const jitter = Math.sin(f2 * 0.4) * 5;
  const blocks = [
    { x: 110, y: 40, lbl: "UPDATER", col: "#E63B2E" },
    { x: 245, y: 24, lbl: "CLOUD", col: "#2E4AE8" },
    { x: 375, y: 48, lbl: "GAME", col: "#10b981" },
    { x: 185, y: 108, lbl: "CHAT", col: "#FACC15" },
    { x: 315, y: 112, lbl: "SYNC", col: "#38bdf8" },
  ];

  return (
    <svg width="580" height="360" viewBox="0 0 580 360">
      {/* Crowded Bouncing App Crates */}
      {blocks.map((b, idx) => (
        <g key={idx} transform={`translate(${b.x + (idx % 2 === 0 ? jitter : -jitter)}, ${b.y})`}>
          <rect x="0" y="0" width="112" height="48" rx="6" fill={b.col} stroke="#14171C" strokeWidth="4" />
          <text x="56" y="30" textAnchor="middle" fill={b.col === "#FACC15" ? "#14171C" : "#ffffff"} fontSize="15" fontWeight="900" fontFamily="JetBrains Mono">
            {b.lbl}
          </text>
        </g>
      ))}
      {/* Funnel Gate */}
      <polygon points="85,175 495,175 345,275 235,275" fill="#14171C" stroke="#E63B2E" strokeWidth="6" />
      <rect x="235" y="275" width="110" height="58" fill="#E63B2E" stroke="#14171C" strokeWidth="5" />
      <text x="290" y="311" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="900" fontFamily="JetBrains Mono">JAMMED!</text>
    </svg>
  );
};

/**
 * 14. Cramped 2GB RAM Table Overflowing with Boxes
 */
export const LowRamDeskOverflowSVG: React.FC<{ frame: number; lineInk?: string }> = ({ frame, lineInk = "#14171C" }) => {
  const wobble = Math.sin(onTwos(frame, 2) * 0.35) * 4;
  return (
    <svg width="560" height="350" viewBox="0 0 560 350">
      <line x1="50" y1="315" x2="510" y2="315" stroke={lineInk} strokeWidth="6" />
      {/* Tiny 2GB Desk */}
      <rect x="175" y="210" width="210" height="22" rx="4" fill="#E63B2E" stroke="#14171C" strokeWidth="4" />
      <rect x="195" y="232" width="16" height="82" fill="#475569" />
      <rect x="348" y="232" width="16" height="82" fill="#475569" />
      {/* Stacked Teetering Task Boxes */}
      <g transform={`rotate(${wobble} 280 210)`}>
        <rect x="185" y="152" width="90" height="54" fill="#2E4AE8" stroke="#14171C" strokeWidth="4" />
        <rect x="282" y="152" width="90" height="54" fill="#FACC15" stroke="#14171C" strokeWidth="4" />
        <rect x="210" y="96" width="135" height="54" fill="#10b981" stroke="#14171C" strokeWidth="4" />
        <rect x="235" y="42" width="90" height="52" fill="#E63B2E" stroke="#14171C" strokeWidth="4" />
        <text x="280" y="75" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="900" fontFamily="JetBrains Mono">OVERFLOW!</text>
      </g>
      <text x="280" y="344" textAnchor="middle" fill="#E63B2E" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono">2 GB RAM • FULL!</text>
    </svg>
  );
};

/**
 * 15. Desktop Screen Snapping Awake with Rising Windows
 */
export const DesktopCurtainRevealSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const w1 = spring({ frame: Math.max(0, frame - 4), fps: 30, config: { damping: 14, stiffness: 185 } });
  const w2 = spring({ frame: Math.max(0, frame - 10), fps: 30, config: { damping: 14, stiffness: 185 } });
  const glow = interpolate(frame, [0, 26], [0.2, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <svg width="620" height="390" viewBox="0 0 620 390">
      {/* Monitor Stand */}
      <rect x="275" y="310" width="70" height="44" fill="#64748b" />
      <rect x="210" y="348" width="200" height="18" rx="6" fill="#94a3b8" />
      {/* Monitor Bezel */}
      <rect x="55" y="28" width="510" height="288" rx="14" fill="#2E4AE8" stroke="#EAE5D9" strokeWidth="10" opacity={glow} />
      {/* Popping Desktop Windows */}
      <g transform={`translate(180, 145) scale(${w1}) translate(-180, -145)`}>
        <rect x="85" y="60" width="210" height="145" rx="6" fill="#EAE5D9" stroke="#14171C" strokeWidth="4" />
        <rect x="85" y="60" width="210" height="28" rx="4" fill="#E63B2E" />
        <text x="190" y="150" textAnchor="middle" fill="#14171C" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono">DESKTOP ✓</text>
      </g>
      <g transform={`translate(425, 165) scale(${w2}) translate(-425, -165)`}>
        <rect x="320" y="95" width="215" height="145" rx="6" fill="#14171C" stroke="#FACC15" strokeWidth="4" />
        <rect x="320" y="95" width="215" height="26" fill="#FACC15" />
        <text x="427" y="182" textAnchor="middle" fill="#4ade80" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono">READY!</text>
      </g>
      {/* Taskbar */}
      <rect x="65" y="274" width="490" height="32" fill="#14171C" />
      <circle cx="92" cy="290" r="9" fill="#4ade80" />
    </svg>
  );
};

/**
 * 16. Familiar Home Desktop Monitor with Popping Icons, Clock & Cursor
 */
export const DesktopFamiliarSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const icons = [
    { x: 95, y: 65, col: "#38bdf8", lbl: "MY PC" },
    { x: 95, y: 145, col: "#FACC15", lbl: "FILES" },
    { x: 95, y: 225, col: "#4ade80", lbl: "APPS" },
  ];
  const curX = interpolate(frame, [8, 48], [390, 250], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const curY = interpolate(frame, [8, 48], [235, 138], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <svg width="620" height="390" viewBox="0 0 620 390">
      <rect x="275" y="310" width="70" height="44" fill="#64748b" />
      <rect x="210" y="348" width="200" height="18" rx="6" fill="#475569" />
      <rect x="55" y="28" width="510" height="288" rx="14" fill="#0F172A" stroke="#14171C" strokeWidth="10" />
      <rect x="70" y="42" width="480" height="232" fill="#1E3A8A" />
      {icons.map((ic, idx) => {
        const s = spring({ frame: Math.max(0, frame - idx * 5), fps: 30, config: { damping: 14, stiffness: 190 } });
        return (
          <g key={idx} transform={`translate(${ic.x}, ${ic.y}) scale(${s})`}>
            <rect x="0" y="0" width="44" height="44" rx="8" fill={ic.col} stroke="#14171C" strokeWidth="3" />
            <text x="22" y="60" textAnchor="middle" fill="#EAE5D9" fontSize="11" fontWeight="900" fontFamily="JetBrains Mono">{ic.lbl}</text>
          </g>
        );
      })}
      {/* Open Greeting Card on Desktop */}
      <rect x="195" y="78" width="320" height="150" rx="8" fill="#EAE5D9" stroke="#14171C" strokeWidth="4" />
      <rect x="195" y="78" width="320" height="28" rx="4" fill="#2E4AE8" />
      <text x="355" y="155" textAnchor="middle" fill="#14171C" fontSize="28" fontWeight="800" fontFamily="Hind Siliguri">স্বাগতম • ডেস্কটপ!</text>
      <text x="355" y="192" textAnchor="middle" fill="#E63B2E" fontSize="15" fontWeight="900" fontFamily="JetBrains Mono">YOUR FAMILIAR HOME SCREEN ✓</text>
      {/* Taskbar */}
      <rect x="70" y="274" width="480" height="32" fill="#14171C" />
      <circle cx="92" cy="290" r="8" fill="#38bdf8" />
      <text x="515" y="295" textAnchor="end" fill="#FACC15" fontSize="14" fontWeight="900" fontFamily="JetBrains Mono">10:00 AM</text>
      {/* Animated Cursor */}
      <polygon points={`${curX},${curY} ${curX},${curY + 34} ${curX + 10},${curY + 26} ${curX + 18},${curY + 40} ${curX + 24},${curY + 37} ${curX + 16},${curY + 23} ${curX + 28},${curY + 23}`} fill="#FACC15" stroke="#14171C" strokeWidth="2" />
    </svg>
  );
};

/**
 * 17. Rewind Callback Badge ("Remember the question from the intro?")
 */
export const HookQuestionCallbackSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const pulse = 1 + Math.abs(Math.sin(frame * 0.22)) * 0.08;
  const rot = -onTwos(frame, 2) * 3;
  return (
    <svg width="560" height="360" viewBox="0 0 560 360">
      <rect x="45" y="45" width="470" height="270" rx="16" fill="#0F172A" stroke="#FACC15" strokeWidth="6" />
      {/* Rewind Icon */}
      <g transform={`translate(145, 180) rotate(${rot})`}>
        <circle cx="0" cy="0" r="64" fill="none" stroke="#E63B2E" strokeWidth="10" strokeDasharray="30 12" />
      </g>
      <text x="145" y="194" textAnchor="middle" fill="#FACC15" fontSize="34" fontWeight="900" fontFamily="JetBrains Mono">00:26</text>
      {/* Question Mark Pulse */}
      <g transform={`translate(370, 175) scale(${pulse}) translate(-370, -175)`}>
        <circle cx="370" cy="175" r="76" fill="#E63B2E" stroke="#EAE5D9" strokeWidth="5" />
        <text x="370" y="212" textAnchor="middle" fill="#ffffff" fontSize="118" fontWeight="900" fontFamily="JetBrains Mono">?</text>
      </g>
      <text x="280" y="294" textAnchor="middle" fill="#38bdf8" fontSize="16" fontWeight="900" fontFamily="JetBrains Mono">
        REWIND TO INTRO QUESTION
      </text>
    </svg>
  );
};

/**
 * 18. Sleek Brushed-Metal Laptop Deck + Tactile Power Key Click Ripple (Hero Scene #1)
 */
export const HeroLaptopClickSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const f2 = onTwos(frame, 2);
    const reach = spring({ frame: Math.max(0, frame - 2), fps: 30, config: { damping: 16, stiffness: 165 } });
  const pressDip = frame >= 15 && frame <= 30 ? Math.sin(interpolate(frame, [15, 22, 30], [0, Math.PI / 2, Math.PI])) * 7 : 0;
  const clicked = frame >= 18;
  const loupePop = spring({ frame: Math.max(0, frame - 6), fps: 30, config: { damping: 14, stiffness: 185 } });

  const ring1 = interpolate(Math.max(0, frame - 18), [0, 38], [16, 72], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ring1Op = interpolate(Math.max(0, frame - 18), [0, 38], [0.95, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ring2 = interpolate(Math.max(0, frame - 26), [0, 38], [16, 60], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ring2Op = interpolate(Math.max(0, frame - 26), [0, 38], [0.85, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pulsePos = (f2 * 10) % 210;

  // Hand target on laptop keyboard power corner (x: 472, y: 294)
  const handTargetX = interpolate(reach, [0, 1], [275, 466]);
  const handTargetY = interpolate(reach, [0, 1], [278, 292]) + pressDip;

  return (
    <svg width="690" height="440" viewBox="0 0 690 440">
      {/* Studio Desk Surface */}
      <rect x="30" y="346" width="630" height="14" rx="4" fill="#334155" />
      <rect x="55" y="360" width="580" height="8" fill="#0F172A" />

      {/* Complete Seated Editorial Character (Left Side, Natural Pose) */}
      <g>
        {/* Chair Backrest */}
        <rect x="64" y="176" width="22" height="170" rx="8" fill="#1E293B" stroke="#475569" strokeWidth="3" />
        {/* Torso / Jacket */}
        <path d="M 100 192 Q 134 184 170 205 L 188 346 L 90 346 Z" fill="#2E4AE8" stroke="#0B0F17" strokeWidth="4" />
        {/* Head & Hair */}
        <circle cx="140" cy="144" r="34" fill="#D9A07E" stroke="#0B0F17" strokeWidth="4" />
        <path d="M 106 138 Q 114 98 156 106 Q 176 114 170 136 Q 146 124 106 138 Z" fill="#0B0F17" />
        {/* Collar */}
        <polygon points="126,186 156,186 146,206" fill="#EAE5D9" />
        {/* Extending Arm + Natural Hand Reaching Laptop Power Key */}
        <path
          d={`M 156 218 Q 290 246 ${handTargetX - 18} ${handTargetY - 4} L ${handTargetX} ${handTargetY}`}
          fill="none"
          stroke="#2E4AE8"
          strokeWidth="26"
          strokeLinecap="round"
        />
        <path
          d={`M 156 218 Q 290 246 ${handTargetX - 18} ${handTargetY - 4}`}
          fill="none"
          stroke="#1D4ED8"
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.6"
        />
        {/* Hand & Finger Tip Touching Power Key */}
        <circle cx={handTargetX - 4} cy={handTargetY} r="11" fill="#D9A07E" stroke="#0B0F17" strokeWidth="3" />
        <line
          x1={handTargetX}
          y1={handTargetY}
          x2={handTargetX + 18}
          y2={handTargetY + 6}
          stroke="#D9A07E"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </g>

      {/* Open Sleek Laptop on Desk (Center-Right, Clean & Uncluttered) */}
      <g>
        {/* Display Lid */}
        <polygon points="380,104 640,104 618,284 358,284" fill="#1E2430" stroke="#475569" strokeWidth="5" />
        <polygon points="392,118 626,118 606,272 372,272" fill="#06090F" stroke="#0F172A" strokeWidth="2" />
        <circle cx="510" cy="111" r="3" fill="#64748b" />
        <text x="500" y="200" textAnchor="middle" fill="#334155" fontSize="16" fontWeight="900" fontFamily="JetBrains Mono">
          [ SCREEN OFF ]
        </text>
        {/* Hinge LED */}
        <rect x="356" y="282" width="264" height="8" rx="3" fill="#334155" />
        <circle cx="378" cy="286" r="4" fill={clicked ? "#4ade80" : "#E63B2E"} />

        {/* Keyboard Base */}
        <polygon points="358,290 618,290 564,346 294,346" fill="#1E293B" stroke="#475569" strokeWidth="5" />
        {/* Keyboard Keys Area */}
        <polygon points="360,300 476,300 450,334 334,334" fill="#0F172A" />

        {/* Subtle Direct Shockwave Rings from Laptop Power Key */}
        {clicked && (
          <>
            <circle cx="492" cy="296" r={ring1 * 0.65} fill="none" stroke="#FACC15" strokeWidth="3" opacity={ring1Op} />
            <circle cx="492" cy="296" r={ring2 * 0.65} fill="none" stroke="#38bdf8" strokeWidth="2.5" opacity={ring2Op} />
          </>
        )}
        <circle cx="492" cy="296" r="7" fill={clicked ? "#FACC15" : "#E63B2E"} stroke="#ffffff" strokeWidth="2" />

        {/* Circuit Charge Spark Inside Laptop Base */}
        {clicked && (
          <line x1="492" y1="296" x2={Math.max(334, 492 - pulsePos * 0.72)} y2="330" stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="6 5" />
        )}
      </g>

      {/* Telemetry Status Pill */}
      <rect x="90" y="384" width="510" height="44" rx="6" fill="#0F172A" stroke={clicked ? "#4ade80" : "#334155"} strokeWidth="3" />
      <circle cx="118" cy="406" r="7" fill={clicked ? "#4ade80" : "#E63B2E"} />
      <text x="138" y="412" fill="#EAE5D9" fontSize="16" fontWeight="900" fontFamily="JetBrains Mono">
        {clicked ? "CLICK! • POWER RAIL WAKING ⚡" : "STANDBY READY • PRESSING POWER"}
      </text>
    </svg>
  );
};

/**
 * 19. PSU Standby (+5VSB) -> PS_ON# -> Main Rails (+3.3V, +5V, +12V)
 */
export const PsuStandbyWakeSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const f2 = onTwos(frame, 2);
  const pulse = (f2 * 10) % 210;
  const rails = [
    { lbl: "+5VSB STANDBY", sub: "সবসময় চালু (Power Button Wake)", col: "#FACC15", y: 65, delay: 0 },
    { lbl: "+3.3V RAIL", sub: "BIOS / UEFI ও Chipset", col: "#38bdf8", y: 145, delay: 8 },
    { lbl: "+5.0V RAIL", sub: "USB পোর্ট ও SSD লজিক", col: "#4ade80", y: 225, delay: 14 },
    { lbl: "+12.0V RAIL", sub: "CPU VRM (+1.2V) ও ফ্যান", col: "#E63B2E", y: 305, delay: 20 },
  ];

  return (
    <svg width="700" height="390" viewBox="0 0 700 390">
      {/* PSU / Battery Housing Left */}
      <rect x="20" y="55" width="185" height="280" rx="12" fill="#14171C" stroke="#E63B2E" strokeWidth="6" />
      <polygon points="118,120 92,175 116,175 104,225 144,160 116,160" fill="#FACC15" />
      <text x="112" y="268" textAnchor="middle" fill="#EAE5D9" fontSize="20" fontWeight="900" fontFamily="JetBrains Mono">PSU /</text>
      <text x="112" y="294" textAnchor="middle" fill="#38bdf8" fontSize="18" fontWeight="900" fontFamily="JetBrains Mono">BATTERY</text>

      {/* Rails & Animated Charge Pulses */}
      {rails.map((r, i) => {
        const active = frame >= r.delay;
        return (
          <g key={i} opacity={active ? 1 : 0.25}>
            <line x1="205" y1={r.y + 24} x2="385" y2={r.y + 24} stroke={r.col} strokeWidth="6" strokeDasharray="10 7" />
            {active && <circle cx={210 + ((pulse + i * 45) % 170)} cy={r.y + 24} r="8" fill={r.col} />}
            <rect x="385" y={r.y - 4} width="295" height="56" rx="8" fill="#14171C" stroke={r.col} strokeWidth="4" />
            <text x="404" y={r.y + 20} fill={r.col} fontSize="17" fontWeight="900" fontFamily="JetBrains Mono">{r.lbl}</text>
            <text x="404" y={r.y + 42} fill="#EAE5D9" fontSize="15" fontWeight="700" fontFamily="Hind Siliguri">{r.sub}</text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * 20. Motherboard Voltage Rail Distribution Schematic (+5VSB, +3.3V, +5V, +12V->1.2V VRM)
 */
export const PowerSupplyRailsSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const f2 = onTwos(frame, 2);
  const pulse = (f2 * 12) % 175;
  const targets = [
    { rail: "+5VSB", tag: "STANDBY", dest: "EC & Power Switch", note: "বুট শুরুর আগে থেকেই সচল", col: "#FACC15", y: 45 },
    { rail: "+3.3V", tag: "CHIPSET", dest: "BIOS / UEFI & RAM IO", note: "মেমোরি ও ফার্মওয়্যার পাওয়ার", col: "#38bdf8", y: 135 },
    { rail: "+5.0V", tag: "STORAGE", dest: "SSD / USB / SATA", note: "ড্রাইভ ও পেরিফেরাল ভোল্টেজ", col: "#4ade80", y: 225 },
    { rail: "+12V → 1.2V", tag: "VRM CORE", dest: "CPU & Graphics Core", note: "প্রসেসরের মূল ভারী বিদ্যুৎ", col: "#E63B2E", y: 315 },
  ];

  return (
    <svg width="740" height="400" viewBox="0 0 740 400">
      {/* Main Motherboard Edge Bus */}
      <rect x="18" y="32" width="175" height="350" rx="10" fill="#0F172A" stroke="#38bdf8" strokeWidth="5" />
      <text x="105" y="192" textAnchor="middle" fill="#FACC15" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono">ATX /</text>
      <text x="105" y="220" textAnchor="middle" fill="#EAE5D9" fontSize="18" fontWeight="900" fontFamily="JetBrains Mono">24-PIN BUS</text>

      {targets.map((t, idx) => {
        const s = spring({ frame: Math.max(0, frame - idx * 6), fps: 30, config: { damping: 16, stiffness: 185 } });
        return (
          <g key={idx} opacity={s}>
            <line x1="193" y1={t.y + 34} x2="345" y2={t.y + 34} stroke={t.col} strokeWidth="6" />
            <circle cx={200 + ((pulse + idx * 38) % 140)} cy={t.y + 34} r="8" fill="#ffffff" stroke={t.col} strokeWidth="3" />
            <rect x="208" y={t.y + 4} width="118" height="24" rx="4" fill={t.col} />
            <text x="267" y={t.y + 21} textAnchor="middle" fill="#14171C" fontSize="14" fontWeight="900" fontFamily="JetBrains Mono">{t.rail}</text>

            <rect x="345" y={t.y} width="375" height="68" rx="8" fill="#14171C" stroke={t.col} strokeWidth="4" />
            <text x="366" y={t.y + 26} fill={t.col} fontSize="14" fontWeight="900" fontFamily="JetBrains Mono">{t.tag} • {t.dest}</text>
            <text x="366" y={t.y + 52} fill="#EAE5D9" fontSize="19" fontWeight="700" fontFamily="Hind Siliguri">{t.note}</text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * 21. Digital Oscilloscope Square Wave Rising -> Latching POWER GOOD
 */
export const PowerGoodLatchSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const s = spring({ frame: Math.max(0, frame - 8), fps: 30, config: { damping: 12, stiffness: 200 } });
  const draw = interpolate(frame, [0, 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <svg width="640" height="320" viewBox="0 0 640 320">
      <rect x="20" y="20" width="600" height="280" rx="12" fill="#0B0E14" stroke="#10b981" strokeWidth="6" />
      {[80, 150, 220].map((y, i) => (
        <line key={i} x1="40" y1={y} x2="600" y2={y} stroke="rgba(16,185,129,0.18)" strokeWidth="2" strokeDasharray="8 6" />
      ))}
      <polyline
        fill="none"
        stroke="#4ade80"
        strokeWidth="8"
        points="45,235 205,235 225,85 595,85"
        strokeDasharray="720"
        strokeDashoffset={720 * (1 - draw)}
      />
      <text x="65" y="268" fill="#94a3b8" fontSize="16" fontWeight="900" fontFamily="JetBrains Mono">0V WAIT</text>
      <text x="235" y="65" fill="#FACC15" fontSize="16" fontWeight="900" fontFamily="JetBrains Mono">+5V PWR_OK (100–500ms ATX SPEC) ⚡</text>
      <g transform={`translate(410, 185) scale(${s}) translate(-410, -185)`}>
        <rect x="245" y="135" width="330" height="90" rx="8" fill="#10b981" />
        <text x="410" y="192" textAnchor="middle" fill="#0D0F13" fontSize="34" fontWeight="900" fontFamily="JetBrains Mono">✓ POWER GOOD</text>
      </g>
    </svg>
  );
};

/**
 * 22. Sweeping Radar Lock onto EFI Bootloader Sector
 */
export const RadarBootloaderSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const sweep = -40 + Math.sin(frame * 0.14) * 32;
    const lock = spring({ frame: Math.max(0, frame - 18), fps: 30, config: { damping: 14, stiffness: 180 } });

  return (
    <svg width="620" height="350" viewBox="0 0 620 350">
      <rect x="20" y="25" width="580" height="300" rx="14" fill="#0F172A" stroke="#38bdf8" strokeWidth="5" />
      {/* Concentric Disk Rings */}
      {[55, 95, 135].map((r, i) => (
        <circle key={i} cx="210" cy="175" r={r} fill="none" stroke="rgba(56,189,248,0.28)" strokeWidth="2.5" strokeDasharray="10 8" />
      ))}
      <g transform={`translate(210, 175) rotate(${sweep})`}>
        <polygon points="0,0 135,-36 135,36" fill="rgba(74,222,128,0.26)" />
        <line x1="0" y1="0" x2="135" y2="0" stroke="#4ade80" strokeWidth="4" />
      </g>
      <circle cx="210" cy="175" r="14" fill="#E63B2E" />
      {/* Locked Bootloader Target */}
      <g transform={`translate(455, 175) scale(${lock}) translate(-455, -175)`}>
        <rect x="335" y="95" width="240" height="160" rx="10" fill="#14171C" stroke="#FACC15" strokeWidth="5" />
        <text x="455" y="135" textAnchor="middle" fill="#4ade80" fontSize="14" fontWeight="900" fontFamily="JetBrains Mono">EFI SECTOR LOCKED ✓</text>
        <text x="455" y="178" textAnchor="middle" fill="#FACC15" fontSize="28" fontWeight="900" fontFamily="JetBrains Mono">BOOTLOADER</text>
        <text x="455" y="216" textAnchor="middle" fill="#94a3b8" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono">bootmgfw.efi / grub</text>
      </g>
    </svg>
  );
};

/**
 * 23. Bi-Directional Animated Hardware <-> Drivers <-> OS Kernel Bridge
 */
export const HardwareOsPacketBridgeSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const f2 = onTwos(frame, 2);
  const goRight = (f2 * 10) % 210;
  const goLeft = 210 - ((f2 * 10) % 210);

  return (
    <svg width="1540" height="220" viewBox="0 0 1540 220">
      {/* Left Hardware Box */}
      <rect x="20" y="30" width="380" height="160" rx="10" fill="#14171C" stroke="#E63B2E" strokeWidth="6" />
      <text x="210" y="96" textAnchor="middle" fill="#ffffff" fontSize="34" fontWeight="900" fontFamily="JetBrains Mono">HARDWARE</text>
      <text x="210" y="142" textAnchor="middle" fill="#94a3b8" fontSize="24" fontWeight="700" fontFamily="Hind Siliguri">মাউস • সাউন্ড • ওয়াই-ফাই</text>

      {/* Track Left <-> Center */}
      <line x1="400" y1="88" x2="600" y2="88" stroke="#38bdf8" strokeWidth="5" strokeDasharray="10 8" />
      <line x1="400" y1="132" x2="600" y2="132" stroke="#FACC15" strokeWidth="5" strokeDasharray="10 8" />
      <circle cx={400 + (goRight % 195)} cy="88" r="10" fill="#38bdf8" />
      <circle cx={400 + (goLeft % 195)} cy="132" r="10" fill="#FACC15" />

      {/* Center Translator Bridge */}
      <rect x="600" y="24" width="340" height="172" rx="10" fill="#FACC15" stroke="#14171C" strokeWidth="6" />
      <text x="770" y="96" textAnchor="middle" fill="#14171C" fontSize="30" fontWeight="900" fontFamily="JetBrains Mono">↔ DRIVERS ↔</text>
      <text x="770" y="144" textAnchor="middle" fill="#E63B2E" fontSize="26" fontWeight="800" fontFamily="Hind Siliguri">অনুবাদক ব্রিজ</text>

      {/* Track Center <-> Right */}
      <line x1="940" y1="88" x2="1140" y2="88" stroke="#38bdf8" strokeWidth="5" strokeDasharray="10 8" />
      <line x1="940" y1="132" x2="1140" y2="132" stroke="#4ade80" strokeWidth="5" strokeDasharray="10 8" />
      <circle cx={940 + (goRight % 195)} cy="88" r="10" fill="#38bdf8" />
      <circle cx={940 + (goLeft % 195)} cy="132" r="10" fill="#4ade80" />

      {/* Right OS Kernel Box */}
      <rect x="1140" y="30" width="380" height="160" rx="10" fill="#2E4AE8" stroke="#14171C" strokeWidth="6" />
      <text x="1330" y="96" textAnchor="middle" fill="#ffffff" fontSize="34" fontWeight="900" fontFamily="JetBrains Mono">OS KERNEL</text>
      <text x="1330" y="142" textAnchor="middle" fill="#EAE5D9" fontSize="24" fontWeight="700" fontFamily="Hind Siliguri">Windows / Linux</text>
    </svg>
  );
};


