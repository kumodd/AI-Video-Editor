import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import {
  IconAlertTriangle,
  IconPackage,
  IconLock,
} from "../../shared/SvgIcons";

export const Cut23_Doubt2_QuestionPart2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 220 } });
  const fearSpring = spring({ frame: frame - 14, fps, config: { damping: 8, mass: 0.4 } });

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
          paperType="dark"
          rotation={1.2}
          tapeColor="rgba(239, 68, 68, 0.95)"
          tapePosition="corners"
          pin={true}
          pinPosition="top-center"
          pinColor="#EF4444"
          clip={true}
          clipPosition="top-left"
          style={{ padding: "48px 36px", textAlign: "center" }}
        >
          {/* Warning Vector Icons */}
          <div
            style={{
              transform: `scale(${Math.max(0, fearSpring)})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
              marginBottom: 16,
            }}
          >
            <div
              style={{
                background: "rgba(239, 68, 68, 0.25)",
                padding: 12,
                borderRadius: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconAlertTriangle size={36} color="#F87171" />
            </div>
            <div
              style={{
                background: "rgba(239, 68, 68, 0.25)",
                padding: 12,
                borderRadius: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconPackage size={36} color="#FBBF24" />
            </div>
            <div
              style={{
                background: "rgba(239, 68, 68, 0.25)",
                padding: 12,
                borderRadius: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconLock size={36} color="#F87171" />
            </div>
          </div>

          <div
            style={{
              fontSize: 18,
              fontWeight: 900,
              color: "#F87171",
              letterSpacing: 2,
              fontFamily: "'Space Mono', monospace",
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            THE INVENTORY MIX-UP FEAR:
          </div>

          <h2
            style={{
              fontSize: 54,
              fontWeight: 900,
              color: "#FFFFFF",
              lineHeight: 1.15,
              margin: "0 0 18px",
            }}
          >
            “Kya Mera Stock <br />
            Kisi Aur Ke Saath <br />
            <span style={{ color: "#FBBF24", textDecoration: "underline" }}>Mix Ho Jayega?”</span>
          </h2>

          <div style={{ fontSize: 20, color: "#94A3B8", fontWeight: 700 }}>
            What happens if SKU gets mixed with another competitor brand?
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
