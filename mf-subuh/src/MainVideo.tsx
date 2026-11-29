import React from "react";
import { AbsoluteFill, Series, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { SCENES } from "./scenes";

export const TOTAL = SCENES.reduce((a, s) => a + s.dur, 0);
const FPS = 30;

export const MainVideo: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Series>
      {SCENES.map(({ id, name, C, dur, audio }) => (
        <Series.Sequence key={id} durationInFrames={dur} name={name}>
          <C />
          <Audio
            src={staticFile("narasi.mp3")}
            trimBefore={Math.round(audio[0] * FPS)}
            trimAfter={Math.round(audio[1] * FPS)}
          />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);
