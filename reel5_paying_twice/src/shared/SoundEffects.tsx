import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

export const SoundEffects: React.FC = () => {
  return (
    <>
      {/* --- SCENE 1: HOOK (0 - 215) --- */}
      {/* Sub boom on intro hook "Kabhi socha hai... RTO ka asli matlab?" */}
      <Sequence from={2} durationInFrames={35}>
        <Audio src={staticFile("sfx/sub-boom.mp3")} volume={0.35} />
      </Sequence>
      {/* Paper rustle on card entrance */}
      <Sequence from={8} durationInFrames={30}>
        <Audio src={staticFile("sfx/paper-crumple.mp3")} volume={0.3} />
      </Sequence>
      {/* Heavy stamp slam on "DOUBLE KHARCHA" */}
      <Sequence from={110} durationInFrames={40}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.45} />
      </Sequence>

      {/* --- SCENE 2: THE 4,000 KM JOURNEY (215 - 900) --- */}
      {/* Whoosh transition to India map */}
      <Sequence from={218} durationInFrames={35}>
        <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.3} />
      </Sequence>
      {/* Ping on Gujarat warehouse pin */}
      <Sequence from={280} durationInFrames={30}>
        <Audio src={staticFile("sfx/ping.mp3")} volume={0.35} />
      </Sequence>
      {/* Pop on Patna doorstep arrival */}
      <Sequence from={510} durationInFrames={30}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.35} />
      </Sequence>
      {/* Stamp slam + thud impact on "ORDER REJECTED! / NAHI CHAHIYE" */}
      <Sequence from={610} durationInFrames={40}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.45} />
      </Sequence>
      <Sequence from={612} durationInFrames={40}>
        <Audio src={staticFile("sfx/thud-impact.mp3")} volume={0.35} />
      </Sequence>
      {/* Vinyl record scratch as parcel reverses 2,000 KM */}
      <Sequence from={680} durationInFrames={40}>
        <Audio src={staticFile("sfx/record-scratch.mp3")} volume={0.35} />
      </Sequence>

      {/* --- SCENE 3: THE QUESTION — WHO PAYS? (900 - 1150) --- */}
      {/* Paper rip sound on question card entrance */}
      <Sequence from={905} durationInFrames={35}>
        <Audio src={staticFile("sfx/paper-rip.mp3")} volume={0.35} />
      </Sequence>
      {/* Heavy impact on "100% PAID BY BRAND" */}
      <Sequence from={1030} durationInFrames={40}>
        <Audio src={staticFile("sfx/thud-impact.mp3")} volume={0.4} />
      </Sequence>

      {/* --- SCENE 4: EXPENSE AUDIT / THE DOUBLE BURN (1150 - 1720) --- */}
      {/* Paper rip as invoice receipt drops in */}
      <Sequence from={1155} durationInFrames={35}>
        <Audio src={staticFile("sfx/paper-rip.mp3")} volume={0.35} />
      </Sequence>
      {/* Cash register ka-ching as shipping cost adds up */}
      <Sequence from={1220} durationInFrames={45}>
        <Audio src={staticFile("sfx/cash-register.mp3")} volume={0.4} />
      </Sequence>
      {/* Stamp slam on "REVENUE: ₹0.00" */}
      <Sequence from={1410} durationInFrames={40}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.45} />
      </Sequence>
      <Sequence from={1412} durationInFrames={40}>
        <Audio src={staticFile("sfx/error.mp3")} volume={0.35} />
      </Sequence>
      {/* Heavy thud on bottom loss callout */}
      <Sequence from={1560} durationInFrames={40}>
        <Audio src={staticFile("sfx/thud-impact.mp3")} volume={0.35} />
      </Sequence>

      {/* --- SCENE 5: LOGISTRA SOLUTION & MAP (1720 - 2330) --- */}
      {/* Solution entrance whoosh */}
      <Sequence from={1725} durationInFrames={35}>
        <Audio src={staticFile("sfx/whoosh-cinematic.mp3")} volume={0.35} />
      </Sequence>
      {/* Chime on "Logistra isi gap ko fill karta hai!" */}
      <Sequence from={1755} durationInFrames={45}>
        <Audio src={staticFile("sfx/chime.mp3")} volume={0.35} />
      </Sequence>
      {/* Sparkle on East Hub zoom */}
      <Sequence from={1890} durationInFrames={60}>
        <Audio src={staticFile("sfx/sparkle.mp3")} volume={0.4} />
      </Sequence>
      {/* Rubber stamp slam on "2-DAY DELIVERY = LOW RTO" seal */}
      <Sequence from={2050} durationInFrames={30}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.4} />
      </Sequence>

      {/* --- SCENE 6: OUTRO & END FRAME (2330 - 2505) --- */}
      {/* Camera shutter snap click on scrapbook end frame */}
      <Sequence from={2335} durationInFrames={35}>
        <Audio src={staticFile("sfx/camera-shutter.mp3")} volume={0.4} />
      </Sequence>
      {/* Notification ping on DM CTA */}
      <Sequence from={2380} durationInFrames={45}>
        <Audio src={staticFile("sfx/notification.mp3")} volume={0.35} />
      </Sequence>
    </>
  );
};
