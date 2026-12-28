import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { PaperCutout } from "../shared/PaperCutout";

export const Scene07_Step1_CustomerOrder: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.6 } });
  const phoneSpring = spring({ frame: frame - 15, fps, config: { damping: 10, mass: 0.5 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ transform: `scale(${Math.max(0, entrance)})`, width: "100%", maxWidth: 880 }}>
        <PaperCutout
          paperType="clean"
          rotation={1}
          tapeColor="rgba(59, 130, 246, 0.85)"
          tapePosition="top-left"
          pin={true}
          pinPosition="top-right"
          pinColor="#2563EB"
        >
          {/* Step Badge */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
            <div
              style={{
                background: "#2563EB",
                color: "#FFFFFF",
                width: 44,
                height: 44,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                fontWeight: 900,
                boxShadow: "0 4px 10px rgba(37, 99, 235, 0.3)",
              }}
            >
              1
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 900, color: "#2563EB", letterSpacing: 1.5, textTransform: "uppercase" }}>
                STEP NUMBER EK
              </div>
              <h2 style={{ fontSize: 32, fontWeight: 900, color: "#0F172A", margin: 0 }}>
                Customer Aapke Store Pe Order Place Karta Hai 🛒
              </h2>
            </div>
          </div>

          {/* Paper Cutout Checkout Card */}
          {frame >= 12 && (
            <div
              style={{
                transform: `scale(${Math.max(0, phoneSpring)}) rotate(-1deg)`,
                background: "#F8FAFC",
                border: "2.5px solid #CBD5E1",
                borderRadius: 16,
                padding: "20px 24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span style={{ fontSize: 44 }}>📱</span>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 900, color: "#1E293B" }}>
                    Your D2C Store (Shopify / App)
                  </div>
                  <div style={{ fontSize: 14, color: "#059669", fontWeight: 800, marginTop: 2 }}>
                    ✅ New Order Confirmed • Patna, Bihar
                  </div>
                </div>
              </div>

              <div
                style={{
                  background: "#ECFDF5",
                  border: "1.5px solid #10B981",
                  borderRadius: 8,
                  padding: "6px 12px",
                  fontSize: 13,
                  fontWeight: 900,
                  color: "#065F46",
                }}
              >
                ₹1,499 PAID
              </div>
            </div>
          )}
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

