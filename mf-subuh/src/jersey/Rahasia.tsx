import React from "react";
import {
  AbsoluteFill,
  interpolate,
  random,
  Series,
  useCurrentFrame,
} from "remotion";
import { CL, pop } from "../lib/anim";
import { OUT } from "../chibi/Chibi";
import { C } from "../chibi/Props";
import { Cam, Defs, FutsalSet, GROUND, H, Sparkle, W } from "../gaya/Gaya";
import { ActorView, SERIES_COLORS } from "../series/Engine";
import { CoveredJersey } from "./Teaser";

/** secret teaser: the jersey is never shown, only hints */
const CX = 540;
const STAND_Y = GROUND - 40;

export const DarkStage: React.FC<{
  f: number;
  z: number;
  spot?: boolean;
  team?: number;
  children?: React.ReactNode;
}> = ({ f, z, spot = true, team = 0, children }) => (
  <svg width={W} height={H}>
    <Defs extra={SERIES_COLORS} />
    <defs>
      <linearGradient id="clothG" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="60%" stopColor="#e7e9f2" />
        <stop offset="100%" stopColor="#b9bfd3" />
      </linearGradient>
      <filter id="silR">
        <feFlood floodColor="#0b0f22" result="c" />
        <feComposite in="c" in2="SourceAlpha" operator="in" result="s" />
        <feMorphology
          in="SourceAlpha"
          operator="dilate"
          radius="2"
          result="d"
        />
        <feFlood floodColor="#5d7cff" floodOpacity="0.8" result="rim" />
        <feComposite in="rim" in2="d" operator="in" result="rimS" />
        <feMerge>
          <feMergeNode in="rimS" />
          <feMergeNode in="s" />
        </feMerge>
      </filter>
      <radialGradient id="spotR" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stopColor="#000" />
        <stop offset="70%" stopColor="#000" />
        <stop offset="100%" stopColor="#fff" />
      </radialGradient>
      <mask id="darkR">
        <rect width={W} height={H} fill="#fff" />
        {spot && (
          <ellipse cx={CX} cy={1060} rx={380} ry={680} fill="url(#spotR)" />
        )}
      </mask>
    </defs>
    <Cam z={z} fx={CX} fy={1250}>
      <FutsalSet />
      {team > 0 && (
        <g filter="url(#silR)" opacity={team}>
          {(["asep", "dedi", "ujang", "hero"] as const).map((w, i) => (
            <ActorView
              key={w}
              a={{
                who: w,
                x: [180, 330, 750, 900][i] + (i < 2 ? -200 : 200) * (1 - team),
                y: -60 - (i % 2) * 30,
                s: 0.8,
                flip: i >= 2,
              }}
              f={f}
            />
          ))}
        </g>
      )}
      {spot && (
        <polygon
          points={`${CX - 40},200 ${CX - 330},${STAND_Y + 30} ${CX + 330},${STAND_Y + 30} ${CX + 40},200`}
          fill="rgba(255,250,220,0.12)"
        />
      )}
      {spot && (
        <ellipse
          cx={CX}
          cy={STAND_Y + 6}
          rx={240}
          ry={40}
          fill="rgba(255,250,220,0.35)"
        />
      )}
      {children}
      {spot &&
        Array.from({ length: 26 }).map((_, i) => (
          <circle
            key={i}
            cx={CX - 220 + random(`rx${i}`) * 440 + Math.sin(f * 0.03 + i) * 20}
            cy={300 + ((random(`ry${i}`) * 1200 + f * 1.5) % 1200)}
            r={2 + random(`rr${i}`) * 3}
            fill="#fff6c8"
            opacity={0.5}
          />
        ))}
    </Cam>
    <rect
      width={W}
      height={H}
      fill="#03050f"
      opacity={0.84}
      mask="url(#darkR)"
    />
  </svg>
);

// ------------------------------------------------------------------ 1. opener
const T1 = 120;
const S1: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 45%, #13245a 0%, #03050f 75%)",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          fontFamily: "Montserrat",
          fontWeight: 800,
          fontSize: 42,
          color: "#9fb6ff",
          letterSpacing: "0.3em",
          opacity: interpolate(f, [6, 18], [0, 1], CL),
        }}
      >
        JERSEY BARU
      </div>
      <div
        style={{
          fontFamily: "Archivo Black",
          fontSize: 110,
          color: "#fff",
          scale: String(pop(f, 12, 14)),
        }}
      >
        MF BANDUNG
      </div>
      <div
        style={{
          fontFamily: "Archivo Black",
          fontSize: 120,
          color: C.yellow,
          letterSpacing: interpolate(f, [30, 110], [2, 8], CL),
          textShadow: "0 0 50px rgba(255,201,60,0.55)",
          scale: String(pop(f, 30, 16)),
        }}
      >
        EDISI SPESIAL
      </div>
      <div
        style={{
          fontFamily: "Montserrat",
          fontWeight: 800,
          fontSize: 40,
          color: "#fff",
          marginTop: 40,
          opacity: interpolate(f, [60, 72], [0, 1], CL),
        }}
      >
        Masih rahasia…
      </div>
      <AbsoluteFill
        style={{
          background: "#fff",
          opacity: interpolate(f, [108, 116, 120], [0, 0.8, 0], CL),
        }}
      />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ 2. hints around the covered jersey
const T2 = 300;
const HINTS = [
  { at: 20, no: 1, t: "Tanpa logo sponsor" },
  { at: 110, no: 2, t: "Polos dan bersih" },
  { at: 200, no: 3, t: "Cuma satu nama di dada" },
];
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 300], [1.05, 1.3], CL);
  const peek = HINTS.some((h) => f >= h.at && f < h.at + 18) ? 0.35 : 0;
  const current = [...HINTS].reverse().find((h) => f >= h.at);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <DarkStage f={f} z={z * (f % 30 < 4 ? 1.02 : 1)}>
        <CoveredJersey f={f} lift={peek} />
        {HINTS.map((h) =>
          f >= h.at && f < h.at + 20 ? (
            <Sparkle
              key={h.no}
              x={CX + (h.no - 2) * 160}
              y={STAND_Y - 470}
              s={1.2}
            />
          ) : null,
        )}
      </DarkStage>
      <div
        style={{
          position: "absolute",
          top: 150,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: "Montserrat",
          fontWeight: 800,
          fontSize: 40,
          color: "#9fb6ff",
          letterSpacing: "0.3em",
        }}
      >
        PETUNJUK
      </div>
      {current && (
        <div
          key={current.no}
          style={{
            position: "absolute",
            top: 1520,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              scale: String(pop(f, current.at, 10)),
              width: 110,
              height: 110,
              borderRadius: "50%",
              background: C.yellow,
              border: "6px solid #14244a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "Archivo Black",
              fontSize: 64,
              color: "#14244a",
            }}
          >
            {current.no}
          </div>
          <div
            style={{
              scale: String(pop(f, current.at + 6, 12)),
              fontFamily: "Archivo Black",
              fontSize: 66,
              color: "#fff",
              WebkitTextStroke: "10px #14244a",
              paintOrder: "stroke fill",
              textShadow: "0 0 30px rgba(120,150,255,0.6)",
            }}
          >
            {current.t}
          </div>
        </div>
      )}
      {/* hint dots */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 18,
        }}
      >
        {HINTS.map((h) => (
          <div
            key={h.no}
            style={{
              width: 22,
              height: 22,
              borderRadius: 11,
              background: f >= h.at ? C.yellow : "rgba(255,255,255,0.25)",
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ 3. silhouettes of the team
const T3 = 150;
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const team = interpolate(f, [0, 70], [0, 1], CL);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <DarkStage f={f} z={1.2} team={team}>
        <CoveredJersey f={f} lift={0} />
        {team > 0.9 &&
          [180, 330, 750, 900].map((x, i) => (
            <text
              key={x}
              x={x}
              y={GROUND - 420 - (i % 2) * 30}
              textAnchor="middle"
              fontFamily="Archivo Black"
              fontSize={60}
              fill="#fff"
              stroke={OUT}
              strokeWidth={3}
              opacity={interpolate(f, [70, 80], [0, 1], CL)}
            >
              ?
            </text>
          ))}
      </DarkStage>
      <div
        style={{
          position: "absolute",
          top: 1600,
          left: 40,
          right: 40,
          textAlign: "center",
          fontFamily: "Archivo Black",
          fontSize: 64,
          color: C.yellow,
          opacity: interpolate(f, [80, 92], [0, 1], CL),
          textShadow: "0 0 30px rgba(255,201,60,0.5)",
        }}
      >
        SIAP DIPAKAI BARENG
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ 4. end card: black jersey silhouette with a question mark
const T4 = 150;
const S4: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 45%, #13245a 0%, #03050f 75%)",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
      }}
    >
      <svg width={420} height={420} style={{ scale: String(pop(f, 4, 16)) }}>
        <path
          d="M140 30 Q210 50 280 30 L380 80 L410 170 L340 190 L330 140 L328 350 Q210 366 92 350 L90 140 L80 190 L10 170 L40 80 Z"
          fill="#0b0f22"
          stroke="#5d7cff"
          strokeWidth={6}
          strokeLinejoin="round"
        />
        <text
          x={210}
          y={260}
          textAnchor="middle"
          fontFamily="Archivo Black"
          fontSize={160}
          fill="#5d7cff"
          opacity={0.6 + 0.4 * Math.abs(Math.sin(f * 0.1))}
        >
          ?
        </text>
      </svg>
      <div
        style={{
          fontFamily: "Montserrat",
          fontWeight: 800,
          fontSize: 32,
            color: "#9fb6ff",
            letterSpacing: "0.15em",
            whiteSpace: "nowrap",
            marginTop: 20,
          opacity: interpolate(f, [14, 24], [0, 1], CL),
        }}
      >
        JERSEY MF BANDUNG · EDISI SPESIAL
      </div>
      <div
        style={{
          fontFamily: "Archivo Black",
          fontSize: 170,
          color: C.yellow,
          letterSpacing: interpolate(f, [24, 120], [4, 14], CL),
          textShadow: "0 0 50px rgba(255,201,60,0.55)",
          scale: String(pop(f, 24, 16)),
          whiteSpace: "nowrap",
        }}
      >
        SEGERA
      </div>
      <div
        style={{
          fontFamily: "Montserrat",
          fontWeight: 800,
          fontSize: 38,
          color: "#fff",
          marginTop: 30,
          opacity: interpolate(f, [56, 68], [0, 1], CL),
        }}
      >
        Tebak warnanya di kolom komentar!
      </div>
      <AbsoluteFill
        style={{
          background: "#000",
          opacity: interpolate(f, [138, 150], [0, 1], CL),
        }}
      />
    </AbsoluteFill>
  );
};

export const RAHASIA_SCENES = [
  { id: "K1-Pembuka", C: S1, dur: T1 },
  { id: "K2-Petunjuk", C: S2, dur: T2 },
  { id: "K3-Siluet", C: S3, dur: T3 },
  { id: "K4-Segera", C: S4, dur: T4 },
];
export const RAHASIA_TOTAL = RAHASIA_SCENES.reduce((a, s) => a + s.dur, 0);
export const JerseyRahasia: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Series>
      {RAHASIA_SCENES.map(({ id, C: Comp, dur }) => (
        <Series.Sequence key={id} durationInFrames={dur} name={id}>
          <Comp />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);
