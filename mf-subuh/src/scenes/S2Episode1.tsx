import React from "react";
import {
  AbsoluteFill,
  Easing,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { camAt, lerp, prog, toScreen, Vec3 } from "../lib/anim";
import { C, KEEPER, SKIN, SLEEPERS } from "../lib/theme";
import { Player, WorldText } from "../three/Player";
import { headOf, Sleeper } from "../three/Sleeper";
import { Ball, Stadium } from "../three/World";
import {
  Badge,
  BigPop,
  Callout,
  Captions,
  Scoreboard,
  SpeedLines,
  Title,
} from "../ui/Overlays";
import { Stage } from "./common";
import { remap, TimeCtx } from "../lib/time";

export const S2_DUR = 345;

const pillow1: Vec3 = [-3.92, 0.3, -2.75];

export const S2Episode1: React.FC = () => {
  const real = useCurrentFrame();
  const f = remap(
    real,
    [0, 10, 128, 192, 215, 280, 345],
    [0, 10, 75, 150, 200, 300, 420],
  );
  const { width, height } = useVideoConfig();
  const shot2 = f >= 200;

  // ---------- shot 1: dribble -> hits leg -> pass -> hits pillow
  const pose1 = camAt(
    [
      { f: 0, pos: [3.6, 4.4, 11.5], look: [0, 0.6, 0], fov: 50 },
      { f: 75, pos: [3.4, 3.8, 4.8], look: [-0.6, 0.3, -1.8], fov: 48 },
      { f: 112, pos: [3.4, 3.8, 4.8], look: [-0.6, 0.3, -1.8], fov: 48 },
      { f: 155, pos: [0.6, 2.9, 4.6], look: [-3.4, 0.4, -2.4], fov: 44 },
      { f: 200, pos: [0.1, 3.2, 4.4], look: [-3.6, 0.5, -2.5], fov: 38 },
    ],
    f,
  );
  const pose2 = camAt(
    [
      { f: 200, pos: [20, 19, 12], look: [0, 0, -9], fov: 48 },
      { f: 300, pos: [12, 11, -1], look: [4, 0.4, -10], fov: 46 },
      { f: 420, pos: [9.4, 5.6, -6.2], look: [5.3, 0.3, -11], fov: 44 },
    ],
    f,
  );
  const pose = shot2 ? pose2 : pose1;

  // ball, shot 1
  let ball: Vec3;
  let spin = 0;
  if (f < 75) {
    const t = prog(f, 22, 75, Easing.in(Easing.quad));
    ball = [-0.3, 0.22, lerp(5.3, -1.75, t)];
    spin = -t * 30;
  } else if (f < 112) {
    const t = prog(f, 75, 105, Easing.out(Easing.quad));
    ball = [-0.3, 0.22 + Math.sin(t * Math.PI) * 0.5, lerp(-1.75, 0.9, t)];
    spin = -30 + t * 10;
  } else {
    const t = prog(f, 118, 150, Easing.out(Easing.quad));
    ball = [
      lerp(-0.3, pillow1[0] + 0.15, t),
      0.22 + Math.sin(t * Math.PI) * 0.6,
      lerp(0.9, pillow1[2] + 0.55, t),
    ];
    spin = -20 - t * 25;
  }
  const p10z =
    f < 75
      ? lerp(6.2, 0.15, prog(f, 18, 75, Easing.in(Easing.quad)))
      : f < 105
        ? lerp(0.15, 1.6, prog(f, 75, 100))
        : 1.6;
  const running = f > 18 && f < 75;
  const facepalm = f > 160 && f < 200;

  // ---------- shot 2: tired MF, ball rolls into a sleeper who hugs it
  const hugT = prog(f, 300, 318, Easing.out(Easing.back(1.4)));
  const b2t = prog(f, 232, 296, Easing.out(Easing.quad));
  const ball2: Vec3 =
    hugT > 0
      ? [
          lerp(5.1, 5.39, hugT),
          lerp(0.22, 0.3, hugT),
          lerp(-10.6, -11.08, hugT),
        ]
      : [lerp(3, 5.1, b2t), 0.22, lerp(-6.4, -10.6, b2t)];

  const tired: { n: number; x: number; z: number; r: number }[] = [
    { n: 10, x: -0.4, z: 1.2, r: 0.3 },
    { n: 7, x: -7.4, z: -6.2, r: 0.8 },
    { n: 9, x: 3, z: -5.4, r: 2.6 },
    { n: 8, x: -4, z: -11.5, r: -0.4 },
    { n: 11, x: 8.6, z: -13, r: 3.6 },
    { n: 6, x: -9, z: -0.5, r: 1.8 },
    { n: 5, x: 2, z: -16.5, r: 0.2 },
  ];

  const sc = (p: Vec3) => toScreen(pose, p, width, height);

  return (
    <TimeCtx.Provider value={f}>
      <AbsoluteFill>
        <Stage pose={pose}>
          <Stadium clock="04:38" />
          {SLEEPERS.map((s, i) => {
            if (i === 2 && shot2) {
              return (
                <Sleeper
                  key={i}
                  s={s}
                  i={i}
                  roll={-1.25 * hugT}
                  armL={[-1.4 * hugT, -0.5 * hugT]}
                  armR={[-1.5 * hugT, -0.2 * hugT]}
                  mark={f > 322 && f < 410 ? "♥" : undefined}
                />
              );
            }
            return <Sleeper key={i} s={s} i={i} />;
          })}
          <Sleeper s={KEEPER} i={11} belly={1.4} />
          {!shot2 && (
            <>
              <Ball position={ball} spin={spin} />
              <Player
                position={[
                  0.1,
                  running ? Math.abs(Math.sin(f * 0.55)) * 0.08 : 0,
                  p10z,
                ]}
                rotY={f < 112 ? Math.PI : Math.PI + 0.75}
                jersey={C.mfBlue}
                number={10}
                skin={SKIN[0]}
                walk={f * 0.55}
                walkAmt={running ? 1 : 0}
                armL={
                  facepalm
                    ? [-2.75, 0.35]
                    : f > 112 && f < 125
                      ? [0.6, 0.6]
                      : [0, 0]
                }
                armR={facepalm ? [-2.75, 0.35] : [0, 0]}
                mouth={facepalm ? 0.7 : 0.25}
                sweat={f > 100}
              />
              <Player
                position={[-7.6, 0, -6.6]}
                rotY={0.8}
                jersey={C.mfBlue}
                number={7}
                skin={SKIN[2]}
                armL={[0, 2.2]}
                armR={[0, 2.2 + Math.sin(f * 0.4) * 0.3]}
              />
              {/* referee */}
              <Player
                position={[3.8, 0, 2.5]}
                rotY={Math.PI + 0.4}
                jersey={C.ref}
                shorts="#111"
                skin={SKIN[3]}
                armR={f < 40 ? [-2.0, 0.2] : [0, 0]}
                mouth={f < 40 ? 0.6 : 0.2}
              />
              {f > 4 && f < 40 && (
                <WorldText
                  text="PRIIIT!"
                  position={[3.8, 2.6, 2.5]}
                  size={1.1}
                  w={512}
                />
              )}
              {f > 75 && f < 105 && (
                <WorldText
                  text="BUK!"
                  position={[-0.3, 1.2, -2.2]}
                  size={1.1 * prog(f, 75, 80)}
                  w={512}
                />
              )}
              {f > 150 && f < 190 && (
                <WorldText
                  text="PUK!"
                  position={[-3.9, 1.1, -2.8]}
                  size={1.1 * prog(f, 150, 155)}
                  w={512}
                />
              )}
            </>
          )}
          {shot2 && (
            <>
              <Ball position={ball2} spin={-b2t * 14} />
              {tired.map((t, k) => (
                <Player
                  key={t.n}
                  position={[t.x, Math.abs(Math.sin(f * 0.25 + k)) * 0.03, t.z]}
                  rotY={t.r}
                  jersey={C.mfBlue}
                  number={t.n}
                  skin={SKIN[k % SKIN.length]}
                  headTilt={0.35}
                  mouth={0.55 + Math.sin(f * 0.4 + k) * 0.3}
                  armL={[-0.5, 0.2]}
                  armR={[-0.5, 0.2]}
                  sweat
                />
              ))}
            </>
          )}
        </Stage>

        <Title line1="EPISODE 1:" line2="KICK-OFF 04.30" from={10} />
        <Badge text="EPISODE 1" from={4} />
        <BigPop
          text="PRIIIT!"
          x={760}
          y={560}
          from={6}
          to={36}
          size={110}
          color="#ffffff"
          rotate={8}
        />
        {shot2 && (
          <>
            <Callout
              text="Formasi: 4-4-REBAHAN"
              target={sc(headOf(SLEEPERS[4]))}
              offset={{ x: -120, y: 260 }}
              from={222}
              to={300}
            />
            <Callout
              text="Bola dijadikan guling"
              target={sc(ball2)}
              offset={{ x: -160, y: -300 }}
              from={322}
              to={418}
            />
          </>
        )}
        <Scoreboard
          left="MF"
          right="NGANTUK"
          score="0–0"
          from={236}
          sub="Penguasaan bola: MF 100%"
        />
        <Captions
          cues={[
            { from: 4, to: 95, text: "Peluit berbunyi. Lawan tidak bergerak." },
            {
              from: 97,
              to: 219,
              text: "Mau oper, kena kaki. Mau nembak, kena bantal.",
            },
            { from: 221, to: 345, text: "Lawannya tidur, MF yang capek." },
          ]}
        />
        <SpeedLines from={0} dur={12} />
        <SpeedLines from={200} dur={10} />
      </AbsoluteFill>
    </TimeCtx.Provider>
  );
};
