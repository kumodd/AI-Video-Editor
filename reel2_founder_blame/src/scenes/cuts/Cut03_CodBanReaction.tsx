import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconXCircle, IconAlertTriangle } from "../../shared/SvgIcons";

export const Cut03_CodBanReaction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.5, stiffness: 210 },
  });

  const quoteSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 10, mass: 0.4 },
  });

  const stampSpring = spring({
    frame: frame - 45,
    fps,
    config: { damping: 7, mass: 0.3 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
      <div
        style={{
          transform: `scale(${Math.max(0, entrance * 1.15)})`,
          width: "100%",
          maxWidth: 920,
        }}
      >
        <PaperCutout
          paperType="clean"
          rotation={-1}
          tapeColor="rgba(239, 68, 68, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#EF4444"
          clip={true}
          clipPosition="top-right"
          style={{ padding: "44px 34px" }}
        >
          {/* Tag */}
          <div style={{ textAlign: "center", marginBottom: 18 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#FEF2F2",
                color: "#DC2626",
                border: "2px dashed #DC2626",
                padding: "8px 24px",
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconAlertTriangle size={18} color="#DC2626" />
              THE KNEE-JERK REACTION
            </span>
          </div>

          {/* Founder Quote Card */}
          <div
            style={{
              transform: `scale(${Math.max(0, quoteSpring)})`,
              background: "#F8FAFC",
              border: "2.5px solid #CBD5E1",
              borderRadius: 16,
              padding: "24px 26px",
              marginBottom: 20,
            }}
          >
            <div
              style={{
                fontSize: 14,
                fontWeight: 900,
                color: "#64748B",
                fontFamily: "'Space Mono', monospace",
                marginBottom: 6,
              }}
            >
              FOUNDER QUOTE IN MEETING:
            </div>
            <div
              style={{
                fontSize: 32,
                fontWeight: 900,
                color: "#0F172A",
                lineHeight: 1.3,
              }}
            >
              “Customers fake hain! Order karke reject kar dete hain...{" "}
              <span style={{ color: "#DC2626" }}>ek kaam karo:”</span>
            </div>
          </div>

          {/* Stamped Red Seal: COD BAND KAR DO */}
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                transform: `scale(${Math.max(0, stampSpring)}) rotate(-4deg)`,
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                border: "6px solid #DC2626",
                color: "#DC2626",
                background: "rgba(254, 226, 226, 0.95)",
                padding: "16px 36px",
                borderRadius: 18,
                fontSize: 44,
                fontWeight: 900,
                letterSpacing: 3,
                fontFamily: "'Space Mono', monospace",
                textTransform: "uppercase",
                boxShadow: "0 14px 35px rgba(220, 38, 38, 0.25)",
              }}
            >
              <span>COD HI BAND KAR DO!</span>
              <IconXCircle size={40} color="#DC2626" />
            </div>
          </div>

          <div
            style={{
              marginTop: 22,
              textAlign: "center",
              fontSize: 18,
              fontWeight: 800,
              color: "#991B1B",
            }}
          >
            Result? Sales collapses by 60%, but the underlying logistics problem stays untouched!
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

