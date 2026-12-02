import React from "react";

/**
 * Lightweight zero-lag film vignette + subtle paper-grid grain overlay
 * following the AI Documentary Maker visual spec (#0B1320 dark mood without heavy SVG filters).
 */
export const FilmGrain: React.FC<{ opacity?: number }> = ({ opacity = 0.035 }) => {
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 140 }}>
      {/* Soft cinematic edge vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, rgba(11,19,32,0) 48%, rgba(4,7,14,0.68) 100%)",
        }}
      />
      {/* Ultra-light crisp repeating documentary dot/line texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity,
          backgroundImage:
            "radial-gradient(rgba(237,230,214,0.9) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
    </div>
  );
};
