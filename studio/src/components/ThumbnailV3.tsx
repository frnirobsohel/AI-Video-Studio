import React from "react";
import { Img, staticFile } from "remotion";
import { loadAllFonts } from "../loadFonts";

loadAllFonts();

export interface ThumbnailProps {
  bgMedia?: string;
  kicker?: string;
  headlineTop?: string;
  highlightHook?: string;
  subHook?: string;
}

export const ThumbnailV3: React.FC<ThumbnailProps> = ({
  bgMedia,
  kicker = "AI VIDEO STUDIO",
  headlineTop = "গল্পের পেছনের",
  highlightHook = "আসল সত্য!",
  subHook = "রিয়েল ফ্যাক্টস ও পূর্ণ বিশ্লেষণ",
}) => {
  return (
    <div
      style={{
        position: "relative",
        width: 1280,
        height: 720,
        backgroundColor: "#070B14",
        overflow: "hidden",
      }}
    >
      {/* Subtle blueprint radial light + grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 76% 42%, rgba(46,74,232,0.30) 0%, rgba(230,59,46,0.12) 40%, rgba(7,11,20,0.96) 80%)",
        }}
      />

      {bgMedia && (
        <>
          <Img
            src={staticFile(bgMedia)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, rgba(7,11,20,0.96) 0%, rgba(7,11,20,0.88) 48%, rgba(7,11,20,0.42) 78%, rgba(7,11,20,0.18) 100%)",
            }}
          />
        </>
      )}

      {/* Top accent bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          background: "linear-gradient(90deg, #E63B2E 0%, #F2A541 60%, #FACC15 100%)",
        }}
      />

      {/* Left Hook Column (bottom-right kept completely clear for YouTube duration badge) */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 58,
          bottom: 58,
          width: 780,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignSelf: "flex-start",
            alignItems: "center",
            gap: 12,
            padding: "8px 20px",
            backgroundColor: "#E63B2E",
            borderRadius: 6,
            boxShadow: "0 10px 26px rgba(230,59,46,0.45)",
          }}
        >
          <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: "#ffffff" }} />
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 20,
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "1.5px",
            }}
          >
            {kicker}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontFamily: "'Hind Siliguri', 'Noto Sans Bengali', sans-serif",
              fontSize: 64,
              fontWeight: 700,
              color: "#EAE5D9",
              lineHeight: 1.15,
              letterSpacing: "0px",
            }}
          >
            {headlineTop}
          </div>

          <div
            style={{
              display: "inline-block",
              alignSelf: "flex-start",
              backgroundColor: "#FACC15",
              padding: "12px 28px",
              borderRadius: 6,
              boxShadow: "0 14px 36px rgba(0,0,0,0.45)",
            }}
          >
            <span
              style={{
                fontFamily: "'Hind Siliguri', 'Noto Sans Bengali', sans-serif",
                fontSize: 74,
                fontWeight: 700,
                color: "#090D16",
                lineHeight: 1.1,
                letterSpacing: "0px",
                whiteSpace: "nowrap",
              }}
            >
              {highlightHook}
            </span>
          </div>

          <div
            style={{
              fontFamily: "'Hind Siliguri', 'Noto Sans Bengali', sans-serif",
              fontSize: 32,
              fontWeight: 600,
              color: "#CBD5E1",
              letterSpacing: "0px",
              marginTop: 4,
            }}
          >
            {subHook}
          </div>
        </div>
      </div>
    </div>
  );
};
