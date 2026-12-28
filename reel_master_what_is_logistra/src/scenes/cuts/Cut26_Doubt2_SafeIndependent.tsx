import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import {
  IconLock,
  IconShieldCheck,
  IconSparkles,
  IconCheckCircle,
} from "../../shared/SvgIcons";

export const Cut26_Doubt2_SafeIndependent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 220 } });
  const stampSpring = spring({ frame: frame - 14, fps, config: { damping: 8, mass: 0.4 } });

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
          tapeColor="rgba(34, 197, 94, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#10B981"
          clip={true}
          clipPosition="top-right"
          style={{ padding: "48px 36px", textAlign: "center" }}
        >
          {/* Padlock & Shield Vector Icons */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
              marginBottom: 16,
            }}
          >
            <div
              style={{
                background: "#DCFCE7",
                padding: 12,
                borderRadius: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconLock size={36} color="#16A34A" />
            </div>
            <div
              style={{
                background: "#DCFCE7",
                padding: 12,
                borderRadius: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconShieldCheck size={36} color="#16A34A" />
            </div>
            <div
              style={{
                background: "#FEF3C7",
                padding: 12,
                borderRadius: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconSparkles size={36} color="#D97706" />
            </div>
          </div>

          <h2
            style={{
              fontSize: 52,
              fontWeight: 900,
              color: "#0F172A",
              lineHeight: 1.2,
              margin: "0 0 24px",
            }}
          >
            Aapka Stock <br />
            <span style={{ color: "#16A34A" }}>100% Safe Aur Independent Hai!</span>
          </h2>

          {/* Stamped Seal */}
          <div
            style={{
              transform: `scale(${Math.max(0, stampSpring)}) rotate(-3deg)`,
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              border: "6px solid #16A34A",
              color: "#16A34A",
              background: "rgba(220, 252, 231, 0.9)",
              padding: "14px 38px",
              borderRadius: 16,
              fontSize: 32,
              fontWeight: 900,
              letterSpacing: 3,
              fontFamily: "'Space Mono', monospace",
              textTransform: "uppercase",
              boxShadow: "0 12px 28px rgba(22, 163, 74, 0.25)",
              marginBottom: 24,
            }}
          >
            <span>AUDITED & ISOLATED</span>
            <IconCheckCircle size={30} color="#16A34A" />
          </div>

          <div style={{ fontSize: 22, fontWeight: 800, color: "#475569" }}>
            24/7 CCTV • Strict Access Control • Zero Cross-Contamination
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
