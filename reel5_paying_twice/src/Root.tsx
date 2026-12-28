import React from "react";
import { Composition } from "remotion";
import { Reel5_PayingTwice } from "./Reel5_PayingTwice";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ========================================================
          CLEAN PRODUCTION FORMAT (Ready for Instagram Reels Upload)
         ======================================================== */}
      <Composition
        id="Reel5-PayingTwice-Collage"
        component={Reel5_PayingTwice}
        durationInFrames={2505}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ showReelsGuide: false }}
      />

      {/* ========================================================
          PREVIEW WITH INSTAGRAM REELS UI OVERLAY SIMULATION
         ======================================================== */}
      <Composition
        id="Reel5-PayingTwice-WithReelsUI"
        component={Reel5_PayingTwice}
        durationInFrames={2505}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ showReelsGuide: true }}
      />
    </>
  );
};

