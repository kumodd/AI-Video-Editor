import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconThinking, IconQuestion } from "../../shared/SvgIcons";

export const Cut01_FounderIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 12, mass: 0.5, stiffness: 180 } });
  const highlightWidth = spring({ frame: frame - 15, fps, config: { damping: 14 } });
  const stickerSpring = spring({ frame: frame - 22, fps, config: { damping: 10, mass: 0.4 } });
  const polaroidSpring = spring({ frame: frame - 30, fps, config: { damping: 11, mass: 0.5 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center" }}>
      <div
        style={{
          transform: `scale(${Math.max(0, entrance * 1.15)})`,
          width: "100%",
          maxWidth: 920,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {/* Main Notebook Paper Sheet */}
        <PaperCutout
          paperType="notebook"
          rotation={1}
          tapeColor="rgba(250, 204, 21, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#EF4444"
          style={{ padding: "44px 36px" }}
        >
          {/* Badge */}
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <span
              style={{
                background: "#FEF2F2",
                color: "#DC2626",
                border: "2px dashed #DC2626",
                padding: "8px 24px",
                borderRadius: 10,
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: 2,
                textTransform: "uppercase",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <IconThinking size={18} color="#DC2626" /> THE FOUNDER DILEMMA
            </span>
          </div>

          {/* Heading */}
          <h1
            style={{
              fontSize: 58,
              fontWeight: 900,
              color: "#0F172A",
              textAlign: "center",
              lineHeight: 1.15,
              margin: "0 0 24px",
              letterSpacing: -1,
            }}
          >
            Har{" "}
            <span style={{ position: "relative", display: "inline-block", color: "#1E3A8A" }}>
              <span
                style={{
                  position: "absolute",
                  bottom: 2,
                  left: 0,
                  height: "40%",
                  width: `${Math.min(100, Math.max(0, highlightWidth * 100))}%`,
                  background: "rgba(250, 204, 21, 0.7)",
                  zIndex: -1,
                  borderRadius: 4,
                }}
              />
              D2C Founder
            </span>{" "}
            Ek Sawaal <br />
            <span style={{ color: "#DC2626", textDecoration: "underline wavy #FBBF24 4px" }}>
              Zaroor Poochta Hai...
            </span>
          </h1>

          {/* Vector Sticker */}
          <div
            style={{
              transform: `scale(${Math.max(0, stickerSpring)}) rotate(-2deg)`,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 16,
              marginTop: 12,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                background: "#FEF3C7",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "2px solid #F59E0B",
              }}
            >
              <IconThinking size={28} color="#B45309" />
            </div>
            <span
              style={{
                background: "#0F172A",
                color: "#F8FAFC",
                padding: "10px 24px",
                borderRadius: 12,
                fontSize: 20,
                fontWeight: 800,
                letterSpacing: 1.5,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              EVERY SINGLE BRAND
            </span>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                background: "#FEE2E2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "2px solid #EF4444",
              }}
            >
              <IconQuestion size={28} color="#DC2626" />
            </div>
          </div>
        </PaperCutout>

        {/* Secondary Pinned Kraft Note */}
        <div
          style={{
            transform: `scale(${Math.max(0, polaroidSpring)}) rotate(-1.5deg)`,
            alignSelf: "center",
            width: "92%",
          }}
        >
          <PaperCutout
            paperType="kraft"
            clip={true}
            clipPosition="top-right"
            tapePosition="none"
            style={{ padding: "20px 24px", textAlign: "center" }}
          >
            <div style={{ fontSize: 18, fontWeight: 800, color: "#78350F", fontFamily: "'Space Mono', monospace" }}>
              [ CASE STUDY: 300+ D2C BRANDS EXPANDING TO EAST INDIA ]
            </div>
          </PaperCutout>
        </div>
      </div>
    </ReelsSafeZone>
  );
};
