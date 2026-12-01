import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { prog } from "../lib/anim";
import { remap, TimeCtx } from "../lib/time";
import { sceneTiming } from "../dulu/pace";
import { EraTag, FormCard, GroupChat, NotebookCard } from "../dulu/ui";
import {
  Badge,
  BigPop,
  Callout,
  Captions,
  Scoreboard,
  SpeedLines,
  Title,
} from "../ui/Overlays";
import {
  Ball2D,
  bapakKit,
  CHEER,
  jugglePose,
  kidKit,
  Kit,
  Picto,
  Pose,
  runBob,
  runPose,
  SCARED,
  Shadow,
  SIT,
  STAND,
  TIRED,
} from "./body";
import { cam2d, Futsal, GROUND, H, Kampung, Pop2D, toScr, W } from "./world2d";

export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    {children}
  </svg>
);

// ---------------------------------------------------------------- crowds
export const kampungBall = (f: number) => ({
  x: 540 + 340 * Math.sin(f * 0.035),
  y: GROUND - 20 + 110 * Math.sin(f * 0.022 + 1),
});

type Actor = {
  key: string;
  pose: Pose;
  kit: Kit;
  x: number;
  y: number;
  s: number;
  flip?: boolean;
  headScale?: number;
  belly?: number;
  opacity?: number;
};

export const kidSwarm = (f: number, n = 10): Actor[] => {
  const b = kampungBall(f);
  return Array.from({ length: n }).map((_, i) => {
    const a = i * 0.63 + f * 0.03;
    const r = 70 + (i % 4) * 45;
    const x = b.x + Math.cos(a) * r * 1.5;
    const y = b.y + Math.sin(a) * r * 0.35 + 30;
    const ph = f * 0.55 + i;
    return {
      key: `k${i}`,
      pose: runPose(ph, 1),
      kit: kidKit(i),
      x,
      y: y + runBob(ph) * 0.6,
      s: 0.5 + (y - GROUND) * 0.0006,
      flip: b.x < x,
      headScale: 1.3,
    };
  });
};

export const futsalBall = (f: number) => ({
  x: 540 + 330 * Math.sin(f * 0.02),
  y: GROUND + 120 * Math.sin(f * 0.013),
});
export const BAPAK_N = 6;
export const bapakPlay = (
  f: number,
  i: number,
  freeze?: number,
): Actor & { fx: number } => {
  const ff = freeze !== undefined ? Math.min(f, freeze) : f;
  const b = futsalBall(ff - i * 6);
  const homeX = [140, 400, 680, 940, 260, 820][i];
  const homeY = GROUND + [-60, 70, -40, 60, 150, 140][i];
  const x = homeX + (b.x - homeX) * 0.3;
  const y = homeY + (b.y - homeY) * 0.25;
  const moving = freeze === undefined || f < freeze;
  const ph = ff * 0.24 + i;
  return {
    key: `b${i}`,
    pose: moving ? runPose(ph, 0.45) : STAND,
    kit: bapakKit(i, [10, 7, 4, 9, 11, 2][i]),
    x,
    y: y + (moving ? runBob(ph, 0.45) : 0),
    s: 0.72 + (y - GROUND) * 0.0005,
    flip: b.x < x,
    belly: 0.6 + (i % 3) * 0.3,
    fx: x,
  };
};

export const Actors: React.FC<{ list: Actor[] }> = ({ list }) => (
  <>
    {[...list]
      .sort((a, b) => a.y - b.y)
      .map((a) => (
        <g key={a.key}>
          <Shadow x={a.x} y={a.y} w={80 * a.s} />
          <Picto
            pose={a.pose}
            kit={a.kit}
            x={a.x}
            y={a.y}
            s={a.s}
            flip={a.flip}
            headScale={a.headScale}
            belly={a.belly}
            opacity={a.opacity}
          />
        </g>
      ))}
  </>
);

// ================================================================ P1 Pembuka
const T1 = sceneTiming(0);
export const P1_DUR = T1.dur;
export const P1Pembuka: React.FC = () => {
  const f = remap(useCurrentFrame(), T1.R, T1.O);
  const CUT = 84;
  const dulu = f < CUT;
  const b = kampungBall(f);
  const camA = cam2d(
    [
      { f: 0, x: b.x, y: GROUND - 120, z: 1.9 },
      { f: 40, x: 540, y: 1180, z: 1.05 },
      { f: CUT, x: 540, y: 1120, z: 1 },
    ],
    f,
  );
  const camB = cam2d(
    [
      { f: CUT, x: 540, y: 1120, z: 1 },
      { f: 129, x: 540, y: 1160, z: 1.07 },
    ],
    f,
  );
  const bp = Array.from({ length: BAPAK_N }).map((_, i) => {
    const a = bapakPlay(f, i);
    return i === 2 ? { ...a, pose: TIRED } : a;
  });
  return (
    <TimeCtx.Provider value={f}>
      <AbsoluteFill>
        <Svg>
          {dulu ? (
            <Kampung cam={camA}>
              <Actors list={kidSwarm(f)} />
              <Ball2D x={b.x} y={b.y - 18} r={22} spin={f * 12} />
            </Kampung>
          ) : (
            <Futsal cam={camB}>
              <Actors list={bp} />
              <Ball2D
                x={futsalBall(f).x}
                y={futsalBall(f).y - 22}
                r={26}
                spin={f * 6}
              />
              {f > 100 && (
                <Pop2D
                  text="hosh.. hosh.."
                  x={bp[2].x + 60}
                  y={bp[2].y - 360}
                  size={40}
                  color="#fff"
                  rot={-4}
                />
              )}
            </Futsal>
          )}
        </Svg>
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

// ================================================================ P2 Cita-cita
const T2 = sceneTiming(1);
export const P2_DUR = T2.dur;
export const P2CitaCita: React.FC = () => {
  const f = remap(useCurrentFrame(), T2.R, T2.O);
  const CUT = 70;
  const dulu = f < CUT;
  const camA = cam2d(
    [
      { f: 0, x: 540, y: 1250, z: 1.15 },
      { f: CUT, x: 540, y: 1260, z: 1.25 },
    ],
    f,
  );
  const camB = cam2d(
    [
      { f: CUT, x: 300, y: 1130, z: 1.15 },
      { f: 213, x: 300, y: 1160, z: 1.28 },
    ],
    f,
  );
  const ph = f * 0.3;
  const celebrate = f > 52;
  const jump = celebrate ? Math.abs(Math.sin(f * 0.35)) * 40 : 0;
  const ballY = GROUND - 150 - Math.abs(Math.sin(ph)) * 170;
  const head = toScr(camB, 300 + 10, GROUND - 330);
  return (
    <TimeCtx.Provider value={f}>
      <AbsoluteFill>
        <Svg>
          {dulu ? (
            <Kampung cam={camA}>
              <Shadow x={540} y={GROUND} w={60} />
              <Picto
                pose={celebrate ? CHEER : jugglePose(ph)}
                kit={{ ...kidKit(0), num: 10 }}
                x={540}
                y={GROUND - jump}
                s={0.62}
                headScale={1.3}
              />
              {!celebrate && <Ball2D x={585} y={ballY} r={22} spin={f * 15} />}
              {celebrate && <Ball2D x={650} y={GROUND - 20} r={22} />}
            </Kampung>
          ) : (
            <Futsal cam={camB}>
              {/* own bench next to the court */}
              <rect
                x={170}
                y={GROUND - 175}
                width={300}
                height={24}
                rx={8}
                fill="#8a5a33"
              />
              <rect
                x={190}
                y={GROUND - 151}
                width={14}
                height={151}
                fill="#555"
              />
              <rect
                x={436}
                y={GROUND - 151}
                width={14}
                height={151}
                fill="#555"
              />
              <Shadow x={320} y={GROUND} w={110} />
              <Picto
                pose={SIT}
                kit={bapakKit(1, 7)}
                x={300}
                y={GROUND}
                s={0.82}
                belly={1.1}
              />
              {/* knee braces */}
              {[0, 1].map((k) => (
                <rect
                  key={k}
                  x={300 + (85 + k * 10) * 0.82 - 18}
                  y={GROUND - 175 * 0.82 - 4}
                  width={36}
                  height={30}
                  rx={8}
                  fill="#f4f4f4"
                  stroke="#14244a"
                  strokeWidth={3}
                />
              ))}
              <rect
                x={410}
                y={GROUND - 30}
                width={70}
                height={26}
                rx={6}
                fill="#c23a2a"
              />
              <text
                x={445}
                y={GROUND - 11}
                textAnchor="middle"
                fontFamily="Archivo Black"
                fontSize={16}
                fill="#fff"
              >
                KOYO
              </text>
            </Futsal>
          )}
        </Svg>
        <Title line1="EPISODE 1:" line2="CITA-CITA" from={4} />
        <Badge text="EPISODE 1" from={2} />
        <EraTag era="DULU" from={4} to={CUT} />
        <EraTag era="SEKARANG" from={CUT + 2} />
        <NotebookCard from={12} to={CUT} />
        <FormCard from={CUT + 6} strikeAt={128} to={213} />
        {!dulu && (
          <Callout
            text="Besok masuk kerja jam 07.00"
            target={head}
            offset={{ x: 220, y: -250 }}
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

// ================================================================ P3 Lapangan
const T3 = sceneTiming(2);
export const P3_DUR = T3.dur;
export const P3Lapangan: React.FC = () => {
  const f = remap(useCurrentFrame(), T3.R, T3.O);
  const CUT = 95;
  const dulu = f < CUT;
  const ff = f + 140;
  const b = kampungBall(ff);
  const camA = cam2d(
    [
      { f: 0, x: 900, y: 1330, z: 1.7 },
      { f: 50, x: 860, y: 1300, z: 1.5 },
      { f: 60, x: 540, y: 1200, z: 1.0 },
      { f: CUT, x: 540, y: 1200, z: 1.05 },
    ],
    f,
  );
  const camB = cam2d(
    [
      { f: CUT, x: 720, y: 880, z: 1.15 },
      { f: 160, x: 730, y: 900, z: 1.1 },
      { f: 245, x: 730, y: 910, z: 1.08 },
    ],
    f,
  );
  const shock = f > 118;
  const bp = [
    { i: 3, x: 560, n: 4 },
    { i: 4, x: 900, n: 9 },
  ].map(({ i, x, n }, k) => {
    const j = shock
      ? Math.max(0, Math.sin(prog(f, 118 + k * 3, 132 + k * 3) * Math.PI)) * 60
      : 0;
    return {
      key: `s${k}`,
      pose: shock ? SCARED : STAND,
      kit: bapakKit(i, n),
      x,
      y: GROUND - 40 - j,
      s: 0.8,
      flip: k === 1,
      belly: 1,
    };
  });
  const sandal = toScr(camA, 970, GROUND);
  const swarmC = toScr(camA, b.x, b.y - 150);
  return (
    <TimeCtx.Provider value={f}>
      <AbsoluteFill>
        <Svg>
          {dulu ? (
            <Kampung cam={camA}>
              <Actors list={kidSwarm(ff)} />
              <Ball2D x={b.x} y={b.y - 18} r={22} spin={f * 12} />
            </Kampung>
          ) : (
            <Futsal cam={camB}>
              <Actors list={bp} />
              {shock && f < 175 && (
                <>
                  <Pop2D
                    text="!!"
                    x={560}
                    y={GROUND - 470}
                    size={90}
                    color={"#ffd23f"}
                    rot={0}
                  />
                  <Pop2D
                    text="!!"
                    x={900}
                    y={GROUND - 470}
                    size={90}
                    color={"#ffd23f"}
                    rot={0}
                  />
                </>
              )}
            </Futsal>
          )}
        </Svg>
        <Title line1="EPISODE 2:" line2="LAPANGAN" from={4} />
        <Badge text="EPISODE 2" from={2} />
        <EraTag era="DULU" from={4} to={CUT} />
        <EraTag era="SEKARANG" from={CUT + 2} to={165} />
        {dulu && (
          <>
            <Callout
              text="Gawang: sandal jepit"
              target={sandal}
              offset={{ x: -220, y: -300 }}
              from={10}
              to={50}
            />
            <Callout
              text="Formasi: semua ngejar bola"
              target={swarmC}
              offset={{ x: 40, y: -280 }}
              from={62}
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
          top={560}
        />
        {!dulu && (
          <BigPop
            text="SATU JUTA LEBIH?!"
            x={540}
            y={1230}
            from={120}
            to={168}
            size={100}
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
