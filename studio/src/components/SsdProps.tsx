import React from "react";
import { interpolate, spring } from "remotion";
import { onTwos } from "./EditorialProps";

/**
 * Hero Diagram: HDD (3.5" Spinning Platter) vs SSD (M.2 NVMe Stick) connected by data bus
 */
export const HddVsSsdDiagramSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const spin = (frame * 10) % 360;
  const pulse = (frame * 9) % 240;
  return (
    <svg width="780" height="440" viewBox="0 0 780 440">
      {/* HDD Unit (Left) */}
      <rect x="40" y="65" width="260" height="310" rx="14" fill="#1E293B" stroke="#E63B2E" strokeWidth="5" />
      <g transform={`rotate(${spin} 170 190)`}>
        <circle cx="170" cy="190" r="95" fill="#94A3B8" stroke="#EAE5D9" strokeWidth="4" />
        <circle cx="170" cy="190" r="60" fill="none" stroke="#475569" strokeWidth="2" strokeDasharray="10 8" />
        <circle cx="170" cy="190" r="24" fill="#14171C" stroke="#E2E8F0" strokeWidth="4" />
      </g>
      <polygon points="95,335 162,218 145,212 72,315" fill="#EAE5D9" stroke="#14171C" strokeWidth="3" />
      <circle cx="84" cy="325" r="14" fill="#E63B2E" />
      <text x="170" y="405" textAnchor="middle" fill="#EAE5D9" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono">
        HDD • যান্ত্রিক ডিস্ক
      </text>

      {/* Center VS Conduit */}
      <line x1="315" y1="220" x2="465" y2="220" stroke="#475569" strokeWidth="6" strokeDasharray="10 8" />
      <circle cx={315 + (pulse % 150)} cy="220" r="9" fill="#38BDF8" />
      <circle cx="390" cy="220" r="34" fill="#E63B2E" stroke="#EAE5D9" strokeWidth="4" />
      <text x="390" y="229" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900" fontFamily="JetBrains Mono">
        VS
      </text>

      {/* SSD M.2 + SATA Unit (Right) */}
      <rect x="480" y="75" width="260" height="290" rx="14" fill="#0F172A" stroke="#38BDF8" strokeWidth="5" />
      {[120, 175, 230, 285].map((y, i) => (
        <g key={i}>
          <rect x="520" y={y} width="180" height="36" rx="4" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
          <rect x="534" y={y + 8} width="26" height="20" rx="2" fill="#4ADE80" />
          <line x1="574" y1={y + 18} x2="682" y2={y + 18} stroke="#38BDF8" strokeWidth="3" opacity={0.7} />
        </g>
      ))}
      {/* Gold PCIe edge pins */}
      {[515, 535, 555, 575, 595, 615, 635, 655, 675].map((px, idx) => (
        <rect key={idx} x={px} y="348" width="12" height="17" fill="#FACC15" />
      ))}
      <text x="610" y="405" textAnchor="middle" fill="#38BDF8" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono">
        SSD • ফ্ল্যাশ চিপ
      </text>
    </svg>
  );
};

/**
 * Storage Boot & App Open Pipeline Diagram
 */
export const StorageSpeedPipelineSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const pkgX = (frame * 11) % 340;
  return (
    <svg width="780" height="380" viewBox="0 0 780 380">
      {/* Storage Vault Left */}
      <rect x="35" y="95" width="210" height="185" rx="10" fill="#14171C" stroke="#E63B2E" strokeWidth="5" />
      {[130, 178, 226].map((y, i) => (
        <g key={i}>
          <rect x="60" y={y} width="160" height="32" rx="4" fill="#1E293B" />
          <circle cx="80" cy={y + 16} r="6" fill={i === 0 ? "#4ADE80" : "#FACC15"} />
          <rect x="98" y={y + 11} width="102" height="10" rx="2" fill="#94A3B8" />
        </g>
      ))}
      <text x="140" y="315" textAnchor="middle" fill="#14171C" fontSize="20" fontWeight="900" fontFamily="Hind Siliguri">
        স্টোরেজ ডিভাইস
      </text>

      {/* High-speed Bus */}
      <rect x="245" y="168" width="275" height="36" rx="4" fill="#E2E8F0" stroke="#14171C" strokeWidth="3" />
      {[0, 90, 180].map((off, idx) => {
        const px = 255 + ((pkgX + off) % 245);
        return <rect key={idx} x={px} y="176" width="32" height="20" rx="3" fill={idx === 1 ? "#E63B2E" : "#2E4AE8"} />;
      })}

      {/* Monitor / App Launch Target Right */}
      <rect x="520" y="75" width="225" height="175" rx="10" fill="#0F172A" stroke="#2E4AE8" strokeWidth="5" />
      <rect x="540" y="96" width="185" height="132" rx="4" fill="#1E293B" />
      <rect x="556" y="114" width="152" height="26" rx="3" fill="#2E4AE8" />
      <rect x="556" y="152" width="90" height="58" rx="3" fill="#4ADE80" opacity={0.85} />
      <rect x="656" y="152" width="52" height="58" rx="3" fill="#FACC15" opacity={0.85} />
      <rect x="610" y="250" width="46" height="26" fill="#475569" />
      <rect x="572" y="274" width="122" height="12" rx="4" fill="#14171C" />
      <text x="632" y="315" textAnchor="middle" fill="#14171C" fontSize="20" fontWeight="900" fontFamily="Hind Siliguri">
        OS বুট ও ফাইল ওপেন
      </text>
    </svg>
  );
};

/**
 * HDD Platter Spinning Mechanics + Actuator Arm + Magnetic Polarity
 */
export const HddPlatterMechanicsSVG: React.FC<{
  frame: number;
  variant: "platter" | "rpm_fast" | "magnetism" | "actuator";
}> = ({ frame, variant }) => {
  const spinRate = variant === "rpm_fast" ? 24 : 14;
  const spin = (frame * spinRate) % 360;
  const armAngle = variant === "actuator" ? Math.sin(frame * 0.34) * 22 - 8 : Math.sin(frame * 0.16) * 12 - 12;
  const rpm =
    variant === "rpm_fast"
      ? 7200
      : Math.round(interpolate(frame, [0, 38], [5400, 7200], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <svg width="720" height="440" viewBox="0 0 720 440">
      {/* Main Hard Disk Metal Housing */}
      <rect x="85" y="35" width="380" height="370" rx="22" fill="#1E293B" stroke="#94A3B8" strokeWidth="6" />
      <circle cx="275" cy="215" r="145" fill="#0F172A" />

      {/* Speed motion arc when variant === 'rpm_fast' */}
      {variant === "rpm_fast" && (
        <circle cx="275" cy="215" r="142" fill="none" stroke="#FACC15" strokeWidth="4" strokeDasharray="36 22" opacity={0.75} />
      )}

      {/* Platter Rings */}
      <g transform={`rotate(${spin} 275 215)`}>
        <circle cx="275" cy="215" r="136" fill="#CBD5E1" stroke="#EAE5D9" strokeWidth="4" />
        <circle cx="275" cy="215" r="106" fill="none" stroke="#64748B" strokeWidth="2" strokeDasharray="18 12" />
        <circle cx="275" cy="215" r="76" fill="none" stroke="#64748B" strokeWidth="2" strokeDasharray="14 10" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => (
          <rect
            key={idx}
            x="268"
            y="95"
            width="14"
            height="24"
            rx="2"
            fill={variant === "magnetism" ? (idx % 2 === 0 ? "#E63B2E" : "#2E4AE8") : "rgba(15,23,42,0.18)"}
            transform={`rotate(${deg} 275 215)`}
          />
        ))}
        <circle cx="275" cy="215" r="34" fill="#14171C" stroke="#E2E8F0" strokeWidth="5" />
      </g>

      {/* Mechanical Actuator Read/Write Head */}
      <g transform={`rotate(${armAngle} 145 352)`}>
        <polygon points="132,340 278,196 292,208 158,365" fill="#EAE5D9" stroke="#14171C" strokeWidth="4" />
        <circle cx="285" cy="202" r="9" fill={variant === "actuator" ? "#FACC15" : "#E63B2E"} />
      </g>
      <circle cx="145" cy="352" r="26" fill="#E63B2E" stroke="#14171C" strokeWidth="5" />

      {/* Live Side Readout Card */}
      <rect x="492" y="70" width="205" height="300" rx="8" fill="#14171C" stroke={variant === "rpm_fast" ? "#4ADE80" : "#FACC15"} strokeWidth="4" />
      <text x="595" y="114" textAnchor="middle" fill="#94A3B8" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono">
        SPINDLE SPEED
      </text>
      <text x="595" y="166" textAnchor="middle" fill={variant === "rpm_fast" ? "#4ADE80" : "#FACC15"} fontSize="42" fontWeight="900" fontFamily="JetBrains Mono">
        {rpm}
      </text>
      <text x="595" y="198" textAnchor="middle" fill="#EAE5D9" fontSize="18" fontWeight="700" fontFamily="JetBrains Mono">
        RPM
      </text>
      <line x1="518" y1="224" x2="672" y2="224" stroke="#334155" strokeWidth="2" />
      <text x="595" y="262" textAnchor="middle" fill="#EAE5D9" fontSize="19" fontWeight="700" fontFamily="Hind Siliguri">
        {variant === "magnetism" ? "চুম্বকীয় ডেটা" : variant === "actuator" ? "রিড-রাইট হেড" : variant === "rpm_fast" ? "উচ্চ ঘূর্ণন গতি" : "স্পিনিং প্লেট"}
      </text>
      <rect x="524" y="292" width="142" height="44" rx="4" fill={variant === "magnetism" ? "#2E4AE8" : variant === "rpm_fast" ? "#16A34A" : "#E63B2E"} />
      <text x="595" y="321" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="800" fontFamily="JetBrains Mono">
        {variant === "magnetism" ? "N / S POLES" : variant === "actuator" ? "ACTUATOR" : variant === "rpm_fast" ? "HIGHER SPEED" : "5.4K - 7.2K"}
      </text>
    </svg>
  );
};

/**
 * Pendrive -> SD Card -> NAND Flash SSD Architecture
 */
export const PendriveToNandSVG: React.FC<{ frame: number; isDark?: boolean }> = ({ frame, isDark = true }) => {
  const activeIdx = Math.floor(frame / 10) % 6;
  const labelInk = isDark ? "#EAE5D9" : "#14171C";
  const accentInk = isDark ? "#38BDF8" : "#1D4ED8";
  return (
    <svg width="780" height="400" viewBox="0 0 780 400">
      {/* Pendrive Left */}
      <rect x="45" y="120" width="150" height="175" rx="12" fill="#1E293B" stroke={isDark ? "#EAE5D9" : "#14171C"} strokeWidth="4" />
      <rect x="85" y="65" width="70" height="55" rx="4" fill="#CBD5E1" stroke="#14171C" strokeWidth="4" />
      <rect x="102" y="80" width="14" height="22" fill="#475569" />
      <rect x="124" y="80" width="14" height="22" fill="#475569" />
      <text x="120" y="330" textAnchor="middle" fill={labelInk} fontSize="20" fontWeight="800" fontFamily="Hind Siliguri">
        পেনড্রাইভ / কার্ড
      </text>

      {/* Equal / Evolution Arrow */}
      <path d="M 225 200 L 295 200 M 275 180 L 295 200 L 275 220" stroke={isDark ? "#FACC15" : "#E63B2E"} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />

      {/* Solid State NAND PCB Array Right */}
      <rect x="330" y="65" width="405" height="250" rx="14" fill="#0F172A" stroke="#38BDF8" strokeWidth="5" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 365 + col * 118;
        const y = 98 + row * 102;
        const lit = i === activeIdx;
        return (
          <g key={i}>
            <rect x={x} y={y} width="96" height="78" rx="6" fill={lit ? "#2E4AE8" : "#1E293B"} stroke={lit ? "#FACC15" : "#38BDF8"} strokeWidth="3" />
            <text x={x + 48} y={y + 46} textAnchor="middle" fill="#EAE5D9" fontSize="18" fontWeight="900" fontFamily="JetBrains Mono">
              NAND
            </text>
          </g>
        );
      })}
      <text x="532" y="352" textAnchor="middle" fill={accentInk} fontSize="21" fontWeight="900" fontFamily="JetBrains Mono">
        SOLID-STATE IC CHIPS • শূন্য মুভিং পার্টস
      </text>
    </svg>
  );
};

/**
 * 2026 Form Factors: 2.5" SATA SSD vs M.2 NVMe SSD
 */
export const SataVsNvmeFormSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const glow = 0.65 + Math.sin(frame * 0.25) * 0.3;
  return (
    <svg width="780" height="400" viewBox="0 0 780 400">
      {/* 2.5" SATA Box */}
      <rect x="55" y="75" width="280" height="220" rx="14" fill="#14171C" stroke="#94A3B8" strokeWidth="5" />
      <rect x="85" y="108" width="220" height="125" rx="6" fill="#1E293B" />
      <text x="195" y="166" textAnchor="middle" fill="#EAE5D9" fontSize="26" fontWeight="900" fontFamily="JetBrains Mono">
        2.5" SATA SSD
      </text>
      <text x="195" y="205" textAnchor="middle" fill="#94A3B8" fontSize="18" fontWeight="700" fontFamily="JetBrains Mono">
        550 MB/s MAX
      </text>
      <text x="195" y="335" textAnchor="middle" fill="#14171C" fontSize="21" fontWeight="800" fontFamily="Hind Siliguri">
        কেবল কানেকশন (SATA)
      </text>

      {/* Chewing-gum slim M.2 NVMe */}
      <g transform="translate(425, 118)">
        <rect x="0" y="0" width="315" height="92" rx="8" fill="#0F172A" stroke="#E63B2E" strokeWidth="5" opacity={glow} />
        <rect x="24" y="18" width="62" height="56" rx="4" fill="#E63B2E" />
        <rect x="104" y="18" width="76" height="56" rx="4" fill="#2E4AE8" />
        <rect x="196" y="18" width="76" height="56" rx="4" fill="#2E4AE8" />
        {[12, 26, 40, 54, 68].map((py, idx) => (
          <rect key={idx} x="-14" y={py} width="14" height="9" fill="#FACC15" />
        ))}
      </g>
      <text x="580" y="260" textAnchor="middle" fill="#E63B2E" fontSize="26" fontWeight="900" fontFamily="JetBrains Mono">
        M.2 NVMe SSD
      </text>
      <text x="580" y="294" textAnchor="middle" fill="#2E4AE8" fontSize="20" fontWeight="900" fontFamily="JetBrains Mono">
        3,500 – 14,000 MB/s
      </text>
      <text x="580" y="335" textAnchor="middle" fill="#14171C" fontSize="21" fontWeight="800" fontFamily="Hind Siliguri">
        সরাসরি মাদারবোর্ড স্লট
      </text>
    </svg>
  );
};

/**
 * Difference 01/02/03 Reusable Comparison Icons: Durability | Sound & Heat | Power
 */
export const ComparisonPointGraphicSVG: React.FC<{
  mode: "durability" | "noise_heat" | "power";
  frame: number;
}> = ({ mode, frame }) => {
  const shake = mode === "durability" ? Math.sin(frame * 0.9) * 5 : 0;
  const f2 = onTwos(frame, 2);

  if (mode === "durability") {
    return (
      <svg width="780" height="390" viewBox="0 0 780 390">
        {/* Left: HDD Crash Risk */}
        <g transform={`translate(${shake}, 0)`}>
          <rect x="65" y="75" width="270" height="230" rx="14" fill="#1E293B" stroke="#E63B2E" strokeWidth="6" />
          <circle cx="200" cy="180" r="74" fill="#94A3B8" />
          <path d="M 170 150 L 230 210 M 230 150 L 170 210" stroke="#E63B2E" strokeWidth="12" strokeLinecap="round" />
          <text x="200" y="340" textAnchor="middle" fill="#E63B2E" fontSize="22" fontWeight="900" fontFamily="Hind Siliguri">
            HDD • ধাক্কায় নষ্টের ঝুঁকি!
          </text>
        </g>

        {/* Right: SSD Solid Shield */}
        <rect x="445" y="75" width="270" height="230" rx="14" fill="#0F172A" stroke="#4ADE80" strokeWidth="6" />
        <path d="M 580 112 L 640 136 V 192 C 640 232 580 264 580 264 C 580 264 520 232 520 192 V 136 Z" fill="#166534" stroke="#4ADE80" strokeWidth="5" />
        <path d="M 556 188 L 574 206 L 608 166" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <text x="580" y="340" textAnchor="middle" fill="#4ADE80" fontSize="22" fontWeight="900" fontFamily="Hind Siliguri">
          SSD • ড্যামেজ-প্রতিরোধী চিপ
        </text>
      </svg>
    );
  }

  if (mode === "noise_heat") {
    const wave = (f2 % 14) / 14;
    return (
      <svg width="780" height="390" viewBox="0 0 780 390">
        {/* Left: HDD Noise & Heat */}
        <rect x="65" y="75" width="270" height="230" rx="14" fill="#2A1215" stroke="#E63B2E" strokeWidth="6" />
        <polyline
          fill="none"
          stroke="#FB923C"
          strokeWidth="6"
          points={`95,180 125,${140 + wave * 30} 155,${220 - wave * 30} 185,${125 + wave * 25} 215,${230 - wave * 25} 245,${150 + wave * 20} 305,180`}
        />
        <text x="200" y="268" textAnchor="middle" fill="#FACC15" fontSize="24" fontWeight="900" fontFamily="JetBrains Mono">
          VIBRATION + HEAT
        </text>
        <text x="200" y="340" textAnchor="middle" fill="#E63B2E" fontSize="22" fontWeight="900" fontFamily="Hind Siliguri">
          HDD • শব্দ ও কম্পন হয়
        </text>

        {/* Right: SSD 0 dB Silent */}
        <rect x="445" y="75" width="270" height="230" rx="14" fill="#0F172A" stroke="#38BDF8" strokeWidth="6" />
        <line x1="485" y1="180" x2="675" y2="180" stroke="#38BDF8" strokeWidth="6" />
        <text x="580" y="268" textAnchor="middle" fill="#4ADE80" fontSize="24" fontWeight="900" fontFamily="JetBrains Mono">
          0 dB SILENT • COOL
        </text>
        <text x="580" y="340" textAnchor="middle" fill="#2E4AE8" fontSize="22" fontWeight="900" fontFamily="Hind Siliguri">
          SSD • সম্পূর্ণ নিঃশব্দ ও ঠান্ডা
        </text>
      </svg>
    );
  }

  // Power Mode
  const drain = interpolate(frame, [0, 60], [72, 34], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ssdBatt = interpolate(frame, [0, 60], [88, 80], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <svg width="780" height="390" viewBox="0 0 780 390">
      <rect x="65" y="75" width="270" height="230" rx="14" fill="#1E293B" stroke="#E63B2E" strokeWidth="6" />
      <rect x="125" y="135" width="150" height="72" rx="8" fill="#0F172A" stroke="#EAE5D9" strokeWidth="4" />
      <rect x="275" y="156" width="14" height="30" rx="2" fill="#EAE5D9" />
      <rect x="134" y="144" width={drain * 1.3} height="54" rx="4" fill="#E63B2E" />
      <text x="200" y="255" textAnchor="middle" fill="#FB923C" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono">
        HIGH MOTOR DRAW
      </text>
      <text x="200" y="340" textAnchor="middle" fill="#E63B2E" fontSize="22" fontWeight="900" fontFamily="Hind Siliguri">
        HDD • বেশি বিদ্যুৎ খরচ
      </text>

      <rect x="445" y="75" width="270" height="230" rx="14" fill="#0F172A" stroke="#4ADE80" strokeWidth="6" />
      <rect x="505" y="135" width="150" height="72" rx="8" fill="#1E293B" stroke="#EAE5D9" strokeWidth="4" />
      <rect x="655" y="156" width="14" height="30" rx="2" fill="#EAE5D9" />
      <rect x="514" y="144" width={ssdBatt * 1.45} height="54" rx="4" fill="#4ADE80" />
      <text x="580" y="255" textAnchor="middle" fill="#4ADE80" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono">
        LOW BATTERY DRAW
      </text>
      <text x="580" y="340" textAnchor="middle" fill="#4ADE80" fontSize="22" fontWeight="900" fontFamily="Hind Siliguri">
        SSD • ল্যাপটপের চার্জ বেশি টেকে
      </text>
    </svg>
  );
};

/**
 * Boot Time Live Duel Stopwatch: progressive HDD (40-60s+) vs SSD (10-15s LOCKED)
 */
export const BootStopwatchDuelSVG: React.FC<{
  frame: number;
  phase?: "hdd" | "ssd" | "both";
}> = ({ frame, phase = "both" }) => {
  const hddSec = phase === "ssd" ? 60 : Math.round(interpolate(frame, [2, 48], [12, 60], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const ssdSec = phase === "hdd" ? 0 : Math.round(interpolate(frame, [2, 26], [0, 12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const ssdLocked = phase !== "hdd" && frame >= 24;

  return (
    <svg width="840" height="390" viewBox="0 0 840 390">
      {/* HDD Card */}
      <rect x="40" y="55" width="350" height="280" rx="14" fill="#1E293B" stroke="#E63B2E" strokeWidth={phase === "hdd" ? "7" : "4"} opacity={phase === "ssd" ? 0.5 : 1} />
      <text x="215" y="106" textAnchor="middle" fill="#94A3B8" fontSize="20" fontWeight="800" fontFamily="JetBrains Mono">
        HDD BOOT TIME
      </text>
      <text x="215" y="218" textAnchor="middle" fill="#E63B2E" fontSize="86" fontWeight="900" fontFamily="JetBrains Mono">
        {hddSec}s+
      </text>
      <rect x="85" y="258" width="260" height="38" rx="4" fill="#E63B2E" />
      <text x="215" y="284" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="800" fontFamily="Hind Siliguri">
        ৪০ – ৬০+ সেকেন্ড অপেক্ষা!
      </text>

      {/* SSD Card */}
      <rect x="450" y="55" width="350" height="280" rx="14" fill="#0F172A" stroke="#4ADE80" strokeWidth={phase === "ssd" ? "7" : "4"} opacity={phase === "hdd" ? 0.35 : 1} />
      <text x="625" y="106" textAnchor="middle" fill="#94A3B8" fontSize="20" fontWeight="800" fontFamily="JetBrains Mono">
        SSD BOOT TIME
      </text>
      <text x="625" y="218" textAnchor="middle" fill="#4ADE80" fontSize="86" fontWeight="900" fontFamily="JetBrains Mono">
        {phase === "hdd" ? "..." : `${ssdSec}s`}
      </text>
      <rect x="495" y="258" width="260" height="38" rx="4" fill={ssdLocked ? "#16A34A" : "#1E293B"} />
      <text x="625" y="284" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="800" fontFamily="Hind Siliguri">
        মাত্র ১০ – ১৫ সেকেন্ডে রেডি ✓
      </text>
    </svg>
  );
};

/**
 * Progressive Axised Storage Transfer Speed Comparison Chart
 * revealStage 1=HDD, 2=+SATA, 3=+NVMe Gen4, 4=+NVMe Gen5 (14,000 MB/s)
 */
export const StorageSpeedRaceChartSVG: React.FC<{ frame: number; revealStage?: 1 | 2 | 3 | 4 }> = ({
  frame,
  revealStage = 4,
}) => {
  const k = Math.min(1, frame / 26);
  const eased = 1 - Math.pow(1 - k, 3);

  const bars = [
    { idx: 1, label: "HDD", mb: "80–180 MB/s", pct: 6, col: "#E63B2E" },
    { idx: 2, label: "SATA SSD", mb: "550 MB/s", pct: 16, col: "#FACC15" },
    { idx: 3, label: "NVMe Gen4", mb: "7,500 MB/s", pct: 58, col: "#38BDF8" },
    { idx: 4, label: "NVMe Gen5", mb: "14,000 MB/s", pct: 95, col: "#4ADE80" },
  ];

  return (
    <svg width="920" height="430" viewBox="0 0 920 430">
      <rect x="12" y="16" width="896" height="402" rx="12" fill="#0F172A" stroke="#334155" strokeWidth="3" />
      {[100, 175, 250, 325].map((y, idx) => (
        <line key={idx} x1="165" y1={y} x2="880" y2={y} stroke="rgba(148,163,184,0.25)" strokeWidth="2" strokeDasharray="6 6" />
      ))}
      <line x1="165" y1="60" x2="165" y2="355" stroke="#EAE5D9" strokeWidth="4" />
      <line x1="165" y1="355" x2="885" y2="355" stroke="#EAE5D9" strokeWidth="4" />

      <text x="152" y="106" textAnchor="end" fill="#94A3B8" fontSize="14" fontWeight="700" fontFamily="JetBrains Mono">
        14 GB/s
      </text>
      <text x="152" y="180" textAnchor="end" fill="#94A3B8" fontSize="14" fontWeight="700" fontFamily="JetBrains Mono">
        7.5 GB/s
      </text>
      <text x="152" y="255" textAnchor="end" fill="#94A3B8" fontSize="14" fontWeight="700" fontFamily="JetBrains Mono">
        3.5 GB/s
      </text>
      <text x="152" y="355" textAnchor="end" fill="#94A3B8" fontSize="14" fontWeight="700" fontFamily="JetBrains Mono">
        0 MB/s
      </text>

      {bars.map((b, i) => {
        const x = 210 + i * 168;
        const maxH = 275;
        const visible = b.idx <= revealStage;
        const activeBar = b.idx === revealStage;
        const grow = activeBar ? eased : 1;
        const h = visible ? Math.max(14, (b.pct / 100) * maxH * grow) : 6;
        const y = 355 - h;
        return (
          <g key={b.label} opacity={visible ? 1 : 0.2}>
            <rect x={x} y={y} width="96" height={h} rx="4" fill={visible ? b.col : "#334155"} />
            {visible && (
              <text x={x + 48} y={y - 12} textAnchor="middle" fill={b.col} fontSize="18" fontWeight="900" fontFamily="JetBrains Mono">
                {b.mb}
              </text>
            )}
            <text x={x + 48} y="388" textAnchor="middle" fill={activeBar ? "#FFFFFF" : "#94A3B8"} fontSize="18" fontWeight="800" fontFamily="JetBrains Mono">
              {b.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Smart 2026 Hybrid Budget Blueprint: 256/512GB SSD (OS & Apps) + HDD (Media & Archive)
 */
export const SmartHybridComboSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const enter = spring({ frame, fps: 30, config: { damping: 18, stiffness: 170 } });
  const slide = interpolate(enter, [0, 1], [20, 0]);
  return (
    <svg width="860" height="390" viewBox="0 0 860 390" style={{ transform: `translateY(${slide}px)` }}>
      {/* SSD OS Drive */}
      <rect x="40" y="60" width="350" height="270" rx="14" fill="#0F172A" stroke="#38BDF8" strokeWidth="6" />
      <rect x="65" y="88" width="160" height="36" rx="4" fill="#2E4AE8" />
      <text x="145" y="112" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="900" fontFamily="JetBrains Mono">
        DRIVE C: • SSD
      </text>
      <text x="65" y="168" fill="#EAE5D9" fontSize="34" fontWeight="800" fontFamily="Hind Siliguri">
        ২৫৬ / ৫১২ GB SSD
      </text>
      <text x="65" y="216" fill="#4ADE80" fontSize="23" fontWeight="700" fontFamily="Hind Siliguri">
        ✓ উইন্ডোজ + সব সফটওয়্যার
      </text>
      <text x="65" y="256" fill="#94A3B8" fontSize="19" fontWeight="600" fontFamily="Hind Siliguri">
        সাশ্রয়ী বাজেটে সর্বোচ্চ গতি!
      </text>

      {/* Plus Connector */}
      <circle cx="430" cy="195" r="28" fill="#E63B2E" />
      <text x="430" y="206" textAnchor="middle" fill="#FFFFFF" fontSize="38" fontWeight="900">
        +
      </text>

      {/* HDD Archive Drive */}
      <rect x="470" y="60" width="350" height="270" rx="14" fill="#1E293B" stroke="#FACC15" strokeWidth="6" />
      <rect x="495" y="88" width="160" height="36" rx="4" fill="#E63B2E" />
      <text x="575" y="112" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="900" fontFamily="JetBrains Mono">
        DRIVE D: • HDD
      </text>
      <text x="495" y="168" fill="#EAE5D9" fontSize="34" fontWeight="800" fontFamily="Hind Siliguri">
        ১ TB+ পুরোনো HDD
      </text>
      <text x="495" y="216" fill="#FACC15" fontSize="23" fontWeight="700" fontFamily="Hind Siliguri">
        ✓ মুভি, ছবি ও বড় ফাইল
      </text>
      <text x="495" y="256" fill="#94A3B8" fontSize="19" fontWeight="600" fontFamily="Hind Siliguri">
        কম খরচে বিশাল ব্যাকআপ!
      </text>
    </svg>
  );
};

/**
 * Evergreen Relative Cost Comparison SVG (1x Cost/GB HDD vs 2x+ Cost/GB SSD)
 */
export const PriceRatioComparisonSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const k = Math.min(1, frame / 28);
  const eased = 1 - Math.pow(1 - k, 3);
  const hddW = 210 * eased;
  const ssdW = 460 * eased;
  return (
    <svg width="780" height="390" viewBox="0 0 780 390">
      <rect x="35" y="45" width="710" height="300" rx="14" fill="#14171C" stroke="#E2E8F0" strokeWidth="3" />
      <text x="72" y="96" fill="#94A3B8" fontSize="17" fontWeight="800" fontFamily="JetBrains Mono">
        RELATIVE COST • সমান স্টোরেজের আনুমানিক খরচ
      </text>

      {/* HDD Row */}
      <text x="72" y="152" fill="#4ADE80" fontSize="24" fontWeight="800" fontFamily="Hind Siliguri">
        HDD (প্রতি জিবি সাশ্রয়ী)
      </text>
      <rect x="72" y="168" width={Math.max(16, hddW)} height="42" rx="4" fill="#4ADE80" />
      <text x={88 + Math.max(16, hddW)} y="197" fill="#4ADE80" fontSize="24" fontWeight="900" fontFamily="JetBrains Mono">
        1x খরচ
      </text>

      {/* SSD Row */}
      <text x="72" y="252" fill="#FACC15" fontSize="24" fontWeight="800" fontFamily="Hind Siliguri">
        SSD (একই স্টোরেজে দ্বিগুণ বা বেশি)
      </text>
      <rect x="72" y="268" width={Math.max(16, ssdW)} height="42" rx="4" fill="#E63B2E" />
      <text x={88 + Math.max(16, ssdW)} y="297" fill="#FACC15" fontSize="24" fontWeight="900" fontFamily="JetBrains Mono">
        2x+ খরচ
      </text>
    </svg>
  );
};

/**
 * Progressive Reference-Style Comparison Table: HDD vs SSD (5 Key Criteria)
 * Fills row-by-row (activeRow = 1..5) and displays full verdict matrix on summary (activeRow = 5).
 */
export const HddVsSsdComparisonTableSVG: React.FC<{
  activeRow: number;
  frame: number;
  compact?: boolean;
}> = ({ activeRow, frame, compact = false }) => {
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

  const W = compact ? 890 : 1520;
  const rowH = compact ? 68 : 84;
  const headerH = compact ? 62 : 76;
  const H = headerH + rows.length * rowH + 24;
  const col1 = compact ? 250 : 380;
  const col2 = compact ? 310 : 540;
  const col3 = W - col1 - col2;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      {/* Table Outer Shadow + Cream/Slate Frame */}
      <rect x="4" y="4" width={W - 8} height={H - 8} rx="8" fill="#14171C" stroke="#E2E8F0" strokeWidth="3" />

      {/* Header Row */}
      <rect x="4" y="4" width={W - 8} height={headerH} rx="8" fill="#0F172A" />
      <rect x="4" y={headerH - 12} width={W - 8} height="16" fill="#0F172A" />
      <line x1={col1} y1="4" x2={col1} y2={H - 4} stroke="#334155" strokeWidth="2" />
      <line x1={col1 + col2} y1="4" x2={col1 + col2} y2={H - 4} stroke="#334155" strokeWidth="2" />

      <text x={col1 / 2} y={headerH * 0.62} textAnchor="middle" fill="#EAE5D9" fontSize={compact ? 21 : 26} fontWeight="800" fontFamily="Hind Siliguri">
        তুলনার বিষয়
      </text>
      <text x={col1 + col2 / 2} y={headerH * 0.62} textAnchor="middle" fill="#E63B2E" fontSize={compact ? 22 : 28} fontWeight="900" fontFamily="Plus Jakarta Sans">
        HDD (Hard Disk)
      </text>
      <text x={col1 + col2 + col3 / 2} y={headerH * 0.62} textAnchor="middle" fill="#38BDF8" fontSize={compact ? 22 : 28} fontWeight="900" fontFamily="Plus Jakarta Sans">
        SSD (Solid State)
      </text>

      {rows.map((r, i) => {
        const y = headerH + i * rowH;
        const isReached = r.idx <= activeRow;
        const isCurrent = r.idx === activeRow;
        const enterScale = isCurrent ? Math.min(1, frame / 10) : 1;
        const opacity = isReached ? 0.25 + 0.75 * enterScale : 0.18;
        const rowBg = isCurrent ? "rgba(250,204,21,0.12)" : i % 2 === 0 ? "#181C24" : "#12151C";

        return (
          <g key={r.idx} opacity={opacity}>
            <rect x="6" y={y} width={W - 12} height={rowH} fill={rowBg} />
            {isCurrent && <rect x="6" y={y} width="7" height={rowH} fill="#FACC15" />}
            <line x1="4" y1={y} x2={W - 4} y2={y} stroke="#28303D" strokeWidth="2" />

            {/* Column 1: Feature */}
            <text
              x={22}
              y={y + rowH * 0.6}
              fill={isCurrent ? "#FACC15" : "#EAE5D9"}
              fontSize={compact ? 19 : 25}
              fontWeight="700"
              fontFamily="Hind Siliguri"
            >
              {r.idx}. {r.feature}
            </text>

            {/* Column 2: HDD */}
            <text
              x={col1 + col2 / 2}
              y={y + rowH * 0.6}
              textAnchor="middle"
              fill={isReached ? (r.winner === "hdd" ? "#4ADE80" : "#FCA5A5") : "#475569"}
              fontSize={compact ? 18 : 24}
              fontWeight="700"
              fontFamily="Hind Siliguri"
            >
              {isReached ? r.hdd : "— — —"}
            </text>

            {/* Column 3: SSD */}
            <text
              x={col1 + col2 + col3 / 2}
              y={y + rowH * 0.6}
              textAnchor="middle"
              fill={isReached ? (r.winner === "ssd" ? "#4ADE80" : "#FACC15") : "#475569"}
              fontSize={compact ? 18 : 24}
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
