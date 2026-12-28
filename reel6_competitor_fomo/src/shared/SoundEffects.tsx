import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

export const SoundEffects: React.FC = () => {
  return (
    <>
      {/* --- SCENE 1: HOOK (0 - 340) --- */}
      {/* Sub boom on intro hook */}
      <Sequence from={2} durationInFrames={35}>
        <Audio src={staticFile("sfx/sub-boom.mp3")} volume={0.35} />
      </Sequence>
      {/* Paper rustle on card entrance */}
      <Sequence from={10} durationInFrames={30}>
        <Audio src={staticFile("sfx/paper-crumple.mp3")} volume={0.3} />
      </Sequence>
      {/* Cash register on ₹999 tags */}
      <Sequence from={110} durationInFrames={40}>
        <Audio src={staticFile("sfx/cash-register.mp3")} volume={0.35} />
      </Sequence>
      {/* Stamp slam on "Ek jeet jata hai..." */}
      <Sequence from={235} durationInFrames={40}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.4} />
      </Sequence>

      {/* --- SCENE 2: BRAND A - 8-DAY HIGHWAY WAIT (340 - 850) --- */}
      {/* Whoosh transition */}
      <Sequence from={345} durationInFrames={35}>
        <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.3} />
      </Sequence>
      {/* Thud on highway 8-day card */}
      <Sequence from={490} durationInFrames={40}>
        <Audio src={staticFile("sfx/thud-impact.mp3")} volume={0.35} />
      </Sequence>
      {/* Record scratch on excitement lost / rejection risk */}
      <Sequence from={690} durationInFrames={40}>
        <Audio src={staticFile("sfx/record-scratch.mp3")} volume={0.35} />
      </Sequence>

      {/* --- SCENE 3: BRAND B - NEXT DAY DELIGHT (850 - 1200) --- */}
      {/* Cinematic entrance for Brand B */}
      <Sequence from={855} durationInFrames={35}>
        <Audio src={staticFile("sfx/whoosh-cinematic.mp3")} volume={0.35} />
      </Sequence>
      {/* Chime on next-day knock on door */}
      <Sequence from={920} durationInFrames={45}>
        <Audio src={staticFile("sfx/chime.mp3")} volume={0.35} />
      </Sequence>
      {/* Sparkle on instant unboxing delight */}
      <Sequence from={990} durationInFrames={50}>
        <Audio src={staticFile("sfx/sparkle.mp3")} volume={0.4} />
      </Sequence>

      {/* --- SCENE 4: THE REPEAT QUESTION & WINNER (1200 - 1500) --- */}
      {/* Paper rip sound on question card entrance */}
      <Sequence from={1205} durationInFrames={35}>
        <Audio src={staticFile("sfx/paper-rip.mp3")} volume={0.35} />
      </Sequence>
      {/* Heavy stamp slam + cash register on Brand B Winner */}
      <Sequence from={1320} durationInFrames={40}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.45} />
      </Sequence>
      <Sequence from={1325} durationInFrames={45}>
        <Audio src={staticFile("sfx/cash-register.mp3")} volume={0.35} />
      </Sequence>

      {/* --- SCENE 5: LOGISTRA SOLUTION & MAP (1500 - 1790) --- */}
      {/* Solution entrance */}
      <Sequence from={1505} durationInFrames={35}>
        <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.35} />
      </Sequence>
      {/* Chime on "Logistra isi gap ko fill karta hai" */}
      <Sequence from={1525} durationInFrames={45}>
        <Audio src={staticFile("sfx/chime.mp3")} volume={0.35} />
      </Sequence>
      {/* Sparkle on East Hub zoom */}
      <Sequence from={1640} durationInFrames={60}>
        <Audio src={staticFile("sfx/sparkle.mp3")} volume={0.4} />
      </Sequence>

      {/* --- SCENE 6: OUTRO & END FRAME (1790 - 1955) --- */}
      {/* Camera shutter snap click on scrapbook end frame */}
      <Sequence from={1795} durationInFrames={35}>
        <Audio src={staticFile("sfx/camera-shutter.mp3")} volume={0.4} />
      </Sequence>
      {/* Notification ping on DM CTA */}
      <Sequence from={1835} durationInFrames={45}>
        <Audio src={staticFile("sfx/notification.mp3")} volume={0.35} />
      </Sequence>
    </>
  );
};
