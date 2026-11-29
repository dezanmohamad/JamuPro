import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { camAt, CL, lerp, pop, prog, toScreen } from "../lib/anim";
import {
  ARABIC_FONT,
  C,
  KEEPER,
  SKIN,
  SLEEPERS,
  TITLE_FONT,
  UI_FONT,
} from "../lib/theme";
import { Player, WorldText } from "../three/Player";
import { Sleeper } from "../three/Sleeper";
import { Ball, Board, MINARET_TOP, Stadium } from "../three/World";
import {
  Badge,
  Callout,
  Captions,
  Dim,
  SpeedLines,
  Title,
} from "../ui/Overlays";
import { Stage } from "./common";
import { remap, TimeCtx } from "../lib/time";

export const S4_DUR = 450;

export const MF_STARTS = [
  { n: 10, x: -0.6, z: 1.4 },
  { n: 7, x: -7.4, z: -6.2 },
  { n: 6, x: -9, z: -0.5 },
  { n: 8, x: -4, z: -11.5 },
  { n: 9, x: 3, z: -5.4 },
  { n: 5, x: 2, z: -16.5 },
  { n: 3, x: -3, z: 6 },
  { n: 4, x: 6, z: 3 },
  { n: 11, x: 8.6, z: -13 },
  { n: 2, x: 9, z: 8 },
  { n: 1, x: 0.5, z: 12 },
];

const WALK_FROM = 172;

export const mfWalker = (f: number, k: number) => {
  const s = MF_STARTS[k];
  const tx = -17 + k * 1.2;
  const tz = -30 + k * 1.35;
  const a = WALK_FROM + k * 5;
  const t = prog(f, a, a + 190, Easing.linear);
  const moving = t > 0 && t < 1;
  return {
    pos: [lerp(s.x, tx, t), 0, lerp(s.z, tz, t)] as [number, number, number],
    rotY: f < a ? Math.PI : Math.atan2(tx - s.x, tz - s.z),
    walk: f * 0.42 + k,
    moving,
  };
};

const AdzanText: React.FC<{ f: number }> = ({ f }) => {
  const op = interpolate(f, [18, 30, 135, 148], [0, 1, 1, 0], CL);
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        opacity: op,
        top: 420,
      }}
    >
      <div
        style={{
          fontFamily: ARABIC_FONT,
          fontWeight: 700,
          fontSize: 118,
          color: "#fff",
          direction: "rtl",
          textShadow:
            "0 0 30px rgba(255,220,140,0.75), 0 6px 0 rgba(0,0,0,0.4)",
          scale: String(0.85 + 0.15 * pop(f, 18, 18)),
          lineHeight: 1.6,
        }}
      >
        الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ
      </div>
      <div
        style={{
          fontFamily: TITLE_FONT,
          fontSize: 60,
          color: C.gold,
          WebkitTextStroke: "12px #3b2508",
          paintOrder: "stroke fill",
          marginTop: 10,
          opacity: interpolate(f, [38, 50], [0, 1], CL),
        }}
      >
        ASH-SHALATU KHAIRUM MINAN NAUM
      </div>
      <div
        style={{
          fontFamily: UI_FONT,
          fontWeight: 700,
          fontSize: 42,
          color: "#fff",
          marginTop: 16,
          opacity: interpolate(f, [58, 70], [0, 1], CL),
        }}
      >
        “Shalat itu lebih baik daripada tidur”
      </div>
    </AbsoluteFill>
  );
};

export const S4Adzan: React.FC = () => {
  const real = useCurrentFrame();
  const f = remap(real, [0, 57, 142, 225, 450], [0, 38, 58, 150, 380]);
  const { width, height } = useVideoConfig();
  const shotB = f >= 150;

  const poseA = camAt(
    [
      { f: 0, pos: [18, 33, -32], look: [-4, 17, -80], fov: 50 },
      {
        f: 150,
        pos: [9, 27, -52],
        look: [-6, 15, -82],
        fov: 50,
        ease: Easing.inOut(Easing.sin),
      },
    ],
    f,
  );
  const poseB = camAt(
    [
      { f: 150, pos: [15, 8, 9], look: [-2, 0, -6], fov: 52 },
      { f: 300, pos: [10, 7, -4], look: [-8, 0.5, -18], fov: 52 },
      { f: 380, pos: [4, 6.5, -12], look: [-14, 0.8, -28], fov: 50 },
    ],
    f,
  );
  const pose = shotB ? poseB : poseA;
  const sc = (p: [number, number, number]) => toScreen(pose, p, width, height);
  const minaret = sc([MINARET_TOP[0], MINARET_TOP[1] - 0.5, MINARET_TOP[2]]);

  const refT = prog(f, 190, 380, Easing.linear);
  const ref: [number, number, number] = [
    lerp(4.5, -11, refT),
    0,
    lerp(3, -16, refT),
  ];

  return (
    <TimeCtx.Provider value={f}>
      <AbsoluteFill>
        <Stage pose={pose}>
          <Stadium clock="04:52" />
          {SLEEPERS.map((s, i) => (
            <Sleeper key={i} s={s} i={i} />
          ))}
          <Sleeper s={KEEPER} i={11} belly={1.5} />
          <Ball position={[0, 0.22, 0]} />
          {MF_STARTS.map((s, k) => {
            const w = mfWalker(f, k);
            const frozen = f > 150 && f < WALK_FROM + k * 5;
            return (
              <group key={s.n}>
                <Player
                  position={w.pos}
                  rotY={w.rotY}
                  jersey={C.mfBlue}
                  number={s.n}
                  skin={SKIN[k % SKIN.length]}
                  walk={w.walk}
                  walkAmt={w.moving ? 0.8 : 0}
                  mouth={frozen ? 0.7 : 0.2}
                />
                {f > 152 + k && f < WALK_FROM + 20 && (
                  <WorldText
                    text="!"
                    position={[w.pos[0], 2.35, w.pos[2]]}
                    size={0.8 * prog(f, 152 + k, 158 + k)}
                  />
                )}
              </group>
            );
          })}
          {/* referee leaving too, holding up a board */}
          <Player
            position={ref}
            rotY={f < 190 ? Math.PI : Math.atan2(-15.5, -19)}
            jersey={C.ref}
            shorts="#111"
            skin={SKIN[3]}
            walk={f * 0.42}
            walkAmt={refT > 0 && refT < 1 ? 0.8 : 0}
            armL={[0, 2.9]}
            armR={[0, 2.9]}
          />
          {f > 160 && (
            <Board
              position={[ref[0], 2.45, ref[2]]}
              text="SHALAT DULU"
              scale={1.25 * prog(f, 160, 170)}
            />
          )}
        </Stage>
        {!shotB && (
          <Dim
            amount={interpolate(f, [0, 20, 130, 150], [0, 0.55, 0.55, 0], CL)}
          />
        )}
        {!shotB && minaret.front && (
          <AbsoluteFill>
            {[0, 1, 2, 3].map((k) => {
              const t = ((f + k * 14) % 56) / 56;
              return (
                <div
                  key={k}
                  style={{
                    position: "absolute",
                    left: minaret.x - 30 - t * 260,
                    top: minaret.y - 30 - t * 260,
                    width: 60 + t * 520,
                    height: 60 + t * 520,
                    borderRadius: "50%",
                    border: `${6 - t * 4}px solid rgba(255,230,160,${(1 - t) * 0.8})`,
                  }}
                />
              );
            })}
          </AbsoluteFill>
        )}
        {!shotB && <AdzanText f={f} />}
        <Title line1="EPISODE 3:" line2="ADZAN BERKUMANDANG" from={6} />
        <Badge text="EPISODE 3" from={4} />
        {shotB && (
          <Callout
            text="Bola ditinggal"
            target={sc([0, 0.25, 0])}
            offset={{ x: 150, y: 280 }}
            from={232}
            to={376}
          />
        )}
        <Captions
          cues={[
            { from: 7, to: 55, text: "Lalu terdengar adzan…" },
            { from: 57, to: 138, text: "Ash-shalatu khairum minan naum." },
            {
              from: 140,
              to: 226,
              text: "Shalat itu lebih baik daripada tidur.",
            },
            {
              from: 228,
              to: 338,
              text: "MF Bandung langsung berhenti main. Bola ditinggal.",
            },
            {
              from: 340,
              to: 450,
              text: "Pertandingan bisa nanti… Subuh nggak bisa nunggu.",
            },
          ]}
        />
        <SpeedLines from={0} dur={12} />
        <SpeedLines from={150} dur={10} />
      </AbsoluteFill>
    </TimeCtx.Provider>
  );
};
