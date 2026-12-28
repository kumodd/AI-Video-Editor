import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";

export const Scene3_RealCost: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const receiptSpring = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.7 },
  });

  const mapSnippetSpring = spring({
    frame: frame - 45,
    fps,
    config: { damping: 11, mass: 0.6 },
  });

  const quoteSpring = spring({
    frame: frame - 180,
    fps,
    config: { damping: 9, mass: 0.5 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "space-between", fontFamily: "system-ui, sans-serif" }}>
      {/* Top Warning Strip */}
      <div
        style={{
          transform: `scale(${Math.max(0, receiptSpring)}) rotate(-1deg)`,
          background: "#FEF2F2",
          border: "3px solid #EF4444",
          borderRadius: 14,
          padding: "16px 28px",
          textAlign: "center",
          maxWidth: 880,
          boxShadow: "0 10px 25px rgba(239, 68, 68, 0.12)",
        }}
      >
        <div
          style={{
            background: "#DC2626",
            color: "#FFFFFF",
            padding: "4px 16px",
            borderRadius: 6,
            fontSize: 16,
            fontWeight: 800,
            display: "inline-block",
            letterSpacing: 2,
            marginBottom: 6,
          }}
        >
          💸 THE EXPENSIVE MISTAKE
        </div>
        <h2
          style={{
            fontSize: 38,
            fontWeight: 900,
            color: "#991B1B",
            margin: 0,
            lineHeight: 1.2,
          }}
        >
          Ad Pe Paisa Lagaya... Par Delivery Date Ne Sale Cancel Kar Di!
        </h2>
      </div>

      {/* Ripped Ledger / Ad Expense Breakdown Card */}
      <div
        style={{
          transform: `scale(${Math.max(0, mapSnippetSpring)}) rotate(1deg)`,
          background: "#FFFFFF",
          border: "3px solid #CBD5E1",
          borderRadius: 20,
          padding: "28px 32px",
          width: "100%",
          maxWidth: 880,
          boxShadow: "0 20px 45px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            fontFamily: "'Courier New', monospace",
            fontSize: 16,
            color: "#64748B",
            fontWeight: 700,
            borderBottom: "2px dashed #E2E8F0",
            paddingBottom: 10,
            marginBottom: 16,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>CAMPAIGN LEDGER #D2C-EAST</span>
          <span>STATUS: LOST REVENUE</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 22, color: "#334155", fontWeight: 700 }}>
              Meta & Google Ads CAC
            </span>
            <span style={{ fontSize: 24, fontWeight: 900, color: "#DC2626" }}>- ₹480 (Spent)</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 22, color: "#334155", fontWeight: 700 }}>
              Cart Value at Checkout
            </span>
            <span style={{ fontSize: 24, fontWeight: 900, color: "#0F172A" }}>+ ₹1,499</span>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "#FEE2E2",
              padding: "12px 18px",
              borderRadius: 10,
              border: "1px dashed #EF4444",
            }}
          >
            <span style={{ fontSize: 20, color: "#991B1B", fontWeight: 800 }}>
              Warehouse Distance Gap
            </span>
            <span style={{ fontSize: 22, fontWeight: 900, color: "#DC2626" }}>
              1,850 KM away (7-9 Days)
            </span>
          </div>

          <div
            style={{
              borderTop: "3px solid #0F172A",
              paddingTop: 12,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: 24, fontWeight: 900, color: "#0F172A" }}>
              Final Sale Realized:
            </span>
            <span style={{ fontSize: 32, fontWeight: 900, color: "#DC2626", textDecoration: "line-through" }}>
              ₹0.00
            </span>
          </div>
        </div>
      </div>

      {/* Big Realization Sticky Quote */}
      <div
        style={{
          transform: `scale(${Math.max(0, quoteSpring)}) rotate(-1deg)`,
          background: "#FEF9C3",
          border: "2px dashed #FACC15",
          borderRadius: 14,
          padding: "16px 28px",
          textAlign: "center",
          maxWidth: 880,
          boxShadow: "0 8px 20px rgba(0,0,0,0.06)",
        }}
      >
        <span
          style={{
            fontFamily: "'Marker Felt', 'Comic Sans MS', cursive, sans-serif",
            fontSize: 30,
            color: "#854D0E",
            fontWeight: 800,
          }}
        >
          💡 "Product achha tha... bas warehouse door tha!"
        </span>
      </div>
    </ReelsSafeZone>
  );
};

