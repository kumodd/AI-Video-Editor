import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import {
  IconUsers,
  IconTrendingDown,
  IconBriefcase,
} from "../../shared/SvgIcons";

export const Cut02_FounderMeeting: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.5, stiffness: 210 },
  });

  const alertSpring = spring({
    frame: frame - 14,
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
          paperType="kraft"
          rotation={1}
          tapeColor="rgba(245, 158, 11, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-center"
          pinColor="#F59E0B"
          clip={true}
          clipPosition="top-left"
          style={{ padding: "44px 34px" }}
        >
          {/* Meeting Tag */}
          <div style={{ textAlign: "center", marginBottom: 18 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#FEF3C7",
                color: "#92400E",
                border: "2px dashed #D97706",
                padding: "8px 24px",
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconBriefcase size={18} color="#92400E" />
              MONDAY MORNING FOUNDER REVIEW
            </span>
          </div>

          <h2
            style={{
              fontSize: 52,
              fontWeight: 900,
              color: "#0F172A",
              textAlign: "center",
              lineHeight: 1.2,
              margin: "0 0 24px",
            }}
          >
            RTO Aaya... <br />
            <span style={{ color: "#D97706" }}>Toh Team Meeting Mein Founder Bolta Hai:</span>
          </h2>

          {/* RTO Spike Meeting Card */}
          <div
            style={{
              transform: `scale(${Math.max(0, alertSpring)}) rotate(-1deg)`,
              background: "#FFFFFF",
              border: "3px solid #CBD5E1",
              borderRadius: 16,
              padding: "24px 22px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                background: "#FEF2F2",
                padding: 14,
                borderRadius: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconTrendingDown size={36} color="#DC2626" />
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 900,
                  color: "#DC2626",
                  letterSpacing: 2,
                  fontFamily: "'Space Mono', monospace",
                }}
              >
                SPIKE ALERT: EAST REGION
              </div>
              <div style={{ fontSize: 24, fontWeight: 900, color: "#0F172A", marginTop: 2 }}>
                35% High RTO in Bihar & Bengal
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#64748B", marginTop: 4 }}>
                Growth team under pressure to explain lost capital
              </div>
            </div>
            <div
              style={{
                background: "#F1F5F9",
                padding: 10,
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconUsers size={28} color="#475569" />
            </div>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

