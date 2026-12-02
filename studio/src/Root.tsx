import React from "react";
import { Composition, Still } from "remotion";
import { MainVideo } from "./MainVideo";
import { ThumbnailV3 } from "./components/ThumbnailV3";
import storyboardData from "../storyboard/storyboard.json";

const lastBeat = (storyboardData as Array<{ to: number }>).slice(-1)[0];
const TOTAL_FRAMES = lastBeat ? lastBeat.to : 180;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="MainVideo" component={MainVideo} durationInFrames={TOTAL_FRAMES} fps={60} width={1920} height={1080} />
      <Still id="VideoThumbnail" component={ThumbnailV3} width={1280} height={720} />
    </>
  );
};
