import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { RealisticIndiaMap } from "../shared/RealisticIndiaMap";

export const Scene5_LogistraSolution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.7 },
  });

  const b1 = spring({ frame: frame - 80, fps, config: { damping: 12, mass: 0.5 } });
  const b2 = spring({ frame: frame - 140, fps, config: { damping: 12, mass: 0.5 } });
  const b3 = spring({ frame: frame - 200, fps, config: { damping: 12, mass: 0.5 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      {/* Scrapbook Container */}
      <div
        style={{
          transform: `scale(${Math.max(0, entrance)})`,
          background: "#FFFFFF",
          borderRadius: 22,
          padding: "26px 24px 30px",
          boxShadow: "0 25px 60px rgba(50, 40, 30, 0.16)",
          width: "100%",
          maxWidth: 880,
          position: "relative",
          border: "3px solid #CBD5E1",
        }}
      >
        {/* Green Washi Tape */}
        <div
          style={{
            position: "absolute",
            top: -16,
            left: 40,
            transform: "rotate(-2deg)",
            width: 180,
            height: 36,
            background: "rgba(16, 185, 129, 0.85)",
            border: "1px dashed rgba(5, 150, 105, 0.6)",
          }}
        />

        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: 14 }}>
          <span
            style={{
              background: "#ECFDF5",
              color: "#059669",
              border: "1.5px dashed #059669",
              padding: "6px 20px",
              borderRadius: 6,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: 2,
              textTransform: "uppercase",
              display: "inline-block",
            }}
          >
            🚀 THE LOGISTRA ADVANTAGE
          </span>
          <h1
            style={{
              fontSize: 38,
              fontWeight: 900,
              color: "#0F172A",
              lineHeight: 1.15,
              margin: "10px 0 0",
            }}
          >
            Logistra Isi Gap Ko <span style={{ color: "#059669" }}>Fill Karta Hai!</span>
          </h1>
        </div>

        {/* Realistic Eastern India Map View */}
        <div
          style={{
            height: 360,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "#F8FAFC",
            borderRadius: 16,
            border: "2px solid #E2E8F0",
            position: "relative",
            overflow: "hidden",
            marginBottom: 16,
          }}
        >
          <RealisticIndiaMap
            theme="collage"
            highlightEast={true}
            zoomToEast={true}
            zoomStartFrame={15}
            showFastEastRoute={true}
            showHubs={false}
            width={720}
            height={360}
          />

          {/* East Hub Callout overlay */}
          <div
            style={{
              position: "absolute",
              top: 16,
              right: 16,
              background: "#FFFFFF",
              border: "2px solid #10B981",
              borderRadius: 10,
              padding: "8px 14px",
              boxShadow: "0 6px 16px rgba(16, 185, 129, 0.2)",
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 800, color: "#059669", textTransform: "uppercase" }}>
              📍 Eastern Fulfillment Hubs
            </div>
            <div style={{ fontSize: 15, fontWeight: 900, color: "#065F46" }}>
              Patna • Kolkata • Guwahati
            </div>
          </div>
        </div>

        {/* 3 Key Benefits */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
          {frame >= 70 && (
            <div
              style={{
                transform: `scale(${Math.max(0, b1)})`,
                background: "#F0FDF4",
                border: "1.5px solid #BBF7D0",
                borderRadius: 12,
                padding: "10px 12px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 20 }}>⚡</div>
              <div style={{ fontSize: 15, fontWeight: 900, color: "#166534", marginTop: 2 }}>
                1-2 Day Delivery
              </div>
              <div style={{ fontSize: 12, color: "#15803D", fontWeight: 700 }}>
                Lightning fast East orders
              </div>
            </div>
          )}

          {frame >= 130 && (
            <div
              style={{
                transform: `scale(${Math.max(0, b2)})`,
                background: "#ECFEFF",
                border: "1.5px solid #A5F3FC",
                borderRadius: 12,
                padding: "10px 12px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 20 }}>🛡️</div>
              <div style={{ fontSize: 15, fontWeight: 900, color: "#0E7490", marginTop: 2 }}>
                Beat Competition
              </div>
              <div style={{ fontSize: 12, color: "#0891B2", fontWeight: 700 }}>
                Never lose to slow speed
              </div>
            </div>
          )}

          {frame >= 190 && (
            <div
              style={{
                transform: `scale(${Math.max(0, b3)})`,
                background: "#FEF3C7",
                border: "1.5px solid #FDE68A",
                borderRadius: 12,
                padding: "10px 12px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 20 }}>📈</div>
              <div style={{ fontSize: 15, fontWeight: 900, color: "#92400E", marginTop: 2 }}>
                Higher Repeat LTV
              </div>
              <div style={{ fontSize: 12, color: "#B45309", fontWeight: 700 }}>
                Happy repeat buyers
              </div>
            </div>
          )}
        </div>
      </div>
    </ReelsSafeZone>
  );
};

