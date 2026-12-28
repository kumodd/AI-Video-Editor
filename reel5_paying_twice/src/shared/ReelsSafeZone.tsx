import React from "react";

interface ReelsSafeZoneProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

/**
 * Instagram Reels & YouTube Shorts Safe Zone Wrapper (1080 x 1920)
 *
 * Instagram UI Overlay breakdown:
 * - Top 240px: Camera, Audio Search, System Bar (DANGER ZONE)
 * - Bottom 380px: User handle, Bio, Caption, Audio Ticker, Comment Bar (DANGER ZONE)
 * - Right 120px (mid-bottom): Like, Comment, Share, Remix stack (DANGER ZONE)
 *
 * Safe Zone Window:
 * - Y: 240px to 1540px (Height: 1300px)
 * - X: 60px to 1000px (Width: 940px)
 */
export const ReelsSafeZone: React.FC<ReelsSafeZoneProps> = ({ children, style = {} }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 240,
        bottom: 380,
        left: 60,
        right: 80,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        pointerEvents: "auto",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

