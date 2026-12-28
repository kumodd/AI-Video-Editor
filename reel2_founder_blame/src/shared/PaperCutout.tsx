import React from "react";

interface PaperCutoutProps {
  children: React.ReactNode;
  bg?: string;
  rotation?: number;
  tapeColor?: string;
  tapePosition?: "top" | "top-left" | "top-right" | "corners" | "none";
  tapeAngle?: number;
  pin?: boolean;
  pinColor?: string;
  pinPosition?: "top-left" | "top-center" | "top-right";
  clip?: boolean;
  clipPosition?: "top-left" | "top-right";
  style?: React.CSSProperties;
  className?: string;
  paperType?: "clean" | "kraft" | "notebook" | "dark" | "stamp";
}

export const PaperCutout: React.FC<PaperCutoutProps> = ({
  children,
  bg,
  rotation = 0,
  tapeColor = "rgba(250, 204, 21, 0.88)", // Yellow masking tape default
  tapePosition = "top",
  tapeAngle = 1.5,
  pin = false,
  pinColor = "#EF4444",
  pinPosition = "top-center",
  clip = false,
  clipPosition = "top-right",
  style = {},
  paperType = "clean",
}) => {
  // Background selection
  let resolvedBg = bg;
  let borderStyle = "2.5px solid #CBD5E1";
  let backgroundImage = undefined;

  if (!resolvedBg) {
    if (paperType === "kraft") {
      resolvedBg = "#F5ECD7";
      borderStyle = "2px dashed #D4A373";
      backgroundImage = "radial-gradient(#D4A373 0.8px, transparent 0.8px)";
    } else if (paperType === "notebook") {
      resolvedBg = "#FFFFFF";
      borderStyle = "2px solid #E2E8F0";
      backgroundImage = "repeating-linear-gradient(#FFFFFF, #FFFFFF 26px, #E2E8F0 27px, #FFFFFF 28px)";
    } else if (paperType === "dark") {
      resolvedBg = "#0F172A";
      borderStyle = "3px solid #334155";
    } else if (paperType === "stamp") {
      resolvedBg = "#FFFBEB";
      borderStyle = "3px dashed #DC2626";
    } else {
      resolvedBg = "#FFFFFF";
      borderStyle = "3px solid #CBD5E1";
    }
  }

  return (
    <div
      style={{
        position: "relative",
        background: resolvedBg,
        backgroundImage,
        backgroundSize: paperType === "kraft" ? "18px 18px" : undefined,
        border: borderStyle,
        borderRadius: paperType === "stamp" ? 14 : 18,
        padding: "24px 22px",
        boxShadow: "0 18px 40px rgba(50, 40, 30, 0.15), 0 2px 6px rgba(0,0,0,0.06)",
        transform: `rotate(${rotation}deg)`,
        fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
        ...style,
      }}
    >
      {/* Brass / Colored Pushpin */}
      {pin && (
        <div
          style={{
            position: "absolute",
            top: pinPosition === "top-center" ? -14 : -10,
            left: pinPosition === "top-left" ? 18 : pinPosition === "top-center" ? "50%" : undefined,
            right: pinPosition === "top-right" ? 18 : undefined,
            transform: pinPosition === "top-center" ? "translateX(-50%)" : undefined,
            width: 24,
            height: 24,
            borderRadius: "50%",
            background: `radial-gradient(circle at 35% 35%, #FFFFFF 10%, ${pinColor} 50%, #450A0A 90%)`,
            boxShadow: "0 4px 10px rgba(0,0,0,0.38)",
            zIndex: 30,
          }}
        />
      )}

      {/* Silver Metallic Paperclip */}
      {clip && (
        <div
          style={{
            position: "absolute",
            top: -18,
            left: clipPosition === "top-left" ? 28 : undefined,
            right: clipPosition === "top-right" ? 28 : undefined,
            width: 14,
            height: 44,
            borderRadius: 8,
            border: "3px solid #94A3B8",
            borderBottom: "none",
            background: "transparent",
            boxShadow: "2px 2px 6px rgba(0,0,0,0.25)",
            zIndex: 32,
            transform: "rotate(-4deg)",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 6,
              left: 1,
              width: 6,
              height: 28,
              borderRadius: 4,
              border: "2px solid #64748B",
              borderTop: "none",
            }}
          />
        </div>
      )}

      {/* Washi Masking Tape Strips */}
      {tapePosition === "top" && (
        <div
          style={{
            position: "absolute",
            top: -16,
            left: "50%",
            transform: `translateX(-50%) rotate(${tapeAngle}deg)`,
            width: 180,
            height: 34,
            background: tapeColor,
            border: "1px dashed rgba(0,0,0,0.15)",
            boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
            zIndex: 25,
          }}
        />
      )}

      {tapePosition === "top-left" && (
        <div
          style={{
            position: "absolute",
            top: -14,
            left: 20,
            transform: `rotate(${tapeAngle || -3}deg)`,
            width: 140,
            height: 32,
            background: tapeColor,
            border: "1px dashed rgba(0,0,0,0.15)",
            boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
            zIndex: 25,
          }}
        />
      )}

      {tapePosition === "top-right" && (
        <div
          style={{
            position: "absolute",
            top: -14,
            right: 20,
            transform: `rotate(${tapeAngle || 3}deg)`,
            width: 140,
            height: 32,
            background: tapeColor,
            border: "1px dashed rgba(0,0,0,0.15)",
            boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
            zIndex: 25,
          }}
        />
      )}

      {tapePosition === "corners" && (
        <>
          <div
            style={{
              position: "absolute",
              top: -12,
              left: -12,
              transform: "rotate(-35deg)",
              width: 90,
              height: 28,
              background: tapeColor,
              border: "1px dashed rgba(0,0,0,0.15)",
              zIndex: 25,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: -12,
              right: -12,
              transform: "rotate(35deg)",
              width: 90,
              height: 28,
              background: tapeColor,
              border: "1px dashed rgba(0,0,0,0.15)",
              zIndex: 25,
            }}
          />
        </>
      )}

      {children}
    </div>
  );
};

