import React from "react";
import { interpolate, spring } from "remotion";
import { onTwos } from "./EditorialProps";

/**
 * Full-Stage Hero Diagram: HDD (3.5" Spinning Platter) vs SSD (M.2 NVMe Stick)
 */
export const HddVsSsdDiagramSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const spin = (frame * 11) % 360;
  const pulse = (frame * 12) % 240;
  const enter = spring({ frame, fps: 30, config: { damping: 16, stiffness: 170 } });

  return (
    <svg width="1360" height="580" viewBox="0 0 1360 580" style={{ opacity: enter }}>
      {/* HDD Chassis (Left) */}
      <g transform={`translate(0, ${interpolate(enter, [0, 1], [18, 0])})`}>
        <rect x="65" y="70" width="440" height="440" rx="22" fill="#1E293B" stroke="#E63B2E" strokeWidth="6" />
        <text x="285" y="116" textAnchor="middle" fill="#94A3B8" fontSize="20" fontWeight="800" fontFamily="JetBrains Mono">
          HARD DISK DRIVE
        </text>
        <g transform={`rotate(${spin} 285 280)`}>
          <circle cx="285" cy="280" r="130" fill="#CBD5E1" stroke="#EAE5D9" strokeWidth="5" />
          <circle cx="285" cy="280" r="92" fill="none" stroke="#64748B" strokeWidth="2.5" strokeDasharray="16 10" />
          <circle cx="285" cy="280" r="56" fill="none" stroke="#64748B" strokeWidth="2" strokeDasharray="10 8" />
          <circle cx="285" cy="280" r="28" fill="#14171C" stroke="#E2E8F0" strokeWidth="5" />
        </g>
        <g transform={`rotate(${Math.sin(frame * 0.2) * 8} 150 435)`}>
          <polygon points="145,425 270,300 285,314 168,448" fill="#EAE5D9" stroke="#14171C" strokeWidth="4" />
          <circle cx="277" cy="307" r="9" fill="#E63B2E" />
        </g>
        <circle cx="150" cy="435" r="22" fill="#E63B2E" />
        <text x="285" y="548" textAnchor="middle" fill="#EAE5D9" fontSize="28" fontWeight="800" fontFamily="Hind Siliguri">
          HDD • যান্ত্রিক ডিস্ক
        </text>
      </g>

      {/* Center VS Data Conduit */}
      <line x1="525" y1="290" x2="835" y2="290" stroke="#334155" strokeWidth="8" strokeDasharray="14 10" />
      <circle cx={535 + ((pulse * 1.25) % 290)} cy="290" r="11" fill="#38BDF8" />
      <circle cx="680" cy="290" r="46" fill="#E63B2E" stroke="#EAE5D9" strokeWidth="5" />
      <text x="680" y="302" textAnchor="middle" fill="#FFFFFF" fontSize="32" fontWeight="900" fontFamily="Plus Jakarta Sans">
        VS
      </text>

      {/* SSD Solid State PCB (Right) */}
      <g transform={`translate(0, ${interpolate(enter, [0, 1], [-18, 0])})`}>
        <rect x="855" y="85" width="440" height="410" rx="22" fill="#0F172A" stroke="#38BDF8" strokeWidth="6" />
        <text x="1075" y="132" textAnchor="middle" fill="#94A3B8" fontSize="20" fontWeight="800" fontFamily="JetBrains Mono">
          SOLID STATE DRIVE
        </text>
        {[170, 240, 310, 380].map((y, i) => {
          const active = Math.floor(frame / 6) % 4 === i;
          return (
            <g key={i}>
              <rect x="915" y={y} width="320" height="48" rx="6" fill={active ? "#1D4ED8" : "#1E293B"} stroke="#38BDF8" strokeWidth="2.5" />
              <rect x="935" y={y + 10} width="38" height="28" rx="3" fill={active ? "#FACC15" : "#4ADE80"} />
              <line x1="995" y1={y + 24} x2="1205" y2={y + 24} stroke="#38BDF8" strokeWidth="4" opacity={active ? 1 : 0.45} />
            </g>
          );
        })}
        {[910, 945, 980, 1015, 1050, 1085, 1120, 1155, 1190].map((px, idx) => (
          <rect key={idx} x={px} y="476" width="18" height="20" rx="2" fill="#FACC15" />
        ))}
        <text x="1075" y="548" textAnchor="middle" fill="#38BDF8" fontSize="28" fontWeight="800" fontFamily="Hind Siliguri">
          SSD • ফ্ল্যাশ চিপ
        </text>
      </g>
    </svg>
  );
};

/**
 * Full-Stage PC Cutaway: Primary Storage Vault (OS Core / Apps / User Data)
 */
export const PcInteriorVaultSVG: React.FC<{ frame: number; activeLayer?: 0 | 1 | 2 | 3 }> = ({ frame, activeLayer = 3 }) => {
  const pulseX = (frame * 12) % 340;
  const rows = [
    { badge: "OS CORE", title: "অপারেটিং সিস্টেম (Windows / Linux)", col: "#2E4AE8" },
    { badge: "APPS", title: "সফটওয়্যার ও প্রতিদিনের অ্যাপস", col: "#E63B2E" },
    { badge: "DATA", title: "ছবি, ডকুমেন্ট ও বড় ফাইল", col: "#16A34A" },
  ];

  return (
    <svg width="1460" height="580" viewBox="0 0 1460 580">
      {/* Cutaway Desktop Chassis */}
      <rect x="55" y="55" width="470" height="470" rx="18" fill="#0F172A" stroke="#38BDF8" strokeWidth="5" />
      <rect x="95" y="95" width="390" height="390" rx="10" fill="#14171C" stroke="#334155" strokeWidth="3" />
      {/* Motherboard grid + illuminated Storage bay */}
      <rect x="130" y="135" width="140" height="140" rx="8" fill="#1E293B" stroke="#475569" strokeWidth="3" />
      <text x="200" y="212" textAnchor="middle" fill="#94A3B8" fontSize="22" fontWeight="800" fontFamily="JetBrains Mono">
        CPU
      </text>
      <rect x="300" y="135" width="24" height="140" rx="3" fill="#2E4AE8" opacity="0.85" />
      <rect x="336" y="135" width="24" height="140" rx="3" fill="#2E4AE8" opacity="0.85" />
      <text x="330" y="302" textAnchor="middle" fill="#94A3B8" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono">
        RAM
      </text>
      {/* Glowing Primary Storage Module */}
      <rect x="130" y="340" width="320" height="105" rx="10" fill="#172554" stroke="#FACC15" strokeWidth="5" />
      <text x="290" y="388" textAnchor="middle" fill="#FACC15" fontSize="24" fontWeight="900" fontFamily="JetBrains Mono">
        PRIMARY STORAGE
      </text>
      <text x="290" y="422" textAnchor="middle" fill="#EAE5D9" fontSize="20" fontWeight="700" fontFamily="Hind Siliguri">
        SSD / HDD • মূল ভান্ডার
      </text>

      {/* High-Speed Conduit -> Stacked Vault Rows */}
      <line x1="450" y1="392" x2="645" y2="290" stroke="#38BDF8" strokeWidth="5" strokeDasharray="12 10" />
      <circle cx={460 + ((pulseX * 0.52) % 180)} cy={392 - ((pulseX * 0.28) % 98)} r="9" fill="#FACC15" />

      {rows.map((r, i) => {
        const y = 92 + i * 145;
        const lit = activeLayer === 3 || activeLayer === i;
        return (
          <g key={i} opacity={lit ? 1 : 0.35}>
            <rect x="650" y={y} width="745" height="112" rx="10" fill="#14171C" stroke={lit ? r.col : "#334155"} strokeWidth="5" />
            <rect x="650" y={y} width="14" height="112" rx="4" fill={r.col} />
            <rect x="690" y={y + 32} width="136" height="48" rx="6" fill={r.col} />
            <text x="758" y={y + 64} textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="900" fontFamily="JetBrains Mono">
              {r.badge}
            </text>
            <text x="858" y={y + 67} fill="#EAE5D9" fontSize="34" fontWeight="700" fontFamily="Hind Siliguri">
              {r.title}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Storage Boot & App Open Pipeline Diagram (Full-Width Animated Bus)
 */
export const StorageSpeedPipelineSVG: React.FC<{ frame: number; stage?: "q" | "bridge" | "lock" }> = ({ frame, stage = "lock" }) => {
  const pkgX = (frame * (stage === "lock" ? 18 : 11)) % 440;
  return (
    <svg width="1460" height="540" viewBox="0 0 1460 540">
      {/* Storage Vault Left */}
      <rect
        x="55"
        y="110"
        width="340"
        height="300"
        rx="16"
        fill="#14171C"
        stroke={stage === "lock" ? "#FACC15" : "#E63B2E"}
        strokeWidth={stage === "lock" ? "8" : "5"}
      />
      {[155, 228, 301].map((y, i) => (
        <g key={i}>
          <rect x="92" y={y} width="266" height="52" rx="6" fill={stage === "lock" ? "#1E3A8A" : "#1E293B"} />
          <circle cx="122" cy={y + 26} r="9" fill={stage === "lock" ? "#4ADE80" : "#FACC15"} />
          <rect x="150" y={y + 18} width="180" height="16" rx="3" fill="#94A3B8" />
        </g>
      ))}
      <text x="225" y="462" textAnchor="middle" fill={stage === "lock" ? "#FACC15" : "#EAE5D9"} fontSize="28" fontWeight="800" fontFamily="Hind Siliguri">
        {stage === "lock" ? "স্টোরেজের গতি ✓" : "স্টোরেজ ডিভাইস"}
      </text>

      {/* Center Interactive Data Conduit */}
      <rect x="415" y="226" width="540" height="58" rx="8" fill="#1E293B" stroke={stage === "bridge" ? "#FACC15" : "#38BDF8"} strokeWidth="4" />
      {[0, 145, 290, 410].map((off, idx) => {
        const px = 428 + ((pkgX + off) % 480);
        return <rect key={idx} x={px} y="238" width="48" height="34" rx="4" fill={idx % 2 === 0 ? "#38BDF8" : "#FACC15"} />;
      })}
      <text x="685" y="196" textAnchor="middle" fill="#FACC15" fontSize="24" fontWeight="900" fontFamily="JetBrains Mono">
        {stage === "q" ? "পিসি কত দ্রুত চলবে?" : stage === "bridge" ? "নির্ভর করে কিসের ওপর →" : "STORAGE SPEED = PC SPEED ✓"}
      </text>

      {/* Monitor / Workspace Reveal Right */}
      <rect x="975" y="85" width="420" height="310" rx="16" fill="#0F172A" stroke={stage === "q" ? "#FACC15" : "#2E4AE8"} strokeWidth="6" />
      <rect x="1008" y="118" width="354" height="244" rx="6" fill="#1E293B" />
      <rect x="1032" y="146" width="306" height="44" rx="4" fill="#2E4AE8" />
      <rect x="1032" y="210" width="184" height="126" rx="4" fill="#4ADE80" opacity={0.85} />
      <rect x="1234" y="210" width="104" height="126" rx="4" fill="#FACC15" opacity={0.85} />
      <rect x="1150" y="395" width="70" height="36" fill="#475569" />
      <rect x="1090" y="428" width="190" height="16" rx="6" fill="#334155" />
      <text x="1185" y="484" textAnchor="middle" fill="#EAE5D9" fontSize="28" fontWeight="800" fontFamily="Hind Siliguri">
        বুট ও অ্যাপ ওপেন
      </text>
    </svg>
  );
};

/**
 * Full-Stage HDD Platter Spinning Mechanics + Actuator Arm + Magnetic Poles
 */
export const HddPlatterMechanicsSVG: React.FC<{
  frame: number;
  localFrame?: number;
  variant: "platter" | "rpm_fast" | "magnetism" | "actuator";
  showBits?: boolean;
}> = ({ frame, localFrame = 0, variant, showBits = false }) => {
  const spinRate = variant === "rpm_fast" ? 28 : 14;
  const spin = (frame * spinRate) % 360;
  const armAngle = variant === "actuator" ? Math.sin(frame * 0.42) * 26 - 8 : Math.sin(frame * 0.16) * 10 - 10;
  const rpm =
    variant === "rpm_fast"
      ? 7200
      : Math.round(interpolate(localFrame, [0, 38], [5400, 7200], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <svg width="1380" height="620" viewBox="0 0 1380 620">
      {/* Main Hard Disk Cutaway Housing */}
      <rect x="110" y="40" width="540" height="535" rx="30" fill="#1E293B" stroke="#64748B" strokeWidth="8" />
      <circle cx="380" cy="300" r="215" fill="#0F172A" />

      {variant === "rpm_fast" && (
        <circle cx="380" cy="300" r="210" fill="none" stroke="#FACC15" strokeWidth="6" strokeDasharray="48 26" opacity={0.85} />
      )}

      {/* Giant Spinning Platter */}
      <g transform={`rotate(${spin} 380 300)`}>
        <circle cx="380" cy="300" r="198" fill="#CBD5E1" stroke="#EAE5D9" strokeWidth="6" />
        <circle cx="380" cy="300" r="154" fill="none" stroke="#64748B" strokeWidth="3" strokeDasharray="24 14" />
        <circle cx="380" cy="300" r="110" fill="none" stroke="#64748B" strokeWidth="2.5" strokeDasharray="18 12" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => (
          <g key={idx} transform={`rotate(${deg} 380 300)`}>
            <rect
              x="368"
              y="122"
              width="24"
              height="38"
              rx="4"
              fill={variant === "magnetism" ? (idx % 2 === 0 ? "#E63B2E" : "#2E4AE8") : "rgba(15,23,42,0.18)"}
            />
            {variant === "magnetism" && (
              <text x="380" y="148" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900" fontFamily="JetBrains Mono">
                {showBits ? (idx % 2 === 0 ? "1" : "0") : idx % 2 === 0 ? "N" : "S"}
              </text>
            )}
          </g>
        ))}
        <circle cx="380" cy="300" r="46" fill="#14171C" stroke="#E2E8F0" strokeWidth="6" />
      </g>

      {/* Mechanical Actuator Read/Write Head */}
      <g transform={`rotate(${armAngle} 195 495)`}>
        <polygon points="175,478 395,274 416,294 214,515" fill="#EAE5D9" stroke="#14171C" strokeWidth="5" />
        <circle cx="406" cy="284" r="14" fill={variant === "actuator" ? "#FACC15" : "#E63B2E"} />
        {variant === "actuator" && <circle cx="406" cy="284" r={24 + (frame % 10) * 1.4} fill="none" stroke="#FACC15" strokeWidth="3" opacity={0.7} />}
      </g>
      <circle cx="195" cy="495" r="36" fill="#E63B2E" stroke="#14171C" strokeWidth="6" />

      {/* Crisp Live Engineering Readout Card Right (Compact Labels — NO Essay Subtitles!) */}
      <rect x="740" y="95" width="540" height="425" rx="18" fill="#14171C" stroke={variant === "rpm_fast" ? "#4ADE80" : "#E63B2E"} strokeWidth="6" />
      <text x="1010" y="160" textAnchor="middle" fill="#94A3B8" fontSize="22" fontWeight="800" fontFamily="JetBrains Mono">
        HDD MECHANICAL SPEC
      </text>
      <text x="1010" y="268" textAnchor="middle" fill={variant === "rpm_fast" ? "#4ADE80" : "#FACC15"} fontSize="92" fontWeight="900" fontFamily="JetBrains Mono">
        {rpm}
      </text>
      <text x="1010" y="314" textAnchor="middle" fill="#EAE5D9" fontSize="28" fontWeight="800" fontFamily="JetBrains Mono">
        RPM SPIN
      </text>
      <line x1="800" y1="350" x2="1220" y2="350" stroke="#334155" strokeWidth="3" />
      <rect x="825" y="388" width="370" height="76" rx="8" fill={variant === "magnetism" ? "#2E4AE8" : variant === "rpm_fast" ? "#16A34A" : "#E63B2E"} />
      <text x="1010" y="436" textAnchor="middle" fill="#FFFFFF" fontSize="30" fontWeight="800" fontFamily="Hind Siliguri">
        {variant === "magnetism" ? "চুম্বকীয় ডেটা সংরক্ষণ" : variant === "actuator" ? "চলমান রিড-রাইট হেড" : variant === "rpm_fast" ? "ঘূর্ণন বাড়লে স্পিড বাড়ে" : "ঘূর্ণায়মান গোল প্লেট"}
      </text>
    </svg>
  );
};

/**
 * Full-Stage Pendrive -> Solid-State NAND Silicon Matrix
 */
export const PendriveToNandSVG: React.FC<{ frame: number; zoomChip?: boolean }> = ({ frame, zoomChip = false }) => {
  const activeIdx = Math.floor(frame / 6) % 8;
  const enter = spring({ frame, fps: 30, config: { damping: 16, stiffness: 175 } });

  return (
    <svg width="1420" height="580" viewBox="0 0 1420 580" style={{ opacity: enter }}>
      {/* Pendrive + SD Card Left */}
      <g opacity={zoomChip ? 0.55 : 1}>
        <rect x="75" y="180" width="220" height="250" rx="18" fill="#1E293B" stroke="#EAE5D9" strokeWidth="5" />
        <rect x="132" y="96" width="106" height="84" rx="6" fill="#CBD5E1" stroke="#14171C" strokeWidth="5" />
        <rect x="155" y="118" width="22" height="36" fill="#475569" />
        <rect x="193" y="118" width="22" height="36" fill="#475569" />
        <text x="185" y="480" textAnchor="middle" fill="#EAE5D9" fontSize="28" fontWeight="800" fontFamily="Hind Siliguri">
          পেনড্রাইভ / SD কার্ড
        </text>
      </g>

      {/* Flow Conduit */}
      <path d="M 335 290 L 470 290 M 440 260 L 470 290 L 440 320" stroke="#FACC15" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" />

      {/* High-Density NAND Flash PCB Right */}
      <g transform={zoomChip ? "scale(1.03) translate(-22, -10)" : undefined}>
        <rect x="515" y="80" width="840" height="400" rx="22" fill="#0F172A" stroke="#38BDF8" strokeWidth="6" />
        <text x="935" y="130" textAnchor="middle" fill="#38BDF8" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono">
          HIGH-SPEED NAND FLASH + IC CONTROLLER
        </text>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const x = 562 + col * 190;
          const y = 160 + row * 145;
          const lit = i === activeIdx || (zoomChip && i % 2 === 0);
          return (
            <g key={i}>
              <rect x={x} y={y} width="160" height="114" rx="10" fill={lit ? "#2E4AE8" : "#1E293B"} stroke={lit ? "#FACC15" : "#38BDF8"} strokeWidth="4" />
              <text x={x + 80} y={y + 66} textAnchor="middle" fill="#EAE5D9" fontSize="26" fontWeight="900" fontFamily="JetBrains Mono">
                NAND
              </text>
            </g>
          );
        })}
      </g>
      <text x="935" y="535" textAnchor="middle" fill="#4ADE80" fontSize="28" fontWeight="800" fontFamily="Hind Siliguri">
        শূন্য মুভিং পার্টস • সম্পূর্ণ সলিড-স্টেট চিপ
      </text>
    </svg>
  );
};

/**
 * Full-Stage 2.5" SATA vs Chewing-Gum M.2 NVMe Slot Installation
 */
export const SataVsNvmeFormSVG: React.FC<{ frame: number; localFrame?: number; focusNvme?: boolean; leapBadge?: boolean }> = ({
  frame,
  localFrame = 0,
  focusNvme = false,
  leapBadge = false,
}) => {
  const slideIn = focusNvme
    ? interpolate(localFrame, [0, 24], [110, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 0;
  const pulse = (frame * 14) % 300;

  return (
    <svg width="1440" height="580" viewBox="0 0 1440 580">
      {/* 2.5" SATA SSD Left */}
      <g opacity={focusNvme || leapBadge ? 0.45 : 1}>
        <rect x="75" y="100" width="430" height="330" rx="20" fill="#14171C" stroke="#94A3B8" strokeWidth="6" />
        <rect x="115" y="148" width="350" height="190" rx="8" fill="#1E293B" />
        <text x="290" y="232" textAnchor="middle" fill="#EAE5D9" fontSize="36" fontWeight="900" fontFamily="Plus Jakarta Sans">
          2.5" SATA SSD
        </text>
        <text x="290" y="282" textAnchor="middle" fill="#94A3B8" fontSize="24" fontWeight="800" fontFamily="JetBrains Mono">
          MAX ~550 MB/s
        </text>
        <text x="290" y="485" textAnchor="middle" fill="#94A3B8" fontSize="28" fontWeight="700" fontFamily="Hind Siliguri">
          কেবল দিয়ে সংযুক্ত পুরোনো ফরম্যাট
        </text>
      </g>

      {/* Arrow (+ Optional 25x Evolution Leap Pill) */}
      <path d="M 555 265 L 645 265 M 620 240 L 645 265 L 620 290" stroke="#FACC15" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {leapBadge && (
        <g>
          <rect x="520" y="172" width="160" height="44" rx="8" fill="#16A34A" stroke="#FACC15" strokeWidth="3" />
          <text x="600" y="202" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900" fontFamily="JetBrains Mono">
            UP TO 25x!
          </text>
        </g>
      )}

      {/* Direct Motherboard M.2 Socket Right */}
      <rect x="695" y="85" width="675" height="360" rx="20" fill="#0F172A" stroke="#2E4AE8" strokeWidth="5" />
      <text x="1032" y="135" textAnchor="middle" fill="#94A3B8" fontSize="20" fontWeight="800" fontFamily="JetBrains Mono">
        MOTHERBOARD DIRECT M.2 PCIe SLOT
      </text>
      {/* Socket Slot */}
      <rect x="745" y="218" width="54" height="136" rx="4" fill="#1E293B" stroke="#FACC15" strokeWidth="4" />

      {/* Chewing-gum slim M.2 NVMe Stick sliding smoothly into socket */}
      <g transform={`translate(${795 + slideIn}, 228)`}>
        <rect x="0" y="0" width="490" height="116" rx="10" fill="#14171C" stroke="#E63B2E" strokeWidth="5" />
        <rect x="40" y="22" width="84" height="72" rx="6" fill="#E63B2E" />
        <rect x="150" y="22" width="96" height="72" rx="6" fill="#2E4AE8" />
        <rect x="272" y="22" width="96" height="72" rx="6" fill="#2E4AE8" />
        <rect x="394" y="22" width="68" height="72" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="3" />
        {[14, 34, 54, 74, 94].map((py, idx) => (
          <rect key={idx} x="-18" y={py} width="18" height="10" fill="#FACC15" />
        ))}
      </g>

      {/* Fast Data Trace Under NVMe */}
      <line x1="780" y1="388" x2="1280" y2="388" stroke="#38BDF8" strokeWidth="6" strokeDasharray="14 10" />
      <circle cx={780 + pulse} cy="388" r="10" fill="#4ADE80" />

      <text x="1032" y="485" textAnchor="middle" fill="#38BDF8" fontSize="30" fontWeight="800" fontFamily="Hind Siliguri">
        চুইংগামের মতো সরু M.2 NVMe • সর্বোচ্চ ১৪,০০০ MB/s
      </text>
    </svg>
  );
};

/**
 * Full-Stage Dynamic Comparison Visuals:
 * 1) Drop/Shock Scratch vs Shockproof Shield
 * 2) Acoustic Vibration + Heat Ripples vs 0dB Cool Silicon
 * 3) Motor Power Drain vs Battery Endurance
 */
export const ComparisonPointGraphicSVG: React.FC<{
  mode: "durability" | "noise_heat" | "power";
  frame: number;
  step?: string;
}> = ({ mode, frame, step = "loss" }) => {
  const f2 = onTwos(frame, 2);

  if (mode === "durability") {
    const isIntro = step === "intro";
    const isMoving = step === "moving";
    const isDrop = step === "drop";
    const isLoss = step === "loss";

    const platterSpin = isMoving ? (frame * 16) % 360 : 0;
    const dropY = isDrop ? Math.min(26, frame * 1.4) : isLoss ? 26 : 0;
    const impactShake = isDrop && frame >= 12 ? Math.sin(frame * 2.1) * 9 : 0;
    const crackOpacity = isLoss ? 1 : isDrop && frame >= 14 ? 0.55 : 0;

    return (
      <svg width="1440" height="580" viewBox="0 0 1440 580">
        {/* Left: HDD Platter Progressive Story */}
        <g transform={`translate(${impactShake}, ${dropY})`}>
          <rect x="80" y="65" width="560" height="410" rx="22" fill={isLoss ? "#381217" : "#2A1215"} stroke="#E63B2E" strokeWidth="6" />
          <g transform={`rotate(${platterSpin} 360 255)`}>
            <circle cx="360" cy="255" r="130" fill="#94A3B8" stroke="#EAE5D9" strokeWidth="4" />
            <circle cx="360" cy="255" r="76" fill="none" stroke="#475569" strokeWidth="2.5" strokeDasharray="14 10" />
            <circle cx="360" cy="255" r="24" fill="#14171C" />
          </g>
          {crackOpacity > 0 && (
            <path
              d="M 275 180 L 350 250 L 325 275 L 435 335"
              fill="none"
              stroke="#E63B2E"
              strokeWidth="12"
              strokeLinecap="round"
              opacity={crackOpacity}
            />
          )}
          <g transform={isMoving ? `rotate(${Math.sin(frame * 0.35) * 14} 180 385)` : undefined}>
            <polygon points="180,385 335,260 350,275 205,405" fill="#EAE5D9" stroke="#14171C" strokeWidth="4" />
            <circle cx="342" cy="268" r="8" fill="#E63B2E" />
          </g>
          {isDrop && (
            <path d="M 360 28 L 360 60 M 342 46 L 360 62 L 378 46" stroke="#FACC15" strokeWidth="7" fill="none" strokeLinecap="round" />
          )}
          <rect x="150" y="410" width="420" height="48" rx="6" fill="#E63B2E" />
          <text x="360" y="443" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="800" fontFamily="Hind Siliguri">
            {isIntro
              ? "HDD • যান্ত্রিক চলমান অংশ"
              : isMoving
                ? "ভেতরে ঘূর্ণায়মান প্লেট ও সুই"
                : isDrop
                  ? "হাত থেকে পড়লে বা ধাক্কা লাগলে!"
                  : "ডেটা হারানোর ঝুঁকি অনেক বেশি ✗"}
          </text>
        </g>

        {/* Right: SSD Solid Chip Absorbs Zero Shock Damage */}
        <rect x="800" y="75" width="560" height="410" rx="22" fill="#0F172A" stroke="#4ADE80" strokeWidth="6" />
        <path
          d="M 1080 132 L 1185 174 V 264 C 1185 332 1080 385 1080 385 C 1080 385 975 332 975 264 V 174 Z"
          fill="#166534"
          stroke="#4ADE80"
          strokeWidth="6"
        />
        <path d="M 1038 258 L 1068 290 L 1128 220" fill="none" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="890" y="410" width="380" height="48" rx="6" fill="#16A34A" />
        <text x="1080" y="443" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="800" fontFamily="Hind Siliguri">
          শূন্য মুভিং পার্টস • সুরক্ষিত ডেটা ✓
        </text>
      </svg>
    );
  }

  if (mode === "noise_heat") {
    const wave = (f2 % 12) / 12;
    const heatRise = (frame * 3) % 60;
    const dbBar = 42 + Math.round(Math.sin(frame * 0.45) * 6);
    const isHeatFocus = step === "vibrate";

    return (
      <svg width="1440" height="580" viewBox="0 0 1440 580">
        {/* Left: Acoustic Vibration + Heat */}
        <rect x="80" y="70" width="560" height="430" rx="22" fill={isHeatFocus ? "#3B1316" : "#2A1215"} stroke="#E63B2E" strokeWidth="6" />
        <text x="360" y="128" textAnchor="middle" fill="#FACC15" fontSize="26" fontWeight="900" fontFamily="JetBrains Mono">
          {isHeatFocus ? "VIBRATION + THERMAL HEAT ↑" : `HDD • ${dbBar} dB NOISE`}
        </text>
        {/* Heat waves rising (intensify on vibrate/heat step) */}
        {[190, 290, 360, 430, 520].slice(0, isHeatFocus ? 5 : 3).map((hx, idx) => (
          <path
            key={idx}
            d={`M ${hx} ${210 - heatRise * 0.45} Q ${hx - 16} ${178 - heatRise * 0.45} ${hx} ${146 - heatRise * 0.45}`}
            fill="none"
            stroke={isHeatFocus ? "#EF4444" : "#FB923C"}
            strokeWidth={isHeatFocus ? "6" : "4.5"}
            opacity={isHeatFocus ? 0.95 : 0.6}
            strokeLinecap="round"
          />
        ))}
        {/* Live jitter waveform */}
        <polyline
          fill="none"
          stroke="#FB923C"
          strokeWidth="7"
          points={`135,295 190,${235 + wave * 45} 245,${355 - wave * 45} 300,${215 + wave * 40} 360,${365 - wave * 40} 420,${230 + wave * 35} 475,${345 - wave * 35} 585,295`}
        />
        <rect x="170" y="420" width="380" height="50" rx="6" fill="#E63B2E" />
        <text x="360" y="454" textAnchor="middle" fill="#FFFFFF" fontSize="25" fontWeight="800" fontFamily="Hind Siliguri">
          {isHeatFocus ? "কম্পন ও গরম তৈরি হয়!" : "চাকা ঘোরার কারণে হালকা শব্দ!"}
        </text>

        {/* Right: Calm Cool 0 dB SSD */}
        <rect x="800" y="70" width="560" height="430" rx="22" fill="#0F172A" stroke="#38BDF8" strokeWidth="6" />
        <text x="1080" y="128" textAnchor="middle" fill="#4ADE80" fontSize="26" fontWeight="900" fontFamily="JetBrains Mono">
          SSD • 0 dB SILENT &amp; COOL
        </text>
        <line x1="860" y1="295" x2="1300" y2="295" stroke="#38BDF8" strokeWidth="7" />
        <circle cx="1080" cy="295" r="24" fill="#0F172A" stroke="#4ADE80" strokeWidth="5" />
        <rect x="890" y="420" width="380" height="50" rx="6" fill="#2E4AE8" />
        <text x="1080" y="454" textAnchor="middle" fill="#FFFFFF" fontSize="25" fontWeight="800" fontFamily="Hind Siliguri">
          সম্পূর্ণ নিঃশব্দ ও কম গরম ✓
        </text>
      </svg>
    );
  }

  // Power Mode: Live Battery Endurance Duel
  const drain = Math.round(interpolate(frame, [0, 65], [80, 28], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const ssdBatt = Math.round(interpolate(frame, [0, 65], [95, 86], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <svg width="1440" height="580" viewBox="0 0 1440 580">
      {/* HDD Battery Drain */}
      <rect x="80" y="70" width="560" height="430" rx="22" fill="#1E293B" stroke="#E63B2E" strokeWidth="6" />
      <text x="360" y="128" textAnchor="middle" fill="#FB923C" fontSize="24" fontWeight="900" fontFamily="JetBrains Mono">
        HDD MOTOR POWER DRAW
      </text>
      <rect x="190" y="200" width="310" height="135" rx="14" fill="#0F172A" stroke="#EAE5D9" strokeWidth="6" />
      <rect x="500" y="238" width="24" height="58" rx="4" fill="#EAE5D9" />
      <rect x="206" y="216" width={drain * 2.75} height="103" rx="8" fill="#E63B2E" />
      <text x="345" y="280" textAnchor="middle" fill="#FFFFFF" fontSize="38" fontWeight="900" fontFamily="JetBrains Mono">
        {drain}%
      </text>
      <rect x="170" y="420" width="380" height="50" rx="6" fill="#E63B2E" />
      <text x="360" y="454" textAnchor="middle" fill="#FFFFFF" fontSize="25" fontWeight="800" fontFamily="Hind Siliguri">
        মোটর ঘোরাতে বেশি বিদ্যুৎ খরচ
      </text>

      {/* SSD Battery Endurance */}
      <rect x="800" y="70" width="560" height="430" rx="22" fill="#0F172A" stroke="#4ADE80" strokeWidth="6" />
      <text x="1080" y="128" textAnchor="middle" fill="#4ADE80" fontSize="24" fontWeight="900" fontFamily="JetBrains Mono">
        SSD BATTERY ENDURANCE
      </text>
      <rect x="910" y="200" width="310" height="135" rx="14" fill="#1E293B" stroke="#EAE5D9" strokeWidth="6" />
      <rect x="1220" y="238" width="24" height="58" rx="4" fill="#EAE5D9" />
      <rect x="926" y="216" width={ssdBatt * 2.75} height="103" rx="8" fill="#16A34A" />
      <text x="1065" y="280" textAnchor="middle" fill="#FFFFFF" fontSize="38" fontWeight="900" fontFamily="JetBrains Mono">
        {ssdBatt}%
      </text>
      <rect x="890" y="420" width="380" height="50" rx="6" fill="#16A34A" />
      <text x="1080" y="454" textAnchor="middle" fill="#FFFFFF" fontSize="25" fontWeight="800" fontFamily="Hind Siliguri">
        ল্যাপটপে বেশি ব্যাটারি ব্যাকআপ ✓
      </text>
    </svg>
  );
};

/**
 * Full-Screen 50/50 Boot Time Live Duel (Inspired by remotion_app_boot split_10s_5m)
 */
export const BootStopwatchDuelSVG: React.FC<{
  frame: number;
  phase?: "both" | "hdd_early" | "hdd_late" | "ssd_run" | "ssd_done";
}> = ({ frame, phase = "both" }) => {
  const hddSec =
    phase === "both"
      ? 0
      : phase === "hdd_early"
        ? Math.round(interpolate(frame, [0, 75], [8, 38], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))
        : phase === "hdd_late"
          ? Math.round(interpolate(frame, [0, 75], [38, 60], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))
          : 60;
  const ssdSec =
    phase === "ssd_done"
      ? 12
      : phase === "ssd_run"
        ? Math.round(interpolate(frame, [0, 48], [1, 12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))
        : 0;
  const hddBar =
    phase === "both"
      ? 16
      : phase === "hdd_early"
        ? Math.min(65, interpolate(frame, [0, 75], [16, 62], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))
        : 94;
  const ssdBar =
    phase === "ssd_done"
      ? 100
      : phase === "ssd_run"
        ? Math.min(100, interpolate(frame, [0, 48], [12, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))
        : 14;
  const hddFocus = phase === "hdd_early" || phase === "hdd_late";
  const ssdFocus = phase === "ssd_run" || phase === "ssd_done";

  return (
    <div style={{ position: "absolute", inset: 0, display: "flex" }}>
      {/* HDD Half */}
      <div
        style={{
          flex: 1,
          backgroundColor: "#1A1115",
          padding: "90px 85px 110px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          opacity: ssdFocus ? 0.45 : 1,
        }}
      >
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 22, fontWeight: 900, color: "#E63B2E", letterSpacing: "3px", marginBottom: 14 }}>
          HDD BOOT TEST • SLOW
        </div>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 168, fontWeight: 900, color: "#E63B2E", lineHeight: 0.92 }}>
          {phase === "both" ? "??s" : phase === "hdd_early" ? `${hddSec}s` : `${hddSec}s+`}
        </div>
        <div style={{ width: "100%", height: 22, backgroundColor: "rgba(255,255,255,0.12)", borderRadius: 4, marginTop: 28, overflow: "hidden" }}>
          <div style={{ width: `${hddBar}%`, height: "100%", backgroundColor: "#E63B2E" }} />
        </div>
        <div style={{ fontFamily: "'Hind Siliguri', sans-serif", fontSize: 44, fontWeight: 700, color: "#EAE5D9", marginTop: 24 }}>
          {phase === "both" ? "বুট হতে কত সময় লাগে?" : "৪০ থেকে ৬০+ সেকেন্ড অপেক্ষা"}
        </div>
      </div>

      <div style={{ width: 6, backgroundColor: "#FACC15" }} />

      {/* SSD Half */}
      <div
        style={{
          flex: 1,
          backgroundColor: "#0F1B33",
          padding: "90px 85px 110px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          opacity: hddFocus ? 0.35 : 1,
        }}
      >
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 22, fontWeight: 900, color: "#4ADE80", letterSpacing: "3px", marginBottom: 14 }}>
          SSD BOOT TEST • INSTANT
        </div>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 168, fontWeight: 900, color: "#4ADE80", lineHeight: 0.92 }}>
          {hddFocus ? "..." : phase === "both" ? "?s" : `${ssdSec}s`}
        </div>
        <div style={{ width: "100%", height: 22, backgroundColor: "rgba(255,255,255,0.12)", borderRadius: 4, marginTop: 28, overflow: "hidden" }}>
          <div style={{ width: `${ssdBar}%`, height: "100%", backgroundColor: "#4ADE80" }} />
        </div>
        <div style={{ fontFamily: "'Hind Siliguri', sans-serif", fontSize: 44, fontWeight: 700, color: "#EAE5D9", marginTop: 24 }}>
          {phase === "both" ? "চোখের পলকেই রেডি?" : "মাত্র ১০ থেকে ১৫ সেকেন্ডে রেডি ✓"}
        </div>
      </div>
    </div>
  );
};

/**
 * Full-Stage Progressive Axised Storage Speed Race Chart (1520px wide)
 */
export const StorageSpeedRaceChartSVG: React.FC<{
  frame: number;
  revealStage?: 0 | 1 | 2 | 3 | 4;
  animateBar?: boolean;
}> = ({ frame, revealStage = 4, animateBar = true }) => {
  const k = animateBar ? Math.min(1, frame / 22) : 1;
  const eased = 1 - Math.pow(1 - k, 3);

  const bars = [
    { idx: 1, label: "HDD", mb: "80–180 MB/s", pct: 6, col: "#E63B2E" },
    { idx: 2, label: "SATA SSD", mb: "500–550 MB/s", pct: 18, col: "#FACC15" },
    { idx: 3, label: "NVMe Gen4", mb: "3,500–7,500 MB/s", pct: 58, col: "#38BDF8" },
    { idx: 4, label: "NVMe Gen5", mb: "UP TO 14,000 MB/s", pct: 95, col: "#4ADE80" },
  ];

  return (
    <svg width="1520" height="620" viewBox="0 0 1520 620">
      <rect x="20" y="16" width="1480" height="588" rx="18" fill="#0F172A" stroke="#334155" strokeWidth="4" />
      <text x="215" y="72" fill="#94A3B8" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono">
        FILE COPY &amp; SEQUENTIAL READ BENCHMARK (MB/s)
      </text>

      {[140, 240, 340, 440].map((y, idx) => (
        <line key={idx} x1="210" y1={y} x2="1440" y2={y} stroke="rgba(148,163,184,0.22)" strokeWidth="2.5" strokeDasharray="8 8" />
      ))}
      <line x1="210" y1="100" x2="210" y2="510" stroke="#EAE5D9" strokeWidth="5" />
      <line x1="210" y1="510" x2="1445" y2="510" stroke="#EAE5D9" strokeWidth="5" />

      <text x="190" y="148" textAnchor="end" fill="#94A3B8" fontSize="18" fontWeight="800" fontFamily="JetBrains Mono">
        14 GB/s
      </text>
      <text x="190" y="248" textAnchor="end" fill="#94A3B8" fontSize="18" fontWeight="800" fontFamily="JetBrains Mono">
        7.5 GB/s
      </text>
      <text x="190" y="348" textAnchor="end" fill="#94A3B8" fontSize="18" fontWeight="800" fontFamily="JetBrains Mono">
        3.5 GB/s
      </text>
      <text x="190" y="510" textAnchor="end" fill="#94A3B8" fontSize="18" fontWeight="800" fontFamily="JetBrains Mono">
        0 MB/s
      </text>

      {bars.map((b, i) => {
        const x = 290 + i * 285;
        const maxH = 385;
        const visible = b.idx <= revealStage;
        const activeBar = b.idx === revealStage;
        const grow = activeBar ? eased : 1;
        const h = visible ? Math.max(20, (b.pct / 100) * maxH * grow) : 8;
        const y = 510 - h;
        return (
          <g key={b.label} opacity={visible ? 1 : 0.16}>
            <rect x={x} y={y} width="160" height={h} rx="6" fill={visible ? b.col : "#334155"} />
            {visible && (
              <text x={x + 80} y={y - 16} textAnchor="middle" fill={b.col} fontSize="24" fontWeight="900" fontFamily="JetBrains Mono">
                {b.mb}
              </text>
            )}
            <text x={x + 80} y="556" textAnchor="middle" fill={activeBar ? "#FFFFFF" : "#94A3B8"} fontSize="24" fontWeight="800" fontFamily="JetBrains Mono">
              {b.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Full-Stage Evergreen Price/Cost Ratio Scale (1x Cost/GB HDD vs 2x+ Cost/GB SSD)
 */
export const PriceRatioComparisonSVG: React.FC<{
  frame: number;
  step?: "question" | "hdd_crown" | "ratio";
}> = ({ frame, step = "ratio" }) => {
  const k = Math.min(1, frame / 24);
  const eased = 1 - Math.pow(1 - k, 3);
  const hddW = 420 * eased;
  const ssdW = 920 * eased;

  if (step === "question") {
    return (
      <svg width="1440" height="540" viewBox="0 0 1440 540">
        <rect x="40" y="45" width="1360" height="450" rx="20" fill="#14171C" stroke="#E2E8F0" strokeWidth="4" />
        <text x="720" y="136" textAnchor="middle" fill="#FACC15" fontSize="30" fontWeight="900" fontFamily="JetBrains Mono">
          SSD CHECKLIST • কোনো অসুবিধা কি আছে?
        </text>
        {[
          { lbl: "স্থায়িত্ব ✓", col: "#16A34A", x: 130 },
          { lbl: "নীরবতা ✓", col: "#16A34A", x: 435 },
          { lbl: "সুপারফাস্ট ✓", col: "#16A34A", x: 740 },
          { lbl: "দাম ?", col: "#E63B2E", x: 1045 },
        ].map((box, i) => (
          <g key={i}>
            <rect x={box.x} y="210" width="265" height="175" rx="14" fill="#1E293B" stroke={box.col} strokeWidth="6" />
            <text x={box.x + 132} y="310" textAnchor="middle" fill={box.col === "#E63B2E" ? "#FACC15" : "#4ADE80"} fontSize="42" fontWeight="900" fontFamily="Hind Siliguri">
              {box.lbl}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (step === "hdd_crown") {
    return (
      <svg width="1440" height="540" viewBox="0 0 1440 540">
        <rect x="40" y="45" width="1360" height="450" rx="20" fill="#14171C" stroke="#4ADE80" strokeWidth="5" />
        <text x="720" y="128" textAnchor="middle" fill="#4ADE80" fontSize="28" fontWeight="900" fontFamily="JetBrains Mono">
          WHERE HDD STILL WINS ✓
        </text>
        <rect x="190" y="185" width="1060" height="225" rx="16" fill="#0F172A" stroke="#4ADE80" strokeWidth="6" />
        <text x="720" y="276" textAnchor="middle" fill="#EAE5D9" fontSize="56" fontWeight="900" fontFamily="Hind Siliguri">
          HDD • কম খরচে বেশি স্টোরেজ ✓
        </text>
        <text x="720" y="346" textAnchor="middle" fill="#FACC15" fontSize="32" fontWeight="700" fontFamily="Hind Siliguri">
          এই একটা জায়গায় এখনো হার্ডডিস্ক এগিয়ে!
        </text>
      </svg>
    );
  }

  return (
    <svg width="1440" height="540" viewBox="0 0 1440 540">
      <rect x="40" y="45" width="1360" height="450" rx="20" fill="#14171C" stroke="#E2E8F0" strokeWidth="4" />
      <text x="105" y="114" fill="#FACC15" fontSize="24" fontWeight="900" fontFamily="JetBrains Mono">
        PRICE RATIO • সমান স্টোরেজে আনুমানিক খরচ
      </text>

      {/* HDD Bar */}
      <text x="105" y="198" fill="#4ADE80" fontSize="34" fontWeight="800" fontFamily="Hind Siliguri">
        HDD (একই বাজেটে বেশি স্টোরেজ)
      </text>
      <rect x="105" y="218" width={Math.max(24, hddW)} height="64" rx="8" fill="#16A34A" />
      <text x={132 + Math.max(24, hddW)} y="261" fill="#4ADE80" fontSize="34" fontWeight="900" fontFamily="JetBrains Mono">
        1x খরচ ✓
      </text>

      {/* SSD Bar */}
      <text x="105" y="346" fill="#FACC15" fontSize="34" fontWeight="800" fontFamily="Hind Siliguri">
        SSD (একই স্টোরেজে দ্বিগুণ বা বেশি)
      </text>
      <rect x="105" y="366" width={Math.max(24, ssdW)} height="64" rx="8" fill="#E63B2E" />
      <text x={132 + Math.max(24, ssdW)} y="409" fill="#FACC15" fontSize="34" fontWeight="900" fontFamily="JetBrains Mono">
        2x+ খরচ
      </text>
    </svg>
  );
};

/**
 * Full-Stage Smart Hybrid Combo Blueprint (256/512GB SSD = OS/Apps + 1TB+ HDD = Data)
 */
export const SmartHybridComboSVG: React.FC<{ frame: number; focusDrive?: "both" | "ssd" | "hdd" | "avoid_big_ssd" }> = ({
  frame,
  focusDrive = "both",
}) => {
  const pulse = (frame * 12) % 240;
  if (focusDrive === "avoid_big_ssd") {
    const enter = spring({ frame, fps: 30, config: { damping: 16, stiffness: 185 } });
    return (
      <svg width="1460" height="580" viewBox="0 0 1460 580" style={{ opacity: enter }}>
        {/* Left: Huge Expensive 1TB+ SSD (Avoid!) */}
        <rect x="115" y="75" width="580" height="420" rx="22" fill="#2A1215" stroke="#E63B2E" strokeWidth="7" />
        <rect x="160" y="118" width="265" height="50" rx="6" fill="#E63B2E" />
        <text x="292" y="151" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono">
          AVOID HUGE SSD ✗
        </text>
        <text x="160" y="238" fill="#EAE5D9" fontSize="54" fontWeight="900" fontFamily="Hind Siliguri">
          ১ TB+ বড় SSD
        </text>
        <text x="160" y="306" fill="#FCA5A5" fontSize="32" fontWeight="700" fontFamily="Hind Siliguri">
          ✗ একসাথে অনেক বাড়তি খরচ
        </text>
        <text x="160" y="358" fill="#94A3B8" fontSize="26" fontWeight="600" fontFamily="Hind Siliguri">
          বাজেট কম থাকলে কেনার দরকার নেই
        </text>
        {/* Bold Red Cross / Strike Pill */}
        <circle cx="620" cy="148" r="36" fill="#E63B2E" stroke="#EAE5D9" strokeWidth="4" />
        <path d="M 604 132 L 636 164 M 636 132 L 604 164" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />

        {/* Arrow -> Smart Windows SSD */}
        <path d="M 730 285 L 820 285 M 795 258 L 820 285 L 795 312" stroke="#FACC15" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />

        {/* Right Hint Card: Small Windows SSD */}
        <rect x="855" y="105" width="500" height="360" rx="22" fill="#0F172A" stroke="#38BDF8" strokeWidth="5" opacity="0.88" />
        <text x="1105" y="175" textAnchor="middle" fill="#38BDF8" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono">
          SMARTER ALTERNATIVE →
        </text>
        <text x="1105" y="255" textAnchor="middle" fill="#EAE5D9" fontSize="42" fontWeight="800" fontFamily="Hind Siliguri">
          ২৫৬ / ৫১২ GB SSD
        </text>
        <text x="1105" y="315" textAnchor="middle" fill="#4ADE80" fontSize="28" fontWeight="700" fontFamily="Hind Siliguri">
          + পুরোনো / সাশ্রয়ী HDD
        </text>
      </svg>
    );
  }
  return (
    <svg width="1460" height="580" viewBox="0 0 1460 580">
      {/* HDD Archive Drive Left (1st) */}
      <g opacity={focusDrive === "ssd" ? 0.45 : 1}>
        <rect x="65" y="80" width="600" height="410" rx="22" fill="#1E293B" stroke="#FACC15" strokeWidth={focusDrive === "hdd" ? "8" : "5"} />
        <rect x="110" y="122" width="230" height="50" rx="6" fill="#E63B2E" />
        <text x="225" y="155" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono">
          DRIVE D: • HDD
        </text>
        <text x="110" y="236" fill="#EAE5D9" fontSize="48" fontWeight="800" fontFamily="Hind Siliguri">
          ১ TB+ বড় HDD
        </text>
        <text x="110" y="304" fill="#FACC15" fontSize="30" fontWeight="700" fontFamily="Hind Siliguri">
          ✓ মুভি, ছবি ও প্রজেক্ট ফাইল
        </text>
        <text x="110" y="356" fill="#FACC15" fontSize="30" fontWeight="700" fontFamily="Hind Siliguri">
          ✓ বিশাল ডেটা ব্যাকআপ
        </text>
        <text x="110" y="430" fill="#94A3B8" fontSize="24" fontWeight="700" fontFamily="Hind Siliguri">
          কম বাজেটে বেশি জায়গা!
        </text>
      </g>

      {/* Plus Conduit */}
      <circle cx="730" cy="285" r="38" fill="#E63B2E" stroke="#EAE5D9" strokeWidth="4" />
      <text x="730" y="299" textAnchor="middle" fill="#FFFFFF" fontSize="48" fontWeight="900">
        +
      </text>
      <circle cx={680 + (pulse % 100)} cy="285" r="7" fill="#FACC15" opacity="0.7" />

      {/* SSD OS Drive Right (2nd — Windows Part) */}
      <g opacity={focusDrive === "hdd" ? 0.45 : 1}>
        <rect x="795" y="80" width="600" height="410" rx="22" fill="#0F172A" stroke="#38BDF8" strokeWidth={focusDrive === "ssd" ? "8" : "5"} />
        <rect x="840" y="122" width="230" height="50" rx="6" fill="#2E4AE8" />
        <text x="955" y="155" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono">
          DRIVE C: • SSD
        </text>
        <text x="840" y="236" fill="#EAE5D9" fontSize="48" fontWeight="800" fontFamily="Hind Siliguri">
          ২৫৬ / ৫১২ GB SSD
        </text>
        <text x="840" y="304" fill="#4ADE80" fontSize="30" fontWeight="700" fontFamily="Hind Siliguri">
          ✓ অপারেটিং সিস্টেম (Windows)
        </text>
        <text x="840" y="356" fill="#4ADE80" fontSize="30" fontWeight="700" fontFamily="Hind Siliguri">
          ✓ জরুরি সফটওয়্যার ও ব্রাউজার
        </text>
        <text x="840" y="430" fill="#38BDF8" fontSize="24" fontWeight="700" fontFamily="Hind Siliguri">
          সুপারফাস্ট স্পিডের চাবিকাঠি!
        </text>
      </g>
    </svg>
  );
};

/**
 * Hero Centered Reference-Style Comparison Table (1520px Full-Stage)
 */
export const HddVsSsdComparisonTableSVG: React.FC<{
  activeRow: number;
  frame: number;
  animateRow?: boolean;
}> = ({ activeRow, frame, animateRow = true }) => {
  const rows = [
    {
      idx: 1,
      feature: "স্থায়িত্ব ও নিরাপত্তা",
      hdd: "মুভিং পার্টস — ঝুঁকি বেশি ✗",
      ssd: "শূন্য মুভিং পার্টস — নিরাপদ ✓",
      winner: "ssd",
    },
    {
      idx: 2,
      feature: "শব্দ, কম্পন ও তাপ",
      hdd: "শব্দ, কম্পন ও গরম হয় ✗",
      ssd: "নিঃশব্দ ও কম গরম ✓",
      winner: "ssd",
    },
    {
      idx: 3,
      feature: "বিদ্যুৎ খরচ",
      hdd: "বেশি পাওয়ার খরচ ✗",
      ssd: "খুব কম বিদ্যুৎ লাগে ✓",
      winner: "ssd",
    },
    {
      idx: 4,
      feature: "বুট ও ফাইল স্পিড",
      hdd: "স্লো (৮০–১৮০ MB/s)",
      ssd: "সুপারফাস্ট (৫৫০–১৪K MB/s) ✓",
      winner: "ssd",
    },
    {
      idx: 5,
      feature: "দাম ও স্টোরেজ",
      hdd: "তুলনামূলক কম দাম ✓",
      ssd: "একই জায়গায় দ্বিগুণ+ দাম",
      winner: "hdd",
    },
  ];

  const W = 1520;
  const rowH = 92;
  const headerH = 82;
  const H = headerH + rows.length * rowH + 22;
  const col1 = 385;
  const col2 = 545;
  const col3 = W - col1 - col2;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <rect x="4" y="4" width={W - 8} height={H - 8} rx="12" fill="#14171C" stroke="#E2E8F0" strokeWidth="4" />
      <rect x="4" y="4" width={W - 8} height={headerH} rx="12" fill="#0F172A" />
      <rect x="4" y={headerH - 14} width={W - 8} height="18" fill="#0F172A" />
      <line x1={col1} y1="4" x2={col1} y2={H - 4} stroke="#334155" strokeWidth="2.5" />
      <line x1={col1 + col2} y1="4" x2={col1 + col2} y2={H - 4} stroke="#334155" strokeWidth="2.5" />

      <text x={col1 / 2} y={headerH * 0.62} textAnchor="middle" fill="#EAE5D9" fontSize={28} fontWeight="800" fontFamily="Hind Siliguri">
        তুলনার বিষয়
      </text>
      <text x={col1 + col2 / 2} y={headerH * 0.62} textAnchor="middle" fill="#E63B2E" fontSize={30} fontWeight="900" fontFamily="Plus Jakarta Sans">
        HDD (Hard Disk)
      </text>
      <text x={col1 + col2 + col3 / 2} y={headerH * 0.62} textAnchor="middle" fill="#38BDF8" fontSize={30} fontWeight="900" fontFamily="Plus Jakarta Sans">
        SSD (Solid State)
      </text>

      {rows.map((r, i) => {
        const y = headerH + i * rowH;
        const isReached = r.idx <= activeRow;
        const isCurrent = r.idx === activeRow;
        const enterScale = isCurrent && animateRow ? Math.min(1, frame / 10) : 1;
        const opacity = isReached ? 0.3 + 0.7 * enterScale : 0.16;
        const rowBg = isCurrent ? "rgba(250,204,21,0.14)" : i % 2 === 0 ? "#181C24" : "#12151C";

        return (
          <g key={r.idx} opacity={opacity}>
            <rect x="6" y={y} width={W - 12} height={rowH} fill={rowBg} />
            {isCurrent && <rect x="6" y={y} width="9" height={rowH} fill="#FACC15" />}
            <line x1="4" y1={y} x2={W - 4} y2={y} stroke="#28303D" strokeWidth="2" />

            <text x={28} y={y + rowH * 0.61} fill={isCurrent ? "#FACC15" : "#EAE5D9"} fontSize={26} fontWeight="800" fontFamily="Hind Siliguri">
              {r.idx}. {r.feature}
            </text>

            <text
              x={col1 + col2 / 2}
              y={y + rowH * 0.61}
              textAnchor="middle"
              fill={isReached ? (r.winner === "hdd" ? "#4ADE80" : "#FCA5A5") : "#475569"}
              fontSize={25}
              fontWeight="700"
              fontFamily="Hind Siliguri"
            >
              {isReached ? r.hdd : "— — —"}
            </text>

            <text
              x={col1 + col2 + col3 / 2}
              y={y + rowH * 0.61}
              textAnchor="middle"
              fill={isReached ? (r.winner === "ssd" ? "#4ADE80" : "#FACC15") : "#475569"}
              fontSize={25}
              fontWeight="700"
              fontFamily="Hind Siliguri"
            >
              {isReached ? r.ssd : "— — —"}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
