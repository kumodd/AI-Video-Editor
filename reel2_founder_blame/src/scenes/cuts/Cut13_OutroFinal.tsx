import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconSparkles, IconWarehouse, IconPointer } from "../../shared/SvgIcons";

export const Cut13_OutroFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.6, stiffness: 190 },
  });

  const stampSpring = spring({
    frame: frame - 14,
    fps,
    config: { damping: 8, mass: 0.4 },
  });

  const ctaSpring = spring({
    frame: frame - 28,
    fps,
    config: { damping: 10, mass: 0.5 },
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
        {/* Kraft Backing with subtle tilt */}
        <div
          style={{
            position: "absolute",
            inset: -10,
            background: "#D4A373",
            borderRadius: 24,
            transform: "rotate(-1.5deg)",
            boxShadow: "0 22px 50px rgba(0,0,0,0.18)",
          }}
        />

        <PaperCutout
          paperType="clean"
          rotation={1}
          tapeColor="rgba(250, 204, 21, 0.95)"
          tapePosition="corners"
          pin={true}
          pinPosition="top-center"
          pinColor="#DC2626"
          clip={true}
          clipPosition="top-right"
          style={{ padding: "44px 34px", textAlign: "center" }}
        >
          {/* Tag */}
          <div style={{ marginBottom: 16 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#FEF2F2",
                color: "#DC2626",
                border: "2px dashed #DC2626",
                padding: "8px 24px",
                borderRadius: 10,
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconSparkles size={18} color="#DC2626" />
              THE FINAL TRUTH
            </span>
          </div>

          {/* Emotional Truth Slogan */}
          <div style={{ fontSize: 32, fontWeight: 800, color: "#64748B", marginBottom: 4 }}>
            Customer Fake Nahi Tha...
          </div>
          <div
            style={{
              fontSize: 50,
              fontWeight: 900,
              color: "#0F172A",
              lineHeight: 1.15,
              marginBottom: 20,
            }}
          >
            BAS INTEZAAR LAMBA THA!
          </div>

          {/* Stamped Core Logo */}
          <div
            style={{
              transform: `scale(${Math.max(0, stampSpring)}) rotate(-3deg)`,
              display: "inline-block",
              border: "6px solid #2563EB",
              background: "#EFF6FF",
              padding: "16px 44px",
              borderRadius: 20,
              boxShadow: "0 10px 25px rgba(37, 99, 235, 0.2)",
              marginBottom: 22,
            }}
          >
            <div
              style={{
                fontSize: 54,
                fontWeight: 900,
                color: "#1D4ED8",
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              LOGISTRA
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontSize: 22,
                fontWeight: 900,
                color: "#DC2626",
                letterSpacing: 3,
                marginTop: 4,
              }}
            >
              <IconWarehouse size={22} color="#DC2626" />
              <span>EAST KE ORDERS... EAST SE!</span>
            </div>
          </div>

          {/* CTA Box with Affordance Button */}
          <div
            style={{
              transform: `scale(${Math.max(0, ctaSpring)})`,
              background: "#0F172A",
              color: "#FFFFFF",
              borderRadius: 18,
              padding: "22px 24px",
              boxShadow: "0 14px 35px rgba(0,0,0,0.3)",
              border: "2px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 900, color: "#38BDF8", marginBottom: 12 }}>
              High RTO in Bihar & Bengal? Fix Your Delivery Speed:
            </div>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  background: "#2563EB",
                  color: "#FFFFFF",
                  padding: "12px 28px",
                  borderRadius: 12,
                  fontSize: 22,
                  fontWeight: 900,
                  boxShadow: "0 4px 18px rgba(37, 99, 235, 0.5)",
                  border: "2px solid #60A5FA",
                }}
              >
                <IconPointer size={22} color="#FFFFFF" />
                <span>DM "RTO"</span>
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#CBD5E1" }}>
                or visit <strong style={{ color: "#FDE047", fontFamily: "'Space Mono', monospace" }}>logistra.in</strong>
              </div>
            </div>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

