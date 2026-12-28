import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import {
  IconXCircle,
  IconWarehouse,
  IconLock,
} from "../../shared/SvgIcons";

export const Cut24_Doubt2_InfraSharedStockNahi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 220 } });
  const stampSpring = spring({ frame: frame - 12, fps, config: { damping: 7, mass: 0.3 } });
  const dividerSpring = spring({ frame: frame - 22, fps, config: { damping: 10, mass: 0.4 } });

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
          pinPosition="top-center"
          pinColor="#DC2626"
          clip={true}
          clipPosition="top-right"
          style={{ padding: "44px 34px", textAlign: "center" }}
        >
          {/* Distressed Stamp */}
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
              fontSize: 48,
              fontWeight: 900,
              letterSpacing: 4,
              fontFamily: "'Space Mono', monospace",
              textTransform: "uppercase",
              boxShadow: "0 14px 35px rgba(220, 38, 38, 0.25)",
              marginBottom: 24,
            }}
          >
            <span>BILKUL NAHI!</span>
            <IconXCircle size={44} color="#DC2626" />
          </div>

          {/* The Core Truth Split */}
          <div
            style={{
              transform: `scale(${Math.max(0, dividerSpring)})`,
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <div
              style={{
                background: "#F1F5F9",
                border: "2.5px solid #CBD5E1",
                borderRadius: 16,
                padding: "20px 24px",
                display: "flex",
                alignItems: "center",
                gap: 16,
                textAlign: "left",
              }}
            >
              <div
                style={{
                  background: "#E2E8F0",
                  padding: 12,
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconWarehouse size={36} color="#475569" />
              </div>
              <div>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 900,
                    color: "#64748B",
                    letterSpacing: 2,
                    fontFamily: "'Space Mono', monospace",
                  }}
                >
                  WHAT IS SHARED?
                </div>
                <div style={{ fontSize: 34, fontWeight: 900, color: "#0F172A" }}>
                  Infrastructure Shared Hota Hai
                </div>
              </div>
            </div>

            <div
              style={{
                background: "#DCFCE7",
                border: "3.5px solid #16A34A",
                borderRadius: 16,
                padding: "22px 24px",
                display: "flex",
                alignItems: "center",
                gap: 16,
                textAlign: "left",
                boxShadow: "0 8px 24px rgba(22, 163, 74, 0.22)",
              }}
            >
              <div
                style={{
                  background: "#BBF7D0",
                  padding: 12,
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconLock size={36} color="#15803D" />
              </div>
              <div>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 900,
                    color: "#166534",
                    letterSpacing: 2,
                    fontFamily: "'Space Mono', monospace",
                  }}
                >
                  WHAT IS NEVER SHARED?
                </div>
                <div style={{ fontSize: 40, fontWeight: 900, color: "#15803D" }}>
                  AAPKA STOCK NAHI!
                </div>
              </div>
            </div>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
