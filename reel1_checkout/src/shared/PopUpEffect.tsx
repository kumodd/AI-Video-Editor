import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface PopUpEffectProps {
  children: React.ReactNode;
  delay?: number;
  damping?: number;
  mass?: number;
  stiffness?: number;
  rotation?: number;
  showHalo?: boolean;
  haloColor?: string;
  style?: React.CSSProperties;
}

export const PopUpEffect: React.FC<PopUpEffectProps> = ({
  children,
  delay = 0,
  damping = 10,
  mass = 0.5,
  stiffness = 180,
  rotation = 0,
  showHalo = true,
  haloColor = "rgba(0, 229, 255, 0.4)",
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = frame - delay;

  // Punchy bouncy spring with overshoot
  const scale = spring({
    frame: adjustedFrame,
    fps,
    config: { damping, mass, stiffness },
  });

  // Shockwave halo ring expansion on pop
  const haloScale = interpolate(adjustedFrame, [0, 20], [0.8, 1.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const haloOpacity = interpolate(adjustedFrame, [0, 5, 22], [0, 0.8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rot =
    rotation !== 0
      ? interpolate(adjustedFrame, [0, 15], [rotation * 2, rotation], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  if (adjustedFrame < 0) {
    return null;
  }

  return (
    <div
      style={{
        position: "relative",
        transform: `scale(${scale}) rotate(${rot}deg)`,
        transformOrigin: "center center",
        ...style,
      }}
    >
      {/* Shockwave Halo Burst Ring */}
      {showHalo && haloOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            inset: -15,
            borderRadius: "inherit",
            border: `3px solid ${haloColor}`,
            boxShadow: `0 0 25px ${haloColor}`,
            transform: `scale(${haloScale})`,
            opacity: haloOpacity,
            pointerEvents: "none",
          }}
        />
      )}
      {children}
    </div>
  );
};
