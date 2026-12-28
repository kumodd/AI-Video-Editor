import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import {
  IconAlertTriangle,
  IconWarehouse,
  IconPackage,
  IconQuestion,
} from "../../shared/SvgIcons";

export const Cut16_TwoDoubtsIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 210 } });
  const cardsSpring = spring({ frame: frame - 16, fps, config: { damping: 9, mass: 0.4 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
      <div
        style={{
          transform: `scale(${Math.max(0, entrance * 1.15)})`,
          width: "100%",
          maxWidth: 920,
        }}
      >
        {/* Dark Backing */}
        <div
          style={{
            position: "absolute",
            inset: -10,
            background: "#0F172A",
            borderRadius: 24,
            transform: "rotate(1.5deg)",
            boxShadow: "0 22px 50px rgba(0,0,0,0.25)",
          }}
        />

        <PaperCutout
          paperType="clean"
          rotation={-1}
          tapeColor="rgba(239, 68, 68, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-center"
          pinColor="#EF4444"
          clip={true}
          clipPosition="top-right"
          style={{ padding: "44px 34px" }}
        >
          {/* Top Tag */}
          <div style={{ textAlign: "center", marginBottom: 18 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#FEF2F2",
                color: "#DC2626",
                border: "2px dashed #DC2626",
                padding: "8px 24px",
                borderRadius: 10,
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconAlertTriangle size={18} color="#DC2626" />
              THE 2 CRITICAL CONCERNS
            </span>
          </div>

          <h2
            style={{
              fontSize: 52,
              fontWeight: 900,
              color: "#0F172A",
              textAlign: "center",
              lineHeight: 1.15,
              margin: "0 0 26px",
            }}
          >
            Ab Yahan Founders Ke Dimaag Mein <br />
            <span style={{ color: "#DC2626", textDecoration: "underline wavy #FBBF24 4px" }}>
              2 Sabse Bade Doubts
            </span>{" "}
            Aate Hain:
          </h2>

          {/* 2 Doubts Teaser Cards */}
          <div
            style={{
              transform: `scale(${Math.max(0, cardsSpring)})`,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 18,
            }}
          >
            <div
              style={{
                background: "#FEF3C7",
                border: "2.5px solid #F59E0B",
                borderRadius: 14,
                padding: "20px 16px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  marginBottom: 6,
                }}
              >
                <IconWarehouse size={28} color="#B45309" />
                <IconQuestion size={28} color="#DC2626" />
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 900,
                  color: "#92400E",
                  fontFamily: "'Space Mono', monospace",
                  marginTop: 4,
                }}
              >
                DOUBT 01
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#0F172A" }}>
                Naya Warehouse Capex?
              </div>
            </div>

            <div
              style={{
                background: "#EFF6FF",
                border: "2.5px solid #3B82F6",
                borderRadius: 14,
                padding: "20px 16px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  marginBottom: 6,
                }}
              >
                <IconPackage size={28} color="#1D4ED8" />
                <IconQuestion size={28} color="#DC2626" />
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 900,
                  color: "#1E40AF",
                  fontFamily: "'Space Mono', monospace",
                  marginTop: 4,
                }}
              >
                DOUBT 02
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#0F172A" }}>
                Shared Stock Confusion?
              </div>
            </div>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
