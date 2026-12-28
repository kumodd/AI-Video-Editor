import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import {
  IconTrendingDown,
  IconXCircle,
  IconCheckCircle,
  IconBolt,
} from "../../shared/SvgIcons";

export const Cut14_ShortDistanceLowRTO: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 210 } });
  const arrowSpring = spring({ frame: frame - 16, fps, config: { damping: 9, mass: 0.4 } });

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
          pinColor="#EF4444"
          clip={true}
          clipPosition="top-right"
          style={{ padding: "40px 32px" }}
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 22 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#FEF2F2",
                color: "#DC2626",
                border: "2px solid #EF4444",
                padding: "8px 20px",
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconTrendingDown size={18} color="#DC2626" />
              THE RTO MULTIPLIER EFFECT
            </span>
            <h2
              style={{
                fontSize: 50,
                fontWeight: 900,
                color: "#0F172A",
                margin: "14px 0 0",
                lineHeight: 1.15,
              }}
            >
              Distance Chhota, Toh Delivery Tez... <br />
              <span style={{ color: "#16A34A" }}>Aur RTO Bohot Kam!</span>
            </h2>
          </div>

          {/* Split Comparison Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
              marginBottom: 22,
            }}
          >
            {/* Gujarat Route */}
            <div
              style={{
                background: "#FEF2F2",
                border: "2.5px dashed #DC2626",
                borderRadius: 14,
                padding: "22px 18px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 900,
                  color: "#DC2626",
                  fontFamily: "'Space Mono', monospace",
                }}
              >
                OLD WAY: 2,000 KM
              </div>
              <div style={{ fontSize: 32, fontWeight: 900, color: "#991B1B", margin: "8px 0" }}>
                7–9 Days Wait
              </div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 16,
                  fontWeight: 800,
                  color: "#7F1D1D",
                }}
              >
                <IconXCircle size={18} color="#DC2626" />
                <span>30-35% High RTO</span>
              </div>
            </div>

            {/* East Route */}
            <div
              style={{
                background: "#F0FDF4",
                border: "3.5px solid #16A34A",
                borderRadius: 14,
                padding: "22px 18px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 900,
                  color: "#16A34A",
                  fontFamily: "'Space Mono', monospace",
                }}
              >
                LOGISTRA: 150 KM
              </div>
              <div style={{ fontSize: 32, fontWeight: 900, color: "#15803D", margin: "8px 0" }}>
                1–2 Days Fast
              </div>
              <div
                style={{
                  transform: `scale(${Math.max(0, arrowSpring)})`,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 16,
                  fontWeight: 900,
                  color: "#166534",
                }}
              >
                <IconCheckCircle size={18} color="#16A34A" />
                <span>Under 10% Low RTO (Direct Profit!)</span>
              </div>
            </div>
          </div>

          <div
            style={{
              textAlign: "center",
              fontSize: 20,
              fontWeight: 800,
              color: "#334155",
            }}
          >
            Paisa fasna band • Customers product reject nahi karte
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
