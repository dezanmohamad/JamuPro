import React from "react";
import { random } from "remotion";
import { gid, LW, mix, OUT } from "./Chibi";

/** gradient fill (light top-left) for a colour; every colour used must be in PALETTE */
export const F = (hex: string) => `url(#${gid(hex)})`;
const st = {
  stroke: OUT,
  strokeWidth: LW,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};

export const C = {
  white: "#f7f7f2",
  navy: "#14244a",
  blue: "#1f63e0",
  orange: "#ff7a3d",
  yellow: "#ffcf2e",
  red: "#e8463c",
  green: "#2fa36a",
  neon: "#b8f03a",
  silver: "#c9d0dc",
  wood: "#a8703f",
  woodDark: "#7a4f2a",
  dark: "#2a2d3a",
  cream: "#fff4dc",
  roof: "#c4553a",
  teal: "#2f9e8a",
  grass: "#3faa5a",
  dirt: "#d6a464",
  sky: "#8fd3ff",
  phone: "#1b1d26",
  screen: "#e9f7ef",
  gold: "#f2b630",
};
export const PALETTE = [
  ...Object.values(C),
  mix(C.white, -0.08),
  mix(C.green, -0.2),
  mix(C.grass, -0.15),
  mix(C.dirt, -0.12),
];

// ------------------------------------------------------------------ props (each drawn around 0,0)
export const BallP: React.FC<{ r?: number }> = ({ r = 60 }) => (
  <g>
    <circle r={r} fill={F(C.white)} {...st} />
    {[0, 72, 144, 216, 288].map((a) => (
      <path
        key={a}
        d={`M0 ${-r * 0.36} L${r * 0.34} ${-r * 0.11} L${r * 0.21} ${r * 0.29} L${-r * 0.21} ${r * 0.29} L${-r * 0.34} ${-r * 0.11} Z`}
        transform={`rotate(${a}) translate(0 ${-r * 0.62}) scale(0.62)`}
        fill={C.navy}
      />
    ))}
    <path
      d={`M0 ${-r * 0.36} L${r * 0.34} ${-r * 0.11} L${r * 0.21} ${r * 0.29} L${-r * 0.21} ${r * 0.29} L${-r * 0.34} ${-r * 0.11} Z`}
      fill={C.navy}
    />
    <ellipse
      cx={-r * 0.38}
      cy={-r * 0.42}
      rx={r * 0.22}
      ry={r * 0.12}
      fill="rgba(255,255,255,0.75)"
      transform={`rotate(-35 ${-r * 0.38} ${-r * 0.42})`}
    />
  </g>
);

export const GoalP: React.FC<{ w?: number; h?: number; net?: string }> = ({
  w = 420,
  h = 240,
  net = "rgba(255,255,255,0.55)",
}) => (
  <g>
    {/* back depth of the net */}
    <polygon
      points={`${-w / 2},0 ${-w / 2 + 40},${-h + 30} ${w / 2 - 40},${-h + 30} ${w / 2},0`}
      fill="rgba(255,255,255,0.18)"
    />
    <g stroke={net} strokeWidth={2.5}>
      {Array.from({ length: 13 }).map((_, i) => (
        <line
          key={i}
          x1={-w / 2 + (i * w) / 12}
          y1={-h}
          x2={-w / 2 + 40 + (i * (w - 80)) / 12}
          y2={0}
        />
      ))}
      {Array.from({ length: 7 }).map((_, i) => (
        <line
          key={`h${i}`}
          x1={-w / 2 + 8}
          y1={-h + (i * h) / 6}
          x2={w / 2 - 8}
          y2={-h + (i * h) / 6}
        />
      ))}
    </g>
    <rect
      x={-w / 2 - 10}
      y={-h - 10}
      width={20}
      height={h + 10}
      rx={10}
      fill={F(C.white)}
      {...st}
    />
    <rect
      x={w / 2 - 10}
      y={-h - 10}
      width={20}
      height={h + 10}
      rx={10}
      fill={F(C.white)}
      {...st}
    />
    <rect
      x={-w / 2 - 10}
      y={-h - 14}
      width={w + 20}
      height={22}
      rx={11}
      fill={F(C.white)}
      {...st}
    />
  </g>
);

export const ConeP: React.FC = () => (
  <g>
    <ellipse cx={0} cy={4} rx={66} ry={14} fill="rgba(0,0,0,0.18)" />
    <rect
      x={-60}
      y={-16}
      width={120}
      height={18}
      rx={6}
      fill={F(C.orange)}
      {...st}
    />
    <path
      d="M-38 -16 L-10 -130 Q0 -138 10 -130 L38 -16 Z"
      fill={F(C.orange)}
      {...st}
    />
    <path d="M-27 -60 L27 -60 L22 -82 L-22 -82 Z" fill={C.white} />
  </g>
);

export const TumblerP: React.FC = () => (
  <g>
    <rect
      x={-36}
      y={-150}
      width={72}
      height={150}
      rx={20}
      fill={F(C.blue)}
      {...st}
    />
    <rect
      x={-30}
      y={-178}
      width={60}
      height={34}
      rx={10}
      fill={F(C.dark)}
      {...st}
    />
    <rect x={-36} y={-112} width={72} height={20} fill={C.white} />
    <text
      x={0}
      y={-97}
      textAnchor="middle"
      fontFamily="Archivo Black"
      fontSize={15}
      fill={C.navy}
    >
      MF
    </text>
    <path d="M30 -170 Q70 -150 34 -112" fill="none" {...st} strokeWidth={6} />
  </g>
);

export const BootP: React.FC<{ color?: string }> = ({ color = C.dark }) => (
  <g>
    <path
      d="M-70 -8 L-70 -80 Q-66 -96 -40 -96 L-10 -96 Q-4 -60 30 -48 L78 -36 Q96 -30 94 -10 L94 -6 L-70 -6 Z"
      fill={F(color)}
      {...st}
    />
    <path
      d="M-70 -6 L94 -6 L94 4 Q90 10 80 10 L-60 10 Q-70 10 -70 0 Z"
      fill={F(C.white)}
      {...st}
    />
    {[-52, -24, 30, 62].map((x) => (
      <rect
        key={x}
        x={x - 6}
        y={10}
        width={12}
        height={12}
        rx={3}
        fill={F(C.silver)}
        {...st}
        strokeWidth={2}
      />
    ))}
    <path
      d="M-30 -80 L-6 -66 M-36 -64 L-8 -52 M-42 -48 L-14 -40"
      stroke={C.white}
      strokeWidth={4}
      strokeLinecap="round"
    />
    <path
      d="M10 -40 L70 -30"
      stroke={C.neon}
      strokeWidth={6}
      strokeLinecap="round"
    />
  </g>
);

export const BibP: React.FC = () => (
  <g>
    <path
      d="M-62 -150 L-30 -150 Q0 -122 30 -150 L62 -150 L70 -110 L56 -110 L60 0 L-60 0 L-56 -110 L-70 -110 Z"
      fill={F(C.neon)}
      {...st}
    />
    <text
      x={0}
      y={-48}
      textAnchor="middle"
      fontFamily="Archivo Black"
      fontSize={52}
      fill={mix(C.neon, -0.45)}
    >
      8
    </text>
  </g>
);

export const WhistleP: React.FC = () => (
  <g>
    <path
      d="M-80 -110 Q-20 -40 -14 -40"
      fill="none"
      stroke={C.red}
      strokeWidth={6}
    />
    <rect
      x={-40}
      y={-54}
      width={70}
      height={28}
      rx={10}
      fill={F(C.silver)}
      {...st}
    />
    <circle cx={34} cy={-24} r={34} fill={F(C.silver)} {...st} />
    <circle cx={34} cy={-24} r={12} fill={C.dark} />
  </g>
);

export const CardsP: React.FC = () => (
  <g>
    <rect
      x={-60}
      y={-120}
      width={70}
      height={100}
      rx={8}
      fill={F(C.red)}
      {...st}
      transform="rotate(-12 -25 -70)"
    />
    <rect
      x={-6}
      y={-126}
      width={70}
      height={100}
      rx={8}
      fill={F(C.yellow)}
      {...st}
      transform="rotate(10 29 -76)"
    />
  </g>
);

export const BagP: React.FC = () => (
  <g>
    <path
      d="M-40 -110 Q-40 -150 0 -150 Q40 -150 40 -110"
      fill="none"
      {...st}
      strokeWidth={8}
    />
    <rect
      x={-100}
      y={-110}
      width={200}
      height={110}
      rx={44}
      fill={F(C.navy)}
      {...st}
    />
    <rect x={-100} y={-70} width={200} height={20} fill={C.blue} />
    <circle
      cx={0}
      cy={-60}
      r={22}
      fill={F(C.white)}
      {...st}
      strokeWidth={2.5}
    />
    <text
      x={0}
      y={-53}
      textAnchor="middle"
      fontFamily="Archivo Black"
      fontSize={16}
      fill={C.navy}
    >
      MF
    </text>
  </g>
);

export const SandalP: React.FC<{ color?: string }> = ({ color = C.blue }) => (
  <g>
    {[-34, 34].map((x, i) => (
      <g key={x} transform={`translate(${x} 0) rotate(${i ? 8 : -8})`}>
        <rect
          x={-26}
          y={-120}
          width={52}
          height={120}
          rx={26}
          fill={F(color)}
          {...st}
        />
        <path
          d="M-20 -60 Q0 -96 0 -96 Q0 -96 20 -60"
          fill="none"
          stroke={C.white}
          strokeWidth={7}
          strokeLinecap="round"
        />
      </g>
    ))}
  </g>
);

export const KneeP: React.FC = () => (
  <g>
    <rect
      x={-46}
      y={-130}
      width={92}
      height={130}
      rx={34}
      fill={F(C.white)}
      {...st}
    />
    <ellipse
      cx={0}
      cy={-68}
      rx={28}
      ry={32}
      fill={F(C.silver)}
      {...st}
      strokeWidth={2.5}
    />
    <rect
      x={-80}
      y={-60}
      width={64}
      height={40}
      rx={8}
      fill={F(C.cream)}
      {...st}
      transform="rotate(-20 -48 -40)"
    />
    <text
      x={-48}
      y={-34}
      textAnchor="middle"
      fontFamily="Archivo Black"
      fontSize={13}
      fill={C.red}
      transform="rotate(-20 -48 -40)"
    >
      KOYO
    </text>
  </g>
);

export const PhoneP: React.FC<{ title?: string; msg?: string }> = ({
  title = "Futsal MF",
  msg = "Transfer: 3/14",
}) => (
  <g>
    <rect
      x={-60}
      y={-200}
      width={120}
      height={200}
      rx={20}
      fill={F(C.phone)}
      {...st}
    />
    <rect x={-50} y={-186} width={100} height={172} rx={10} fill={C.screen} />
    <rect x={-50} y={-186} width={100} height={30} rx={8} fill={C.green} />
    <text
      x={0}
      y={-166}
      textAnchor="middle"
      fontFamily="Archivo Black"
      fontSize={12}
      fill="#fff"
    >
      {title}
    </text>
    <rect
      x={-42}
      y={-140}
      width={78}
      height={34}
      rx={8}
      fill="#fff"
      stroke={OUT}
      strokeWidth={1.5}
    />
    <text
      x={-3}
      y={-118}
      textAnchor="middle"
      fontFamily="Archivo Black"
      fontSize={11}
      fill={C.navy}
    >
      {msg}
    </text>
  </g>
);

export const ClockP: React.FC<{ h?: number; m?: number }> = ({
  h = 5,
  m = 0,
}) => (
  <g>
    <circle r={70} fill={F(C.white)} {...st} strokeWidth={6} />
    {Array.from({ length: 12 }).map((_, i) => (
      <line
        key={i}
        x1={0}
        y1={-58}
        x2={0}
        y2={-50}
        stroke={OUT}
        strokeWidth={4}
        transform={`rotate(${i * 30})`}
      />
    ))}
    <line
      x1={0}
      y1={0}
      x2={0}
      y2={-34}
      stroke={OUT}
      strokeWidth={7}
      strokeLinecap="round"
      transform={`rotate(${h * 30 + m / 2})`}
    />
    <line
      x1={0}
      y1={0}
      x2={0}
      y2={-50}
      stroke={C.red}
      strokeWidth={4}
      strokeLinecap="round"
      transform={`rotate(${m * 6})`}
    />
    <circle r={6} fill={OUT} />
  </g>
);

export const ScoreP: React.FC<{ a?: string; b?: string; time?: string }> = ({
  a = "MF",
  b = "LWN",
  time = "21:47",
}) => (
  <g>
    <rect
      x={-150}
      y={-90}
      width={300}
      height={90}
      rx={14}
      fill={F(C.dark)}
      {...st}
    />
    <rect x={-140} y={-80} width={110} height={70} rx={8} fill={C.blue} />
    <rect x={30} y={-80} width={110} height={70} rx={8} fill={C.orange} />
    <text
      x={-85}
      y={-34}
      textAnchor="middle"
      fontFamily="Archivo Black"
      fontSize={28}
      fill="#fff"
    >
      {a}
    </text>
    <text
      x={85}
      y={-34}
      textAnchor="middle"
      fontFamily="Archivo Black"
      fontSize={24}
      fill="#fff"
    >
      {b}
    </text>
    <text
      x={0}
      y={-34}
      textAnchor="middle"
      fontFamily="Archivo Black"
      fontSize={24}
      fill="#ff6b4a"
    >
      {time}
    </text>
  </g>
);

export const BenchP: React.FC<{ w?: number }> = ({ w = 300 }) => (
  <g>
    <rect
      x={-w / 2}
      y={-70}
      width={w}
      height={22}
      rx={8}
      fill={F(C.wood)}
      {...st}
    />
    <rect
      x={-w / 2}
      y={-128}
      width={w}
      height={20}
      rx={8}
      fill={F(C.wood)}
      {...st}
    />
    {[-w / 2 + 24, w / 2 - 24].map((x) => (
      <rect
        key={x}
        x={x - 8}
        y={-110}
        width={16}
        height={110}
        rx={4}
        fill={F(C.dark)}
        {...st}
        strokeWidth={2.5}
      />
    ))}
  </g>
);

export const FloodP: React.FC<{ h?: number; on?: boolean }> = ({
  h = 520,
  on = true,
}) => (
  <g>
    {on && <circle cx={0} cy={-h} r={150} fill="rgba(255,248,210,0.18)" />}
    <rect
      x={-10}
      y={-h}
      width={20}
      height={h}
      rx={6}
      fill={F(C.silver)}
      {...st}
      strokeWidth={2.5}
    />
    <rect
      x={-80}
      y={-h - 40}
      width={160}
      height={70}
      rx={12}
      fill={F(C.dark)}
      {...st}
    />
    {[-48, 0, 48].map((x) => (
      <circle
        key={x}
        cx={x}
        cy={-h - 5}
        r={18}
        fill={on ? "#fffbe0" : "#555a66"}
        stroke={OUT}
        strokeWidth={2}
      />
    ))}
  </g>
);

// ------------------------------------------------------------------ background pieces
export const House: React.FC<{
  x: number;
  base: number;
  w: number;
  h: number;
  wall: string;
}> = ({ x, base, w, h, wall }) => (
  <g>
    <rect x={x} y={base - h} width={w} height={h} fill={F(wall)} {...st} />
    <polygon
      points={`${x - 18},${base - h + 4} ${x + w / 2},${base - h - h * 0.62} ${x + w + 18},${base - h + 4}`}
      fill={F(C.roof)}
      {...st}
    />
    <rect
      x={x + w * 0.4}
      y={base - h * 0.6}
      width={w * 0.2}
      height={h * 0.6}
      fill={F(C.woodDark)}
      {...st}
      strokeWidth={2.5}
    />
    <rect
      x={x + w * 0.1}
      y={base - h * 0.75}
      width={w * 0.2}
      height={h * 0.24}
      fill="#ffe08a"
      stroke={OUT}
      strokeWidth={2.5}
    />
    <rect
      x={x + w * 0.7}
      y={base - h * 0.75}
      width={w * 0.2}
      height={h * 0.24}
      fill="#ffe08a"
      stroke={OUT}
      strokeWidth={2.5}
    />
  </g>
);

export const Palm: React.FC<{ x: number; base: number; h?: number }> = ({
  x,
  base,
  h = 330,
}) => (
  <g>
    <path
      d={`M${x} ${base} Q${x + 34} ${base - h / 2} ${x + 12} ${base - h}`}
      fill="none"
      stroke={OUT}
      strokeWidth={30}
      strokeLinecap="round"
    />
    <path
      d={`M${x} ${base} Q${x + 34} ${base - h / 2} ${x + 12} ${base - h}`}
      fill="none"
      stroke={C.wood}
      strokeWidth={22}
      strokeLinecap="round"
    />
    {[-160, -120, -80, -40, -10, 20, 60].map((a) => (
      <ellipse
        key={a}
        cx={x + 12 + Math.cos((a * Math.PI) / 180) * 80}
        cy={base - h + Math.sin((a * Math.PI) / 180) * 50}
        rx={88}
        ry={22}
        fill={F(C.green)}
        {...st}
        transform={`rotate(${a} ${x + 12 + Math.cos((a * Math.PI) / 180) * 80} ${base - h + Math.sin((a * Math.PI) / 180) * 50})`}
      />
    ))}
  </g>
);

export const Mosque: React.FC<{
  x: number;
  base: number;
  s?: number;
  dome?: string;
  lit?: boolean;
}> = ({ x, base, s = 1, dome = C.green, lit }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <rect
      x={-160}
      y={-180}
      width={320}
      height={180}
      fill={F(C.cream)}
      {...st}
    />
    <path d="M-116 -180 A116 116 0 0 1 116 -180 Z" fill={F(dome)} {...st} />
    <path d="M-8 -296 a14 14 0 1 0 20 4 a10 10 0 1 1 -20 -4" fill={C.gold} />
    <rect x={190} y={-400} width={48} height={400} fill={F(C.cream)} {...st} />
    <rect
      x={180}
      y={-310}
      width={68}
      height={16}
      fill={F(C.cream)}
      {...st}
      strokeWidth={2.5}
    />
    <path d="M190 -400 A24 24 0 0 1 238 -400 Z" fill={F(dome)} {...st} />
    {[-110, -44, 44, 110].map((wx) => (
      <path
        key={wx}
        d={`M${wx - 20} -40 L${wx - 20} -104 A20 20 0 0 1 ${wx + 20} -104 L${wx + 20} -40 Z`}
        fill={lit ? "#ffd98a" : "#2b4c8c"}
        stroke={OUT}
        strokeWidth={2.5}
      />
    ))}
    <path
      d="M-28 0 L-28 -86 A28 28 0 0 1 28 -86 L28 0 Z"
      fill={lit ? "#ffe9b0" : F(C.woodDark)}
      {...st}
    />
  </g>
);

export const Stars: React.FC<{ n?: number; maxY?: number }> = ({
  n = 60,
  maxY = 800,
}) => (
  <g>
    {Array.from({ length: n }).map((_, i) => (
      <circle
        key={i}
        cx={random(`st${i}`) * 1080}
        cy={random(`sy${i}`) * maxY}
        r={1.5 + random(`sr${i}`) * 3}
        fill="#fff"
        opacity={0.5 + random(`so${i}`) * 0.5}
      />
    ))}
  </g>
);

export const Bunting: React.FC<{ y: number }> = ({ y }) => {
  const cols = [C.red, C.white, C.yellow, C.blue, C.green];
  return (
    <g>
      <path
        d={`M-40 ${y} Q540 ${y + 90} 1120 ${y}`}
        stroke={OUT}
        strokeWidth={3}
        fill="none"
      />
      {Array.from({ length: 15 }).map((_, i) => {
        const t = (i + 0.5) / 15;
        const px = -40 + t * 1160;
        const py = y + 180 * t * (1 - t);
        return (
          <polygon
            key={i}
            points={`${px - 26},${py} ${px + 26},${py} ${px},${py + 50}`}
            fill={cols[i % cols.length]}
            stroke={OUT}
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
        );
      })}
    </g>
  );
};
