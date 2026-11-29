import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { camAt, CL, lerp, pop, prog } from "../lib/anim";
import { C, SKIN, TITLE_FONT, UI_FONT } from "../lib/theme";
import { Player } from "../three/Player";
import { Mosque, Tree } from "../three/World";
import { Captions, SpeedLines } from "../ui/Overlays";
import { Stage } from "./common";
import { remap, TimeCtx } from "../lib/time";

export const S6_DUR = 400;

const WALKERS = [10, 7, 9, 1, 5, 8, 3, 11, 6, 4, 2];

const Pillow: React.FC<{ f: number }> = ({ f }) => {
  const from = 112;
  const to = 214;
  if (f < from || f > to) return null;
  const bob = Math.sin(f * 0.25) * 10;
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        top: 760,
        opacity: interpolate(f, [to - 10, to], [1, 0], CL),
      }}
    >
      <div
        style={{
          background: C.gold,
          color: "#3b2508",
          fontFamily: UI_FONT,
          fontWeight: 800,
          fontSize: 40,
          padding: "8px 26px",
          borderRadius: 14,
          border: "4px solid #3b2508",
          scale: String(pop(f, from + 18, 12)),
          marginBottom: 18,
        }}
      >
        LAWAN TERBERAT
      </div>
      <div
        style={{
          width: 420,
          height: 250,
          background: "linear-gradient(180deg,#ffffff,#e9e6f3)",
          borderRadius: 90,
          border: "7px solid #141a33",
          position: "relative",
          scale: String(pop(f, from, 16)),
          translate: `0px ${bob}px`,
          rotate: `${Math.sin(f * 0.12) * 4}deg`,
          boxShadow: "0 20px 0 rgba(0,0,0,0.25)",
        }}
      >
        {/* sleepy face */}
        {[-1, 1].map((s) => (
          <div
            key={s}
            style={{
              position: "absolute",
              top: 98,
              left: 210 + s * 70 - 32,
              width: 64,
              height: 14,
              borderRadius: 8,
              background: "#141a33",
              rotate: `${s * 8}deg`,
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            top: 140,
            left: 185,
            width: 50,
            height: 22 + Math.abs(Math.sin(f * 0.15)) * 18,
            borderRadius: 30,
            background: "#7a2a2a",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 112,
            left: 70,
            width: 50,
            height: 26,
            borderRadius: 20,
            background: "rgba(255,120,150,0.5)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 112,
            left: 300,
            width: 50,
            height: 26,
            borderRadius: 20,
            background: "rgba(255,120,150,0.5)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -60,
            right: -40,
            fontFamily: TITLE_FONT,
            fontSize: 70,
            color: "#fff",
            WebkitTextStroke: "10px #24305e",
            paintOrder: "stroke fill",
          }}
        >
          Zzz
        </div>
      </div>
      <div
        style={{
          marginTop: 30,
          fontFamily: TITLE_FONT,
          fontSize: 90,
          color: "#fff",
          WebkitTextStroke: "14px #262a45",
          paintOrder: "stroke fill",
          scale: String(pop(f, from + 30, 14)),
        }}
      >
        BANTAL SENDIRI
      </div>
    </AbsoluteFill>
  );
};

export const S6Closing: React.FC = () => {
  const real = useCurrentFrame();
  const f = remap(
    real,
    [0, 140, 145, 257, 313, 400],
    [0, 108, 112, 142, 214, 300],
  );
  const pose = camAt(
    [
      { f: 0, pos: [2.5, 2.2, 23], look: [0, 3, 6], fov: 52 },
      {
        f: 300,
        pos: [-6, 15, 52],
        look: [0, 9, 0],
        fov: 50,
        ease: Easing.inOut(Easing.sin),
      },
    ],
    f,
  );
  return (
    <TimeCtx.Provider value={f}>
      <AbsoluteFill>
        <Stage
          pose={pose}
          dawn={1}
          sun={{ x: 820, y: interpolate(f, [0, 300], [430, 380]) }}
        >
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[400, 400]} />
            <meshLambertMaterial color="#62a35a" />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 20]}>
            <planeGeometry args={[9, 26]} />
            <meshLambertMaterial color="#e8dcc0" />
          </mesh>
          <Mosque position={[0, 0, 0]} glow={1} />
          {[
            [-16, 14],
            [16, 16],
            [-22, 4],
            [24, 2],
            [-12, 30],
            [13, 34],
          ].map(([x, z]) => (
            <Tree key={`${x}${z}`} position={[x, 0, z]} s={1.2} />
          ))}
          {WALKERS.map((n, k) => {
            const row = Math.floor(k / 2);
            const side = k % 2 ? 1 : -1;
            const start = 6 + k * 9;
            const t = prog(f, start, start + 260, Easing.linear);
            const z = lerp(7.5, 24 - row * 1.6, t);
            return (
              <Player
                key={n}
                position={[side * 0.8, 0, f < start ? 7.6 : z]}
                rotY={0}
                jersey={C.mfBlue}
                number={n}
                peci
                skin={SKIN[k % SKIN.length]}
                walk={f * 0.36 + k}
                walkAmt={t > 0 && t < 1 ? 0.7 : 0}
                mouth={0.35}
                armL={n === 7 ? [0, 2.4 + Math.sin(f * 0.15) * 0.3] : [0, 0]}
                armR={n === 7 ? [0, 2.4 - Math.sin(f * 0.15) * 0.3] : [0, 0]}
              />
            );
          })}
        </Stage>

        {/* hadith quote */}
        <AbsoluteFill
          style={{
            alignItems: "center",
            top: 170,
            opacity: interpolate(f, [8, 20, 140, 152], [0, 1, 1, 0], CL),
            paddingLeft: 80,
            paddingRight: 80,
          }}
        >
          <div
            style={{
              background: "rgba(12,16,38,0.82)",
              borderRadius: 32,
              padding: "34px 44px",
              border: `4px solid ${C.gold}`,
              textAlign: "center",
              scale: String(0.9 + 0.1 * pop(f, 8, 16)),
            }}
          >
            <div
              style={{
                fontFamily: TITLE_FONT,
                fontSize: 70,
                color: "#fff",
                lineHeight: 1.15,
              }}
            >
              “Dua rakaat sebelum Subuh lebih baik daripada{" "}
              <span style={{ color: C.gold }}>dunia dan seisinya</span>.”
            </div>
            <div
              style={{
                fontFamily: UI_FONT,
                fontWeight: 700,
                fontSize: 38,
                color: C.gold,
                marginTop: 16,
              }}
            >
              (HR. Muslim)
            </div>
          </div>
        </AbsoluteFill>

        <Pillow f={f} />

        {/* tagline */}
        <AbsoluteFill
          style={{
            alignItems: "center",
            top: 170,
            opacity: interpolate(f, [214, 222], [0, 1], CL),
          }}
        >
          <div
            style={{
              fontFamily: TITLE_FONT,
              fontSize: 120,
              lineHeight: 1,
              color: C.gold,
              WebkitTextStroke: "20px #3b2508",
              paintOrder: "stroke fill",
              textShadow: "0 10px 0 rgba(0,0,0,0.35)",
              textAlign: "center",
              scale: String(pop(f, 214, 16)),
            }}
          >
            BANGUN DULU,
          </div>
          <div
            style={{
              fontFamily: TITLE_FONT,
              fontSize: 132,
              lineHeight: 1.05,
              color: "#fff",
              WebkitTextStroke: "20px #262a45",
              paintOrder: "stroke fill",
              textShadow: "0 10px 0 rgba(0,0,0,0.35)",
              scale: String(pop(f, 222, 16)),
            }}
          >
            BARU MAIN.
          </div>
          <div
            style={{
              marginTop: 30,
              background: C.mfBlue,
              color: "#fff",
              fontFamily: UI_FONT,
              fontWeight: 800,
              fontSize: 40,
              padding: "14px 34px",
              borderRadius: 999,
              border: "4px solid #fff",
              letterSpacing: 2,
              scale: String(pop(f, 236, 14)),
            }}
          >
            MUSLIM FOOTBALLERS BANDUNG
          </div>
        </AbsoluteFill>

        <Captions
          cues={[
            {
              from: 6,
              to: 140,
              text: "Dua rakaat sebelum Subuh lebih baik daripada dunia dan seisinya.",
            },
            {
              from: 143,
              to: 254,
              text: "Ingat… lawan terberat setiap pagi itu bukan tim lain…",
            },
            { from: 256, to: 310, text: "…tapi bantal sendiri." },
            { from: 312, to: 400, text: "Bangun dulu, baru main." },
          ]}
        />
        <SpeedLines from={0} dur={12} />
      </AbsoluteFill>
    </TimeCtx.Provider>
  );
};
