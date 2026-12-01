import React from "react";
import { AbsoluteFill, Series, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import {
  P1Pembuka,
  P1_DUR,
  P2CitaCita,
  P2_DUR,
  P3Lapangan,
  P3_DUR,
} from "./scenesA";
import {
  P4Berhenti,
  P4_DUR,
  P5Twist,
  P5_DUR,
  P6Penutup,
  P6_DUR,
} from "./scenesB";

/** "Main Bola: Dulu vs Sekarang" redone as full-colour pictograms (same paced narration) */
export const PICTO_SCENES = [
  { id: "P1-Pembuka", name: "Pembuka", C: P1Pembuka, dur: P1_DUR },
  {
    id: "P2-CitaCita",
    name: "Episode 1: Cita-cita",
    C: P2CitaCita,
    dur: P2_DUR,
  },
  {
    id: "P3-Lapangan",
    name: "Episode 2: Lapangan",
    C: P3Lapangan,
    dur: P3_DUR,
  },
  {
    id: "P4-Berhenti",
    name: "Episode 3: Kenapa berhenti",
    C: P4Berhenti,
    dur: P4_DUR,
  },
  { id: "P5-Twist", name: "Babak akhir: Adzan Isya", C: P5Twist, dur: P5_DUR },
  { id: "P6-Penutup", name: "Penutup", C: P6Penutup, dur: P6_DUR },
];
export const PICTO_TOTAL = PICTO_SCENES.reduce((a, s) => a + s.dur, 0);

export const DuluVsSekarangPikto: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Series>
      {PICTO_SCENES.map(({ id, name, C, dur }) => (
        <Series.Sequence key={id} durationInFrames={dur} name={name}>
          <C />
        </Series.Sequence>
      ))}
    </Series>
    <Audio src={staticFile("narasi-dulu-pelan.mp3")} />
  </AbsoluteFill>
);
