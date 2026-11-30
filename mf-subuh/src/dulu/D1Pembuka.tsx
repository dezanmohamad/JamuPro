import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camAt } from "../lib/anim";
import { Ball } from "../three/World";
import { Captions, SpeedLines, Title } from "../ui/Overlays";
import { Stage } from "../scenes/common";
import { remap, TimeCtx } from "../lib/time";
import { sceneTiming } from "./pace";
import { bapakPlay, BAPAK_N, futsalBall, kampungBall, swarm } from "./motion";
import { EraTag, Nostalgia } from "./ui";
import { Bapak, Futsal, Kampung, Kid } from "./worlds";

const TIMING = sceneTiming(0);
export const D1_DUR = TIMING.dur;
const CUT = 84;

export const D1Pembuka: React.FC = () => {
  const f = remap(useCurrentFrame(), TIMING.R, TIMING.O);
  const dulu = f < CUT;
  const b = kampungBall(f);
  const poseA = camAt(
    [
      {
        f: 0,
        pos: [b[0] + 3, 1.8, b[2] + 7.5],
        look: [b[0], 0.3, b[2]],
        fov: 50,
      },
      { f: 40, pos: [5, 4, 15], look: [0, 0.5, 2], fov: 50 },
      { f: CUT, pos: [9, 7, 19], look: [0, 0, 0], fov: 50 },
    ],
    f,
  );
  const poseB = camAt(
    [
      { f: CUT, pos: [11, 6, 15], look: [0, 1, 0], fov: 50 },
      { f: 129, pos: [8, 4.5, 11], look: [0, 1, 0], fov: 48 },
    ],
    f,
  );
  return (
    <TimeCtx.Provider value={f}>
      <AbsoluteFill>
        {dulu ? (
          <Stage pose={poseA} dawn={0.85} sun={{ x: 760, y: 560 }}>
            <Kampung />
            <Ball position={b} spin={f * 0.3} />
            {swarm(f).map((k, i) => (
              <Kid
                key={i}
                i={i}
                position={k.pos}
                rotY={k.rotY}
                walk={k.walk}
                walkAmt={1}
                mouth={0.5}
              />
            ))}
          </Stage>
        ) : (
          <Stage pose={poseB} dawn={0}>
            <Futsal />
            <Ball position={futsalBall(f)} spin={f * 0.1} />
            {Array.from({ length: BAPAK_N }).map((_, i) => {
              const p = bapakPlay(f, i);
              const tired = i === 2;
              return (
                <Bapak
                  key={i}
                  i={i}
                  number={i + 2}
                  position={p.pos}
                  rotY={p.rotY}
                  walk={p.walk}
                  walkAmt={tired ? 0 : 0.5}
                  headTilt={tired ? 0.4 : 0}
                  armL={tired ? [-0.6, 0.15] : [0, 0]}
                  armR={tired ? [-0.6, 0.15] : [0, 0]}
                  mouth={tired ? 0.8 : 0.3}
                  sweat
                />
              );
            })}
          </Stage>
        )}
        {dulu && <Nostalgia />}
        <Title line1="MAIN BOLA:" line2="DULU vs SEKARANG" from={6} />
        <EraTag era="DULU" from={34} to={CUT} />
        <EraTag era="SEKARANG" from={CUT + 2} />
        <Captions
          choreo
          cues={[
            { from: 0, to: 34, text: "Main bola." },
            { from: 36, to: 84, text: "Dulu cita-cita…" },
            { from: 86, to: 129, text: "…sekarang cuma hobi." },
          ]}
        />
        <SpeedLines from={0} dur={10} />
        <SpeedLines from={CUT} dur={10} />
      </AbsoluteFill>
    </TimeCtx.Provider>
  );
};
