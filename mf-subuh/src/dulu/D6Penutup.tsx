import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { camAt, CL, lerp, pop, prog } from "../lib/anim";
import { C, UI_FONT } from "../lib/theme";
import { Mosque, Tree } from "../three/World";
import { Captions } from "../ui/Overlays";
import { Stage } from "../scenes/common";
import { remap, TimeCtx } from "../lib/time";
import { sceneTiming } from "./pace";
import { BigLines } from "./ui";
import { Bapak, Kid, Sandal } from "./worlds";

const TIMING = sceneTiming(5);
export const D6_DUR = TIMING.dur;

const PAIRS = [0, 1, 2, 3, 4];

export const D6Penutup: React.FC = () => {
  const f = remap(useCurrentFrame(), TIMING.R, TIMING.O);
  const pose = camAt(
    [
      { f: 0, pos: [3, 2.0, 34], look: [0, 1.8, 20], fov: 50 },
      {
        f: 352,
        pos: [-2, 10, 46],
        look: [0, 6, 4],
        fov: 50,
        ease: Easing.inOut(Easing.sin),
      },
    ],
    f,
  );
  return (
    <TimeCtx.Provider value={f}>
      <AbsoluteFill>
        <Stage pose={pose} dawn={0}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[400, 400]} />
            <meshLambertMaterial color="#3b4a3a" />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 20]}>
            <planeGeometry args={[8, 30]} />
            <meshLambertMaterial color="#9c9686" />
          </mesh>
          <Mosque position={[0, 0, 0]} glow={1} />
          {[
            [-15, 14],
            [15, 16],
            [-20, 4],
            [21, 2],
            [-11, 30],
            [12, 33],
          ].map(([x, z]) => (
            <Tree key={`${x}${z}`} position={[x, 0, z]} s={1.2} />
          ))}
          {/* row of sandals at the door */}
          {Array.from({ length: 10 }).map((_, i) => (
            <Sandal
              key={i}
              position={[-2.2 + i * 0.48, 0.02, 8.9]}
              color={["#2e7dd1", "#2fa35a", "#e8463c", "#f2c230"][i % 4]}
              rot={(i % 2 ? 1 : -1) * 0.15}
            />
          ))}
          {PAIRS.map((k) => {
            const start = k * 6;
            const t = prog(f, start, start + 330, Easing.linear);
            const z = lerp(31 - k * 0.8, 14 - k * 0.8, t);
            const x = (k - 2) * 1.5;
            const walk = f * 0.34 + k;
            return (
              <group key={k}>
                <Bapak
                  i={k}
                  number={[10, 7, 9, 4, 11][k]}
                  position={[x - 0.35, 0, z]}
                  rotY={Math.PI}
                  walk={walk}
                  walkAmt={0.7}
                />
                <Kid
                  i={k + 2}
                  position={[x + 0.45, 0, z - 0.6]}
                  rotY={Math.PI}
                  walk={walk + 0.6}
                  walkAmt={0.8}
                />
              </group>
            );
          })}
        </Stage>
        <BigLines
          top={170}
          to={170}
          lines={[
            {
              at: 8,
              text: "CITA-CITA BOLEH BERUBAH JADI HOBI…",
              color: C.gold,
              size: 76,
            },
            { at: 77, text: "ASAL SHALAT JANGAN BERUBAH JADI", size: 70 },
            { at: 106, text: "“NANTI AJA”.", color: C.gold, size: 110 },
          ]}
        />
        {f >= 170 && (
          <BigLines
            top={170}
            lines={[
              { at: 175, text: "YUK, MAIN LAGI…", size: 92 },
              { at: 209, text: "TAPI BERHENTI KAYAK DULU:", size: 70 },
              { at: 236, text: "PAS ADZAN.", color: C.gold, size: 128 },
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
                background: C.mfBlue,
                color: "#fff",
                fontFamily: UI_FONT,
                fontWeight: 800,
                fontSize: 42,
                padding: "14px 36px",
                borderRadius: 999,
                border: "4px solid #fff",
                letterSpacing: 2,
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
