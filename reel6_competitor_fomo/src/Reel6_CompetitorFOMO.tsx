import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AudioTrack } from "./shared/AudioTrack";
import { InstagramReelsOverlay } from "./shared/InstagramReelsOverlay";
import { Scene1_Hook } from "./scenes/Scene1_Hook";
import { Scene2_BrandA_SlowDelivery } from "./scenes/Scene2_BrandA_SlowDelivery";
import { Scene3_BrandB_FastDelivery } from "./scenes/Scene3_BrandB_FastDelivery";
import { Scene4_RepeatQuestion } from "./scenes/Scene4_RepeatQuestion";
import { Scene5_LogistraSolution } from "./scenes/Scene5_LogistraSolution";
import { Scene6_Outro } from "./scenes/Scene6_Outro";

export const Reel6_CompetitorFOMO: React.FC<{ showReelsGuide?: boolean }> = ({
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
      {/* Master Audio Track (Voiceover + Wallpaper BGM + Synchronized SFX) */}
      <AudioTrack />

      {/* Scene 1: Hook — Same Product, Same Price (0s - 11.33s, frames 0 to 340) */}
      <Sequence from={0} durationInFrames={340}>
        <Scene1_Hook />
      </Sequence>

      {/* Scene 2: Brand A — 8-Day Highway Transit & Rejection Risk (11.33s - 28.33s, frames 340 to 850) */}
      <Sequence from={340} durationInFrames={510}>
        <Scene2_BrandA_SlowDelivery />
      </Sequence>

      {/* Scene 3: Brand B — Next-Day Local Delivery & Unboxing Delight (28.33s - 40.0s, frames 850 to 1200) */}
      <Sequence from={850} durationInFrames={350}>
        <Scene3_BrandB_FastDelivery />
      </Sequence>

      {/* Scene 4: The Repeat Purchase Question & Winner (40.0s - 50.0s, frames 1200 to 1500) */}
      <Sequence from={1200} durationInFrames={300}>
        <Scene4_RepeatQuestion />
      </Sequence>

      {/* Scene 5: Logistra Solution & Eastern Hub (50.0s - 59.66s, frames 1500 to 1790) */}
      <Sequence from={1500} durationInFrames={290}>
        <Scene5_LogistraSolution />
      </Sequence>

      {/* Scene 6: Outro & End Frame (59.66s - 65.16s, frames 1790 to 1955) */}
      <Sequence from={1790} durationInFrames={165}>
        <Scene6_Outro />
      </Sequence>

      {/* Simulated Instagram Reels Overlay */}
      {showReelsGuide && <InstagramReelsOverlay />}
    </AbsoluteFill>
  );
};

