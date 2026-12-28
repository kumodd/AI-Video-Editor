import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AudioTrack } from "./shared/AudioTrack";
import { InstagramReelsOverlay } from "./shared/InstagramReelsOverlay";

import { Cut01_HookQuestion } from "./scenes/cuts/Cut01_HookQuestion";
import { Cut02_FounderMeeting } from "./scenes/cuts/Cut02_FounderMeeting";
import { Cut03_CodBanReaction } from "./scenes/cuts/Cut03_CodBanReaction";
import { Cut04_RealityCheck } from "./scenes/cuts/Cut04_RealityCheck";
import { Cut05_CustomerIntent } from "./scenes/cuts/Cut05_CustomerIntent";
import { Cut06_CheckoutTimeline } from "./scenes/cuts/Cut06_CheckoutTimeline";
import { Cut07_EightDayDeliveryRto } from "./scenes/cuts/Cut07_EightDayDeliveryRto";
import { Cut08_DistanceVsBlame } from "./scenes/cuts/Cut08_DistanceVsBlame";
import { Cut09_ProblemNotFixed } from "./scenes/cuts/Cut09_ProblemNotFixed";
import { Cut10_LogistraSolutionIntro } from "./scenes/cuts/Cut10_LogistraSolutionIntro";
import { Cut11_EastHubMap } from "./scenes/cuts/Cut11_EastHubMap";
import { Cut12_SpeedLowRTO } from "./scenes/cuts/Cut12_SpeedLowRTO";
import { Cut13_OutroFinal } from "./scenes/cuts/Cut13_OutroFinal";

export const Reel2_FounderBlame: React.FC<{ showReelsGuide?: boolean }> = ({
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
      {/* Global Typography Imports from Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Space+Mono:wght@400;700&display=swap');
        * {
          font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
        }
      `}</style>

      {/* Master Audio Track (ElevenLabs Voice + Wallpaper BGM + Synchronized SFX) */}
      <AudioTrack />

      {/* Cut 01: Hook Question (0 - 80 frames | 0.0s - 2.67s) */}
      <Sequence from={0} durationInFrames={80}>
        <Cut01_HookQuestion />
      </Sequence>

      {/* Cut 02: Meeting Trigger (80 - 180 frames | 2.67s - 6.00s) */}
      <Sequence from={80} durationInFrames={100}>
        <Cut02_FounderMeeting />
      </Sequence>

      {/* Cut 03: Knee-Jerk Reaction "COD BAND KAR DO" (180 - 365 frames | 6.00s - 12.16s) */}
      <Sequence from={180} durationInFrames={185}>
        <Cut03_CodBanReaction />
      </Sequence>

      {/* Cut 04: Reality Check "Sach mein customer ki galti?" (365 - 480 frames | 12.16s - 16.00s) */}
      <Sequence from={365} durationInFrames={115}>
        <Cut04_RealityCheck />
      </Sequence>

      {/* Cut 05: Customer Buying Intent (480 - 645 frames | 16.00s - 21.50s) */}
      <Sequence from={480} durationInFrames={165}>
        <Cut05_CustomerIntent />
      </Sequence>

      {/* Cut 06: Checkout 7-9 Days (645 - 725 frames | 21.50s - 24.16s) */}
      <Sequence from={645} durationInFrames={80}>
        <Cut06_CheckoutTimeline />
      </Sequence>

      {/* Cut 07: 8-Day Delay & RTO Stamp (725 - 815 frames | 24.16s - 27.16s) */}
      <Sequence from={725} durationInFrames={90}>
        <Cut07_EightDayDeliveryRto />
      </Sequence>

      {/* Cut 08: Distance vs Blame Split (815 - 975 frames | 27.16s - 32.50s) */}
      <Sequence from={815} durationInFrames={160}>
        <Cut08_DistanceVsBlame />
      </Sequence>

      {/* Cut 09: Problem Never Fixed (975 - 1165 frames | 32.50s - 38.83s) */}
      <Sequence from={975} durationInFrames={190}>
        <Cut09_ProblemNotFixed />
      </Sequence>

      {/* Cut 10: Solution Intro "Logistra gap fill karta hai" (1165 - 1245 frames | 38.83s - 41.50s) */}
      <Sequence from={1165} durationInFrames={80}>
        <Cut10_LogistraSolutionIntro />
      </Sequence>

      {/* Cut 11: East Hub Map (1245 - 1490 frames | 41.50s - 49.67s) */}
      <Sequence from={1245} durationInFrames={245}>
        <Cut11_EastHubMap />
      </Sequence>

      {/* Cut 12: Speed & Low RTO Formula (1490 - 1645 frames | 49.67s - 54.83s) */}
      <Sequence from={1490} durationInFrames={155}>
        <Cut12_SpeedLowRTO />
      </Sequence>

      {/* Cut 13: Final Truth & Outro CTA (1645 - 1820 frames | 54.83s - 60.67s) */}
      <Sequence from={1645} durationInFrames={175}>
        <Cut13_OutroFinal />
      </Sequence>

      {/* Simulated Instagram Reels Overlay (Optional for testing safe zones) */}
      {showReelsGuide && <InstagramReelsOverlay />}
    </AbsoluteFill>
  );
};
