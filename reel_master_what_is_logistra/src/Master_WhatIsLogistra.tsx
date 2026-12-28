import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AudioTrack } from "./shared/AudioTrack";
import { InstagramReelsOverlay } from "./shared/InstagramReelsOverlay";

import { Cut01_FounderIntro } from "./scenes/cuts/Cut01_FounderIntro";
import { Cut02_FounderQuestion } from "./scenes/cuts/Cut02_FounderQuestion";
import { Cut03_SimpleWordsIntro } from "./scenes/cuts/Cut03_SimpleWordsIntro";
import { Cut04_SharedFulfillmentDef } from "./scenes/cuts/Cut04_SharedFulfillmentDef";
import { Cut05_EastStorage } from "./scenes/cuts/Cut05_EastStorage";
import { Cut06_SameDayDispatch } from "./scenes/cuts/Cut06_SameDayDispatch";
import { Cut07_EastOrdersEastSe } from "./scenes/cuts/Cut07_EastOrdersEastSe";
import { Cut08_PatnaHub } from "./scenes/cuts/Cut08_PatnaHub";
import { Cut09_FourStepsIntro } from "./scenes/cuts/Cut09_FourStepsIntro";
import { Cut10_Step1_CustomerOrder } from "./scenes/cuts/Cut10_Step1_CustomerOrder";
import { Cut11_Step2_OrderForward } from "./scenes/cuts/Cut11_Step2_OrderForward";
import { Cut12_Step3_PickPack } from "./scenes/cuts/Cut12_Step3_PickPack";
import { Cut13_Step4_FastDelivery } from "./scenes/cuts/Cut13_Step4_FastDelivery";
import { Cut14_ShortDistanceLowRTO } from "./scenes/cuts/Cut14_ShortDistanceLowRTO";
import { Cut15_LocalReturns } from "./scenes/cuts/Cut15_LocalReturns";
import { Cut16_TwoDoubtsIntro } from "./scenes/cuts/Cut16_TwoDoubtsIntro";
import { Cut17_Doubt1_QuestionPart1 } from "./scenes/cuts/Cut17_Doubt1_QuestionPart1";
import { Cut18_Doubt1_QuestionPart2 } from "./scenes/cuts/Cut18_Doubt1_QuestionPart2";
import { Cut19_Doubt1_BilkulNahi } from "./scenes/cuts/Cut19_Doubt1_BilkulNahi";
import { Cut20_Doubt1_PlugPlayInfra } from "./scenes/cuts/Cut20_Doubt1_PlugPlayInfra";
import { Cut21_Doubt1_ZeroCommitment } from "./scenes/cuts/Cut21_Doubt1_ZeroCommitment";
import { Cut22_Doubt2_QuestionPart1 } from "./scenes/cuts/Cut22_Doubt2_QuestionPart1";
import { Cut23_Doubt2_QuestionPart2 } from "./scenes/cuts/Cut23_Doubt2_QuestionPart2";
import { Cut24_Doubt2_InfraSharedStockNahi } from "./scenes/cuts/Cut24_Doubt2_InfraSharedStockNahi";
import { Cut25_Doubt2_DedicatedSKUBins } from "./scenes/cuts/Cut25_Doubt2_DedicatedSKUBins";
import { Cut26_Doubt2_SafeIndependent } from "./scenes/cuts/Cut26_Doubt2_SafeIndependent";
import { Cut27_FounderForwardOrder } from "./scenes/cuts/Cut27_FounderForwardOrder";
import { Cut28_MasterOutroFinal } from "./scenes/cuts/Cut28_MasterOutroFinal";

export const Master_WhatIsLogistra: React.FC<{ showReelsGuide?: boolean }> = ({
  showReelsGuide = false,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F7F4EB",
        backgroundImage: "radial-gradient(#D6CEB8 1.2px, transparent 1.2px)",
        backgroundSize: "28px 28px",
        overflow: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Space+Mono:wght@400;700&display=swap');
        * {
          font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
        }
      `}</style>

      {/* Master Audio Track (Voiceover + Wallpaper BGM + Synchronized SFX) */}
      <AudioTrack />

      {/* Cut 01: Founder Intro (0 - 95 frames | 0.0s - 3.2s) */}
      <Sequence from={0} durationInFrames={95}>
        <Cut01_FounderIntro />
      </Sequence>

      {/* Cut 02: Big Question (95 - 245 frames | 3.2s - 8.2s) */}
      <Sequence from={95} durationInFrames={150}>
        <Cut02_FounderQuestion />
      </Sequence>

      {/* Cut 03: Simple Words Intro (245 - 330 frames | 8.2s - 11.0s) */}
      <Sequence from={245} durationInFrames={85}>
        <Cut03_SimpleWordsIntro />
      </Sequence>

      {/* Cut 04: Shared Fulfillment Def (330 - 410 frames | 11.0s - 13.7s) */}
      <Sequence from={330} durationInFrames={80}>
        <Cut04_SharedFulfillmentDef />
      </Sequence>

      {/* Cut 05: East Storage Map (410 - 560 frames | 13.7s - 18.7s) */}
      <Sequence from={410} durationInFrames={150}>
        <Cut05_EastStorage />
      </Sequence>

      {/* Cut 06: Same Day Dispatch (560 - 760 frames | 18.7s - 25.3s) */}
      <Sequence from={560} durationInFrames={200}>
        <Cut06_SameDayDispatch />
      </Sequence>

      {/* Cut 07: East Orders East Se (760 - 850 frames | 25.3s - 28.3s) */}
      <Sequence from={760} durationInFrames={90}>
        <Cut07_EastOrdersEastSe />
      </Sequence>

      {/* Cut 08: Patna Hub (850 - 940 frames | 28.3s - 31.3s) */}
      <Sequence from={850} durationInFrames={90}>
        <Cut08_PatnaHub />
      </Sequence>

      {/* Cut 09: 4 Steps Intro (940 - 1030 frames | 31.3s - 34.3s) */}
      <Sequence from={940} durationInFrames={90}>
        <Cut09_FourStepsIntro />
      </Sequence>

      {/* Cut 10: Step 1 Customer Order (1030 - 1165 frames | 34.3s - 38.8s) */}
      <Sequence from={1030} durationInFrames={135}>
        <Cut10_Step1_CustomerOrder />
      </Sequence>

      {/* Cut 11: Step 2 Forward Order (1165 - 1300 frames | 38.8s - 43.3s) */}
      <Sequence from={1165} durationInFrames={135}>
        <Cut11_Step2_OrderForward />
      </Sequence>

      {/* Cut 12: Step 3 Pick & Pack (1300 - 1485 frames | 43.3s - 49.5s) */}
      <Sequence from={1300} durationInFrames={185}>
        <Cut12_Step3_PickPack />
      </Sequence>

      {/* Cut 13: Step 4 Fast Delivery (1485 - 1640 frames | 49.5s - 54.7s) */}
      <Sequence from={1485} durationInFrames={155}>
        <Cut13_Step4_FastDelivery />
      </Sequence>

      {/* Cut 14: Short Distance Low RTO (1640 - 1765 frames | 54.7s - 58.8s) */}
      <Sequence from={1640} durationInFrames={125}>
        <Cut14_ShortDistanceLowRTO />
      </Sequence>

      {/* Cut 15: Local Returns (1765 - 1900 frames | 58.8s - 63.3s) */}
      <Sequence from={1765} durationInFrames={135}>
        <Cut15_LocalReturns />
      </Sequence>

      {/* Cut 16: Two Doubts Intro (1900 - 2025 frames | 63.3s - 67.5s) */}
      <Sequence from={1900} durationInFrames={125}>
        <Cut16_TwoDoubtsIntro />
      </Sequence>

      {/* Cut 17: Doubt 1 Part 1 (2025 - 2210 frames | 67.5s - 73.7s) */}
      <Sequence from={2025} durationInFrames={185}>
        <Cut17_Doubt1_QuestionPart1 />
      </Sequence>

      {/* Cut 18: Doubt 1 Part 2 Capex (2210 - 2305 frames | 73.7s - 76.8s) */}
      <Sequence from={2210} durationInFrames={95}>
        <Cut18_Doubt1_QuestionPart2 />
      </Sequence>

      {/* Cut 19: Doubt 1 Bilkul Nahi (2305 - 2430 frames | 76.8s - 81.0s) */}
      <Sequence from={2305} durationInFrames={125}>
        <Cut19_Doubt1_BilkulNahi />
      </Sequence>

      {/* Cut 20: Plug Play Infra (2430 - 2615 frames | 81.0s - 87.2s) */}
      <Sequence from={2430} durationInFrames={185}>
        <Cut20_Doubt1_PlugPlayInfra />
      </Sequence>

      {/* Cut 21: Zero Commitment (2615 - 2740 frames | 87.2s - 91.3s) */}
      <Sequence from={2615} durationInFrames={125}>
        <Cut21_Doubt1_ZeroCommitment />
      </Sequence>

      {/* Cut 22: Doubt 2 Part 1 Shared Stock (2740 - 2895 frames | 91.3s - 96.5s) */}
      <Sequence from={2740} durationInFrames={155}>
        <Cut22_Doubt2_QuestionPart1 />
      </Sequence>

      {/* Cut 23: Doubt 2 Part 2 Stock Mix (2895 - 3025 frames | 96.5s - 100.8s) */}
      <Sequence from={2895} durationInFrames={130}>
        <Cut23_Doubt2_QuestionPart2 />
      </Sequence>

      {/* Cut 24: Doubt 2 Infra Shared Stock Nahi (3025 - 3150 frames | 100.8s - 105.0s) */}
      <Sequence from={3025} durationInFrames={125}>
        <Cut24_Doubt2_InfraSharedStockNahi />
      </Sequence>

      {/* Cut 25: Dedicated SKU Bins (3150 - 3360 frames | 105.0s - 112.0s) */}
      <Sequence from={3150} durationInFrames={210}>
        <Cut25_Doubt2_DedicatedSKUBins />
      </Sequence>

      {/* Cut 26: 100% Safe Independent (3360 - 3470 frames | 112.0s - 115.7s) */}
      <Sequence from={3360} durationInFrames={110}>
        <Cut26_Doubt2_SafeIndependent />
      </Sequence>

      {/* Cut 27: Founder Forward Order (3470 - 3595 frames | 115.7s - 119.8s) */}
      <Sequence from={3470} durationInFrames={125}>
        <Cut27_FounderForwardOrder />
      </Sequence>

      {/* Cut 28: Master Outro Final (3595 - 3785 frames | 119.8s - 126.2s) */}
      <Sequence from={3595} durationInFrames={190}>
        <Cut28_MasterOutroFinal />
      </Sequence>

      {/* Simulated Instagram Reels Overlay */}
      {showReelsGuide && <InstagramReelsOverlay />}
    </AbsoluteFill>
  );
};
