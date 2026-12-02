import React from "react";
import { Sequence, useVideoConfig } from "remotion";
import { loadAllFonts } from "./loadFonts";
import { SubtitleOverlay } from "./components/SubtitleOverlay";
import { FilmGrain } from "./components/FilmGrain";
import { PrintChrome } from "./components/PrintChrome";
import { EditorialCamera, EditorialHeadline } from "./components/EditorialProps";
import storyboardData from "../storyboard/storyboard.json";

loadAllFonts();

export const MainVideo: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const beats = storyboardData as Array<{
    id: number;
    from: number;
    to: number;
    key: string;
    chapter: string;
    theme: "charcoal" | "cream";
    headline?: string;
  }>;

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, backgroundColor: "#14171C", overflow: "hidden" }}>
      {beats.map((beat) => (
        <Sequence key={beat.id} from={beat.from} durationInFrames={beat.to - beat.from}>
          <PrintChrome
            theme={beat.theme}
            chapterTag={beat.chapter}
            globalStartFrame={beat.from}
            totalDurationFrames={durationInFrames}
          >
            <EditorialCamera durationInFrames={beat.to - beat.from} transition="dissolve">
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: 120 }}>
                <EditorialHeadline
                  text={beat.headline || "AI Video Studio"}
                  theme={beat.theme}
                  align="center"
                  size={68}
                />
              </div>
            </EditorialCamera>
          </PrintChrome>
        </Sequence>
      ))}
      <FilmGrain opacity={0.03} />
      <SubtitleOverlay />
    </div>
  );
};
