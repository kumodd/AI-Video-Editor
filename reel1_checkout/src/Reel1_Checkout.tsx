import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AudioTrack } from "./shared/AudioTrack";
import { InstagramReelsOverlay } from "./shared/InstagramReelsOverlay";
import { Scene1_Hook } from "./scenes/Scene1_Hook";
import { Scene2_StoryAbandon } from "./scenes/Scene2_StoryAbandon";
import { Scene3_RealCost } from "./scenes/Scene3_RealCost";
import { Scene4_LogistraSolution } from "./scenes/Scene4_LogistraSolution";
import { Scene5_Outro } from "./scenes/Scene5_Outro";

export const Reel1_Checkout: React.FC<{ showReelsGuide?: boolean }> = ({
  showReelsGuide = false,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F7F4EB",
        backgroundImage: "radial-gradient(#D6CEB8 1px, transparent 1px)",
        backgroundSize: "28px 28px",
        overflow: "hidden",
      }}
    >
      {/* Master Audio (ElevenLabs Anika Voice + LoFi BGM + Sound Effects) */}
      <AudioTrack />

      {/* Beat 1: The Hook (0s - 3.66s, frames 0 to 110) */}
      <Sequence from={0} durationInFrames={110}>
        <Scene1_Hook />
      </Sequence>

      {/* Beat 2: The Story & Cart Abandonment (3.66s - 14.66s, frames 110 to 440) */}
      <Sequence from={110} durationInFrames={330}>
        <Scene2_StoryAbandon />
      </Sequence>

      {/* Beat 3: The Real Cost / Wasted Ad Spend (14.66s - 26.33s, frames 440 to 790) */}
      <Sequence from={440} durationInFrames={350}>
        <Scene3_RealCost />
      </Sequence>

      {/* Beat 4: Logistra Solution & Realistic East Map (26.33s - 41.66s, frames 790 to 1250) */}
      <Sequence from={790} durationInFrames={460}>
        <Scene4_LogistraSolution />
      </Sequence>

      {/* Beat 5: Outro & End Frame (41.66s - 45.0s, frames 1250 to 1350) */}
      <Sequence from={1250} durationInFrames={100}>
        <Scene5_Outro />
      </Sequence>

      {/* Simulated Instagram Reels Overlay (Optional for testing safe zones) */}
      {showReelsGuide && <InstagramReelsOverlay />}
    </AbsoluteFill>
  );
};

