import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { camAt, toScreen } from "../lib/anim";
import { Ball } from "../three/World";
import { Badge, Callout, Captions, SpeedLines, Title } from "../ui/Overlays";
import { Stage } from "../scenes/common";
import { remap, TimeCtx } from "../lib/time";
import { sceneTiming } from "./pace";
import { EraTag, FormCard, Nostalgia, NotebookCard } from "./ui";
import { Bapak, Futsal, Kampung, Kid } from "./worlds";

const TIMING = sceneTiming(1);
export const D2_DUR = TIMING.dur;
const CUT = 70;

export const D2CitaCita: React.FC = () => {
  const f = remap(useCurrentFrame(), TIMING.R, TIMING.O);
  const { width, height } = useVideoConfig();
  const dulu = f < CUT;

  const poseA = camAt(
    [
      { f: 0, pos: [2.2, 1.3, 5.5], look: [0, 0.9, 0], fov: 46 },
      { f: CUT, pos: [1.4, 1.0, 4.2], look: [0, 1.0, 0], fov: 44 },
    ],
    f,
  );
  const poseB = camAt(
    [
      { f: CUT, pos: [-5.4, 3.6, 12.6], look: [-10.4, 2.9, 6.6], fov: 48 },
      { f: 213, pos: [-6.2, 3.2, 11.4], look: [-10.4, 2.7, 6.6], fov: 46 },
    ],
    f,
  );
  const pose = dulu ? poseA : poseB;
  // juggling: ball bounces on the kid's foot
  const ph = (f * 0.22) % Math.PI;
  const juggleY = 0.25 + Math.sin(ph) * 1.1;
  const celebrate = f > 52;
  const head: [number, number, number] = [-10.4, 1.75, 6.6];

  return (
    <TimeCtx.Provider value={f}>
      <AbsoluteFill>
        {dulu ? (
          <Stage pose={poseA} dawn={0.85} sun={{ x: 820, y: 640 }}>
            <Kampung />
            {!celebrate && (
              <Ball position={[0.15, juggleY, 0.35]} spin={f * 0.4} />
            )}
            {celebrate && <Ball position={[0.9, 0.16, 0.6]} />}
            <Kid
              i={0}
              number={10}
              jersey="#e8463c"
              position={[
                0,
                celebrate ? Math.abs(Math.sin(f * 0.4)) * 0.3 : 0,
                0,
              ]}
              rotY={0.15}
              walk={ph * 2}
              walkAmt={celebrate ? 0 : 0.45}
              armL={celebrate ? [0, 2.6] : [0, 0.4]}
              armR={celebrate ? [0, 2.6] : [0, 0.4]}
              mouth={celebrate ? 0.9 : 0.35}
            />
          </Stage>
        ) : (
          <Stage pose={poseB} dawn={0}>
            <Futsal />
            <Bapak
              i={1}
              number={7}
              position={[-10.4, 0, 6.6]}
              rotY={0.8}
              headTilt={0.45}
              armL={[-0.7, 0.1]}
              armR={[-0.7, 0.1]}
              mouth={0.25}
            />
            {/* knee braces */}
            {[-1, 1].map((s) => (
              <mesh key={s} position={[-10.4 + s * 0.06, 0.32, 6.6 + s * 0.1]}>
                <cylinderGeometry args={[0.11, 0.11, 0.16, 10]} />
                <meshLambertMaterial color="#f2f2f2" />
              </mesh>
            ))}
          </Stage>
        )}
        {dulu && <Nostalgia />}
        <Title line1="EPISODE 1:" line2="CITA-CITA" from={4} />
        <Badge text="EPISODE 1" from={2} />
        <EraTag era="DULU" from={4} to={CUT} />
        <EraTag era="SEKARANG" from={CUT + 2} />
        <NotebookCard from={12} to={CUT} />
        <FormCard from={CUT + 6} strikeAt={128} to={213} />
        {!dulu && (
          <Callout
            text="Besok masuk kerja jam 07.00"
            target={toScreen(pose, head, width, height)}
            offset={{ x: 120, y: 420 }}
            from={166}
            to={212}
          />
        )}
        <Captions
          choreo
          cues={[
            { from: 6, to: 70, text: "Dulu, mimpinya bela timnas." },
            { from: 72, to: 132, text: "Sekarang, mimpinya…" },
            { from: 133, to: 166, text: "…nggak cedera." },
            { from: 166, to: 213, text: "Soalnya besok kerja." },
          ]}
        />
        <SpeedLines from={0} dur={10} />
        <SpeedLines from={CUT} dur={10} />
      </AbsoluteFill>
    </TimeCtx.Provider>
  );
};
