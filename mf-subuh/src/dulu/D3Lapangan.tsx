import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { camAt, prog, toScreen, Vec3 } from "../lib/anim";
import { WorldText } from "../three/Player";
import { Ball } from "../three/World";
import {
  Badge,
  BigPop,
  Callout,
  Captions,
  Scoreboard,
  SpeedLines,
  Title,
} from "../ui/Overlays";
import { Stage } from "../scenes/common";
import { remap, TimeCtx } from "../lib/time";
import { sceneTiming } from "./pace";
import { kampungBall, swarm } from "./motion";
import { EraTag, GroupChat, Nostalgia } from "./ui";
import { Bapak, Futsal, Kampung, Kid } from "./worlds";

const TIMING = sceneTiming(2);
export const D3_DUR = TIMING.dur;
const CUT = 95;

export const D3Lapangan: React.FC = () => {
  const f = remap(useCurrentFrame(), TIMING.R, TIMING.O);
  const { width, height } = useVideoConfig();
  const dulu = f < CUT;
  const sw = swarm(f + 140);
  const b = kampungBall(f + 140);
  const center: Vec3 = [b[0], 0.6, b[2]];

  const poseA =
    f < 50
      ? camAt(
          [
            { f: 0, pos: [3.5, 2.6, 24], look: [0.5, 0.2, 17.5], fov: 50 },
            { f: 50, pos: [2.5, 2.2, 22.5], look: [0.5, 0.2, 17.5], fov: 48 },
          ],
          f,
        )
      : {
          pos: [center[0] + 6, 7, center[2] + 12] as Vec3,
          look: [center[0], 0.4, center[2]] as Vec3,
          fov: 50,
        };
  const poseB = camAt(
    [
      { f: CUT, pos: [0, 3.4, 10], look: [5, 3, 24], fov: 50 },
      { f: 160, pos: [1.8, 2.8, 13], look: [4.8, 2.6, 23], fov: 50 },
      { f: 245, pos: [2.2, 2.6, 14], look: [4.8, 2.4, 23], fov: 48 },
    ],
    f,
  );
  const pose = dulu ? poseA : poseB;
  const sc = (p: Vec3) => toScreen(pose, p, width, height);
  const shock = f > 118;

  return (
    <TimeCtx.Provider value={f}>
      <AbsoluteFill>
        {dulu ? (
          <Stage pose={poseA} dawn={0.85} sun={{ x: 820, y: 560 }}>
            <Kampung />
            <Ball position={b} spin={f * 0.3} />
            {sw.map((k, i) => (
              <Kid
                key={i}
                i={i + 3}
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
            {[
              [2.8, 22.3, 4],
              [7.0, 22.0, 9],
            ].map(([x, z, n], k) => (
              <group key={k}>
                <Bapak
                  i={k + 3}
                  number={n}
                  position={[
                    x,
                    shock
                      ? Math.max(
                          0,
                          Math.sin(prog(f, 118 + k * 3, 130 + k * 3) * Math.PI),
                        ) * 0.5
                      : 0,
                    z,
                  ]}
                  rotY={Math.PI + (k ? 0.5 : -0.4)}
                  mouth={shock ? 1 : 0.2}
                  armL={shock ? [0, 2.5] : [0, 0]}
                  armR={shock ? [0, 2.5] : [0, 0]}
                />
                {shock && f < 175 && (
                  <WorldText
                    text="!!"
                    position={[x, 2.75, z]}
                    size={0.8 * prog(f, 118, 124)}
                  />
                )}
              </group>
            ))}
          </Stage>
        )}
        {dulu && <Nostalgia />}
        <Title line1="EPISODE 2:" line2="LAPANGAN" from={4} />
        <Badge text="EPISODE 2" from={2} />
        <EraTag era="DULU" from={4} to={CUT} />
        <EraTag era="SEKARANG" from={CUT + 2} to={165} />
        {dulu && (
          <>
            <Callout
              text="Gawang: sandal jepit"
              target={sc([1.6, 0.1, 18])}
              offset={{ x: -120, y: -300 }}
              from={10}
              to={50}
            />
            <Callout
              text="Formasi: semua ngejar bola"
              target={sc(center)}
              offset={{ x: 60, y: -260 }}
              from={56}
              to={93}
            />
          </>
        )}
        <Scoreboard
          left="SEWA"
          right="GRATIS"
          score="Rp 0"
          leftColor="#c98a2a"
          rightColor="#2fa35a"
          from={20}
          to={CUT}
          top={1250}
        />
        {!dulu && (
          <BigPop
            text="SATU JUTA LEBIH?!"
            x={540}
            y={1180}
            from={120}
            to={168}
            size={120}
          />
        )}
        <GroupChat from={168} to={245} lastAt={182} />
        <Captions
          choreo
          cues={[
            {
              from: 6,
              to: 92,
              text: "Dulu, lapangan gratis, gawangnya sandal.",
            },
            {
              from: 98,
              to: 180,
              text: "Sekarang, sewanya sejuta lebih per jam…",
            },
            { from: 181, to: 245, text: "…dan yang transfer cuma tiga orang." },
          ]}
        />
        <SpeedLines from={0} dur={10} />
        <SpeedLines from={CUT} dur={10} />
      </AbsoluteFill>
    </TimeCtx.Provider>
  );
};
