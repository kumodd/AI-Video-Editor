import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

export const SoundEffects: React.FC = () => {
  return (
    <>
      {/* Cut 01 (0 - 80): Hook Question "Customers FAKE hain? Pakka?" */}
      <Sequence from={2} durationInFrames={35}>
        <Audio src={staticFile("sfx/sub-boom.mp3")} volume={0.35} />
      </Sequence>
      <Sequence from={8} durationInFrames={30}>
        <Audio src={staticFile("sfx/paper-crumple.mp3")} volume={0.3} />
      </Sequence>

      {/* Cut 02 (80 - 180): Meeting Trigger "RTO aaya... toh team meeting mein founder bolta hai" */}
      <Sequence from={82} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.3} />
      </Sequence>
      <Sequence from={96} durationInFrames={30}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.3} />
      </Sequence>

      {/* Cut 03 (180 - 365): Knee-Jerk "COD HI BAND KAR DO!" */}
      <Sequence from={182} durationInFrames={30}>
        <Audio src={staticFile("sfx/paper-rip.mp3")} volume={0.3} />
      </Sequence>
      <Sequence from={225} durationInFrames={40}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.45} />
      </Sequence>
      <Sequence from={228} durationInFrames={35}>
        <Audio src={staticFile("sfx/record-scratch.mp3")} volume={0.3} />
      </Sequence>

      {/* Cut 04 (365 - 480): Reality Check "Ab aap hi batao..." */}
      <Sequence from={368} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.3} />
      </Sequence>
      <Sequence from={380} durationInFrames={30}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.3} />
      </Sequence>

      {/* Cut 05 (480 - 645): Customer Intent "Jis customer ne khud order place kiya..." */}
      <Sequence from={482} durationInFrames={30}>
        <Audio src={staticFile("sfx/paper-crumple.mp3")} volume={0.3} />
      </Sequence>
      <Sequence from={500} durationInFrames={30}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.3} />
      </Sequence>

      {/* Cut 06 (645 - 725): Checkout Timeline "Kya checkout pe saat se nau din dikha tha?" */}
      <Sequence from={648} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.3} />
      </Sequence>

      {/* Cut 07 (725 - 815): 8-Day Delay & RTO "Kya parcel pure aath din baad deliver hua?" */}
      <Sequence from={728} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.3} />
      </Sequence>
      <Sequence from={745} durationInFrames={40}>
        <Audio src={staticFile("sfx/stamp-slam.mp3")} volume={0.45} />
      </Sequence>
      <Sequence from={748} durationInFrames={40}>
        <Audio src={staticFile("sfx/thud-impact.mp3")} volume={0.35} />
      </Sequence>

      {/* Cut 08 (815 - 975): Distance vs Blame "Customer ko blame karna aasaan hai..." */}
      <Sequence from={818} durationInFrames={35}>
        <Audio src={staticFile("sfx/paper-rip.mp3")} volume={0.3} />
      </Sequence>
      <Sequence from={840} durationInFrames={35}>
        <Audio src={staticFile("sfx/thud-impact.mp3")} volume={0.3} />
      </Sequence>

      {/* Cut 09 (975 - 1165): Problem Not Fixed "Asli problem theek nahi hoti" */}
      <Sequence from={978} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.3} />
      </Sequence>
      <Sequence from={1000} durationInFrames={35}>
        <Audio src={staticFile("sfx/thud-impact.mp3")} volume={0.35} />
      </Sequence>

      {/* Cut 10 (1165 - 1245): Solution Intro "Logistra isi gap ko fill karta hai!" */}
      <Sequence from={1168} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.35} />
      </Sequence>
      <Sequence from={1185} durationInFrames={45}>
        <Audio src={staticFile("sfx/chime.mp3")} volume={0.4} />
      </Sequence>

      {/* Cut 11 (1245 - 1490): East Hub Map "Eastern India mein store..." */}
      <Sequence from={1248} durationInFrames={30}>
        <Audio src={staticFile("sfx/paper-crumple.mp3")} volume={0.3} />
      </Sequence>
      <Sequence from={1270} durationInFrames={50}>
        <Audio src={staticFile("sfx/sparkle.mp3")} volume={0.35} />
      </Sequence>

      {/* Cut 12 (1490 - 1645): Speed & Low RTO Formula "Distance kam, toh delivery tez..." */}
      <Sequence from={1492} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.35} />
      </Sequence>
      <Sequence from={1510} durationInFrames={45}>
        <Audio src={staticFile("sfx/chime.mp3")} volume={0.35} />
      </Sequence>

      {/* Cut 13 (1645 - 1820): Outro & CTA "Customer fake nahi tha..." */}
      <Sequence from={1648} durationInFrames={35}>
        <Audio src={staticFile("sfx/camera-shutter.mp3")} volume={0.4} />
      </Sequence>
      <Sequence from={1675} durationInFrames={40}>
        <Audio src={staticFile("sfx/notification.mp3")} volume={0.35} />
      </Sequence>
    </>
  );
};
