import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { CL, pop, prog } from "../lib/anim";
import { remap, TimeCtx } from "../lib/time";
import { TITLE_FONT } from "../lib/theme";
import { sceneTiming } from "../dulu/pace";
import { BigLines, EraTag, PhoneNotif, ReasonList } from "../dulu/ui";
import {
  Badge,
  BigPop,
  Callout,
  Captions,
  SpeedLines,
  Title,
} from "../ui/Overlays";
import {
  Ball2D,
  bapakKit,
  BLUE,
  kidKit,
  lerpPose,
  LYING,
  Picto,
  POINT,
  runBob,
  runPose,
  Shadow,
  STAND,
} from "./body";
import {
  Actors,
  BAPAK_N,
  bapakPlay,
  futsalBall,
  kampungBall,
  kidSwarm,
  Svg,
} from "./scenesA";
import {
  cam2d,
  Futsal,
  GROUND,
  Kampung,
  MasjidNight,
  Pop2D,
  Rings2D,
  TOA_TOP,
  toScr,
} from "./world2d";

// ================================================================ P4 Kenapa berhenti
const T4 = sceneTiming(3);
export const P4_DUR = T4.dur;
export const P4Berhenti: React.FC = () => {
  const f = remap(useCurrentFrame(), T4.R, T4.O);
  const CUT = 80;
  const RUN = 20;
  const OFF = 163;
  const KNEE = 195;
  const dulu = f < CUT;
  const camA = cam2d(
    [
      { f: 0, x: 540, y: 1180, z: 1.0 },
      { f: CUT, x: 700, y: 1120, z: 1.08 },
    ],
    f,
  );
  const camB = cam2d(
    [
      { f: CUT, x: 540, y: 1150, z: 1.0 },
      { f: 319, x: 520, y: 1220, z: 1.12 },
    ],
    f,
  );
  // kids freeze at the adzan then run to the musholla (towards the back-right)
  const frozen = kidSwarm(Math.min(f, RUN) + 300);
  const kids = frozen.map((k, i) => {
    const t = prog(f, RUN + i * 2, RUN + i * 2 + 60, Easing.in(Easing.quad));
    const tx = 760 + (i % 3) * 30;
    const ty = 1030;
    const running = f >= RUN && t < 1;
    const ph = f * 0.6 + i;
    return {
      ...k,
      pose: f < RUN ? k.pose : runPose(ph, 1),
      x: k.x + (tx - k.x) * t,
      y: k.y + (ty - k.y) * t + (running ? runBob(ph) * 0.6 : 0),
      s: (0.5 + (k.y - GROUND) * 0.0006) * (1 - 0.55 * t),
      flip: f < RUN ? k.flip : tx < k.x,
      opacity: 1 - prog(f, RUN + i * 2 + 50, RUN + i * 2 + 60),
    };
  });
  const goals = interpolate(f, [44, 50], [1, 0], CL);
  const lights = f < OFF ? 1 : 0;
  const bp = Array.from({ length: BAPAK_N }).map((_, i) => {
    const a = bapakPlay(f, i, OFF);
    if (i === 1) {
      const d = prog(f, KNEE, KNEE + 12, Easing.out(Easing.back(1.4)));
      return { ...a, pose: lerpPose(a.pose, LYING, d) };
    }
    return a;
  });
  const toa = toScr(camA, TOA_TOP.x, TOA_TOP.y);
  return (
    <TimeCtx.Provider value={f}>
      <AbsoluteFill>
        <Svg>
          {dulu ? (
            <>
              <Kampung cam={camA} maghrib={1} goals={goals}>
                <Actors list={kids} />
                <Ball2D
                  x={kampungBall(Math.min(f, RUN) + 300).x}
                  y={kampungBall(Math.min(f, RUN) + 300).y - 18}
                  r={22}
                />
              </Kampung>
              {f > 8 && <Rings2D x={toa.x} y={toa.y} f={f} />}
            </>
          ) : (
            <Futsal
              cam={camB}
              lights={lights}
              clock={f < OFF ? "21:59" : "22:00"}
            >
              <Actors list={bp} />
              <Ball2D
                x={futsalBall(Math.min(f, OFF)).x}
                y={futsalBall(Math.min(f, OFF)).y - 22}
                r={26}
              />
              {f > KNEE && f < KNEE + 36 && (
                <Pop2D
                  text="KREK!"
                  x={bp[1].x + 40}
                  y={bp[1].y - 230}
                  size={86}
                  scale={pop(f, KNEE, 8)}
                />
              )}
            </Futsal>
          )}
        </Svg>
        <Title line1="EPISODE 3:" line2="KENAPA BERHENTI" from={4} />
        <Badge text="EPISODE 3" from={2} />
        <EraTag era="DULU" from={4} to={CUT} />
        <EraTag era="SEKARANG" from={CUT + 2} />
        {dulu && (
          <Callout
            text="Wasit terbaik: Muadzin"
            target={toa}
            offset={{ x: -260, y: 320 }}
            from={24}
            to={78}
          />
        )}
        {dulu && (
          <BigPop
            text="GAWANG DIBAWA PULANG"
            x={540}
            y={1180}
            from={46}
            to={78}
            size={74}
            color="#ffffff"
            rotate={-3}
          />
        )}
        {!dulu && f >= OFF && f < OFF + 30 && (
          <BigPop
            text="JAM SEWA HABIS"
            x={540}
            y={620}
            from={OFF}
            to={OFF + 30}
            size={80}
            color="#ff6b4a"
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

// ================================================================ P5 Twist: adzan Isya
const T5 = sceneTiming(4);
export const P5_DUR = T5.dur;
export const P5Twist: React.FC = () => {
  const f = remap(useCurrentFrame(), T5.R, T5.O);
  const KID_IN = 188;
  const FREEZE = 200;
  const KID = { x: -80, y: GROUND + 60 };
  const cam = cam2d(
    [
      { f: 0, x: 540, y: 1150, z: 1.0 },
      { f: 50, x: 540, y: 1150, z: 1.0 },
      { f: 95, x: 160, y: 900, z: 1.15 },
      { f: 140, x: 160, y: 900, z: 1.15 },
      { f: 175, x: 520, y: 1150, z: 1.0 },
      { f: 215, x: 300, y: 1200, z: 1.05 },
      { f: 282, x: 80, y: 1260, z: 1.35 },
    ],
    f,
  );
  const minaret = toScr(cam, 60 + 202, 1010 - 330, 0.6);
  const bp = Array.from({ length: BAPAK_N }).map((_, i) => {
    const a = bapakPlay(f, i, FREEZE + i * 2);
    return f > FREEZE + i * 2 ? { ...a, flip: true, pose: STAND } : a;
  });
  const speaker = bp[0];
  const sp = toScr(cam, speaker.x, speaker.y - 400 * speaker.s);
  const kidIn = prog(f, KID_IN, KID_IN + 14);
  const kidScr = toScr(cam, KID.x, KID.y - 220);
  return (
    <TimeCtx.Provider value={f}>
      <AbsoluteFill>
        <Svg>
          <Futsal cam={cam}>
            <Actors list={bp} />
            <Ball2D
              x={futsalBall(Math.min(f, FREEZE)).x}
              y={futsalBall(Math.min(f, FREEZE)).y - 22}
              r={26}
            />
            {kidIn > 0 && (
              <g opacity={kidIn}>
                <circle
                  cx={KID.x}
                  cy={KID.y - 160}
                  r={230}
                  fill="rgba(255,190,110,0.35)"
                />
                <circle
                  cx={KID.x}
                  cy={KID.y - 160}
                  r={150}
                  fill="rgba(255,210,140,0.35)"
                />
                <Shadow x={KID.x} y={KID.y} w={50} />
                <Picto
                  pose={f > 236 ? POINT : STAND}
                  kit={{ ...kidKit(0), num: 10 }}
                  x={KID.x}
                  y={KID.y}
                  s={0.55 * kidIn}
                  headScale={1.3}
                />
                <rect
                  x={KID.x - 70}
                  y={KID.y - 150}
                  width={20}
                  height={44}
                  rx={8}
                  fill="#2e7dd1"
                  stroke="#14244a"
                  strokeWidth={3}
                />
              </g>
            )}
          </Futsal>
          {f >= 52 && f < 190 && minaret.y > 0 && (
            <Rings2D x={minaret.x} y={minaret.y} f={f} />
          )}
        </Svg>
        <AbsoluteFill
          style={{
            background: "rgba(255,170,60,1)",
            mixBlendMode: "soft-light",
            opacity: interpolate(f, [KID_IN, KID_IN + 20], [0, 0.5], CL),
          }}
        />
        <Title line1="BABAK AKHIR:" line2="ADZAN ISYA" from={4} />
        <Badge text="FINAL" from={2} />
        {f >= 108 && f < 192 && (
          <div
            style={{
              position: "absolute",
              left: Math.min(Math.max(sp.x, 380), 700),
              top: sp.y,
              translate: "-50% -100%",
            }}
          >
            <div
              style={{
                scale: String(pop(f, 108, 12)),
                opacity: interpolate(f, [182, 192], [1, 0], CL),
                background: "#fff",
                border: "5px solid #141a33",
                borderRadius: 30,
                padding: "14px 28px",
                fontFamily: TITLE_FONT,
                fontSize: 56,
                color: "#141a33",
                whiteSpace: "nowrap",
                rotate: "-3deg",
              }}
            >
              {f < 138 ? "Eh, adzan…" : "TANGGUNG, SATU GOL LAGI!"}
            </div>
          </div>
        )}
        <Callout
          text="Kamu, waktu kecil"
          target={kidScr}
          offset={{ x: 260, y: -300 }}
          from={206}
          to={280}
        />
        <Captions
          choreo
          cues={[
            { from: 6, to: 52, text: "Tapi ada yang aneh." },
            { from: 54, to: 104, text: "Sekarang, dengar adzan…" },
            { from: 105, to: 138, text: "kita malah bilang:" },
            { from: 138, to: 190, text: "“Tanggung, satu gol lagi.”" },
            {
              from: 191,
              to: 282,
              text: "Padahal dulu, anak sekecil itu nggak pernah nawar.",
            },
          ]}
        />
        <SpeedLines from={0} dur={10} />
      </AbsoluteFill>
    </TimeCtx.Provider>
  );
};

// ================================================================ P6 Penutup
const T6 = sceneTiming(5);
export const P6_DUR = T6.dur;
export const P6Penutup: React.FC = () => {
  const f = remap(useCurrentFrame(), T6.R, T6.O);
  const cam = cam2d(
    [
      { f: 0, x: 540, y: 1500, z: 1.25 },
      { f: 352, x: 540, y: 1050, z: 0.9 },
    ],
    f,
  );
  const pairs = [0, 1, 2, 3, 4].map((k) => {
    const t = prog(f, k * 6, k * 6 + 330, Easing.linear);
    const y = 2150 - t * 900 - k * 40;
    const depth = (y - 1150) / 1000;
    const s = 0.45 + depth * 0.45;
    const x = 540 + (k - 2) * 170 * (0.5 + depth * 0.6);
    const ph = f * 0.32 + k;
    return [
      {
        key: `p${k}`,
        pose: runPose(ph, 0.4),
        kit: bapakKit(k, [10, 7, 9, 4, 11][k]),
        x: x - 40 * s,
        y: y + runBob(ph, 0.4),
        s,
        belly: 0.8,
      },
      {
        key: `c${k}`,
        pose: runPose(ph + 0.8, 0.5),
        kit: kidKit(k + 2),
        x: x + 60 * s,
        y: y + 8 + runBob(ph + 0.8, 0.5),
        s: s * 0.68,
        headScale: 1.3,
      },
    ];
  });
  return (
    <TimeCtx.Provider value={f}>
      <AbsoluteFill>
        <Svg>
          <MasjidNight cam={cam}>
            <Actors list={pairs.flat()} />
          </MasjidNight>
        </Svg>
        <BigLines
          top={170}
          to={170}
          lines={[
            {
              at: 8,
              text: "CITA-CITA BOLEH BERUBAH JADI HOBI…",
              color: "#ffd23f",
              size: 76,
            },
            { at: 77, text: "ASAL SHALAT JANGAN BERUBAH JADI", size: 70 },
            { at: 106, text: "“NANTI AJA”.", color: "#ffd23f", size: 110 },
          ]}
        />
        {f >= 170 && (
          <BigLines
            top={170}
            lines={[
              { at: 175, text: "YUK, MAIN LAGI…", size: 92 },
              { at: 209, text: "TAPI BERHENTI KAYAK DULU:", size: 70 },
              { at: 236, text: "PAS ADZAN.", color: "#ffd23f", size: 128 },
            ]}
          />
        )}
        {f >= 266 && (
          <div
            style={{
              position: "absolute",
              top: 640,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                scale: String(pop(f, 266, 14)),
                background: BLUE,
                color: "#fff",
                fontFamily: "Archivo Black",
                fontSize: 40,
                padding: "14px 36px",
                borderRadius: 999,
                border: "4px solid #fff",
              }}
            >
              MUSLIM FOOTBALLERS BANDUNG
            </div>
          </div>
        )}
        <AbsoluteFill
          style={{
            background: "#000",
            opacity: interpolate(f, [330, 352], [0, 1], CL),
          }}
        />
        <Captions
          choreo
          cues={[
            { from: 8, to: 74, text: "Cita-cita boleh berubah jadi hobi." },
            {
              from: 76,
              to: 172,
              text: "Asal shalat… jangan berubah jadi “nanti aja”.",
            },
            { from: 174, to: 206, text: "Yuk, main lagi…" },
            {
              from: 207,
              to: 262,
              text: "…tapi berhenti lagi kayak dulu: pas adzan.",
            },
            { from: 264, to: 330, text: "Muslim Footballers Bandung." },
          ]}
        />
      </AbsoluteFill>
    </TimeCtx.Provider>
  );
};
