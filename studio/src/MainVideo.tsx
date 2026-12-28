import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { loadAllFonts } from "./loadFonts";
import { SubtitleOverlay } from "./components/SubtitleOverlay";
import { FilmGrain } from "./components/FilmGrain";
import { Part5DisciplineScene } from "./components/Part5DisciplineScenes";
import storyboardData from "../storyboard/storyboard.json";

loadAllFonts();

interface BeatItem {
  id: number;
  type: string;
  label: string;
  title: string;
  from: number;
  to: number;
  sfx?: string | null;
}

export const MainVideo: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const beats = storyboardData as BeatItem[];

  return (
    <div style={{ position: "relative", width: 1080, height: 1920, backgroundColor: "#060912", overflow: "hidden" }}>
      <Audio
        src={staticFile("bgm_cinema_pad.mp3")}
        volume={(f) =>
          interpolate(f, [0, 20, Math.max(21, durationInFrames - 45), durationInFrames], [0, 0.11, 0.11, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />
      <Audio src={staticFile("voiceover_master.mp3")} />
      {beats.map((beat, idx) => (
        <Sequence key={beat.id} from={beat.from} durationInFrames={beat.to - beat.from}>
          {beat.sfx ? <Audio src={staticFile(`sfx/${beat.sfx}`)} volume={0.13} /> : null}
          <Part5DisciplineScene
            type={beat.type}
            label={beat.label}
            title={beat.title}
            durationInFrames={beat.to - beat.from}
            globalStartFrame={beat.from}
            totalDurationFrames={durationInFrames}
            beatIndex={idx}
            totalBeats={beats.length}
          />
        </Sequence>
      ))}
      <FilmGrain opacity={0.02} />
      <SubtitleOverlay />
    </div>
  );
};
