import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";

export const Scene3_DistanceGap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.7 },
  });

  const cardSpring = spring({
    frame: frame - 40,
    fps,
    config: { damping: 11, mass: 0.6 },
  });

  const noteSpring = spring({
    frame: frame - 160,
    fps,
    config: { damping: 9, mass: 0.5 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "space-between", fontFamily: "system-ui, sans-serif" }}>
      {/* Top Banner */}
      <div
        style={{
          transform: `scale(${Math.max(0, headerSpring)}) rotate(-1deg)`,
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
            fontSize: 15,
            fontWeight: 800,
            display: "inline-block",
            letterSpacing: 2,
            marginBottom: 6,
          }}
        >
          🔍 THE HIDDEN TRUTH
        </div>
        <h2
          style={{
            fontSize: 36,
            fontWeight: 900,
            color: "#991B1B",
            margin: 0,
            lineHeight: 1.2,
          }}
        >
          Customer Ko Blame Karna Aasaan Hai... <br />
          <span style={{ textDecoration: "underline" }}>Distance Ko Dekhna Mushkil!</span>
        </h2>
      </div>

      {/* Split Comparison Cards */}
      <div
        style={{
          transform: `scale(${Math.max(0, cardSpring)}) rotate(1deg)`,
          display: "flex",
          gap: 16,
          width: "100%",
          maxWidth: 880,
        }}
      >
        {/* Blame Card */}
        <div
          style={{
            flex: 1,
            background: "#FFFFFF",
            border: "2px dashed #94A3B8",
            borderRadius: 16,
            padding: "22px 20px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
          }}
        >
          <div style={{ fontSize: 32, marginBottom: 8 }}>🗣️</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: "#64748B" }}>
            SURFACE LEVEL
          </div>
          <div style={{ fontSize: 24, fontWeight: 900, color: "#1E293B", margin: "6px 0" }}>
            "Fake Customers"
          </div>
          <p style={{ fontSize: 16, color: "#64748B", margin: 0, lineHeight: 1.4 }}>
            COD band karne se sirf sales drop hoti hai... asli problem fix nahi hoti.
          </p>
        </div>

        {/* Real Root Cause Card */}
        <div
          style={{
            flex: 1,
            background: "#FEF2F2",
            border: "2px solid #EF4444",
            borderRadius: 16,
            padding: "22px 20px",
            boxShadow: "0 15px 30px rgba(239, 68, 68, 0.12)",
          }}
        >
          <div style={{ fontSize: 32, marginBottom: 8 }}>🚚</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: "#DC2626" }}>
            ASLI ROOT CAUSE
          </div>
          <div style={{ fontSize: 24, fontWeight: 900, color: "#991B1B", margin: "6px 0" }}>
            1,850 KM Distance
          </div>
          <p style={{ fontSize: 16, color: "#7F1D1D", margin: 0, lineHeight: 1.4 }}>
            7 se 9 din ka lamba transit buyer ki buying intent ko thanda kar deta hai.
          </p>
        </div>
      </div>

      {/* Sticky Takeaway Note */}
      <div
        style={{
          transform: `scale(${Math.max(0, noteSpring)}) rotate(-1deg)`,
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
            fontSize: 28,
            color: "#854D0E",
            fontWeight: 800,
          }}
        >
          ⚠️ "Sirf dosh dene se asli wajah theek nahi hoti!"
        </span>
      </div>
    </ReelsSafeZone>
  );
};

