import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { loadAllFonts } from "../loadFonts";
import { SubtitleOverlay, SubtitleSegment } from "./SubtitleOverlay";
import { FilmGrain } from "./FilmGrain";
import { EpisodeSceneProps } from "./ScenePrimitives";

loadAllFonts();

export interface EpisodeBeat {
  id: number;
  type: string;
  label: string;
  title: string;
  from: number;
  to: number;
  sfx?: string | null;
}

export const SeriesEpisodePlayer: React.FC<{
  audioFile: string;
  beats: EpisodeBeat[];
  subtitles: SubtitleSegment[];
  SceneComponent: React.FC<EpisodeSceneProps>;
  episodeNum?: number;
}> = ({ audioFile, beats, subtitles, SceneComponent, episodeNum }) => {
  const { durationInFrames } = useVideoConfig();

  return (
    <div style={{ position: "relative", width: 1080, height: 1920, backgroundColor: "#060912", overflow: "hidden" }}>
      <Audio
        loop
        src={staticFile("bgm_cinema_pad_long.mp3")}
        volume={(f) =>
          interpolate(f, [0, 20, Math.max(21, durationInFrames - 45), durationInFrames], [0, 0.11, 0.11, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />
      <Audio src={staticFile(audioFile)} />
      {beats.map((beat, idx) => (
        <Sequence key={beat.id} from={beat.from} durationInFrames={beat.to - beat.from}>
          {beat.sfx ? (
            <Audio
              src={staticFile(`sfx/${beat.sfx}`)}
              volume={
                beat.sfx === "alarm.wav" || beat.sfx === "applause_clap.wav"
                  ? 0.10
                  : beat.sfx === "storm_gust.wav" || beat.sfx === "sparkle_cascade.wav" || beat.sfx === "water_pour.wav"
                  ? 0.15
                  : 0.12
              }
            />
          ) : null}
          <SceneComponent
            type={beat.type}
            label={beat.label}
            title={beat.title}
            durationInFrames={beat.to - beat.from}
            globalStartFrame={beat.from}
            totalDurationFrames={durationInFrames}
            beatIndex={idx}
            totalBeats={beats.length}
            episodeNum={episodeNum}
          />
        </Sequence>
      ))}
      <FilmGrain opacity={0.02} />
      <SubtitleOverlay subtitles={subtitles} />
    </div>
  );
};
