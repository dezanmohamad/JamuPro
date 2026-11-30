import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { camAt, CL, pop, prog, toScreen, Vec3 } from "../lib/anim";
import { TITLE_FONT } from "../lib/theme";
import { glowTex } from "../three/textures";
import { Ball } from "../three/World";
import { Badge, Callout, Captions, SpeedLines, Title } from "../ui/Overlays";
import { Stage } from "../scenes/common";
import { remap, TimeCtx } from "../lib/time";
import { sceneTiming } from "./pace";
import { Rings } from "./D4Berhenti";
import { bapakPlay, BAPAK_N, futsalBall } from "./motion";
import { Bapak, Futsal, FUTSAL_MINARET, Kid } from "./worlds";

const TIMING = sceneTiming(4);
export const D5_DUR = TIMING.dur;
const KID_IN = 188;
const FREEZE = 200;
const KID: Vec3 = [-7.5, 0, 10.5];

export const D5Twist: React.FC = () => {
  const f = remap(useCurrentFrame(), TIMING.R, TIMING.O);
  const { width, height } = useVideoConfig();
  const pose = camAt(
    [
      { f: 0, pos: [11, 7, 14], look: [0, 1, -3], fov: 52 },
      { f: 100, pos: [9, 9, 10], look: [-8, 8, -30], fov: 52 },
      { f: 180, pos: [10, 5, 13], look: [0, 1, 0], fov: 52 },
      { f: 220, pos: [3, 2.4, 17], look: [-5.5, 1.0, 8], fov: 50 },
      {
        f: 282,
        pos: [-3.5, 1.4, 15.5],
        look: [-7.4, 0.9, 10.2],
        fov: 46,
        ease: Easing.inOut(Easing.sin),
      },
    ],
    f,
  );
  const sc = (p: Vec3) => toScreen(pose, p, width, height);
  const play = Math.min(f, FREEZE);
  const minaret = sc(FUTSAL_MINARET);
  const kidIn = prog(f, KID_IN, KID_IN + 14);
  const point = f > 236;
  const speaker = bapakPlay(play, 0);

  return (
    <TimeCtx.Provider value={f}>
      <AbsoluteFill>
        <Stage pose={pose} dawn={0}>
          <Futsal />
          <Ball position={futsalBall(play)} />
          {Array.from({ length: BAPAK_N }).map((_, i) => {
            const p = bapakPlay(play, i);
            const frozen = f > FREEZE + i * 2;
            return (
              <Bapak
                key={i}
                i={i}
                number={i + 2}
                position={p.pos}
                rotY={
                  frozen
                    ? Math.atan2(KID[0] - p.pos[0], KID[2] - p.pos[2])
                    : p.rotY
                }
                walk={p.walk}
                walkAmt={frozen ? 0 : 0.5}
                mouth={frozen ? 0.12 : 0.35}
                sweat={!frozen}
              />
            );
          })}
          {kidIn > 0 && (
            <group>
              <sprite
                position={[KID[0], 0.9, KID[2] - 0.3]}
                scale={[3.2 * kidIn, 3.6 * kidIn, 1]}
              >
                <spriteMaterial
                  map={glowTex("255,200,120")}
                  transparent
                  depthWrite={false}
                  opacity={0.75}
                />
              </sprite>
              <Kid
                i={0}
                number={10}
                jersey="#e8463c"
                position={KID}
                rotY={Math.atan2(-KID[0], -KID[2]) + 0.3}
                scale={0.62 * kidIn}
                mouth={0.2}
                armR={point ? [0, 2.0] : [0, 0]}
              />
              {/* the kid holds his sandals */}
              <mesh position={[KID[0] + 0.25, 0.4, KID[2]]}>
                <boxGeometry args={[0.1, 0.04, 0.22]} />
                <meshLambertMaterial color="#2e7dd1" />
              </mesh>
            </group>
          )}
        </Stage>
        {f >= 52 && f < 190 && minaret.front && (
          <Rings x={minaret.x} y={minaret.y} f={f} from={52} to={190} />
        )}
        {/* warm tint when the memory appears */}
        <AbsoluteFill
          style={{
            background: "rgba(255,170,60,1)",
            mixBlendMode: "soft-light",
            opacity: interpolate(f, [KID_IN, KID_IN + 20], [0, 0.55], CL),
          }}
        />
        <Title line1="BABAK AKHIR:" line2="ADZAN ISYA" from={4} />
        <Badge text="FINAL" from={2} />
        {f >= 108 && f < 192 && (
          <div
            style={{
              position: "absolute",
              left: Math.min(
                Math.max(sc([speaker.pos[0], 2.2, speaker.pos[2]]).x, 380),
                700,
              ),
              top: sc([speaker.pos[0], 2.2, speaker.pos[2]]).y,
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
          target={sc([KID[0], 1.3, KID[2]])}
          offset={{ x: 200, y: -280 }}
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
