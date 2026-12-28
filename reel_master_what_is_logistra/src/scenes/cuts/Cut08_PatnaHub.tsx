import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconWarehouse, IconBolt } from "../../shared/SvgIcons";

export const Cut08_PatnaHub: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 200 } });
  const cardsSpring = spring({ frame: frame - 16, fps, config: { damping: 10, mass: 0.4 } });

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
          rotation={1.2}
          tapeColor="rgba(56, 189, 248, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#F59E0B"
          style={{ padding: "44px 34px" }}
        >
          {/* Tag */}
          <div style={{ textAlign: "center", marginBottom: 18 }}>
            <span
              style={{
                background: "#FEF3C7",
                color: "#92400E",
                border: "2px dashed #B45309",
                padding: "8px 22px",
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: 2,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconWarehouse size={18} color="#92400E" /> CENTRAL FULFILLMENT GATEWAY
            </span>
          </div>

          <h2
            style={{
              fontSize: 54,
              fontWeight: 900,
              color: "#0F172A",
              textAlign: "center",
              lineHeight: 1.15,
              margin: "0 0 26px",
              letterSpacing: -1,
            }}
          >
            <span style={{ color: "#2563EB", background: "#EFF6FF", padding: "6px 18px", borderRadius: 12 }}>
              Patna Se,
            </span>{" "}
            <br />
            Poore Eastern India Ke Liye!
          </h2>

          {/* Regional coverage tags */}
          <div
            style={{
              transform: `scale(${Math.max(0, cardsSpring)})`,
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 14,
              marginBottom: 24,
            }}
          >
            {[
              { state: "Bihar", time: "Same / Next Day" },
              { state: "West Bengal", time: "24-48 Hours" },
              { state: "Jharkhand", time: "24-48 Hours" },
              { state: "Odisha", time: "24-48 Hours" },
              { state: "Assam & NE", time: "Fast Air Transit" },
              { state: "Local Returns", time: "Instant Restock" },
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  background: "#F8FAFC",
                  border: "2px solid #CBD5E1",
                  borderRadius: 12,
                  padding: "12px 10px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 17, fontWeight: 900, color: "#0F172A" }}>{item.state}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#16A34A", fontFamily: "'Space Mono', monospace" }}>
                  {item.time}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom badge */}
          <div
            style={{
              background: "#0F172A",
              color: "#FFFFFF",
              padding: "14px 22px",
              borderRadius: 12,
              textAlign: "center",
              fontSize: 18,
              fontWeight: 900,
              letterSpacing: 1.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              fontFamily: "'Space Mono', monospace",
            }}
          >
            <IconBolt size={20} color="#FDE047" /> 1 CENTRAL HUB COVERS 300M+ CONSUMERS
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
