import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

export const SoundEffects: React.FC = () => {
  return (
    <>
      {/* Cut 01: Founder Intro (0 - 95) */}
      <Sequence from={2} durationInFrames={35}>
        <Audio src={staticFile("sfx/sub-boom.mp3")} volume={0.35} />
      </Sequence>
      <Sequence from={8} durationInFrames={30}>
        <Audio src={staticFile("sfx/paper-crumple.mp3")} volume={0.25} />
      </Sequence>

      {/* Cut 02: Big Founder Question (95 - 245) */}
      <Sequence from={96} durationInFrames={30}>
        <Audio src={staticFile("sfx/paper-rip.mp3")} volume={0.3} />
      </Sequence>
      <Sequence from={120} durationInFrames={35}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.4} />
      </Sequence>

      {/* Cut 03: Simple Words Intro (245 - 330) */}
      <Sequence from={246} durationInFrames={25}>
        <Audio src={staticFile("sfx/click.mp3")} volume={0.3} />
      </Sequence>

      {/* Cut 04: Shared Fulfillment Def (330 - 410) */}
      <Sequence from={332} durationInFrames={40}>
        <Audio src={staticFile("sfx/chime.mp3")} volume={0.35} />
      </Sequence>
      <Sequence from={350} durationInFrames={35}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.4} />
      </Sequence>

      {/* Cut 05: East Storage Map (410 - 560) */}
      <Sequence from={415} durationInFrames={45}>
        <Audio src={staticFile("sfx/sparkle.mp3")} volume={0.35} />
      </Sequence>

      {/* Cut 06: Same Day Dispatch (560 - 760) */}
      <Sequence from={562} durationInFrames={35}>
        <Audio src={staticFile("sfx/notification.mp3")} volume={0.3} />
      </Sequence>
      <Sequence from={615} durationInFrames={35}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.4} />
      </Sequence>

      {/* Cut 07: East Orders East Se (760 - 850) */}
      <Sequence from={762} durationInFrames={40}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.45} />
      </Sequence>
      <Sequence from={763} durationInFrames={35}>
        <Audio src={staticFile("sfx/thud-impact.mp3")} volume={0.35} />
      </Sequence>

      {/* Cut 08: Patna Hub (850 - 940) */}
      <Sequence from={852} durationInFrames={25}>
        <Audio src={staticFile("sfx/ping.mp3")} volume={0.3} />
      </Sequence>

      {/* Cut 09: 4 Steps Intro (940 - 1030) */}
      <Sequence from={942} durationInFrames={30}>
        <Audio src={staticFile("sfx/paper-rip.mp3")} volume={0.35} />
      </Sequence>

      {/* Cut 10: Step 1 Order Place (1030 - 1165) */}
      <Sequence from={1032} durationInFrames={25}>
        <Audio src={staticFile("sfx/click.mp3")} volume={0.3} />
      </Sequence>

      {/* Cut 11: Step 2 Forward (1165 - 1300) */}
      <Sequence from={1168} durationInFrames={35}>
        <Audio src={staticFile("sfx/notification.mp3")} volume={0.35} />
      </Sequence>

      {/* Cut 12: Step 3 Pick Pack (1300 - 1485) */}
      <Sequence from={1302} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh-short.mp3")} volume={0.3} />
      </Sequence>
      <Sequence from={1322} durationInFrames={35}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.4} />
      </Sequence>

      {/* Cut 13: Step 4 Fast Delivery (1485 - 1640) */}
      <Sequence from={1488} durationInFrames={45}>
        <Audio src={staticFile("sfx/cash-register.mp3")} volume={0.4} />
      </Sequence>
      <Sequence from={1495} durationInFrames={45}>
        <Audio src={staticFile("sfx/sparkle.mp3")} volume={0.35} />
      </Sequence>

      {/* Cut 14: Short Distance Low RTO (1640 - 1765) */}
      <Sequence from={1642} durationInFrames={35}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.4} />
      </Sequence>

      {/* Cut 15: Local Returns (1765 - 1900) */}
      <Sequence from={1768} durationInFrames={25}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.3} />
      </Sequence>

      {/* Cut 16: Two Doubts Intro (1900 - 2025) */}
      <Sequence from={1902} durationInFrames={35}>
        <Audio src={staticFile("sfx/record-scratch.mp3")} volume={0.35} />
      </Sequence>
      <Sequence from={1905} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.3} />
      </Sequence>

      {/* Cut 17: Doubt 1 Part 1 (2025 - 2210) */}
      <Sequence from={2028} durationInFrames={30}>
        <Audio src={staticFile("sfx/paper-rip.mp3")} volume={0.3} />
      </Sequence>

      {/* Cut 18: Doubt 1 Part 2 Capex (2210 - 2305) */}
      <Sequence from={2212} durationInFrames={35}>
        <Audio src={staticFile("sfx/error.mp3")} volume={0.35} />
      </Sequence>

      {/* Cut 19: Doubt 1 Bilkul Nahi (2305 - 2430) */}
      <Sequence from={2308} durationInFrames={35}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.45} />
      </Sequence>
      <Sequence from={2310} durationInFrames={35}>
        <Audio src={staticFile("sfx/thud-impact.mp3")} volume={0.35} />
      </Sequence>

      {/* Cut 20: Plug Play Infra (2430 - 2615) */}
      <Sequence from={2432} durationInFrames={35}>
        <Audio src={staticFile("sfx/chime.mp3")} volume={0.3} />
      </Sequence>

      {/* Cut 21: Zero Commitment (2615 - 2740) */}
      <Sequence from={2618} durationInFrames={25}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.3} />
      </Sequence>
      <Sequence from={2631} durationInFrames={35}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.4} />
      </Sequence>

      {/* Cut 22: Doubt 2 Part 1 Shared Stock (2740 - 2895) */}
      <Sequence from={2742} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.3} />
      </Sequence>

      {/* Cut 23: Doubt 2 Part 2 Stock Mix (2895 - 3025) */}
      <Sequence from={2898} durationInFrames={35}>
        <Audio src={staticFile("sfx/record-scratch.mp3")} volume={0.35} />
      </Sequence>

      {/* Cut 24: Doubt 2 Infra Shared Stock Nahi (3025 - 3150) */}
      <Sequence from={3028} durationInFrames={35}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.45} />
      </Sequence>
      <Sequence from={3030} durationInFrames={35}>
        <Audio src={staticFile("sfx/thud-impact.mp3")} volume={0.35} />
      </Sequence>

      {/* Cut 25: Dedicated SKU Bins (3150 - 3360) */}
      <Sequence from={3152} durationInFrames={25}>
        <Audio src={staticFile("sfx/ping.mp3")} volume={0.3} />
      </Sequence>
      <Sequence from={3168} durationInFrames={40}>
        <Audio src={staticFile("sfx/sparkle.mp3")} volume={0.35} />
      </Sequence>

      {/* Cut 26: 100% Safe Independent (3360 - 3470) */}
      <Sequence from={3362} durationInFrames={35}>
        <Audio src={staticFile("sfx/chime.mp3")} volume={0.35} />
      </Sequence>
      <Sequence from={3374} durationInFrames={35}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.4} />
      </Sequence>

      {/* Cut 27: Founder Forward Order (3470 - 3595) */}
      <Sequence from={3472} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.3} />
      </Sequence>

      {/* Cut 28: Master Outro Final (3595 - 3785) */}
      <Sequence from={3598} durationInFrames={35}>
        <Audio src={staticFile("sfx/camera-shutter.mp3")} volume={0.4} />
      </Sequence>
      <Sequence from={3625} durationInFrames={40}>
        <Audio src={staticFile("sfx/notification.mp3")} volume={0.35} />
      </Sequence>
    </>
  );
};
