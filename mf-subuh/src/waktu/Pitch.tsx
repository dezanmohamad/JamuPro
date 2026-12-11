import React from "react";
import { random } from "remotion";
import {
  Chibi,
  ChibiDefs,
  ChibiKit,
  Hair,
  kitColors,
  kitKeeper,
  kitMF,
  mix,
  OUT,
  PECI_DEF,
  ChibiPose,
} from "../chibi/Chibi";
import { C, F, FloodP, Mosque, PALETTE, Palm, Stars } from "../chibi/Props";

/** Full-size 11 vs 11 grass pitch seen in perspective, with time-of-day variants. */
export type Time = "morning" | "evening" | "night";
export const W = 1080;
export const H = 1920;
const HORIZON = 880;

/** u: -1 (left touchline) .. 1 (right), v: 0 (far goal line) .. 1 (halfway-ish near edge) */
export const proj = (u: number, v: number) => {
  const t = Math.pow(v, 1.25);
  const y = HORIZON + 20 + t * 1040;
  const half = 430 + t * 980;
  return { x: 540 + u * half, y, s: 0.22 + t * 0.5 };
};

const SKY: Record<Time, [string, string]> = {
  morning: ["#6fc3ff", "#e6f6ff"],
  evening: ["#ff8a5a", "#ffd9a0"],
  night: ["#070d26", "#2a3b78"],
};

export const PitchDefs: React.FC<{ extra?: string[] }> = ({ extra = [] }) => (
  <>
    <ChibiDefs colors={[...PALETTE, ...TEAM_COLORS, ...extra]} />
    <defs>
      {PECI_DEF}
      {(Object.keys(SKY) as Time[]).map((k) => (
        <linearGradient key={k} id={`sky-${k}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={SKY[k][0]} />
          <stop offset="100%" stopColor={SKY[k][1]} />
        </linearGradient>
      ))}
      <radialGradient id="sunP">
        <stop offset="0%" stopColor="#fffbe6" />
        <stop offset="55%" stopColor="#fff0b0" />
        <stop offset="100%" stopColor="rgba(255,240,176,0)" />
      </radialGradient>
      <filter id="farBlur">
        <feGaussianBlur stdDeviation="3" />
      </filter>
    </defs>
  </>
);

const band = (v0: number, v1: number) => {
  const a = proj(-1.08, v0);
  const b = proj(1.08, v0);
  const c = proj(1.08, v1);
  const d = proj(-1.08, v1);
  return `${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y} ${d.x},${d.y}`;
};
const lineUV = (pts: [number, number][]) =>
  pts
    .map(([u, v]) => proj(u, v))
    .map((p) => `${p.x},${p.y}`)
    .join(" ");

export const PitchSet: React.FC<{ time: Time }> = ({ time }) => {
  const night = time === "night";
  const grassA = night ? "#1f7a46" : time === "evening" ? "#4a9a3e" : "#3fae4f";
  const grassB = night ? "#1a6b3d" : time === "evening" ? "#418a36" : "#369c46";
  return (
    <g>
      <rect
        x={-400}
        y={-300}
        width={1880}
        height={2600}
        fill={`url(#sky-${time})`}
      />
      {night && <Stars n={70} maxY={700} />}
      {night && (
        <path
          d="M880 230 a60 60 0 1 0 0.1 0 a46 46 0 1 1 -0.1 0"
          fill="#fff3c4"
        />
      )}
      {time === "morning" && (
        <circle cx={830} cy={300} r={210} fill="url(#sunP)" />
      )}
      {time === "evening" && (
        <circle cx={760} cy={720} r={320} fill="url(#sunP)" />
      )}
      {/* far scenery: hills, trees, houses, mosque, small stand */}
      <g filter="url(#farBlur)">
        <polygon
          points="-300,890 80,620 460,890"
          fill={night ? "#1a2550" : time === "evening" ? "#b77a98" : "#8fb3d8"}
        />
        <polygon
          points="350,890 760,600 1180,890"
          fill={night ? "#16204a" : time === "evening" ? "#a86a8a" : "#7fa6d0"}
        />
      </g>
      <Mosque x={140} base={880} s={0.55} dome={C.green} lit={night} />
      {[260, 330, 410, 980, 1050].map((x, i) => (
        <g
          key={x}
          transform={`translate(${x} 880) scale(${0.55 + (i % 2) * 0.1})`}
        >
          <rect
            x={-8}
            y={-90}
            width={16}
            height={90}
            fill={F(C.wood)}
            stroke={OUT}
            strokeWidth={2}
          />
          <circle
            cx={0}
            cy={-110}
            r={46}
            fill={F(C.green)}
            stroke={OUT}
            strokeWidth={2.5}
          />
          <circle
            cx={-28}
            cy={-88}
            r={30}
            fill={F(C.green)}
            stroke={OUT}
            strokeWidth={2.5}
          />
          <circle
            cx={28}
            cy={-90}
            r={32}
            fill={F(C.green)}
            stroke={OUT}
            strokeWidth={2.5}
          />
        </g>
      ))}
      {/* small covered stand with spectators */}
      <g>
        <polygon
          points="520,880 880,880 860,800 540,800"
          fill={F(C.silver)}
          stroke={OUT}
          strokeWidth={2.5}
        />
        <rect
          x={530}
          y={780}
          width={340}
          height={14}
          rx={4}
          fill={F(C.roof)}
          stroke={OUT}
          strokeWidth={2}
        />
        {Array.from({ length: 40 }).map((_, i) => (
          <circle
            key={i}
            cx={552 + (i % 20) * 16}
            cy={818 + Math.floor(i / 20) * 26}
            r={6}
            fill={[C.blue, C.yellow, C.white, C.red, C.orange][i % 5]}
          />
        ))}
      </g>
      <Palm x={-20} base={900} h={300} />
      <Palm x={1110} base={900} h={320} />
      {/* floodlights (only lit at night) */}
      {[
        [-30, 900],
        [1110, 900],
      ].map(([x, b]) => (
        <g key={x} transform={`translate(${x} ${b})`}>
          <FloodP h={600} on={night} />
        </g>
      ))}
      {night &&
        [-30, 1110].map((x) => (
          <polygon
            key={`r${x}`}
            points={`${x},300 ${x - 500},1900 ${x + 500},1900`}
            fill="rgba(255,250,215,0.05)"
          />
        ))}
      {/* grass with mowing stripes */}
      <polygon points={band(0, 1.2)} fill={grassA} />
      {Array.from({ length: 12 }).map((_, i) =>
        i % 2 ? (
          <polygon key={i} points={band(i / 10, (i + 1) / 10)} fill={grassB} />
        ) : null,
      )}
      {/* markings */}
      <g
        fill="none"
        stroke="rgba(255,255,255,0.92)"
        strokeWidth={5}
        strokeLinejoin="round"
      >
        <polyline
          points={lineUV([
            [-1, 1.2],
            [-1, 0],
            [1, 0],
            [1, 1.2],
          ])}
        />
        <polyline
          points={lineUV([
            [-0.42, 0],
            [-0.42, 0.2],
            [0.42, 0.2],
            [0.42, 0],
          ])}
        />
        <polyline
          points={lineUV([
            [-0.2, 0],
            [-0.2, 0.07],
            [0.2, 0.07],
            [0.2, 0],
          ])}
        />
        <polyline
          points={lineUV([
            [-1, 0.95],
            [1, 0.95],
          ])}
        />
        <polyline
          points={lineUV(
            Array.from({ length: 33 }).map(
              (_, i) =>
                [
                  Math.cos((i / 32) * Math.PI * 2) * 0.22,
                  0.95 + Math.sin((i / 32) * Math.PI * 2) * 0.16,
                ] as [number, number],
            ),
          )}
        />
        <polyline
          points={lineUV(
            Array.from({ length: 17 }).map(
              (_, i) =>
                [
                  Math.cos(Math.PI * (i / 16)) * 0.16,
                  0.2 + Math.sin(Math.PI * (i / 16)) * 0.06,
                ] as [number, number],
            ),
          )}
        />
      </g>
      {/* far goal */}
      {(() => {
        const l = proj(-0.09, 0);
        const r = proj(0.09, 0);
        const hgt = 70;
        return (
          <g>
            <rect
              x={l.x}
              y={l.y - hgt}
              width={r.x - l.x}
              height={hgt}
              fill="rgba(255,255,255,0.25)"
            />
            {Array.from({ length: 9 }).map((_, i) => (
              <line
                key={i}
                x1={l.x + ((r.x - l.x) * i) / 8}
                y1={l.y - hgt}
                x2={l.x + ((r.x - l.x) * i) / 8}
                y2={l.y}
                stroke="rgba(255,255,255,0.5)"
                strokeWidth={1.5}
              />
            ))}
            <polyline
              points={`${l.x},${l.y} ${l.x},${l.y - hgt} ${r.x},${r.y - hgt} ${r.x},${r.y}`}
              fill="none"
              stroke="#fff"
              strokeWidth={7}
              strokeLinejoin="round"
            />
          </g>
        );
      })()}
      {/* corner flags */}
      {[-1, 1].map((u) => {
        const p = proj(u, 0);
        return (
          <g key={u}>
            <line
              x1={p.x}
              y1={p.y}
              x2={p.x}
              y2={p.y - 46}
              stroke="#fff"
              strokeWidth={3}
            />
            <polygon
              points={`${p.x},${p.y - 46} ${p.x + 20 * u * -1},${p.y - 40} ${p.x},${p.y - 34}`}
              fill={C.red}
            />
          </g>
        );
      })}
      {/* evening/night colour grade */}
      {time === "evening" && (
        <rect
          x={-400}
          y={-300}
          width={1880}
          height={2600}
          fill="#ff9a5a"
          opacity={0.08}
        />
      )}
    </g>
  );
};

// ------------------------------------------------------------------ teams
const SKINS = [
  "#e0ac69",
  "#c68642",
  "#a86b3c",
  "#d49a5d",
  "#f1c27d",
  "#8d5524",
];
const HAIRS: Hair[] = ["short", "spiky", "curly", "short", "peci", "bald"];
export const mfKit = (n: number): ChibiKit =>
  kitMF(n, SKINS[n % SKINS.length], n % 5 === 0 ? "#6b665f" : "#1d1510");
export const lawanKit = (n: number): ChibiKit => ({
  ...kitMF(n, SKINS[(n + 3) % SKINS.length]),
  shirt: C.orange,
  socks: C.orange,
  shorts: C.navy,
  trim: "#ffffff",
});
const TEAM_COLORS = [
  ...Array.from({ length: 12 }).flatMap((_, n) => [
    ...kitColors(mfKit(n)),
    ...kitColors(lawanKit(n)),
  ]),
  ...kitColors(kitKeeper("#d49a5d")),
  mix(C.orange, 0),
];

/** formation spots (u, v) for 11 players on the near half (MF) and far half (lawan) */
export const FORMATION_MF: [number, number][] = [
  [0, 1.15],
  [-0.7, 0.98],
  [-0.25, 1.02],
  [0.25, 1.02],
  [0.7, 0.98],
  [-0.55, 0.78],
  [0, 0.8],
  [0.55, 0.78],
  [-0.45, 0.6],
  [0, 0.62],
  [0.45, 0.6],
];
export const FORMATION_LAWAN: [number, number][] = [
  [0, 0.05],
  [-0.65, 0.22],
  [-0.22, 0.2],
  [0.22, 0.2],
  [0.65, 0.22],
  [-0.5, 0.36],
  [0, 0.34],
  [0.5, 0.36],
  [-0.38, 0.5],
  [0, 0.48],
  [0.38, 0.5],
];

export type Player = {
  u: number;
  v: number;
  kit: ChibiKit;
  hair: Hair;
  pose: ChibiPose;
  flip?: boolean;
  dy?: number;
  build?: "slim" | "normal" | "belly";
};

/** draws players sorted far-to-near so nearer ones overlap */
export const Players: React.FC<{ list: Player[] }> = ({ list }) => (
  <>
    {[...list]
      .sort((a, b) => a.v - b.v)
      .map((p, i) => {
        const q = proj(p.u, p.v);
        return (
          <Chibi
            key={i}
            kit={p.kit}
            pose={p.pose}
            x={q.x}
            y={q.y + (p.dy ?? 0) * q.s}
            s={q.s}
            hair={p.hair}
            build={p.build}
            flip={p.flip}
          />
        );
      })}
  </>
);
export const hairOf = (n: number) => HAIRS[n % HAIRS.length];
export const rnd = (k: string) => random(k);
