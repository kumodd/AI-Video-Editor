import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import {
  IconXCircle,
  IconCheckCircle,
} from "../../shared/SvgIcons";

export const Cut19_Doubt1_BilkulNahi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 220 } });
  const stampSpring = spring({ frame: frame - 14, fps, config: { damping: 7, mass: 0.3 } });
  const choiceSpring = spring({ frame: frame - 28, fps, config: { damping: 10, mass: 0.4 } });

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
          tapeColor="rgba(250, 204, 21, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#DC2626"
          clip={true}
          clipPosition="top-right"
          style={{ padding: "44px 34px", textAlign: "center" }}
        >
          {/* Distressed Red Rubber Stamp */}
          <div
            style={{
              transform: `scale(${Math.max(0, stampSpring)}) rotate(-4deg)`,
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              border: "6px solid #DC2626",
              color: "#DC2626",
              background: "rgba(254, 226, 226, 0.9)",
              padding: "14px 38px",
              borderRadius: 18,
              fontSize: 50,
              fontWeight: 900,
              letterSpacing: 4,
              fontFamily: "'Space Mono', monospace",
              textTransform: "uppercase",
              boxShadow: "0 14px 35px rgba(220, 38, 38, 0.25)",
              marginBottom: 24,
            }}
          >
            <span>BILKUL NAHI!</span>
            <IconXCircle size={46} color="#DC2626" />
          </div>

          <h3
            style={{
              fontSize: 42,
              fontWeight: 900,
              color: "#0F172A",
              lineHeight: 1.25,
              margin: "0 0 26px",
            }}
          >
            Pehle Test Karna Samajhdari Hai... <br />
            Ya Seedha <span style={{ color: "#DC2626" }}>Croron Ka Investment?</span>
          </h3>

          {/* Choice Comparison */}
          <div
            style={{
              transform: `scale(${Math.max(0, choiceSpring)})`,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 18,
            }}
          >
            <div
              style={{
                background: "#DCFCE7",
                border: "2.5px solid #16A34A",
                borderRadius: 14,
                padding: "18px 14px",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 16,
                  fontWeight: 900,
                  color: "#166534",
                  fontFamily: "'Space Mono', monospace",
                  background: "#BBF7D0",
                  padding: "4px 12px",
                  borderRadius: 6,
                }}
              >
                <IconCheckCircle size={18} color="#16A34A" />
                <span>SMART MOVE</span>
              </div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#166534", marginTop: 8 }}>
                Shared Test First
              </div>
              <div style={{ fontSize: 14, color: "#15803D", fontWeight: 700 }}>Zero Risk • Pay-as-you-go</div>
            </div>

            <div
              style={{
                background: "#FEE2E2",
                border: "2.5px dashed #DC2626",
                borderRadius: 14,
                padding: "18px 14px",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 16,
                  fontWeight: 900,
                  color: "#991B1B",
                  fontFamily: "'Space Mono', monospace",
                  background: "#FECACA",
                  padding: "4px 12px",
                  borderRadius: 6,
                }}
              >
                <IconXCircle size={18} color="#DC2626" />
                <span>DANGEROUS</span>
              </div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#991B1B", marginTop: 8 }}>
                Full Capex Warehouse
              </div>
              <div style={{ fontSize: 14, color: "#7F1D1D", fontWeight: 700 }}>High Overhead & Risk</div>
            </div>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
