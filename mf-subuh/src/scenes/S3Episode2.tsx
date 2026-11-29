import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { camAt, CL, lerp, pop, prog, toScreen, Vec3 } from "../lib/anim";
import { C, KEEPER, SKIN, SLEEPERS, TITLE_FONT, UI_FONT } from "../lib/theme";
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

export const S3_DUR = 300;

const slapAt = (i: number) => 24 + i * 9; // i = 0..10 (10 = keeper)

const armForSlap = (f: number, i: number): [number, number] => {
  const t0 = slapAt(i);
  const up = interpolate(
    f,
    [t0 - 9, t0 - 3, t0, t0 + 4],
    [0, -1.9, -1.9, 0],
    CL,
  );
  return [up, 0.55];
};

const AlarmWidget: React.FC<{ f: number; snoozed: number }> = ({
  f,
  snoozed,
}) => {
  if (f > 150) return null;
  const ringing = snoozed < 11;
  const shake = ringing ? Math.sin(f * 2.1) * 6 : 0;
  return (
    <div
      style={{
        position: "absolute",
        top: 470,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: interpolate(f, [140, 150], [1, 0], CL),
      }}
    >
      <div
        style={{
          scale: String(pop(f, 6, 14)),
          rotate: `${shake * 0.4}deg`,
          translate: `${shake}px 0px`,
          background: "rgba(14,18,40,0.92)",
          border: "4px solid #fff",
          borderRadius: 34,
          padding: "20px 36px",
          display: "flex",
          alignItems: "center",
          gap: 26,
          color: "#fff",
          fontFamily: UI_FONT,
        }}
      >
        {/* alarm clock icon */}
        <svg width="90" height="90" viewBox="0 0 100 100">
          <circle cx="24" cy="20" r="13" fill={ringing ? C.gold : "#888"} />
          <circle cx="76" cy="20" r="13" fill={ringing ? C.gold : "#888"} />
          <circle
            cx="50"
            cy="56"
            r="36"
            fill="#fff"
            stroke={ringing ? C.gold : "#888"}
            strokeWidth="8"
          />
          <line
            x1="50"
            y1="56"
            x2="50"
            y2="34"
            stroke="#141a33"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <line
            x1="50"
            y1="56"
            x2="66"
            y2="64"
            stroke="#141a33"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
        <div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1 }}>
            04:45
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, color: C.gold }}>
            Alarm Subuh
          </div>
        </div>
        <div
          style={{
            background: snoozed > 0 ? "#e8402f" : "#3a4170",
            borderRadius: 20,
            padding: "10px 20px",
            fontSize: 30,
            fontWeight: 800,
            textAlign: "center",
            lineHeight: 1.1,
          }}
        >
          TUNDA
          <br />5 MENIT
        </div>
      </div>
    </div>
  );
};

export const S3Episode2: React.FC = () => {
  const real = useCurrentFrame();
  const f = remap(
    real,
    [0, 15, 95, 118, 150, 172, 212, 300],
    [0, 24, 114, 150, 192, 214, 252, 360],
  );
  const { width, height } = useVideoConfig();
  const shot2 = f >= 150;

  const pose1 = camAt(
    [
      { f: 0, pos: [-1, 11, 5], look: [-4, 0, -4], fov: 52 },
      {
        f: 150,
        pos: [-2.5, 8, 2.5],
        look: [-4, 0, -3.5],
        fov: 50,
        ease: Easing.inOut(Easing.sin),
      },
    ],
    f,
  );
  const pose2 = camAt(
    [
      { f: 150, pos: [7, 3.6, -12], look: [-0.5, 0.8, -26], fov: 50 },
      { f: 205, pos: [7.5, 3.6, -15], look: [-0.6, 0.9, -27], fov: 50 },
      { f: 250, pos: [7.6, 3.7, -15.5], look: [-0.3, 1.3, -25.5], fov: 50 },
      { f: 360, pos: [8, 4, -16], look: [-0.3, 0.7, -26], fov: 48 },
    ],
    f,
  );
  const pose = shot2 ? pose2 : pose1;
  const sc = (p: Vec3) => toScreen(pose, p, width, height);

  const snoozed = Array.from({ length: 11 }).filter(
    (_, i) => f >= slapAt(i),
  ).length;

  // shot 2 timings
  const KICK = 192;
  const HIT = 214;
  const HEAD = 252;
  const runT = prog(f, 150, KICK, Easing.linear);
  const shooterZ = lerp(-18.5, -23.1, runT);
  const belly: Vec3 = [-0.92, 0.82, -31.05];
  let ball: Vec3;
  let spin = 0;
  if (f < KICK) {
    ball = [0.3, 0.22, -23.6];
  } else if (f < HIT) {
    const t = prog(f, KICK, HIT, Easing.linear);
    ball = [
      lerp(0.3, belly[0], t),
      0.22 + Math.sin(t * Math.PI) * 1.2 + t * (belly[1] - 0.22),
      lerp(-23.6, belly[2], t),
    ];
    spin = -t * 18;
  } else if (f < HEAD) {
    const t = prog(f, HIT, HEAD, Easing.linear);
    ball = [
      lerp(belly[0], 0.3, t),
      lerp(belly[1], 1.95, t) + Math.sin(t * Math.PI) * 1.8,
      lerp(belly[2], -23.15, t),
    ];
    spin = -18 + t * 20;
  } else {
    const t = prog(f, HEAD, HEAD + 26, Easing.out(Easing.quad));
    ball = [
      lerp(0.3, 1.6, t),
      0.22 + Math.abs(Math.sin(t * Math.PI * 2)) * (1 - t) * 1.2,
      lerp(-23.15, -21.5, t),
    ];
    spin = 2 + t * 6;
  }
  const squash = interpolate(f, [HIT, HIT + 3, HIT + 14], [0, 1, 0], CL);
  const fall = prog(f, HEAD + 4, HEAD + 20, Easing.out(Easing.bounce));

  return (
    <TimeCtx.Provider value={f}>
      <AbsoluteFill>
        <Stage pose={pose}>
          <Stadium clock="04:45" />
          {SLEEPERS.map((s, i) => (
            <Sleeper
              key={i}
              s={s}
              i={i}
              phone={
                shot2 ? undefined : f >= slapAt(i) || f < 8 ? "off" : "ring"
              }
              armR={shot2 ? undefined : armForSlap(f, i)}
            />
          ))}
          <Sleeper
            s={KEEPER}
            i={11}
            belly={1.5}
            bellySquash={squash}
            phone={
              shot2 ? undefined : f >= slapAt(10) || f < 8 ? "off" : "ring"
            }
            armR={shot2 ? undefined : armForSlap(f, 10)}
          />
          {shot2 && (
            <>
              <Ball position={ball} spin={spin} />
              <Player
                position={[0.3, 0, f < KICK ? shooterZ : -23.1]}
                rotY={Math.PI}
                lie={fall}
                jersey={C.mfBlue}
                number={9}
                skin={SKIN[1]}
                walk={f * 0.6}
                walkAmt={f < KICK ? 1 : 0}
                armL={f >= KICK && f < HEAD ? [0, 1.8] : [0, 0]}
                armR={f >= KICK && f < HEAD ? [0, 1.8] : [0, 0]}
                eyesClosed={fall > 0.5}
                mouth={f > HIT ? 0.8 : 0.3}
              />
              {f >= HEAD && f < HEAD + 40 && (
                <WorldText
                  text="TUING!"
                  position={[0.3, 2.9, -23.1]}
                  size={1.1 * prog(f, HEAD, HEAD + 5)}
                  w={512}
                />
              )}
              {f >= HIT && f < HIT + 30 && (
                <WorldText
                  text="BOING!"
                  position={[-0.9, 2.0, -31]}
                  size={1.3 * prog(f, HIT, HIT + 5)}
                  w={512}
                />
              )}
            </>
          )}
        </Stage>

        <Title line1="EPISODE 2:" line2="5 MENIT LAGI" from={8} />
        <Badge text="EPISODE 2" from={4} />
        <AlarmWidget f={f} snoozed={snoozed} />
        {!shot2 && snoozed > 0 && (
          <div
            key={snoozed}
            style={{
              position: "absolute",
              top: 760,
              left: 0,
              right: 0,
              textAlign: "center",
              fontFamily: TITLE_FONT,
              fontSize: snoozed === 11 ? 170 : 130,
              color: C.gold,
              WebkitTextStroke: "18px #3b2508",
              paintOrder: "stroke fill",
              textShadow: "0 10px 0 rgba(0,0,0,0.35)",
              scale: String(0.7 + 0.3 * pop(f, slapAt(snoozed - 1), 8)),
              rotate: "-6deg",
            }}
          >
            SNOOZE ×{snoozed}
          </div>
        )}
        {shot2 && (
          <>
            <Callout
              text="Kiper: ngorok"
              target={sc(headOf(KEEPER))}
              offset={{ x: 160, y: 300 }}
              from={224}
              to={330}
            />
            <BigPop
              text="SAVE!?"
              x={540}
              y={760}
              from={HIT + 2}
              to={HIT + 40}
              size={150}
            />
            <BigPop
              text="+1 REBAHAN"
              x={560}
              y={820}
              from={HEAD + 22}
              to={358}
              size={110}
              color="#ffffff"
              rotate={4}
            />
          </>
        )}
        <Scoreboard
          left="MF"
          right="NGANTUK"
          score="0–0"
          from={300}
          sub="Tembakan ke gawang: 1 • Kiper bangun: 0"
        />
        <Captions
          cues={[
            {
              from: 3,
              to: 113,
              text: "Alarm bunyi. Satu tim kompak: lima menit lagi.",
            },
            {
              from: 115,
              to: 185,
              text: "Kipernya nggak perlu menyelamatkan bola.",
            },
            { from: 187, to: 300, text: "Cukup tidur… gawang aman." },
          ]}
        />
        <SpeedLines from={0} dur={12} />
        <SpeedLines from={150} dur={10} />
      </AbsoluteFill>
    </TimeCtx.Provider>
  );
};
