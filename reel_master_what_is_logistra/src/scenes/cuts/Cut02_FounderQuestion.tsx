import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconQuestion, IconCheckCircle } from "../../shared/SvgIcons";

export const Cut02_FounderQuestion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.6, stiffness: 190 } });
  const stampSpring = spring({ frame: frame - 20, fps, config: { damping: 9, mass: 0.4 } });
  const subSpring = spring({ frame: frame - 32, fps, config: { damping: 12, mass: 0.5 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center" }}>
      <div
        style={{
          transform: `scale(${Math.max(0, entrance * 1.15)})`,
          width: "100%",
          maxWidth: 920,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <PaperCutout
          paperType="kraft"
          rotation={-1.5}
          tapeColor="rgba(56, 189, 248, 0.9)"
          tapePosition="corners"
          pin={true}
          pinPosition="top-center"
          pinColor="#F59E0B"
          style={{ padding: "40px 32px" }}
        >
          {/* Top Tag */}
          <div style={{ textAlign: "center", marginBottom: 16 }}>
            <span
              style={{
                background: "#FEF3C7",
                color: "#92400E",
                border: "2px dashed #B45309",
                padding: "8px 24px",
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: 2,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <IconQuestion size={18} color="#92400E" /> THE CORE OPERATIONAL QUESTION
            </span>
          </div>

          {/* Main Question Quote Card */}
          <div
            style={{
              background: "#FFFFFF",
              border: "3px solid #CBD5E1",
              borderRadius: 16,
              padding: "30px 26px",
              textAlign: "center",
              boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
            }}
          >
            <div
              style={{
                fontSize: 48,
                fontWeight: 900,
                color: "#0F172A",
                lineHeight: 1.2,
                marginBottom: 14,
                letterSpacing: -1,
              }}
            >
              “Logistra Aakhir <span style={{ color: "#2563EB" }}>Hai Kya?</span>”
            </div>

            <div
              style={{
                fontSize: 34,
                fontWeight: 800,
                color: "#475569",
                lineHeight: 1.25,
              }}
            >
              Aur hamare business ke liye <br />
              <span style={{ color: "#D97706", textDecoration: "underline" }}>kaam kaise karta hai?</span>
            </div>
          </div>

          {/* Distressed Stamp */}
          <div
            style={{
              transform: `scale(${Math.max(0, stampSpring)}) rotate(-5deg)`,
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              marginTop: 22,
              marginLeft: 12,
              border: "4px solid #DC2626",
              color: "#DC2626",
              padding: "8px 26px",
              borderRadius: 12,
              fontSize: 20,
              fontWeight: 900,
              letterSpacing: 2.5,
              textTransform: "uppercase",
              background: "rgba(254, 226, 226, 0.6)",
              fontFamily: "'Space Mono', monospace",
            }}
          >
            <IconCheckCircle size={22} color="#DC2626" /> OFFICIAL EXPLAINER
          </div>
        </PaperCutout>

        {/* Step teaser pill */}
        <div
          style={{
            transform: `scale(${Math.max(0, subSpring)})`,
            background: "#0F172A",
            color: "#38BDF8",
            padding: "16px 24px",
            borderRadius: 14,
            fontSize: 20,
            fontWeight: 800,
            textAlign: "center",
            letterSpacing: 1.5,
            boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
            fontFamily: "'Space Mono', monospace",
          }}
        >
          [ 4 OPERATIONAL STEPS • ZERO GUESSWORK ]
        </div>
      </div>
    </ReelsSafeZone>
  );
};
