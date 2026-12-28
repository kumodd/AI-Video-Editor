import React from "react";
import { Composition } from "remotion";
import { Reel1_Checkout } from "./Reel1_Checkout";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ========================================================
          CLEAN PRODUCTION FORMAT (Ready for Instagram Reels Upload)
         ======================================================== */}
      <Composition
        id="Reel1-Checkout-Collage"
        component={Reel1_Checkout}
        durationInFrames={1350}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ showReelsGuide: false }}
      />

      {/* ========================================================
          PREVIEW WITH INSTAGRAM REELS UI OVERLAY SIMULATION
         ======================================================== */}
      <Composition
        id="Reel1-Checkout-WithReelsUI"
        component={Reel1_Checkout}
        durationInFrames={1350}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ showReelsGuide: true }}
      />
    </>
  );
};

