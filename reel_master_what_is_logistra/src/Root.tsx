import React from "react";
import { Composition } from "remotion";
import { Master_WhatIsLogistra } from "./Master_WhatIsLogistra";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ========================================================
          CLEAN PRODUCTION FORMAT (Ready for Instagram Reels Upload)
         ======================================================== */}
      <Composition
        id="Master-WhatIsLogistra-Collage"
        component={Master_WhatIsLogistra}
        durationInFrames={3785}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ showReelsGuide: false }}
      />

      {/* ========================================================
          PREVIEW WITH INSTAGRAM REELS UI OVERLAY SIMULATION
         ======================================================== */}
      <Composition
        id="Master-WhatIsLogistra-WithReelsUI"
        component={Master_WhatIsLogistra}
        durationInFrames={3785}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ showReelsGuide: true }}
      />
    </>
  );
};

