import React from "react";
import { Composition } from "remotion";
import { Reel6_CompetitorFOMO } from "./Reel6_CompetitorFOMO";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ========================================================
          CLEAN PRODUCTION FORMAT (Ready for Instagram Reels Upload)
         ======================================================== */}
      <Composition
        id="Reel6-CompetitorFOMO-Collage"
        component={Reel6_CompetitorFOMO}
        durationInFrames={1955}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ showReelsGuide: false }}
      />

      {/* ========================================================
          PREVIEW WITH INSTAGRAM REELS UI OVERLAY SIMULATION
         ======================================================== */}
      <Composition
        id="Reel6-CompetitorFOMO-WithReelsUI"
        component={Reel6_CompetitorFOMO}
        durationInFrames={1955}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ showReelsGuide: true }}
      />
    </>
  );
};

