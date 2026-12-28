import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconCheckCircle, IconXCircle } from "../../shared/SvgIcons";

export const Cut21_Doubt1_ZeroCommitment: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 220 } });
  const stampSpring = spring({ frame: frame - 16, fps, config: { damping: 8, mass: 0.4 } });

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
          rotation={-1.2}
          tapeColor="rgba(34, 197, 94, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#10B981"
          clip={true}
          clipPosition="top-right"
          style={{ padding: "44px 34px", textAlign: "center" }}
        >
          {/* Header */}
          <div
            style={{
              fontSize: 50,
              fontWeight: 900,
              color: "#0F172A",
              lineHeight: 1.2,
              marginBottom: 24,
            }}
          >
            Na Naya Warehouse Banane Ka Jhanjhat... <br />
            <span style={{ color: "#16A34A" }}>Na Koi Bada Commitment!</span>
          </div>

          {/* Stamped Green Badge */}
          <div
            style={{
              transform: `scale(${Math.max(0, stampSpring)}) rotate(-4deg)`,
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              border: "5px solid #16A34A",
              color: "#16A34A",
              background: "rgba(220, 252, 231, 0.9)",
              padding: "14px 36px",
              borderRadius: 18,
              fontSize: 34,
              fontWeight: 900,
              letterSpacing: 2,
              fontFamily: "'Space Mono', monospace",
              textTransform: "uppercase",
              boxShadow: "0 12px 28px rgba(22, 163, 74, 0.25)",
              marginBottom: 26,
            }}
          >
            <span>₹0 LEASE • ZERO CAPEX</span>
            <IconCheckCircle size={32} color="#16A34A" />
          </div>

          {/* Slashed Out Friction Tags */}
          <div style={{ display: "flex", justifyContent: "center", gap: 14 }}>
            {[
              "No 3-Year Lock-in",
              "No Security Deposits",
              "No Warehouse Capex",
            ].map((text, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  background: "#F8FAFC",
                  border: "2px solid #E2E8F0",
                  borderRadius: 12,
                  padding: "12px 14px",
                  fontSize: 16,
                  fontWeight: 800,
                  color: "#64748B",
                }}
              >
                <IconXCircle size={18} color="#EF4444" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
