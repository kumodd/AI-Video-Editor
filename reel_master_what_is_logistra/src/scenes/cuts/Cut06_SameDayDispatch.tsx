import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconBell, IconPackage, IconTag, IconTruck, IconBolt } from "../../shared/SvgIcons";

export const Cut06_SameDayDispatch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.6, stiffness: 180 } });
  const alertSpring = spring({ frame: frame - 15, fps, config: { damping: 9, mass: 0.4 } });
  const actionSpring = spring({ frame: frame - 35, fps, config: { damping: 10, mass: 0.5 } });
  const stampSpring = spring({ frame: frame - 55, fps, config: { damping: 8, mass: 0.4 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center" }}>
      <div
        style={{
          transform: `scale(${Math.max(0, entrance * 1.15)})`,
          width: "100%",
          maxWidth: 920,
        }}
      >
        {/* Kraft backing */}
        <div
          style={{
            position: "absolute",
            inset: -10,
            background: "#E2D3B3",
            borderRadius: 22,
            transform: "rotate(-1.2deg)",
            boxShadow: "0 18px 40px rgba(0,0,0,0.14)",
          }}
        />

        <PaperCutout
          paperType="notebook"
          rotation={1}
          tapeColor="rgba(250, 204, 21, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-center"
          pinColor="#2563EB"
          style={{ padding: "38px 32px" }}
        >
          {/* Top Order Alert Card */}
          <div
            style={{
              transform: `scale(${Math.max(0, alertSpring)})`,
              background: "#EFF6FF",
              border: "2px solid #3B82F6",
              borderRadius: 14,
              padding: "18px 22px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 22,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: "#DBEAFE",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconBell size={28} color="#1D4ED8" />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 900, color: "#2563EB", letterSpacing: 1.5, fontFamily: "'Space Mono', monospace" }}>
                  NEW ORDER RECEIVED
                </div>
                <div style={{ fontSize: 26, fontWeight: 900, color: "#0F172A" }}>
                  Customer in Patna, Bihar
                </div>
              </div>
            </div>
            <div
              style={{
                background: "#DC2626",
                color: "#FFFFFF",
                padding: "6px 16px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 900,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              LIVE
            </div>
          </div>

          {/* Action Split: Pick, Pack, Dispatch */}
          <div
            style={{
              transform: `scale(${Math.max(0, actionSpring)})`,
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 16,
              marginBottom: 24,
            }}
          >
            <div
              style={{
                background: "#F8FAFC",
                border: "2.5px solid #CBD5E1",
                borderRadius: 14,
                padding: "20px 12px",
                textAlign: "center",
              }}
            >
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 6 }}>
                <IconPackage size={38} color="#0F172A" />
              </div>
              <div style={{ fontSize: 20, fontWeight: 900, color: "#0F172A" }}>
                1. PICK
              </div>
              <div style={{ fontSize: 13, color: "#64748B", fontWeight: 700, fontFamily: "'Space Mono', monospace" }}>Local Bin</div>
            </div>

            <div
              style={{
                background: "#F8FAFC",
                border: "2.5px solid #CBD5E1",
                borderRadius: 14,
                padding: "20px 12px",
                textAlign: "center",
              }}
            >
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 6 }}>
                <IconTag size={38} color="#D97706" />
              </div>
              <div style={{ fontSize: 20, fontWeight: 900, color: "#0F172A" }}>
                2. PACK
              </div>
              <div style={{ fontSize: 13, color: "#64748B", fontWeight: 700, fontFamily: "'Space Mono', monospace" }}>Brand Box</div>
            </div>

            <div
              style={{
                background: "#F8FAFC",
                border: "2.5px solid #CBD5E1",
                borderRadius: 14,
                padding: "20px 12px",
                textAlign: "center",
              }}
            >
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 6 }}>
                <IconTruck size={38} color="#16A34A" />
              </div>
              <div style={{ fontSize: 20, fontWeight: 900, color: "#0F172A" }}>
                3. DISPATCH
              </div>
              <div style={{ fontSize: 13, color: "#64748B", fontWeight: 700, fontFamily: "'Space Mono', monospace" }}>Same Day Fleet</div>
            </div>
          </div>

          {/* Stamped Slam */}
          <div
            style={{
              transform: `scale(${Math.max(0, stampSpring)}) rotate(-3deg)`,
              textAlign: "center",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                border: "4px solid #16A34A",
                color: "#16A34A",
                background: "rgba(220, 252, 231, 0.85)",
                padding: "12px 32px",
                borderRadius: 16,
                fontSize: 26,
                fontWeight: 900,
                letterSpacing: 2,
                textTransform: "uppercase",
                boxShadow: "0 8px 24px rgba(22, 163, 74, 0.25)",
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconBolt size={26} color="#16A34A" /> SAME-DAY LOCAL DISPATCH
            </div>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
