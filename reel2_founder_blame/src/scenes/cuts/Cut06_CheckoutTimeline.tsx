import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconClock, IconAlertTriangle } from "../../shared/SvgIcons";

export const Cut06_CheckoutTimeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.5, stiffness: 210 },
  });

  const badgeSpring = spring({
    frame: frame - 12,
    fps,
    config: { damping: 8, mass: 0.4 },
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
          paperType="kraft"
          rotation={1}
          tapeColor="rgba(245, 158, 11, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-center"
          pinColor="#F59E0B"
          clip={true}
          clipPosition="top-left"
          style={{ padding: "44px 34px", textAlign: "center" }}
        >
          {/* Tag */}
          <div style={{ marginBottom: 18 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#FEF3C7",
                color: "#92400E",
                border: "2px solid #F59E0B",
                padding: "8px 24px",
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconClock size={18} color="#92400E" />
              THE CHECKOUT FRICTION
            </span>
          </div>

          <h2
            style={{
              fontSize: 52,
              fontWeight: 900,
              color: "#0F172A",
              lineHeight: 1.2,
              margin: "0 0 24px",
            }}
          >
            Kya Checkout Screen Pe <br />
            <span style={{ color: "#D97706" }}>7 Se 9 Din Ka Time</span> Dikha Tha?
          </h2>

          {/* Checkout Screen Card */}
          <div
            style={{
              transform: `scale(${Math.max(0, badgeSpring)}) rotate(-1.5deg)`,
              background: "#0F172A",
              border: "3px solid #F59E0B",
              borderRadius: 18,
              padding: "26px 24px",
              boxShadow: "0 14px 35px rgba(0,0,0,0.22)",
              color: "#FFFFFF",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(245, 158, 11, 0.2)",
                padding: "6px 16px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 900,
                color: "#FBBF24",
                fontFamily: "'Space Mono', monospace",
                marginBottom: 10,
              }}
            >
              <IconAlertTriangle size={18} color="#FBBF24" />
              BUYER ENTHUSIASM DROPPING
            </div>

            <div
              style={{
                fontSize: 48,
                fontWeight: 900,
                color: "#FFFFFF",
                fontFamily: "'Space Mono', monospace",
                letterSpacing: 2,
              }}
            >
              7 – 9 DAYS WAIT
            </div>

            <div style={{ fontSize: 18, color: "#94A3B8", fontWeight: 700, marginTop: 8 }}>
              Standard surface transit from West/North India to Eastern Tier 2/3 cities
            </div>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

