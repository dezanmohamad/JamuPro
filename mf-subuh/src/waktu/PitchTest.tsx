import React from "react";
import { AbsoluteFill } from "remotion";
import { POSES } from "../chibi/Chibi";
import {
  FORMATION_LAWAN,
  FORMATION_MF,
  hairOf,
  lawanKit,
  mfKit,
  PitchDefs,
  PitchSet,
  Players,
  Time,
} from "./Pitch";

export const PitchTest: React.FC<{ time?: Time }> = ({ time = "morning" }) => (
  <AbsoluteFill>
    <svg width={1080} height={1920}>
      <PitchDefs />
      <PitchSet time={time} />
      <Players
        list={[
          ...FORMATION_LAWAN.map(([u, v], i) => ({
            u,
            v,
            kit: lawanKit(i + 1),
            hair: hairOf(i),
            pose: POSES.stand,
          })),
          ...FORMATION_MF.map(([u, v], i) => ({
            u,
            v,
            kit: mfKit(i + 1),
            hair: hairOf(i + 2),
            pose: POSES.stand,
            flip: true,
          })),
        ]}
      />
    </svg>
  </AbsoluteFill>
);
