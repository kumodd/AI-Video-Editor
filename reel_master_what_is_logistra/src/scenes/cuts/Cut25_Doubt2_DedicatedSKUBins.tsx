import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import {
  IconBarcode,
  IconPackage,
  IconSparkles,
  IconShieldCheck,
} from "../../shared/SvgIcons";

export const Cut25_Doubt2_DedicatedSKUBins: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 200 } });
  const scanSpring = spring({ frame: frame - 18, fps, config: { damping: 10, mass: 0.4 } });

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
          paperType="notebook"
          rotation={1}
          tapeColor="rgba(56, 189, 248, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-right"
          pinColor="#2563EB"
          clip={true}
          clipPosition="top-left"
          style={{ padding: "40px 32px" }}
        >
          {/* Tag */}
          <div style={{ textAlign: "center", marginBottom: 18 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#EFF6FF",
                color: "#1D4ED8",
                border: "2px dashed #3B82F6",
                padding: "8px 24px",
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconBarcode size={18} color="#1D4ED8" />
              DEDICATED BARCODED BINS
            </span>
          </div>

          <h2
            style={{
              fontSize: 48,
              fontWeight: 900,
              color: "#0F172A",
              textAlign: "center",
              lineHeight: 1.2,
              margin: "0 0 24px",
            }}
          >
            Har Brand Ka Har Ek SKU <br />
            <span style={{ color: "#2563EB" }}>Alag Bin & Barcode Control</span> Mein Rehta Hai!
          </h2>

          {/* Racks Visualization */}
          <div
            style={{
              transform: `scale(${Math.max(0, scanSpring)})`,
              background: "#F8FAFC",
              border: "3px solid #CBD5E1",
              borderRadius: 16,
              padding: "20px 18px",
              marginBottom: 18,
            }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
              {/* Bin 1 */}
              <div
                style={{
                  background: "#FFFFFF",
                  border: "2px solid #94A3B8",
                  borderRadius: 12,
                  padding: "14px 10px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 900,
                    color: "#64748B",
                    fontFamily: "'Space Mono', monospace",
                  }}
                >
                  BIN #A-12
                </div>
                <div style={{ margin: "10px auto", display: "flex", justifyContent: "center" }}>
                  <IconPackage size={34} color="#64748B" />
                </div>
                <div style={{ fontSize: 14, fontWeight: 800, color: "#0F172A" }}>Brand X SKU</div>
                <div
                  style={{
                    fontSize: 12,
                    color: "#16A34A",
                    fontWeight: 700,
                    fontFamily: "'Space Mono', monospace",
                  }}
                >
                  |||| #8491
                </div>
              </div>

              {/* Bin 2 (Your Brand) */}
              <div
                style={{
                  background: "#EFF6FF",
                  border: "3px solid #2563EB",
                  borderRadius: 12,
                  padding: "14px 10px",
                  textAlign: "center",
                  boxShadow: "0 6px 16px rgba(37, 99, 235, 0.2)",
                }}
              >
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 900,
                    color: "#2563EB",
                    fontFamily: "'Space Mono', monospace",
                  }}
                >
                  BIN #B-04
                </div>
                <div style={{ margin: "10px auto", display: "flex", justifyContent: "center" }}>
                  <IconSparkles size={34} color="#2563EB" />
                </div>
                <div style={{ fontSize: 15, fontWeight: 900, color: "#1D4ED8" }}>YOUR BRAND</div>
                <div
                  style={{
                    fontSize: 12,
                    color: "#2563EB",
                    fontWeight: 900,
                    fontFamily: "'Space Mono', monospace",
                  }}
                >
                  |||| #9924
                </div>
              </div>

              {/* Bin 3 */}
              <div
                style={{
                  background: "#FFFFFF",
                  border: "2px solid #94A3B8",
                  borderRadius: 12,
                  padding: "14px 10px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 900,
                    color: "#64748B",
                    fontFamily: "'Space Mono', monospace",
                  }}
                >
                  BIN #C-08
                </div>
                <div style={{ margin: "10px auto", display: "flex", justifyContent: "center" }}>
                  <IconPackage size={34} color="#64748B" />
                </div>
                <div style={{ fontSize: 14, fontWeight: 800, color: "#0F172A" }}>Brand Z SKU</div>
                <div
                  style={{
                    fontSize: 12,
                    color: "#16A34A",
                    fontWeight: 700,
                    fontFamily: "'Space Mono', monospace",
                  }}
                >
                  |||| #7721
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              background: "#0F172A",
              color: "#38BDF8",
              padding: "12px 20px",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              fontSize: 16,
              fontWeight: 900,
              letterSpacing: 1.5,
              fontFamily: "'Space Mono', monospace",
            }}
          >
            <IconShieldCheck size={20} color="#38BDF8" />
            <span>100% DIGITAL WMS CONTROL • ZERO MIX-UP RISK</span>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
