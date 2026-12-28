import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { RealisticIndiaMap } from "../shared/RealisticIndiaMap";

export const Scene2_JourneyStory: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const entrance = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.7 },
  });

  // Stages inside Scene 2:
  // 0 - 320: Forward transit to Patna (Day 1 -> Day 8)
  // 320 - 460: Delivery attempt & Rejection
  // 460 - 685: Reverse return trip to Gujarat
  const stage = frame < 320 ? "forward" : frame < 460 ? "rejected" : "return";

  // Transit days counter
  const daysInTransit = Math.min(8, Math.floor(interpolate(frame, [20, 240], [1, 8], { extrapolateRight: "clamp" })));

  // Stamp animation for customer rejection
  const rejectionStampSpring = spring({
    frame: frame - 330,
    fps,
    config: { damping: 8, mass: 0.35 },
  });

  // Return trip callout spring
  const returnBannerSpring = spring({
    frame: frame - 470,
    fps,
    config: { damping: 10, mass: 0.5 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      {/* Scrapbook Map Container Card */}
      <div
        style={{
          transform: `scale(${Math.max(0, entrance)})`,
          background: "#FFFFFF",
          borderRadius: 22,
          padding: "24px 22px 28px",
          boxShadow: "0 25px 60px rgba(50, 40, 30, 0.16)",
          width: "100%",
          maxWidth: 900,
          position: "relative",
          border: "3px solid #CBD5E1",
          overflow: "hidden",
        }}
      >
        {/* Top Washi Tape */}
        <div
          style={{
            position: "absolute",
            top: -16,
            right: 40,
            transform: "rotate(3deg)",
            width: 170,
            height: 34,
            background: "rgba(239, 68, 68, 0.75)",
            border: "1px dashed rgba(185, 28, 28, 0.6)",
          }}
        />

        {/* Section Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#64748B", letterSpacing: 1.5, textTransform: "uppercase" }}>
              🗺️ 4,000 KM JOURNEY AUDIT
            </div>
            <div style={{ fontSize: 24, fontWeight: 900, color: "#0F172A", marginTop: 2 }}>
              Gujarat Warehouse ➡️ Patna Doorstep
            </div>
          </div>

          {/* Days In Transit Badge */}
          <div
            style={{
              background: daysInTransit >= 7 ? "#FEF2F2" : "#F8FAFC",
              border: `2px solid ${daysInTransit >= 7 ? "#DC2626" : "#CBD5E1"}`,
              borderRadius: 12,
              padding: "6px 14px",
              textAlign: "right",
            }}
          >
            <div style={{ fontSize: 11, color: "#64748B", fontWeight: 700 }}>IN TRANSIT</div>
            <div style={{ fontSize: 18, fontWeight: 900, color: daysInTransit >= 7 ? "#DC2626" : "#0F172A" }}>
              Day {daysInTransit} of Delivery
            </div>
          </div>
        </div>

        {/* The Realistic India Map showing Gujarat -> Patna Round Trip */}
        <div
          style={{
            height: 520,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "#F8FAFC",
            borderRadius: 16,
            border: "2px solid #E2E8F0",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <RealisticIndiaMap
            theme="collage"
            showHubs={false}
            showGujaratRoundTrip={true}
            roundTripStage={stage}
            width={720}
            height={520}
          />

          {/* Floating Rejection Dialog / Stamp at frame 330+ */}
          {frame >= 330 && (
            <div
              style={{
                position: "absolute",
                top: 70,
                right: 30,
                transform: `scale(${Math.max(0, rejectionStampSpring)}) rotate(-6deg)`,
                background: "#FEF2F2",
                border: "4px dashed #DC2626",
                borderRadius: 14,
                padding: "16px 20px",
                maxWidth: 320,
                boxShadow: "0 12px 30px rgba(220, 38, 38, 0.25)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 800, color: "#991B1B", textTransform: "uppercase" }}>
                🔔 Doorbell Rang at Patna:
              </div>
              <div
                style={{
                  fontFamily: "Impact, Charcoal, sans-serif",
                  fontSize: 28,
                  color: "#DC2626",
                  lineHeight: 1.15,
                  margin: "6px 0",
                  letterSpacing: 1,
                }}
              >
                "NAHI CHAHIYE!"
              </div>
              <div style={{ fontSize: 14, color: "#450A0A", fontWeight: 700 }}>
                Box bhi nahi khola... parcel wapas!
              </div>
            </div>
          )}

          {/* Floating Reverse Return Tag at frame 470+ */}
          {frame >= 470 && (
            <div
              style={{
                position: "absolute",
                bottom: 25,
                left: 30,
                transform: `scale(${Math.max(0, returnBannerSpring)}) rotate(2deg)`,
                background: "#FFFBEB",
                border: "3px solid #D97706",
                borderRadius: 14,
                padding: "14px 20px",
                maxWidth: 340,
                boxShadow: "0 10px 25px rgba(217, 119, 6, 0.2)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 800, color: "#B45309", textTransform: "uppercase" }}>
                🔄 Reverse Shipping Initiated:
              </div>
              <div style={{ fontSize: 20, fontWeight: 900, color: "#78350F", marginTop: 4 }}>
                Another 2,000 KM Return Trip
              </div>
              <div style={{ fontSize: 13, color: "#92400E", fontWeight: 700, marginTop: 2 }}>
                Wapas Gujarat warehouse travel karega
              </div>
            </div>
          )}
        </div>

        {/* Bottom Banner Summary */}
        <div
          style={{
            marginTop: 14,
            background: frame >= 460 ? "#FEF2F2" : "#F1F5F9",
            border: `2px dashed ${frame >= 460 ? "#DC2626" : "#94A3B8"}`,
            borderRadius: 14,
            padding: "12px 18px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 22 }}>{frame >= 460 ? "🚨" : "⏳"}</span>
            <div style={{ fontSize: 15, fontWeight: 800, color: frame >= 460 ? "#991B1B" : "#1E293B" }}>
              {frame >= 460 ? "Total Safar: 4,000 KM (2,000 km Jaane + 2,000 km Aane)" : "Distance: 2,000 KM across 5 States"}
            </div>
          </div>
          <div
            style={{
              fontSize: 14,
              fontWeight: 900,
              color: frame >= 460 ? "#DC2626" : "#64748B",
              textTransform: "uppercase",
            }}
          >
            {frame >= 460 ? "Result: Zero Sale" : "Transit in progress"}
          </div>
        </div>
      </div>
    </ReelsSafeZone>
  );
};

