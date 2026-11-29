import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Pose } from "../lib/anim";
import { CameraRig, Lights } from "../three/World";
import { Sky } from "../ui/Overlays";

export const Stage: React.FC<{
  pose: Pose;
  dawn?: number;
  sun?: { x: number; y: number };
  children: React.ReactNode;
}> = ({ pose, dawn = 0, sun, children }) => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill>
      <Sky dawn={dawn} sun={sun} />
      <ThreeCanvas
        width={width}
        height={height}
        gl={{ antialias: true, alpha: true }}
        camera={{ fov: 50, position: [0, 5, 20] }}
      >
        <CameraRig pose={pose} />
        <Lights dawn={dawn} />
        {children}
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
