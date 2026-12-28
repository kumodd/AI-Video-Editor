import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconMapPin, IconTrendingDown, IconAlertTriangle } from "../../shared/SvgIcons";

export const Cut08_DistanceVsBlame: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.5, stiffness: 210 },
  });

  const cardsSpring = spring({
    frame: frame - 14,
    fps,
    config: { damping: 9, mass: 0.4 },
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
          paperType="notebook"
          rotation={-1}
          tapeColor="rgba(250, 204, 21, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#DC2626"
          clip={true}
          clipPosition="top-right"
          style={{ padding: "40px 32px" }}
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#FEF2F2",
                color: "#DC2626",
                border: "2px solid #EF4444",
                padding: "8px 24px",
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconAlertTriangle size={18} color="#DC2626" />
              THE STRATEGIC BLINDSPOT
            </span>
            <h2
              style={{
                fontSize: 48,
                fontWeight: 900,
                color: "#0F172A",
                margin: "14px 0 0",
                lineHeight: 1.2,
              }}
            >
              Customer Ko Blame Karna Aasaan Hai... <br />
              <span style={{ color: "#DC2626" }}>Distance Ko Dekhna Mushkil!</span>
            </h2>
          </div>

          {/* Split Cards */}
          <div
            style={{
              transform: `scale(${Math.max(0, cardsSpring)})`,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
              marginBottom: 16,
            }}
          >
            {/* Blame Card */}
            <div
              style={{
                background: "#F8FAFC",
                border: "2.5px dashed #94A3B8",
                borderRadius: 14,
                padding: "20px 18px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 900,
                  color: "#64748B",
                  fontFamily: "'Space Mono', monospace",
                }}
              >
                SURFACE LEVEL BLAME
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, color: "#1E293B", margin: "8px 0" }}>
                “Fake Buyers”
              </div>
              <div style={{ fontSize: 15, color: "#64748B", fontWeight: 700 }}>
                Easy excuse to give investors & leadership
              </div>
            </div>

            {/* Distance Root Cause Card */}
            <div
              style={{
                background: "#FEF2F2",
                border: "3px solid #DC2626",
                borderRadius: 14,
                padding: "20px 18px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 900,
                  color: "#DC2626",
                  fontFamily: "'Space Mono', monospace",
                }}
              >
                REAL ROOT CAUSE
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  fontSize: 26,
                  fontWeight: 900,
                  color: "#991B1B",
                  margin: "8px 0",
                }}
              >
                <IconMapPin size={24} color="#DC2626" />
                <span>1,850 KM Transit</span>
              </div>
              <div style={{ fontSize: 15, color: "#991B1B", fontWeight: 700 }}>
                Impulse fades as days turn into weeks
              </div>
            </div>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

