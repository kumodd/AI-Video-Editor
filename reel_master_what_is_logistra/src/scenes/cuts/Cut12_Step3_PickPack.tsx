import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import {
  IconPackage,
  IconBarcode,
  IconCheckCircle,
} from "../../shared/SvgIcons";

export const Cut12_Step3_PickPack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 200 } });
  const stampSpring = spring({ frame: frame - 22, fps, config: { damping: 8, mass: 0.4 } });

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
          tapeColor="rgba(245, 158, 11, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#F59E0B"
          clip={true}
          clipPosition="top-right"
          style={{ padding: "40px 32px" }}
        >
          {/* Step Badge */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: "#F59E0B",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                fontWeight: 900,
                fontFamily: "'Space Mono', monospace",
                boxShadow: "0 4px 14px rgba(245, 158, 11, 0.3)",
              }}
            >
              03
            </div>
            <div>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 900,
                  color: "#B45309",
                  letterSpacing: 2,
                  fontFamily: "'Space Mono', monospace",
                }}
              >
                STEP NUMBER 3
              </div>
              <div style={{ fontSize: 38, fontWeight: 900, color: "#0F172A" }}>
                Same-Day Pick, Pack & Dispatch
              </div>
            </div>
          </div>

          {/* Visual parcel box card */}
          <div
            style={{
              background: "#FFFBEB",
              border: "2.5px dashed #F59E0B",
              borderRadius: 16,
              padding: "26px 22px",
              textAlign: "center",
            }}
          >
            {/* Crisp Vector Icons Row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 18,
                marginBottom: 12,
              }}
            >
              <div
                style={{
                  background: "#FEF3C7",
                  padding: 10,
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconPackage size={34} color="#D97706" />
              </div>
              <div
                style={{
                  background: "#FEF3C7",
                  padding: 10,
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconBarcode size={34} color="#D97706" />
              </div>
              <div
                style={{
                  background: "#DCFCE7",
                  padding: 10,
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconCheckCircle size={34} color="#16A34A" />
              </div>
            </div>

            <div style={{ fontSize: 28, fontWeight: 900, color: "#0F172A", marginBottom: 6 }}>
              East Warehouse Operations
            </div>
            <div style={{ fontSize: 18, color: "#475569", fontWeight: 700 }}>
              Barcoded SKU Bin ➔ Safe Custom Packaging ➔ Quality Check ➔ Dispatch
            </div>

            {/* Distressed Stamp */}
            <div
              style={{
                transform: `scale(${Math.max(0, stampSpring)}) rotate(-4deg)`,
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                marginTop: 20,
                border: "4px solid #16A34A",
                color: "#16A34A",
                background: "rgba(220, 252, 231, 0.9)",
                padding: "10px 24px",
                borderRadius: 14,
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
                textTransform: "uppercase",
              }}
            >
              <IconCheckCircle size={24} color="#16A34A" />
              <span>VERIFIED & DISPATCHED (SAME-DAY)</span>
            </div>
          </div>

          <div
            style={{
              marginTop: 20,
              textAlign: "center",
              fontSize: 20,
              fontWeight: 800,
              color: "#334155",
            }}
          >
            Humare trained staff sab sambhalte hain • Ground execution sorted
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
