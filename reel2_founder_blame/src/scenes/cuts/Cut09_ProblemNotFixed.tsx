import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconAlertTriangle, IconXCircle } from "../../shared/SvgIcons";

export const Cut09_ProblemNotFixed: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.5, stiffness: 210 },
  });

  const bannerSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 9, mass: 0.4 },
  });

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
          rotation={1}
          tapeColor="rgba(239, 68, 68, 0.95)"
          tapePosition="corners"
          pin={true}
          pinPosition="top-center"
          pinColor="#EF4444"
          clip={true}
          clipPosition="top-left"
          style={{ padding: "48px 36px", textAlign: "center" }}
        >
          {/* Tag */}
          <div style={{ marginBottom: 18 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(239, 68, 68, 0.2)",
                color: "#F87171",
                border: "2px solid #EF4444",
                padding: "8px 24px",
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconAlertTriangle size={18} color="#F87171" />
              THE COST OF WRONG DIAGNOSIS
            </span>
          </div>

          <h2
            style={{
              fontSize: 52,
              fontWeight: 900,
              color: "#FFFFFF",
              lineHeight: 1.2,
              margin: "0 0 24px",
            }}
          >
            Aur Jab Founder Sirf Customer Ko Dosh Deta Hai... <br />
            <span style={{ color: "#FBBF24", textDecoration: "underline" }}>
              Toh ASLI Problem Kabhi Theek Nahi Hoti!
            </span>
          </h2>

          {/* Slashed Friction Card */}
          <div
            style={{
              transform: `scale(${Math.max(0, bannerSpring)}) rotate(-1deg)`,
              background: "rgba(15, 23, 42, 0.8)",
              border: "2.5px solid #475569",
              borderRadius: 16,
              padding: "20px 24px",
              display: "flex",
              justifyContent: "center",
              gap: 16,
            }}
          >
            {[
              "COD Band Kiya? Sales Dead",
              "Customer Dosh? Zero Fix",
              "Distance? Still 2,000 KM",
            ].map((text, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  background: "rgba(239, 68, 68, 0.15)",
                  border: "1.5px solid #EF4444",
                  borderRadius: 10,
                  padding: "10px 14px",
                  fontSize: 15,
                  fontWeight: 800,
                  color: "#FCA5A5",
                }}
              >
                <IconXCircle size={18} color="#EF4444" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

