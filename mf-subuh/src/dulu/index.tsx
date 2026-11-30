import React from "react";
import { AbsoluteFill, Series, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { D1Pembuka, D1_DUR } from "./D1Pembuka";
import { D2CitaCita, D2_DUR } from "./D2CitaCita";
import { D3Lapangan, D3_DUR } from "./D3Lapangan";
import { D4Berhenti, D4_DUR } from "./D4Berhenti";
import { D5Twist, D5_DUR } from "./D5Twist";
import { D6Penutup, D6_DUR } from "./D6Penutup";

/** scene lengths follow the pauses in public/narasi-dulu.mp3 (one continuous track) */
export const DULU_SCENES = [
  { id: "D1-Pembuka", name: "Pembuka", C: D1Pembuka, dur: D1_DUR },
  {
    id: "D2-CitaCita",
    name: "Episode 1: Cita-cita",
    C: D2CitaCita,
    dur: D2_DUR,
  },
  {
    id: "D3-Lapangan",
    name: "Episode 2: Lapangan",
    C: D3Lapangan,
    dur: D3_DUR,
  },
  {
    id: "D4-Berhenti",
    name: "Episode 3: Kenapa berhenti",
    C: D4Berhenti,
    dur: D4_DUR,
  },
  { id: "D5-Twist", name: "Babak akhir: Adzan Isya", C: D5Twist, dur: D5_DUR },
  { id: "D6-Penutup", name: "Penutup", C: D6Penutup, dur: D6_DUR },
];

export const DULU_TOTAL = DULU_SCENES.reduce((a, s) => a + s.dur, 0);

export const DuluVsSekarang: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Series>
      {DULU_SCENES.map(({ id, name, C, dur }) => (
        <Series.Sequence key={id} durationInFrames={dur} name={name}>
          <C />
        </Series.Sequence>
      ))}
    </Series>
    <Audio src={staticFile("narasi-dulu-pelan.mp3")} />
  </AbsoluteFill>
);
