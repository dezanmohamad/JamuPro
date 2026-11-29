import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { camAt, prog } from "../lib/anim";
import { C, SKIN, SLEEPERS } from "../lib/theme";
import { Player, WorldText, Zzz } from "../three/Player";
import { Stadium } from "../three/World";
import { Captions, SpeedLines, Title } from "../ui/Overlays";
import { Stage } from "./common";
import { remap, TimeCtx } from "../lib/time";

export const S1_DUR = 240;

const NUMS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

export const S1Opening: React.FC = () => {
  const real = useCurrentFrame();
  const f = remap(real, [0, 240], [0, 180]);
  const pose = camAt(
    [
      { f: 0, pos: [0, 55, 75], look: [0, 0, -5], fov: 50 },
      {
        f: 95,
        pos: [3, 4.5, 14],
        look: [0, 1.4, 0],
        fov: 48,
        ease: Easing.inOut(Easing.cubic),
      },
      {
        f: 180,
        pos: [-1.5, 2.6, 8.5],
        look: [0, 1.3, 0],
        fov: 46,
        ease: Easing.inOut(Easing.sin),
      },
    ],
    f,
  );
  // the one funny guy: #7 doing big stretches, #2 waving at camera
  const stretch = Math.sin(f * 0.15);
  return (
    <TimeCtx.Provider value={f}>
      <AbsoluteFill>
        <Stage pose={pose}>
          <Stadium clock="04:30" />
          {NUMS.map((n, i) => {
            const x = (i - 5) * 1.05;
            const bounce = Math.abs(Math.sin(f * 0.18 + i)) * 0.06;
            const isStretch = n === 7;
            const isWave = n === 2;
            return (
              <Player
                key={n}
                position={[x, bounce, 0]}
                rotY={0}
                jersey={C.mfBlue}
                number={n}
                skin={SKIN[i % SKIN.length]}
                mouth={0.25}
                armL={
                  isStretch
                    ? [0, 2.6 + stretch * 0.3]
                    : isWave
                      ? [0, 0]
                      : [0, 0]
                }
                armR={
                  isStretch
                    ? [0, 2.6 - stretch * 0.3]
                    : isWave
                      ? [0, 2.4 + Math.sin(f * 0.5) * 0.4]
                      : [0, 0]
                }
              />
            );
          })}
          {/* the opponents' half: empty… except sleepers lying around, far away */}
          {SLEEPERS.slice(2).map((s, i) => (
            <group key={i}>
              <Player
                position={[s.x, 0, s.z - 6]}
                rotY={s.r}
                lie={1}
                jersey={s.shirt}
                sarung={s.plaid}
                eyesClosed
                skin={SKIN[(i + 2) % SKIN.length]}
              />
            </group>
          ))}
          <Zzz
            position={[SLEEPERS[4].x, 1, SLEEPERS[4].z - 7]}
            size={2.2}
            seed={3}
          />
          <Zzz
            position={[SLEEPERS[2].x, 1, SLEEPERS[2].z - 7]}
            size={2.2}
            seed={8}
          />
          <WorldText
            text="?"
            position={[-5.25 + 6 * 1.05, 2.3, 0]}
            size={0.6 * prog(f, 120, 132)}
          />
        </Stage>
        <Title
          line1="MF BANDUNG VS 11"
          line2="YANG TELAT BANGUN SUBUH"
          from={14}
        />
        <Captions
          cues={[
            {
              from: 0,
              to: 90,
              text: "Laga paling aneh Muslim Footballers Bandung.",
            },
            {
              from: 92,
              to: 240,
              text: "Lawannya lengkap sebelas orang… tapi belum ada yang bangun.",
            },
          ]}
        />
        <SpeedLines from={0} dur={12} />
      </AbsoluteFill>
    </TimeCtx.Provider>
  );
};
