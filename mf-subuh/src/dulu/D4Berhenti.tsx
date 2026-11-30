import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { camAt, CL, lerp, prog, toScreen, Vec3 } from "../lib/anim";
import { WorldText } from "../three/Player";
import { Ball } from "../three/World";
import {
  Badge,
  BigPop,
  Callout,
  Captions,
  SpeedLines,
  Title,
} from "../ui/Overlays";
import { Stage } from "../scenes/common";
import { remap, TimeCtx } from "../lib/time";
import { sceneTiming } from "./pace";
import { bapakPlay, BAPAK_N, futsalBall, kampungBall, swarm } from "./motion";
import { EraTag, Nostalgia, PhoneNotif, ReasonList } from "./ui";
import { Bapak, Futsal, Kampung, Kid, MUSHOLLA_POS } from "./worlds";

const TIMING = sceneTiming(3);
export const D4_DUR = TIMING.dur;
const CUT = 80;
const ADZAN = 8;
const RUN = 20;
const OFF = 163; // lights off
const KNEE = 195;

const Rings: React.FC<{
  x: number;
  y: number;
  f: number;
  from: number;
  to: number;
}> = ({ x, y, f, from, to }) => {
  if (f < from || f > to) return null;
  return (
    <AbsoluteFill>
      {[0, 1, 2, 3].map((k) => {
        const t = ((f - from + k * 12) % 48) / 48;
        return (
          <div
            key={k}
            style={{
              position: "absolute",
              left: x - 20 - t * 220,
              top: y - 20 - t * 220,
              width: 40 + t * 440,
              height: 40 + t * 440,
              borderRadius: "50%",
              border: `${6 - t * 4}px solid rgba(255,235,170,${(1 - t) * 0.85})`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
export { Rings };

export const D4Berhenti: React.FC = () => {
  const f = remap(useCurrentFrame(), TIMING.R, TIMING.O);
  const { width, height } = useVideoConfig();
  const dulu = f < CUT;

  const poseA = camAt(
    [
      { f: 0, pos: [-7, 5, 16], look: [5, 2.5, -14], fov: 52 },
      { f: CUT, pos: [-5, 5.5, 13], look: [7, 3, -18], fov: 52 },
    ],
    f,
  );
  const poseB = camAt(
    [
      { f: CUT, pos: [10, 6.5, 13], look: [0, 0.5, -2], fov: 52 },
      { f: 319, pos: [7, 5, 9.5], look: [-0.5, 0.6, -1.5], fov: 50 },
    ],
    f,
  );
  const pose = dulu ? poseA : poseB;
  const sc = (p: Vec3) => toScreen(pose, p, width, height);

  // DULU: kids run to the musholla when adzan starts
  const freeze = Math.min(f, RUN);
  const sw = swarm(freeze + 300);
  const door: Vec3 = [MUSHOLLA_POS[0] - 1, 0, MUSHOLLA_POS[2] + 4];
  const kids = sw.map((k, i) => {
    const t = prog(f, RUN + i * 2, RUN + i * 2 + 70, Easing.linear);
    const pos: Vec3 = [
      lerp(k.pos[0], door[0] + (i % 3) * 0.6, t),
      k.pos[1] * (1 - t),
      lerp(k.pos[2], door[2] + i * 0.3, t),
    ];
    return {
      pos,
      rotY: t > 0 ? Math.atan2(door[0] - k.pos[0], door[2] - k.pos[2]) : k.rotY,
      running: f < RUN || t < 1,
      walk: f * 0.75 + i,
    };
  });
  const goalsGone = interpolate(f, [44, 50], [1, 0], CL);
  const lightsOn = f < OFF ? 1 : 0;

  return (
    <TimeCtx.Provider value={f}>
      <AbsoluteFill>
        {dulu ? (
          <Stage pose={poseA} dawn={0.5} sun={{ x: 300, y: 980 }}>
            <Kampung goalsVisible={goalsGone} />
            <Ball position={kampungBall(freeze + 300)} />
            {kids.map((k, i) => (
              <group key={i}>
                <Kid
                  i={i + 5}
                  position={k.pos}
                  rotY={k.rotY}
                  walk={k.walk}
                  walkAmt={k.running ? 1 : 0}
                  mouth={0.5}
                />
                {f > RUN - 4 && f < RUN + 16 && (
                  <WorldText
                    text="!"
                    position={[k.pos[0], 1.7, k.pos[2]]}
                    size={0.6}
                  />
                )}
              </group>
            ))}
          </Stage>
        ) : (
          <Stage pose={poseB} dawn={0}>
            <Futsal lights={lightsOn} />
            <Ball position={futsalBall(Math.min(f, OFF))} />
            {Array.from({ length: BAPAK_N }).map((_, i) => {
              const p = bapakPlay(Math.min(f, OFF), i);
              const isKnee = i === 1;
              const down = isKnee
                ? prog(f, KNEE, KNEE + 10, Easing.out(Easing.bounce))
                : 0;
              const moving = f < OFF;
              return (
                <Bapak
                  key={i}
                  i={i}
                  number={i + 2}
                  position={p.pos}
                  rotY={p.rotY}
                  lie={down}
                  walk={p.walk}
                  walkAmt={moving && !down ? 0.5 : 0}
                  mouth={down ? 0.9 : f > OFF ? 0.6 : 0.3}
                  eyesClosed={down > 0.5}
                  sweat
                />
              );
            })}
            {f > KNEE && f < KNEE + 34 && (
              <WorldText
                text="KREK!"
                position={[
                  bapakPlay(OFF, 1).pos[0],
                  1.6,
                  bapakPlay(OFF, 1).pos[2],
                ]}
                size={1.2 * prog(f, KNEE, KNEE + 5)}
                w={512}
              />
            )}
          </Stage>
        )}
        {dulu && <Nostalgia />}
        {dulu && (
          <Rings
            x={sc([11, 7.8, -19]).x}
            y={sc([11, 7.8, -19]).y}
            f={f}
            from={ADZAN}
            to={CUT}
          />
        )}
        {!dulu && f >= OFF && f < OFF + 4 && (
          <AbsoluteFill style={{ background: "#000", opacity: 0.6 }} />
        )}
        <Title line1="EPISODE 3:" line2="KENAPA BERHENTI" from={4} />
        <Badge text="EPISODE 3" from={2} />
        <EraTag era="DULU" from={4} to={CUT} />
        <EraTag era="SEKARANG" from={CUT + 2} />
        {dulu && (
          <Callout
            text="Wasit terbaik: Muadzin"
            target={sc([11, 7.8, -19])}
            offset={{ x: -200, y: 420 }}
            from={24}
            to={78}
          />
        )}
        {dulu && (
          <BigPop
            text="GAWANG DIBAWA PULANG"
            x={540}
            y={1150}
            from={46}
            to={78}
            size={78}
            color="#ffffff"
            rotate={-3}
          />
        )}
        <ReasonList
          to={319}
          items={[
            { at: OFF + 2, text: "Jam sewa habis" },
            { at: KNEE + 2, text: "Lutut bunyi" },
            { at: 233, text: "Besok masuk pagi" },
            { at: 268, text: "Galon di rumah habis" },
          ]}
        />
        <PhoneNotif
          from={262}
          to={316}
          who="Istri"
          text="Yah, galon habis. Pulang beli ya."
        />
        <Captions
          choreo
          cues={[
            { from: 6, to: 80, text: "Dulu, kita berhenti main karena adzan." },
            {
              from: 82,
              to: 158,
              text: "Sekarang, berhentinya karena realita.",
            },
            { from: 160, to: 228, text: "Jam sewa habis, lutut bunyi," },
            { from: 229, to: 264, text: "besok kerja…" },
            { from: 265, to: 319, text: "…dan galon di rumah habis." },
          ]}
        />
        <SpeedLines from={0} dur={10} />
        <SpeedLines from={CUT} dur={10} />
      </AbsoluteFill>
    </TimeCtx.Provider>
  );
};
