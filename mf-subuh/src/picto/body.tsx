import React from "react";

export type P = [number, number];
export type Pose = {
  head: P;
  neck: P;
  hip: P;
  lElbow: P;
  lHand: P;
  rElbow: P;
  rHand: P;
  lKnee: P;
  lFoot: P;
  rKnee: P;
  rFoot: P;
};
export type Kit = {
  shirt: string;
  shorts: string;
  socks: string;
  boots: string;
  skin: string;
  hair: string;
  num?: number;
  numColor?: string;
};

export const BLUE = "#1f63e0";
export const NAVY = "#14244a";
export const YEL = "#ffd23f";
export const ORANGE = "#ff6b4a";

export const MF: Kit = {
  shirt: BLUE,
  shorts: "#ffffff",
  socks: BLUE,
  boots: "#111827",
  skin: "#d9a066",
  hair: "#1b1b1f",
  numColor: "#fff",
};
const KID_SHIRTS = [
  "#e8463c",
  "#f2c230",
  "#3c8de8",
  "#ffffff",
  "#41b36a",
  "#ff8a3d",
  "#b05ae0",
  "#f06a9e",
  "#2c3e75",
  "#7fd3e8",
];
const SKINS = ["#c68642", "#a86b3c", "#e0ac69", "#d49a5d", "#8d5524"];
export const kidKit = (i: number): Kit => {
  const skin = SKINS[i % SKINS.length];
  return {
    shirt: KID_SHIRTS[i % KID_SHIRTS.length],
    shorts: ["#1f2a44", "#3a3a3a", "#2a4fa0", "#7a1f1f"][i % 4],
    socks: skin,
    boots: skin,
    skin,
    hair: "#1b1b1f",
    numColor: "#fff",
  };
};
export const bapakKit = (i: number, num?: number): Kit => ({
  ...MF,
  skin: SKINS[(i + 2) % SKINS.length],
  hair: ["#1b1b1f", "#6b665f", "#1b1b1f", "#a9a49c"][i % 4],
  boots: i % 2 ? "#f2f2f2" : ORANGE,
  num,
});

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lp = (a: P, b: P, t: number): P => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
];
export const lerpPose = (a: Pose, b: Pose, t: number): Pose => {
  const o = {} as Pose;
  (Object.keys(a) as (keyof Pose)[]).forEach((k) => (o[k] = lp(a[k], b[k], t)));
  return o;
};
const add = (a: P, d: P): P => [a[0] + d[0], a[1] + d[1]];
const polar = (len: number, ang: number): P => [
  Math.sin(ang) * len,
  Math.cos(ang) * len,
];

// ------------------------------------------------------------------ poses (feet at y=0, facing right)
export const STAND: Pose = {
  head: [0, -455],
  neck: [0, -380],
  hip: [0, -200],
  lElbow: [-55, -300],
  lHand: [-62, -215],
  rElbow: [55, -300],
  rHand: [62, -215],
  lKnee: [-28, -100],
  lFoot: [-38, 0],
  rKnee: [28, -100],
  rFoot: [38, 0],
};
export const SHOUT: Pose = {
  ...STAND,
  head: [12, -455],
  lElbow: [-95, -430],
  lHand: [-120, -520],
  rElbow: [80, -340],
  rHand: [160, -380],
  lKnee: [-55, -100],
  lFoot: [-80, 0],
  rKnee: [45, -100],
  rFoot: [65, 0],
};
export const SCARED: Pose = {
  ...STAND,
  lElbow: [-95, -400],
  lHand: [-80, -505],
  rElbow: [95, -400],
  rHand: [80, -505],
};
export const CHEER: Pose = {
  ...STAND,
  lElbow: [-80, -470],
  lHand: [-100, -565],
  rElbow: [80, -470],
  rHand: [100, -565],
};
export const POINT: Pose = { ...STAND, rElbow: [80, -400], rHand: [165, -430] };
export const TIRED: Pose = {
  head: [80, -380],
  neck: [45, -320],
  hip: [-10, -200],
  lElbow: [20, -250],
  lHand: [20, -150],
  rElbow: [55, -250],
  rHand: [45, -150],
  lKnee: [20, -105],
  lFoot: [-30, 0],
  rKnee: [50, -105],
  rFoot: [30, 0],
};
export const SIT: Pose = {
  head: [10, -400],
  neck: [0, -330],
  hip: [-10, -165],
  lElbow: [45, -230],
  lHand: [85, -185],
  rElbow: [60, -235],
  rHand: [95, -190],
  lKnee: [85, -175],
  lFoot: [85, 0],
  rKnee: [95, -170],
  rFoot: [100, 0],
};
export const LYING: Pose = {
  head: [-250, -48],
  neck: [-175, -48],
  hip: [0, -44],
  lElbow: [-60, -120],
  lHand: [50, -150],
  rElbow: [-40, -100],
  rHand: [62, -138],
  lKnee: [70, -160],
  lFoot: [140, -44],
  rKnee: [100, -44],
  rFoot: [205, -40],
};

/** run / walk cycle facing right; amp 1 = sprint, 0.45 = walk */
export const runPose = (ph: number, amp = 1): Pose => {
  const lean = 18 * amp;
  const hip: P = [0, -200];
  const neck: P = [lean, -378];
  const leg = (p: number) => {
    const a = Math.sin(p) * 0.75 * amp;
    const knee = add(hip, polar(100, a));
    const b = a - (0.25 + 0.9 * Math.max(0, -Math.cos(p))) * amp;
    return { knee, foot: add(knee, polar(100, b)) };
  };
  const arm = (p: number) => {
    const c = -Math.sin(p) * 0.85 * amp;
    const elbow = add(neck, polar(92, c));
    return { elbow, hand: add(elbow, polar(80, c + 1.2 * amp + 0.2)) };
  };
  const L = leg(ph);
  const R = leg(ph + Math.PI);
  const AL = arm(ph);
  const AR = arm(ph + Math.PI);
  return {
    head: [lean * 1.6, -453],
    neck,
    hip,
    lKnee: L.knee,
    lFoot: L.foot,
    rKnee: R.knee,
    rFoot: R.foot,
    lElbow: AL.elbow,
    lHand: AL.hand,
    rElbow: AR.elbow,
    rHand: AR.hand,
  };
};
export const runBob = (ph: number, amp = 1) =>
  -Math.abs(Math.sin(ph)) * 14 * amp;

/** juggling: right knee pops up */
export const jugglePose = (ph: number): Pose => {
  const up = Math.max(0, Math.sin(ph));
  return {
    ...STAND,
    rKnee: [55, -100 - up * 90],
    rFoot: [70, -up * 90],
    lElbow: [-75, -320],
    lHand: [-110, -260],
    rElbow: [75, -320],
    rHand: [110, -260],
  };
};

const seg = (a: P, b: P, c: string, w: number) => (
  <line
    x1={a[0]}
    y1={a[1]}
    x2={b[0]}
    y2={b[1]}
    stroke={c}
    strokeWidth={w}
    strokeLinecap="round"
  />
);

/** full-colour pictogram footballer; feet at (x,y) */
export const Picto: React.FC<{
  pose: Pose;
  kit: Kit;
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  headScale?: number;
  belly?: number;
  rot?: number;
  opacity?: number;
}> = ({
  pose: p,
  kit,
  x,
  y,
  s = 1,
  flip = false,
  headScale = 1,
  belly = 0,
  rot = 0,
  opacity = 1,
}) => {
  const tm = lp(p.neck, p.hip, 0.45);
  const ang =
    (Math.atan2(p.hip[1] - p.neck[1], p.hip[0] - p.neck[0]) * 180) / Math.PI -
    90;
  const legs = (knee: P, foot: P) => (
    <>
      {seg(p.hip, knee, kit.skin, 40)}
      {seg(p.hip, lp(p.hip, knee, 0.32), kit.shorts, 42)}
      {seg(lp(knee, foot, 0.25), lp(knee, foot, 0.85), kit.socks, 38)}
      {seg(lp(knee, foot, 0.85), foot, kit.boots, 40)}
    </>
  );
  const arm = (elbow: P, hand: P) => (
    <>
      {seg(p.neck, elbow, kit.skin, 34)}
      {seg(p.neck, lp(p.neck, elbow, 0.55), kit.shirt, 40)}
      {seg(elbow, hand, kit.skin, 34)}
    </>
  );
  const torsoW = 84 + belly * 34;
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}
      opacity={opacity}
    >
      {legs(p.lKnee, p.lFoot)}
      {legs(p.rKnee, p.rFoot)}
      {arm(p.lElbow, p.lHand)}
      {seg(p.neck, p.hip, kit.shirt, torsoW)}
      {belly > 0 && (
        <circle
          cx={tm[0] + 26 * belly}
          cy={tm[1] + 30}
          r={44 + belly * 12}
          fill={kit.shirt}
        />
      )}
      {seg(lp(p.neck, p.hip, 0.9), p.hip, kit.shorts, 80)}
      {kit.num !== undefined && (
        <text
          x={0}
          y={0}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="Archivo Black"
          fontSize={52}
          fill={kit.numColor ?? "#fff"}
          transform={`translate(${tm[0]} ${tm[1]}) rotate(${ang}) scale(${flip ? -1 : 1} 1)`}
        >
          {kit.num}
        </text>
      )}
      {arm(p.rElbow, p.rHand)}
      <g transform={`translate(${p.head[0]} ${p.head[1]}) scale(${headScale})`}>
        <circle r={50} fill={kit.skin} />
        <path d="M-50 -6 A50 50 0 0 1 50 -6 Z" fill={kit.hair} />
      </g>
    </g>
  );
};

export const Ball2D: React.FC<{
  x: number;
  y: number;
  r?: number;
  spin?: number;
}> = ({ x, y, r = 30, spin = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${spin})`}>
    <circle r={r} fill="#fff" stroke={NAVY} strokeWidth={5} />
    <polygon
      points={[0, 1, 2, 3, 4]
        .map(
          (k) =>
            `${Math.cos(-Math.PI / 2 + (k * 2 * Math.PI) / 5) * r * 0.42},${Math.sin(-Math.PI / 2 + (k * 2 * Math.PI) / 5) * r * 0.42}`,
        )
        .join(" ")}
      fill={NAVY}
    />
    {[0, 1, 2, 3, 4].map((k) => {
      const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
      return (
        <line
          key={k}
          x1={Math.cos(a) * r * 0.42}
          y1={Math.sin(a) * r * 0.42}
          x2={Math.cos(a) * r}
          y2={Math.sin(a) * r}
          stroke={NAVY}
          strokeWidth={4}
        />
      );
    })}
  </g>
);

export const Shadow: React.FC<{ x: number; y: number; w?: number }> = ({
  x,
  y,
  w = 110,
}) => (
  <ellipse cx={x} cy={y + 4} rx={w} ry={w * 0.16} fill="rgba(0,0,0,0.18)" />
);
