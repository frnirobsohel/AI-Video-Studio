import React from "react";
import { Composition, Still } from "remotion";
import { SeriesEpisodePlayer, EpisodeBeat } from "./components/SeriesEpisodePlayer";
import { SubtitleSegment } from "./components/SubtitleOverlay";
import { ThumbnailV3 } from "./components/ThumbnailV3";
import { Part6Scenes } from "./components/Part6Scenes";
import { Part7Scenes } from "./components/Part7Scenes";
import { Part8Scenes } from "./components/Part8Scenes";
import { Part9Scenes } from "./components/Part9Scenes";
import { Part10Scenes } from "./components/Part10Scenes";
import { Part11Scenes } from "./components/Part11Scenes";
import { Part12Scenes } from "./components/Part12Scenes";
import { Part13Scenes } from "./components/Part13Scenes";
import { Part14Scenes } from "./components/Part14Scenes";

import sb06 from "../storyboard/storyboard_part06.json";
import sb07 from "../storyboard/storyboard_part07.json";
import sb08 from "../storyboard/storyboard_part08.json";
import sb09 from "../storyboard/storyboard_part09.json";
import sb10 from "../storyboard/storyboard_part10.json";
import sb11 from "../storyboard/storyboard_part11.json";
import sb12 from "../storyboard/storyboard_part12.json";
import sb13 from "../storyboard/storyboard_part13.json";
import sb14 from "../storyboard/storyboard_part14.json";

import sub06 from "./data/subtitles_part06.json";
import sub07 from "./data/subtitles_part07.json";
import sub08 from "./data/subtitles_part08.json";
import sub09 from "./data/subtitles_part09.json";
import sub10 from "./data/subtitles_part10.json";
import sub11 from "./data/subtitles_part11.json";
import sub12 from "./data/subtitles_part12.json";
import sub13 from "./data/subtitles_part13.json";
import sub14 from "./data/subtitles_part14.json";

const dur = (sb: Array<{ to: number }>) => sb[sb.length - 1]?.to || 180;

const Part06Comp: React.FC = () => (
  <SeriesEpisodePlayer episodeNum={6} audioFile="audio/part06_vo.mp3" beats={sb06 as EpisodeBeat[]} subtitles={sub06 as SubtitleSegment[]} SceneComponent={Part6Scenes} />
);
const Part07Comp: React.FC = () => (
  <SeriesEpisodePlayer episodeNum={7} audioFile="audio/part07_vo.mp3" beats={sb07 as EpisodeBeat[]} subtitles={sub07 as SubtitleSegment[]} SceneComponent={Part7Scenes} />
);
const Part08Comp: React.FC = () => (
  <SeriesEpisodePlayer episodeNum={8} audioFile="audio/part08_vo.mp3" beats={sb08 as EpisodeBeat[]} subtitles={sub08 as SubtitleSegment[]} SceneComponent={Part8Scenes} />
);
const Part09Comp: React.FC = () => (
  <SeriesEpisodePlayer episodeNum={9} audioFile="audio/part09_vo.mp3" beats={sb09 as EpisodeBeat[]} subtitles={sub09 as SubtitleSegment[]} SceneComponent={Part9Scenes} />
);
const Part10Comp: React.FC = () => (
  <SeriesEpisodePlayer episodeNum={10} audioFile="audio/part10_vo.mp3" beats={sb10 as EpisodeBeat[]} subtitles={sub10 as SubtitleSegment[]} SceneComponent={Part10Scenes} />
);
const Part11Comp: React.FC = () => (
  <SeriesEpisodePlayer episodeNum={11} audioFile="audio/part11_vo.mp3" beats={sb11 as EpisodeBeat[]} subtitles={sub11 as SubtitleSegment[]} SceneComponent={Part11Scenes} />
);
const Part12Comp: React.FC = () => (
  <SeriesEpisodePlayer episodeNum={12} audioFile="audio/part12_vo.mp3" beats={sb12 as EpisodeBeat[]} subtitles={sub12 as SubtitleSegment[]} SceneComponent={Part12Scenes} />
);
const Part13Comp: React.FC = () => (
  <SeriesEpisodePlayer episodeNum={13} audioFile="audio/part13_vo.mp3" beats={sb13 as EpisodeBeat[]} subtitles={sub13 as SubtitleSegment[]} SceneComponent={Part13Scenes} />
);
const Part14Comp: React.FC = () => (
  <SeriesEpisodePlayer episodeNum={14} audioFile="audio/part14_vo.mp3" beats={sb14 as EpisodeBeat[]} subtitles={sub14 as SubtitleSegment[]} SceneComponent={Part14Scenes} />
);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Part06-SilentDiscipline" component={Part06Comp} durationInFrames={dur(sb06)} fps={30} width={1080} height={1920} />
      <Composition id="Part07-ProtectNewbornDream" component={Part07Comp} durationInFrames={dur(sb07)} fps={30} width={1080} height={1920} />
      <Composition id="Part08-WriteGoalsDaily" component={Part08Comp} durationInFrames={dur(sb08)} fps={30} width={1080} height={1920} />
      <Composition id="Part09-SelfTalkSilence" component={Part09Comp} durationInFrames={dur(sb09)} fps={30} width={1080} height={1920} />
      <Composition id="Part10-InvisibleProgress" component={Part10Comp} durationInFrames={dur(sb10)} fps={30} width={1080} height={1920} />
      <Composition id="Part11-NoApprovalNeeded" component={Part11Comp} durationInFrames={dur(sb11)} fps={30} width={1080} height={1920} />
      <Composition id="Part12-StopComparing" component={Part12Comp} durationInFrames={dur(sb12)} fps={30} width={1080} height={1920} />
      <Composition id="Part13-PersonalCommitment" component={Part13Comp} durationInFrames={dur(sb13)} fps={30} width={1080} height={1920} />
      <Composition id="Part14-WorkSpeaksFinale" component={Part14Comp} durationInFrames={dur(sb14)} fps={30} width={1080} height={1920} />

      <Still id="Thumb06" component={ThumbnailV3} width={1280} height={720} defaultProps={{ variant: "part06", kicker: "সফলতার গোপন সূত্র • পর্ব ০৬", headlineTop: "কেউ দেখছে না?", highlightHook: "তবুও কাজ করো!", subHook: "হাততালি ছাড়াই এগিয়ে চলাই প্রকৃত শৃঙ্খলা", leftBadge: "শুধু পোস্ট ×", rightBadge: "নীরব কাজ ✓", bottomPill: "প্রকৃত শৃঙ্খলা!" }} />
      <Still id="Thumb07" component={ThumbnailV3} width={1280} height={720} defaultProps={{ variant: "part07", kicker: "সফলতার গোপন সূত্র • পর্ব ০৭", headlineTop: "নতুন স্বপ্ন দুর্বল!", highlightHook: "শিশুর মতো বাঁচাও", subHook: "শুরুতেই সবাইকে না বলে শক্ত ভিত্তি গড়ো", leftBadge: "অকাল প্রচার ×", rightBadge: "নিরাপদ সুরক্ষা ✓", bottomPill: "স্বপ্নকে সময় দাও!" }} />
      <Still id="Thumb08" component={ThumbnailV3} width={1280} height={720} defaultProps={{ variant: "part08", kicker: "সফলতার গোপন সূত্র • পর্ব ০৮", headlineTop: "বড় স্বপ্ন হারিয়ে যায়!", highlightHook: "প্রতিদিন লিখে রাখো", subHook: "সকালের ছোট অভ্যাসেই বদলে যাবে জীবন", leftBadge: "ভুলে যাওয়া ×", rightBadge: "দৈনিক ডায়েরি ✓", bottomPill: "লিখে শুরু করো!" }} />
      <Still id="Thumb09" component={ThumbnailV3} width={1280} height={720} defaultProps={{ variant: "part09", kicker: "সফলতার গোপন সূত্র • পর্ব ০৯", headlineTop: "মনেই হার মানছ?", highlightHook: "কথার ধরন বদলাও!", subHook: "ইতিবাচক সেলফ-টক ও নীরবতার আসল শক্তি", leftBadge: "হবে না ×", rightBadge: "শিখতে পারি ✓", bottomPill: "সেলফ-টক শক্তি!" }} />
      <Still id="Thumb10" component={ThumbnailV3} width={1280} height={720} defaultProps={{ variant: "part10", kicker: "সফলতার গোপন সূত্র • পর্ব ১০", headlineTop: "কেউ দেখছে না?", highlightHook: "শিকড় গড়ছে ভেতরে!", subHook: "অদৃশ্য প্রস্তুতিই একদিন তোমাকে এগিয়ে নেবে", leftBadge: "গল্প বলা ×", rightBadge: "নীরব প্রস্তুতি ✓", bottomPill: "নীরব অগ্রগতি!" }} />
      <Still id="Thumb11" component={ThumbnailV3} width={1280} height={720} defaultProps={{ variant: "part11", kicker: "সফলতার গোপন সূত্র • পর্ব ১১", headlineTop: "সবার স্বীকৃতি চাও?", highlightHook: "অপেক্ষা বন্ধ করো!", subHook: "সমালোচনা ছাঁকতে শেখো, নিজের প্রস্তুতিতে এগোও", leftBadge: "অযথা বিতর্ক ×", rightBadge: "সঠিক যাচাই ✓", bottomPill: "নিজেকে স্থির রাখো!" }} />
      <Still id="Thumb12" component={ThumbnailV3} width={1280} height={720} defaultProps={{ variant: "part12", kicker: "সফলতার গোপন সূত্র • পর্ব ১২", headlineTop: "সবাই এগিয়ে যাচ্ছে?", highlightHook: "তুলনা বন্ধ করো!", subHook: "অন্যের সাফল্যে নয়, নিজের প্রস্তুতিতে মন দাও", leftBadge: "অন্যের গতি ×", rightBadge: "নিজের পথ ✓", bottomPill: "তুমি থেমে নেই!" }} />
      <Still id="Thumb13" component={ThumbnailV3} width={1280} height={720} defaultProps={{ variant: "part13", kicker: "সফলতার গোপন সূত্র • পর্ব ১৩", headlineTop: "শুধু পরিকল্পনা নয়!", highlightHook: "নিজের সাথে অঙ্গীকার", subHook: "প্রশংসার জন্য নয়, জীবন বদলাতে প্রতিদিন কাজ করো", leftBadge: "শুধু কথা ×", rightBadge: "দৃঢ় অঙ্গীকার ✓", bottomPill: "দায়িত্ব তোমারই!" }} />
      <Still id="Thumb14" component={ThumbnailV3} width={1280} height={720} defaultProps={{ variant: "part14", kicker: "সফলতার গোপন সূত্র • শেষ পর্ব (১৪)", headlineTop: "মানুষ প্রশ্ন করবে—", highlightHook: "কীভাবে এতদূর এলে?", subHook: "লক্ষ্য নীরব রাখো, কাজ চালিয়ে যাও, জীবনই প্রমাণ!", leftBadge: "শুধু গল্প ×", rightBadge: "কাজই পরিচয় ✓", bottomPill: "গ্র্যান্ড ফিনালে!" }} />
    </>
  );
};
