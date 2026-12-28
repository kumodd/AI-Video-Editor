import React from "react";
import { Composition } from "remotion";
import { Reel2_FounderBlame } from "./Reel2_FounderBlame";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ========================================================
          CLEAN PRODUCTION FORMAT (Ready for Instagram Reels Upload)
         ======================================================== */}
      <Composition
        id="Reel2-FounderBlame-Collage"
        component={Reel2_FounderBlame}
        durationInFrames={1820}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ showReelsGuide: false }}
      />

      {/* ========================================================
          PREVIEW WITH INSTAGRAM REELS UI OVERLAY SIMULATION
         ======================================================== */}
      <Composition
        id="Reel2-FounderBlame-WithReelsUI"
        component={Reel2_FounderBlame}
        durationInFrames={1820}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ showReelsGuide: true }}
      />
    </>
  );
};

