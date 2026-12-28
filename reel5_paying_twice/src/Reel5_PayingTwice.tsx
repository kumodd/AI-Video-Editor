import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AudioTrack } from "./shared/AudioTrack";
import { InstagramReelsOverlay } from "./shared/InstagramReelsOverlay";
import { Scene1_Hook } from "./scenes/Scene1_Hook";
import { Scene2_JourneyStory } from "./scenes/Scene2_JourneyStory";
import { Scene3_WhoPays } from "./scenes/Scene3_WhoPays";
import { Scene4_DoubleKharchaAudit } from "./scenes/Scene4_DoubleKharchaAudit";
import { Scene5_LogistraSolution } from "./scenes/Scene5_LogistraSolution";
import { Scene6_Outro } from "./scenes/Scene6_Outro";

export const Reel5_PayingTwice: React.FC<{ showReelsGuide?: boolean }> = ({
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

      {/* Scene 1: Hook — RTO = Double Kharcha (0s - 7.16s, frames 0 to 215) */}
      <Sequence from={0} durationInFrames={215}>
        <Scene1_Hook />
      </Sequence>

      {/* Scene 2: The 4,000 KM Journey & Rejection (7.16s - 30.0s, frames 215 to 900) */}
      <Sequence from={215} durationInFrames={685}>
        <Scene2_JourneyStory />
      </Sequence>

      {/* Scene 3: The Question — Who Pays The Bill? (30.0s - 38.33s, frames 900 to 1150) */}
      <Sequence from={900} durationInFrames={250}>
        <Scene3_WhoPays />
      </Sequence>

      {/* Scene 4: Double Kharcha Expense Audit (38.33s - 57.33s, frames 1150 to 1720) */}
      <Sequence from={1150} durationInFrames={570}>
        <Scene4_DoubleKharchaAudit />
      </Sequence>

      {/* Scene 5: Logistra Solution & Regional Fulfillment (57.33s - 77.66s, frames 1720 to 2330) */}
      <Sequence from={1720} durationInFrames={610}>
        <Scene5_LogistraSolution />
      </Sequence>

      {/* Scene 6: Outro & End Frame (77.66s - 83.5s, frames 2330 to 2505) */}
      <Sequence from={2330} durationInFrames={175}>
        <Scene6_Outro />
      </Sequence>

      {/* Simulated Instagram Reels Overlay (Optional for testing safe zones) */}
      {showReelsGuide && <InstagramReelsOverlay />}
    </AbsoluteFill>
  );
};

