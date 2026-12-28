import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconStore, IconCheckCircle } from "../../shared/SvgIcons";

export const Cut10_Step1_CustomerOrder: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 200 } });
  const receiptSpring = spring({ frame: frame - 18, fps, config: { damping: 9, mass: 0.4 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center" }}>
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
          tapeColor="rgba(239, 68, 68, 0.85)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#EF4444"
          style={{ padding: "40px 32px" }}
        >
          {/* Step Badge */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: "#EF4444",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                fontWeight: 900,
                boxShadow: "0 4px 14px rgba(239, 68, 68, 0.3)",
                fontFamily: "'Space Mono', monospace",
              }}
            >
              01
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 900, color: "#DC2626", letterSpacing: 2, fontFamily: "'Space Mono', monospace" }}>
                STEP NUMBER 1
              </div>
              <div style={{ fontSize: 36, fontWeight: 900, color: "#0F172A", letterSpacing: -0.5 }}>
                Customer Places Order
              </div>
            </div>
          </div>

          {/* Checkout receipt card */}
          <div
            style={{
              transform: `scale(${Math.max(0, receiptSpring)}) rotate(1.5deg)`,
              background: "#FFFFFF",
              border: "2.5px dashed #94A3B8",
              borderRadius: 16,
              padding: "26px 22px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 18, fontWeight: 900, color: "#0F172A" }}>
                <IconStore size={22} color="#1D4ED8" /> Your D2C Brand Website
              </div>
              <div
                style={{
                  background: "#DCFCE7",
                  color: "#15803D",
                  padding: "6px 14px",
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 900,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontFamily: "'Space Mono', monospace",
                }}
              >
                <IconCheckCircle size={16} color="#15803D" /> PAYMENT CONFIRMED
              </div>
            </div>

            <div style={{ fontSize: 26, fontWeight: 800, color: "#1E293B", marginBottom: 8, fontFamily: "'Space Mono', monospace" }}>
              Order #9482 • ₹1,499 [PREPAID]
            </div>
            <div style={{ fontSize: 17, color: "#64748B", fontWeight: 700 }}>
              Destination: Kankarbagh, Patna, Bihar
            </div>
          </div>

          <div
            style={{
              marginTop: 22,
              textAlign: "center",
              fontSize: 20,
              fontWeight: 800,
              color: "#334155",
            }}
          >
            Zero friction for customer • Normal Shopify / D2C checkout
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
