import React from "react";

export const InstagramReelsOverlay: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 9999,
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* 1. Top Bar Overlay (Y: 0 to 220px) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 180,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, transparent 100%)",
          padding: "50px 40px 0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "#FFFFFF",
        }}
      >
        <div style={{ fontSize: 32, fontWeight: 800 }}>Reels</div>
        <div style={{ fontSize: 32 }}>📷</div>
      </div>

      {/* 2. Right Action Buttons Stack (Y: ~1050 to 1550px) */}
      <div
        style={{
          position: "absolute",
          right: 24,
          bottom: 380,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
          color: "#FFFFFF",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 38 }}>❤️</div>
          <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>48.2K</div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 38 }}>💬</div>
          <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>1,240</div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 38 }}>✈️</div>
          <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>Share</div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 34 }}>•••</div>
        </div>
        {/* Rotating Audio Disc */}
        <div
          style={{
            width: 50,
            height: 50,
            borderRadius: "50%",
            border: "3px solid #FFFFFF",
            background: "#1E293B",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 22,
          }}
        >
          🎵
        </div>
      </div>

      {/* 3. Bottom Profile & Caption Area (Y: 1540 to 1920px) */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 360,
          background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)",
          padding: "40px 140px 40px 40px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          color: "#FFFFFF",
        }}
      >
        {/* User Handle & Follow Button */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              background: "#38BDF8",
              border: "2px solid #FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
            }}
          >
            👩‍💼
          </div>
          <div style={{ fontSize: 24, fontWeight: 800 }}>@puja_logistra</div>
          <div
            style={{
              border: "1px solid #FFFFFF",
              padding: "6px 18px",
              borderRadius: 8,
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            Follow
          </div>
        </div>

        {/* Caption */}
        <div style={{ fontSize: 20, color: "#F1F5F9", lineHeight: 1.4, marginBottom: 16 }}>
          Building Logistra — Next-Gen D2C Regional Logistics from IIT Patna... #startup #d2c #logistics
        </div>

        {/* Audio Ticker */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 18, color: "#CBD5E1" }}>
          <span>🎵</span>
          <span>Puja • Original audio</span>
        </div>
      </div>
    </div>
  );
};

