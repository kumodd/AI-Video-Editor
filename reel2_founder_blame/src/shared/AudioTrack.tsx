import React from "react";
import { Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SoundEffects } from "./SoundEffects";

interface AudioTrackProps {
  bgmTrack?: string;
  bgmVolume?: number;
}

export const AudioTrack: React.FC<AudioTrackProps> = ({
  bgmTrack = "bgm/wallpaper.mp3",
  bgmVolume = 0.12,
}) => {
  const frame = useCurrentFrame();

  // Smooth BGM fade in over first 40 frames (1.3s) and fade out over last 50 frames (1.6s)
  const musicVolume = interpolate(
    frame,
    [0, 40, 1760, 1820],
    [0, bgmVolume, bgmVolume, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <>
      {/* 1. Master Voiceover Narration (ElevenLabs Anika Audio) */}
      <Audio src={staticFile("reel2_founder_blame_voice.mp3")} volume={1.0} />

      {/* 2. Confirmed Background Music (Wallpaper - Driving Synth Rhythm) */}
      <Audio src={staticFile(bgmTrack)} volume={musicVolume} />

      {/* 3. Rich Synchronized Sound Effects (Paper, Stamps, Thuds, Shutter) */}
      <SoundEffects />
    </>
  );
};
