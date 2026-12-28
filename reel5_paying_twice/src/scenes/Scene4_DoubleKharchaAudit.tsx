import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";

export const Scene4_DoubleKharchaAudit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const receiptSpring = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.7 },
  });

  // Line item reveals
  const line1 = spring({ frame: frame - 40, fps, config: { damping: 12, mass: 0.5 } });
  const line2 = spring({ frame: frame - 85, fps, config: { damping: 12, mass: 0.5 } });
  const line3 = spring({ frame: frame - 130, fps, config: { damping: 12, mass: 0.5 } });
  const line4 = spring({ frame: frame - 175, fps, config: { damping: 12, mass: 0.5 } });

  // Zero revenue stamp
  const zeroStampSpring = spring({
    frame: frame - 260,
    fps,
    config: { damping: 8, mass: 0.35 },
  });

  // Bottom takeaway card
  const takeawaySpring = spring({
    frame: frame - 410,
    fps,
    config: { damping: 11, mass: 0.6 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      {/* Itemized Invoice Receipt Card */}
      <div
        style={{
          transform: `scale(${Math.max(0, receiptSpring)}) rotate(0.5deg)`,
          background: "#FFFFFF",
          padding: "32px 30px 36px",
          borderRadius: 20,
          boxShadow: "0 25px 60px rgba(50, 40, 30, 0.16)",
          width: "100%",
          maxWidth: 880,
          position: "relative",
          border: "3px solid #CBD5E1",
        }}
      >
        {/* Receipt Header Badge */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 24 }}>🧾</span>
            <div>
              <div style={{ fontSize: 18, fontWeight: 900, color: "#0F172A" }}>
                RTO EXPENSE AUDIT
              </div>
              <div style={{ fontSize: 13, color: "#64748B" }}>Order ID: #RTO-4000KM-GUJ-PAT</div>
            </div>
          </div>
          <span
            style={{
              background: "#FEF2F2",
              color: "#DC2626",
              border: "1px dashed #DC2626",
              padding: "4px 12px",
              borderRadius: 6,
              fontSize: 13,
              fontWeight: 800,
              textTransform: "uppercase",
            }}
          >
            DOUBLE KHARCHA
          </span>
        </div>

        {/* Itemized Expenses Table */}
        <div
          style={{
            background: "#F8FAFC",
            border: "1.5px solid #E2E8F0",
            borderRadius: 14,
            padding: "16px 20px",
            marginBottom: 16,
          }}
        >
          {/* Line 1: Forward Shipping */}
          {frame >= 35 && (
            <div
              style={{
                transform: `scale(${Math.max(0, line1)})`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 0",
                borderBottom: "1px dashed #CBD5E1",
              }}
            >
              <div style={{ fontSize: 17, fontWeight: 700, color: "#1E293B" }}>
                1. Jaane Ki Shipping (Gujarat ➡️ Patna)
              </div>
              <div style={{ fontSize: 18, fontWeight: 900, color: "#DC2626" }}>
                + ₹120.00
              </div>
            </div>
          )}

          {/* Line 2: Reverse Shipping */}
          {frame >= 80 && (
            <div
              style={{
                transform: `scale(${Math.max(0, line2)})`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 0",
                borderBottom: "1px dashed #CBD5E1",
              }}
            >
              <div style={{ fontSize: 17, fontWeight: 700, color: "#1E293B" }}>
                2. Wapas Aane Ki Reverse Shipping (Patna ➡️ Gujarat)
              </div>
              <div style={{ fontSize: 18, fontWeight: 900, color: "#DC2626" }}>
                + ₹140.00
              </div>
            </div>
          )}

          {/* Line 3: Packaging & Handling */}
          {frame >= 125 && (
            <div
              style={{
                transform: `scale(${Math.max(0, line3)})`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 0",
                borderBottom: "1px dashed #CBD5E1",
              }}
            >
              <div style={{ fontSize: 17, fontWeight: 700, color: "#1E293B" }}>
                3. Damaged Box & Repackaging Cost
              </div>
              <div style={{ fontSize: 18, fontWeight: 900, color: "#DC2626" }}>
                + ₹35.00
              </div>
            </div>
          )}

          {/* Line 4: Blocked Capital */}
          {frame >= 170 && (
            <div
              style={{
                transform: `scale(${Math.max(0, line4)})`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 0",
              }}
            >
              <div style={{ fontSize: 17, fontWeight: 700, color: "#64748B" }}>
                4. Inventory Blocked in Transit
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#B45309" }}>
                16 Days Dead
              </div>
            </div>
          )}
        </div>

        {/* Total Cost Spent */}
        {frame >= 200 && (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "#F1F5F9",
              padding: "12px 18px",
              borderRadius: 12,
              marginBottom: 16,
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 800, color: "#334155" }}>
              Total Brand Out-of-Pocket Expense:
            </div>
            <div style={{ fontSize: 24, fontWeight: 900, color: "#DC2626" }}>
              ₹295.00+
            </div>
          </div>
        )}

        {/* Big Stamped Zero Revenue Banner */}
        {frame >= 255 && (
          <div
            style={{
              transform: `scale(${Math.max(0, zeroStampSpring)}) rotate(-4deg)`,
              background: "#FEF2F2",
              border: "4px dashed #DC2626",
              borderRadius: 16,
              padding: "16px 20px",
              textAlign: "center",
              boxShadow: "0 10px 30px rgba(220, 38, 38, 0.25)",
            }}
          >
            <div
              style={{
                fontFamily: "Impact, Charcoal, sans-serif",
                fontSize: 38,
                color: "#DC2626",
                letterSpacing: 2,
                lineHeight: 1.1,
              }}
            >
              ❌ REVENUE GENERATED: ₹0.00!
            </div>
            <div style={{ fontSize: 17, color: "#991B1B", fontWeight: 800, marginTop: 4 }}>
              Brand ne ek hi order pe do baar kharcha kiya... sale zero!
            </div>
          </div>
        )}

        {/* Key Takeaway Callout */}
        {frame >= 400 && (
          <div
            style={{
              transform: `scale(${Math.max(0, takeawaySpring)})`,
              marginTop: 18,
              background: "#FFFBEB",
              border: "2px solid #F59E0B",
              borderRadius: 12,
              padding: "12px 16px",
              textAlign: "center",
            }}
          >
            <span style={{ fontSize: 16, fontWeight: 900, color: "#78350F" }}>
              💡 Distance jitna lamba hoga... RTO ka bill utna hi bhaari hoga!
            </span>
          </div>
        )}
      </div>
    </ReelsSafeZone>
  );
};

