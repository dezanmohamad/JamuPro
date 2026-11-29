import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { camAt, CL, pop, prog, toScreen } from "../lib/anim";
import { C, KEEPER, SLEEPERS, TITLE_FONT, UI_FONT } from "../lib/theme";
import { headOf, Sleeper } from "../three/Sleeper";
import { Ball, Stadium } from "../three/World";
import {
  Badge,
  Callout,
  Captions,
  Scoreboard,
  SpeedLines,
  Title,
} from "../ui/Overlays";
import { Stage } from "./common";
import { remap, TimeCtx, useF } from "../lib/time";

export const S5_DUR = 340;

const STILL_ASLEEP = 5;
const wakeAt = (i: number) => (i === 10 ? 78 : 22 + i * 5);
const STAMP = 244;

const SpeechBubble: React.FC<{
  x: number;
  y: number;
  text: string;
  from: number;
  to: number;
}> = ({ x, y, text, from, to }) => {
  const f = useF();
  if (f < from || f > to) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: "-50% -100%",
        scale: String(pop(f, from, 12)),
        opacity: interpolate(f, [to - 8, to], [1, 0], CL),
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 30,
          padding: "16px 30px",
          fontFamily: TITLE_FONT,
          fontSize: 62,
          color: "#141a33",
          border: "5px solid #141a33",
          whiteSpace: "nowrap",
          rotate: "-3deg",
        }}
      >
        {text}
      </div>
      <div
        style={{
          width: 0,
          height: 0,
          margin: "-5px auto 0",
          borderLeft: "22px solid transparent",
          borderRight: "22px solid transparent",
          borderTop: "34px solid #141a33",
        }}
      />
    </div>
  );
};

const StampBoard: React.FC<{ f: number }> = ({ f }) => {
  if (f < STAMP - 12) return null;
  const t = interpolate(f, [STAMP - 12, STAMP], [0, 1], {
    ...CL,
    easing: Easing.in(Easing.quad),
  });
  const shake =
    f >= STAMP && f < STAMP + 10 ? Math.sin(f * 3) * (STAMP + 10 - f) * 1.5 : 0;
  return (
    <div
      style={{
        position: "absolute",
        top: 1210,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        scale: String(2.2 - 1.2 * t),
        opacity: t,
        rotate: `${-4 + shake * 0.3}deg`,
        translate: `${shake}px 0px`,
      }}
    >
      <div
        style={{
          background: C.gold,
          color: "#3b2508",
          fontFamily: UI_FONT,
          fontWeight: 800,
          fontSize: 38,
          padding: "8px 26px",
          borderRadius: 14,
          marginBottom: 14,
          border: "4px solid #3b2508",
        }}
      >
        SKOR YANG DICATAT
      </div>
      <div
        style={{
          display: "flex",
          height: 140,
          borderRadius: 26,
          overflow: "hidden",
          border: "5px solid #fff",
          boxShadow: "0 0 50px rgba(255,201,60,0.7)",
          fontFamily: UI_FONT,
          fontWeight: 800,
          color: "#fff",
        }}
      >
        <div
          style={{
            background: C.mfBlue,
            width: 210,
            fontSize: 52,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          MF
        </div>
        <div
          style={{
            background: "#141a33",
            width: 420,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            lineHeight: 1,
          }}
        >
          <div style={{ fontSize: 80 }}>2 – 0</div>
          <div
            style={{
              fontSize: 30,
              color: C.gold,
              letterSpacing: 6,
              marginTop: 4,
            }}
          >
            RAKAAT
          </div>
        </div>
        <div
          style={{
            background: C.sleepyGrey,
            width: 270,
            fontSize: 44,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          NGANTUK
        </div>
      </div>
    </div>
  );
};

export const S5Twist: React.FC = () => {
  const real = useCurrentFrame();
  const f = remap(real, [0, 42, 127, 205, 340], [0, 30, 125, 244, 360]);
  const { width, height } = useVideoConfig();
  const dawn = interpolate(f, [0, 90], [0.05, 1], {
    ...CL,
    easing: Easing.inOut(Easing.sin),
  });

  const pose = camAt(
    [
      { f: 0, pos: [-0.5, 6, 10], look: [-0.8, 0.4, -9], fov: 56 },
      { f: 230, pos: [-0.8, 4.2, 6.5], look: [-0.8, 1.0, -9], fov: 54 },
      { f: 360, pos: [-1.5, 6.5, 9], look: [-4, 10, -45], fov: 54 },
    ],
    f,
  );
  const sc = (p: [number, number, number]) => toScreen(pose, p, width, height);

  const all = [...SLEEPERS.map((s, i) => ({ s, i })), { s: KEEPER, i: 10 }];

  return (
    <TimeCtx.Provider value={f}>
      <AbsoluteFill>
        <Stage
          pose={pose}
          dawn={dawn}
          sun={{ x: 800, y: interpolate(f, [0, 120], [700, 330], CL) }}
        >
          <Stadium
            clock="06:15"
            dawn={dawn}
            lights={interpolate(f, [20, 60], [1, 0], CL)}
          />
          <Ball position={[0, 0.22, 0]} />
          {all.map(({ s, i }) => {
            if (i === STILL_ASLEEP) return <Sleeper key={i} s={s} i={i} />;
            const w = wakeAt(i);
            const up = prog(f, w, w + 12, Easing.out(Easing.back(1.8)));
            const lie = 1 - up;
            const celebrating = f > 120 + i * 2;
            const jump = celebrating
              ? Math.abs(Math.sin(f * 0.32 + i * 1.3)) * 0.7
              : 0;
            return (
              <Sleeper
                key={i}
                s={s}
                i={i + 1}
                lie={lie}
                y={jump}
                zzz={1 - up}
                eyesClosed={f < w + 6}
                mouth={celebrating ? 0.9 : f > w ? 0.5 : undefined}
                armL={
                  celebrating ? [0, 2.7 + Math.sin(f * 0.4 + i) * 0.25] : [0, 0]
                }
                armR={
                  celebrating ? [0, 2.7 - Math.sin(f * 0.4 + i) * 0.25] : [0, 0]
                }
                belly={i === 10 ? 1.5 : 0}
                mark={f > w + 4 && f < 118 ? "!?" : undefined}
              />
            );
          })}
        </Stage>

        <Title line1="BABAK AKHIR:" line2="MATAHARI TERBIT" from={6} />
        <Badge text="FINAL" from={4} />
        <SpeechBubble
          x={sc(headOf(SLEEPERS[0], 0)).x}
          y={sc(headOf(SLEEPERS[0], 0)).y - 90}
          text="KITA MENANG WO!!"
          from={126}
          to={238}
        />
        <Callout
          text="Yang ini masih tidur"
          target={sc(headOf(SLEEPERS[STILL_ASLEEP]))}
          offset={{ x: -60, y: -230 }}
          from={150}
          to={236}
        />
        <div
          style={{
            opacity: interpolate(f, [STAMP, STAMP + 6], [1, 0], CL),
            translate: `0px ${interpolate(f, [STAMP, STAMP + 6], [0, 60], CL)}px`,
          }}
        >
          <Scoreboard
            left="NGANTUK"
            right="MF"
            score="3–0"
            leftColor={C.sleepyGrey}
            rightColor={C.mfBlue}
            tag="WO"
            from={130}
            sub="Menang karena lawan nggak ada"
          />
        </div>
        <StampBoard f={f} />
        <Captions
          cues={[
            { from: 7, to: 39, text: "Matahari terbit." },
            {
              from: 41,
              to: 124,
              text: "Mereka bangun… dan merayakan kemenangan.",
            },
            { from: 126, to: 196, text: "Menang WO… di lapangan." },
            {
              from: 198,
              to: 340,
              text: "Tapi pertandingan yang sebenarnya sudah selesai jam setengah lima tadi.",
            },
          ]}
        />
        <SpeedLines from={0} dur={12} />
      </AbsoluteFill>
    </TimeCtx.Provider>
  );
};
