import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconClock, IconTruck, IconXCircle } from "../../shared/SvgIcons";

export const Cut07_EightDayDeliveryRto: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.5, stiffness: 210 },
  });

  const stampSpring = spring({
    frame: frame - 20,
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
          pinColor="#DC2626"
          clip={true}
          clipPosition="top-right"
          style={{ padding: "40px 32px", textAlign: "center" }}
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
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconClock size={18} color="#DC2626" />
              THE 8-DAY DELAY AUDIT
            </span>
          </div>

          <h2
            style={{
              fontSize: 50,
              fontWeight: 900,
              color: "#0F172A",
              lineHeight: 1.2,
              margin: "0 0 20px",
            }}
          >
            Kya Parcel Pure <br />
            <span style={{ color: "#DC2626" }}>Aath Din Baad Deliver Hua?</span>
          </h2>

          {/* Tracking Audit Snapshot */}
          <div
            style={{
              background: "#F8FAFC",
              border: "2.5px solid #CBD5E1",
              borderRadius: 16,
              padding: "18px 22px",
              marginBottom: 18,
              textAlign: "left",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: "#64748B" }}>Day 1: Order Placed (Patna)</span>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 800, color: "#16A34A" }}>READY</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: "#64748B" }}>Day 4: Transit (Bhiwandi to East Hub)</span>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 800, color: "#D97706" }}>1,800 KM</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: "#FEF2F2",
                  padding: "8px 12px",
                  borderRadius: 8,
                  border: "1.5px solid #EF4444",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <IconTruck size={20} color="#DC2626" />
                  <span style={{ fontSize: 16, fontWeight: 800, color: "#DC2626" }}>Day 8: Out For Delivery (Excitement Gone!)</span>
                </div>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 15, fontWeight: 900, color: "#DC2626" }}>8 DAYS</span>
              </div>
            </div>
          </div>

          {/* Slammed RTO Stamp */}
          <div
            style={{
              transform: `scale(${Math.max(0, stampSpring)}) rotate(-4deg)`,
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              border: "5px solid #DC2626",
              color: "#DC2626",
              background: "rgba(254, 226, 226, 0.95)",
              padding: "12px 32px",
              borderRadius: 16,
              fontSize: 34,
              fontWeight: 900,
              letterSpacing: 3,
              fontFamily: "'Space Mono', monospace",
              textTransform: "uppercase",
              boxShadow: "0 12px 30px rgba(220, 38, 38, 0.25)",
            }}
          >
            <IconXCircle size={32} color="#DC2626" />
            <span>RTO: REJECTED AT DOORSTEP</span>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

