import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

export const SoundEffects: React.FC = () => {
  return (
    <>
      {/* --- SCENE 1: HOOK (0 - 110) --- */}
      {/* Deep sub boom on intro hook */}
      <Sequence from={2} durationInFrames={35}>
        <Audio src={staticFile("sfx/sub-boom.mp3")} volume={0.35} />
      </Sequence>
      {/* Paper rip sound as receipt card appears */}
      <Sequence from={8} durationInFrames={30}>
        <Audio src={staticFile("sfx/paper-rip.mp3")} volume={0.35} />
      </Sequence>
      {/* Heavy rubber stamp slam on "7-9 DAYS" */}
      <Sequence from={25} durationInFrames={30}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.4} />
      </Sequence>

      {/* --- SCENE 2: THE STORY & CART ABANDONMENT (110 - 440) --- */}
      {/* Paper rustle on mobile card enter */}
      <Sequence from={110} durationInFrames={35}>
        <Audio src={staticFile("sfx/paper-crumple.mp3")} volume={0.3} />
      </Sequence>
      {/* Cash register ka-ching on "Add to Cart kiya" (around frame 180) */}
      <Sequence from={185} durationInFrames={45}>
        <Audio src={staticFile("sfx/cash-register.mp3")} volume={0.35} />
      </Sequence>
      {/* Heavy rubber stamp slam + thud impact on "CART ABANDONED!" (frame 330) */}
      <Sequence from={330} durationInFrames={40}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.45} />
      </Sequence>
      <Sequence from={332} durationInFrames={40}>
        <Audio src={staticFile("sfx/thud-impact.mp3")} volume={0.35} />
      </Sequence>

      {/* --- SCENE 3: THE REAL COST (440 - 790) --- */}
      {/* Paper rip sound on torn campaign ledger */}
      <Sequence from={442} durationInFrames={35}>
        <Audio src={staticFile("sfx/paper-rip.mp3")} volume={0.35} />
      </Sequence>
      {/* Bass impact on warehouse 1800 KM distance gap */}
      <Sequence from={670} durationInFrames={45}>
        <Audio src={staticFile("sfx/thud-impact.mp3")} volume={0.35} />
      </Sequence>

      {/* --- SCENE 4: LOGISTRA SOLUTION & MAP (790 - 1250) --- */}
      {/* Cinematic entrance whoosh */}
      <Sequence from={790} durationInFrames={35}>
        <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.35} />
      </Sequence>
      {/* Chime on "Logistra isi gap ko fill karta hai" */}
      <Sequence from={815} durationInFrames={45}>
        <Audio src={staticFile("sfx/chime.mp3")} volume={0.35} />
      </Sequence>
      {/* Sparkle on East India zoom & fast delivery */}
      <Sequence from={960} durationInFrames={60}>
        <Audio src={staticFile("sfx/sparkle.mp3")} volume={0.4} />
      </Sequence>
      {/* Stamp slam on wax seal "24-48 HR LOCAL DISPATCH" */}
      <Sequence from={1050} durationInFrames={30}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.4} />
      </Sequence>

      {/* --- SCENE 5: OUTRO & CTA (1250 - 1350) --- */}
      {/* Camera shutter snap click on scrapbook end frame */}
      <Sequence from={1250} durationInFrames={30}>
        <Audio src={staticFile("sfx/camera-shutter.mp3")} volume={0.4} />
      </Sequence>
      <Sequence from={1275} durationInFrames={45}>
        <Audio src={staticFile("sfx/notification.mp3")} volume={0.35} />
      </Sequence>
    </>
  );
};
