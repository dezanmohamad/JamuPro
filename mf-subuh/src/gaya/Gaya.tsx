import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  Series,
  useCurrentFrame,
} from "remotion";
import { CL, pop } from "../lib/anim";
import {
  Chibi,
  ChibiDefs,
  ChibiKit,
  ChibiPose,
  Hair,
  kitColors,
  kitMF,
  mix,
  OUT,
  PECI_DEF,
  POSES,
} from "../chibi/Chibi";
import {
  BagP,
  BallP,
  BenchP,
  C,
  ConeP,
  F,
  FloodP,
  GoalP,
  Mosque,
  PALETTE,
  ScoreP,
  Stars,
  TumblerP,
} from "../chibi/Props";

export const W = 1080;
export const H = 1920;
export const GROUND = 1560;

// ------------------------------------------------------------------ cast
export const HERO_BASE: ChibiKit = { ...kitMF(10, "#e0ac69"), boots: C.dark };
export const HERO_STYLED: ChibiKit = { ...HERO_BASE, boots: C.neon, socks: C.blue };
export const MATES: { kit: ChibiKit; hair: Hair; build?: "belly" | "slim" }[] = [
  { kit: kitMF(7, "#a86b3c"), hair: "curly", build: "slim" },
  { kit: kitMF(4, "#d49a5d", "#6b665f"), hair: "peci", build: "belly" },
  { kit: kitMF(9, "#c68642"), hair: "short" },
];
export const COLORS = [
  ...PALETTE,
  ...kitColors(HERO_BASE),
  ...kitColors(HERO_STYLED),
  ...MATES.flatMap((m) => kitColors(m.kit)),
  C.red,
  mix(C.red, -0.2),
];

export const lerpPose = (a: ChibiPose, b: ChibiPose, t: number): ChibiPose => {
  const l = (x: [number, number], y: [number, number]): [number, number] => [
    x[0] + (y[0] - x[0]) * t,
    x[1] + (y[1] - x[1]) * t,
  ];
  return {
    armL: l(a.armL, b.armL),
    armR: l(a.armR, b.armR),
    legL: l(a.legL, b.legL),
    legR: l(a.legR, b.legR),
    lean: (a.lean ?? 0) + ((b.lean ?? 0) - (a.lean ?? 0)) * t,
    headTilt: (a.headTilt ?? 0) + ((b.headTilt ?? 0) - (a.headTilt ?? 0)) * t,
  };
};
const STRETCH_A: ChibiPose = {
  armL: [170, 0],
  armR: [170, 0],
  legL: [14, 0],
  legR: [14, 0],
  lean: -8,
};
const STRETCH_B: ChibiPose = {
  armL: [100, 60],
  armR: [170, 10],
  legL: [22, 0],
  legR: [4, 0],
  lean: 14,
};
const POSE_PRO: ChibiPose = {
  armL: [60, 30],
  armR: [60, 30],
  legL: [30, 0],
  legR: [6, 40],
  lean: -4,
};
const KNEEL: ChibiPose = {
  armL: [100, 0],
  armR: [150, 20],
  legL: [30, 70],
  legR: [10, 0],
};

/** head-mounted headband, drawn on top of a chibi standing at (x, y) with scale s */
export const Headband: React.FC<{
  x: number;
  y: number;
  s: number;
  tilt?: number;
  on: number;
}> = ({ x, y, s, tilt = 0, on }) => {
  if (on <= 0) return null;
  const hy = y - 316 * s;
  return (
    <g transform={`translate(${x} ${hy}) rotate(${tilt}) scale(${s * on})`}>
      <path
        d="M70 -6 Q100 6 112 34 M70 0 Q96 20 98 48"
        fill="none"
        stroke={C.red}
        strokeWidth={10}
        strokeLinecap="round"
      />
      <rect
        x={-80}
        y={-36}
        width={160}
        height={30}
        rx={14}
        fill={F(C.red)}
        stroke={OUT}
        strokeWidth={3.5}
      />
      <text
        x={0}
        y={-14}
        textAnchor="middle"
        fontFamily="Archivo Black"
        fontSize={16}
        fill="#fff"
      >
        PRO
      </text>
    </g>
  );
};

export const Sparkle: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({
  x,
  y,
  s = 1,
  o = 1,
}) => (
  <path
    d={`M${x} ${y - 26 * s} L${x + 7 * s} ${y - 7 * s} L${x + 26 * s} ${y} L${x + 7 * s} ${y + 7 * s} L${x} ${y + 26 * s} L${x - 7 * s} ${y + 7 * s} L${x - 26 * s} ${y} L${x - 7 * s} ${y - 7 * s} Z`}
    fill="#fff6b0"
    stroke={OUT}
    strokeWidth={2}
    opacity={o}
  />
);

// ------------------------------------------------------------------ futsal set (background only)
export const Defs: React.FC<{ extra?: string[] }> = ({ extra = [] }) => (
  <>
    <ChibiDefs colors={[...COLORS, ...extra]} />
    <defs>
      {PECI_DEF}
      <filter id="dofG">
        <feGaussianBlur stdDeviation="4" />
      </filter>
      <filter id="dofBig">
        <feGaussianBlur stdDeviation="10" />
      </filter>
      <pattern
        id="fenceG"
        width="44"
        height="44"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <path
          d="M0 0 V44 M0 0 H44"
          stroke="rgba(210,225,255,0.4)"
          strokeWidth="3.5"
        />
      </pattern>
      <linearGradient id="nightG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#070d26" />
        <stop offset="100%" stopColor="#2a3b78" />
      </linearGradient>
      <linearGradient id="morningG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#6fc3ff" />
        <stop offset="100%" stopColor="#e6f6ff" />
      </linearGradient>
      <linearGradient id="eveningG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ff8a5a" />
        <stop offset="100%" stopColor="#ffd9a0" />
      </linearGradient>
      <radialGradient id="sunG">
        <stop offset="0%" stopColor="#fffbe6" />
        <stop offset="55%" stopColor="#fff0b0" />
        <stop offset="100%" stopColor="rgba(255,240,176,0)" />
      </radialGradient>
      <linearGradient id="courtG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1e7a50" />
        <stop offset="100%" stopColor="#34ac6c" />
      </linearGradient>
    </defs>
  </>
);

export type TimeOfDay = "night" | "morning" | "evening";
export const FutsalSet: React.FC<{ blur?: boolean; time?: TimeOfDay }> = ({ blur, time = "night" }) => (
  <g filter={blur ? "url(#dofBig)" : undefined}>
    <rect x={-400} y={-200} width={1880} height={2400} fill={time === "night" ? "url(#nightG)" : time === "morning" ? "url(#morningG)" : "url(#eveningG)"} />
    {time === "night" && <Stars />}
    {time === "night" && <path d="M880 230 a60 60 0 1 0 0.1 0 a46 46 0 1 1 -0.1 0" fill="#fff3c4" />}
    {time === "morning" && <circle cx={820} cy={280} r={200} fill="url(#sunG)" />}
    {time === "evening" && <circle cx={760} cy={560} r={300} fill="url(#sunG)" />}
    <g filter="url(#dofG)">
      {[
        [-220, 200, 460],
        [-20, 200, 420],
        [170, 150, 520],
        [330, 190, 380],
        [520, 160, 560],
        [690, 200, 440],
        [880, 220, 500],
        [1100, 200, 420],
      ].map(([x, w, h], i) => (
        <g key={i}>
          <rect x={x} y={900 - h} width={w} height={h} fill={time === "night" ? "#1a2550" : time === "morning" ? "#9db3d8" : "#7a5a7e"} />
          {Array.from({ length: 20 }).map((_, k) => (
            <rect
              key={k}
              x={x + 16 + (k % 4) * 44}
              y={900 - h + 26 + Math.floor(k / 4) * 60}
              width={20}
              height={28}
              fill={time === "night" ? (random(`gw${i}-${k}`) < 0.5 ? "#ffd98a" : "#2b3766") : time === "morning" ? "#cfe0f5" : random(`gw${i}-${k}`) < 0.25 ? "#ffd98a" : "#8f7392"}
            />
          ))}
        </g>
      ))}
    </g>
    <Mosque x={170} base={900} s={0.8} dome={C.blue} lit={time !== "morning"} />
    <rect x={-400} y={640} width={1880} height={340} fill="url(#fenceG)" />
    {[-240, 60, 360, 660, 960, 1260].map((x) => (
      <rect
        key={x}
        x={x - 8}
        y={630}
        width={16}
        height={350}
        rx={4}
        fill={F(C.silver)}
        stroke={OUT}
        strokeWidth={2.5}
      />
    ))}
    <rect
      x={-400}
      y={626}
      width={1880}
      height={12}
      fill={F(C.silver)}
      stroke={OUT}
      strokeWidth={2.5}
    />
    <g transform="translate(760 780)">
      <ScoreP a="MF" b="LWN" time={time === "night" ? "20:05" : time === "morning" ? "06:15" : "16:30"} />
    </g>
    {[40, 1040].map((x) => (
      <g key={x}>
        {time === "night" && (
          <polygon
            points={`${x},420 ${x - 320},1500 ${x + 320},1500`}
            fill="rgba(255,250,215,0.06)"
          />
        )}
        <g transform={`translate(${x} 980)`}>
          <FloodP h={560} on={time === "night"} />
        </g>
      </g>
    ))}
    <polygon
      points="-400,980 1480,980 1480,2200 -400,2200"
      fill="url(#courtG)"
    />
    <polygon
      points="-300,2200 400,980 680,980 1380,2200"
      fill="rgba(255,255,255,0.05)"
    />
    <g stroke="#fff" strokeWidth={8} fill="none">
      <line x1={-400} y1={1030} x2={1480} y2={1030} />
      <path d="M200 1030 Q540 1250 880 1030" />
    </g>
    <g transform="translate(540 1010)">
      <GoalP w={400} h={230} />
    </g>
    <g transform="translate(-60 1480)">
      <BenchP />
    </g>
    <g transform="translate(1000 1760) scale(0.8)">
      <ConeP />
    </g>
  </g>
);

/** 2D camera: zoom z around a focus point (fx, fy) */
export const Cam: React.FC<{
  z: number;
  fx: number;
  fy: number;
  children: React.ReactNode;
}> = ({ z, fx, fy, children }) => (
  <g transform={`translate(540 960) scale(${z}) translate(${-fx} ${-fy})`}>
    {children}
  </g>
);

// ------------------------------------------------------------------ overlays (HTML)
export const BigText: React.FC<{
  f: number;
  at: number;
  lines: { t: string; color?: string; size?: number }[];
  top?: number;
  out?: number;
}> = ({ f, at, lines, top = 180, out = 99999 }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 40,
      right: 40,
      textAlign: "center",
      opacity: interpolate(f, [out - 8, out], [1, 0], CL),
    }}
  >
    {lines.map((l, i) => (
      <div
        key={i}
        style={{
          fontFamily: "Archivo Black",
          fontSize: l.size ?? 84,
          lineHeight: 1.08,
          color: l.color ?? "#fff",
          WebkitTextStroke: `${(l.size ?? 84) * 0.16}px #14244a`,
          paintOrder: "stroke fill",
          textShadow: "0 8px 0 rgba(0,0,0,0.3)",
          scale: String(pop(f, at + i * 6, 14)),
        }}
      >
        {l.t}
      </div>
    ))}
  </div>
);

export const Meter: React.FC<{
  label: string;
  value: number;
  color: string;
  f: number;
  at: number;
  y: number;
}> = ({ label, value, color, f, at, y }) => {
  const v = interpolate(f, [at, at + 30], [0, value], {
    ...CL,
    easing: Easing.out(Easing.cubic),
  });
  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: 110,
        right: 110,
        opacity: interpolate(f, [at - 6, at], [0, 1], CL),
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: "Archivo Black",
          fontSize: 44,
          color: "#fff",
          WebkitTextStroke: "8px #14244a",
          paintOrder: "stroke fill",
        }}
      >
        <span>{label}</span>
        <span style={{ color }}>{Math.round(v)}%</span>
      </div>
      <div
        style={{
          height: 46,
          marginTop: 8,
          borderRadius: 24,
          background: "rgba(10,16,40,0.75)",
          border: "5px solid #fff",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${v}%`,
            height: "100%",
            background: color,
            borderRadius: 20,
          }}
        />
      </div>
    </div>
  );
};

export const Callout: React.FC<{
  f: number;
  at: number;
  text: string;
  x: number;
  y: number;
  to?: number;
}> = ({ f, at, text, x, y, to = 99999 }) =>
  f < at || f > to ? null : (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: "-50% -50%",
        scale: String(pop(f, at, 10)),
        background: "#14244a",
        color: "#fff",
        fontFamily: "Montserrat",
        fontWeight: 800,
        fontSize: 34,
        padding: "10px 24px",
        borderRadius: 999,
        border: "4px solid #fff",
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );

export const Flash: React.FC<{ f: number; at: number[] }> = ({ f, at }) => {
  const o = Math.max(
    0,
    ...at.map((a) => interpolate(f, [a, a + 2, a + 8], [0, 0.85, 0], CL)),
  );
  return <AbsoluteFill style={{ background: "#fff", opacity: o }} />;
};

export const Swipe: React.FC<{ f: number }> = ({ f }) => (
  <AbsoluteFill
    style={{
      background: "#fff",
      opacity: interpolate(f, [0, 8], [0.6, 0], CL),
    }}
  />
);

// ================================================================== scenes
const T1 = 90;
const S1Title: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Defs />
        <FutsalSet blur />
        <rect width={W} height={H} fill="rgba(6,10,30,0.35)" />
        <Chibi
          kit={HERO_STYLED}
          pose={POSES.cheer}
          x={540}
          y={1500 + (1 - pop(f, 20, 18)) * 600}
          s={1.15}
          hair="spiky"
        />
        <Headband
          x={540}
          y={1500 + (1 - pop(f, 20, 18)) * 600}
          s={1.15}
          on={1}
        />
      </svg>
      <BigText
        f={f}
        at={4}
        lines={[
          { t: "FUN FOOTBALL", size: 70, color: "#9fd0ff" },
          { t: "1% SKILL", size: 96 },
          { t: "99% GAYA", size: 140, color: C.yellow },
        ]}
        top={150}
      />
      <Meter label="SKILL" value={1} color="#ff5a5a" f={f} at={34} y={640} />
      <Meter label="GAYA" value={99} color={C.yellow} f={f} at={46} y={790} />
    </AbsoluteFill>
  );
};

const T2 = 240;
const ITEMS = [
  { at: 40, text: "Sepatu neon: baru beli ✓", x: 540, y: 1600 },
  { at: 80, text: "Headband PRO ✓", x: 540, y: 520 },
  { at: 120, text: "Deker dua lapis ✓", x: 300, y: 1360 },
  { at: 160, text: "Tumbler premium ✓", x: 850, y: 1180 },
  { at: 195, text: "Tas matching ✓", x: 250, y: 1140 },
];
const S2Persiapan: React.FC = () => {
  const f = useCurrentFrame();
  const styled = f >= 40;
  const z = interpolate(f, [0, 240], [1.55, 1.35], CL);
  const pose =
    f < 200
      ? POSES.stand
      : lerpPose(
          POSES.stand,
          POSES.point,
          interpolate(f, [200, 212], [0, 1], CL),
        );
  const gaya = interpolate(f, [30, 210], [20, 99], CL);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Defs />
        <Cam z={z} fx={540} fy={1240}>
          <FutsalSet />
          <Chibi
            kit={styled ? HERO_STYLED : HERO_BASE}
            pose={pose}
            x={540}
            y={GROUND - 120}
            s={1}
            hair="spiky"
          />
          <Headband x={540} y={GROUND - 120} s={1} on={pop(f, 80, 10)} />
          {/* knee guards */}
          {f >= 120 &&
            [-1, 1].map((sd) => (
              <rect
                key={sd}
                x={540 + sd * 26 - 18}
                y={GROUND - 120 - 62}
                width={36}
                height={30}
                rx={10}
                fill={F(C.white)}
                stroke={OUT}
                strokeWidth={3}
                transform={`scale(1) translate(0 ${(1 - pop(f, 120, 10)) * 40})`}
              />
            ))}
          {f >= 160 && (
            <g
              transform={`translate(700 ${GROUND - 120}) scale(${0.7 * pop(f, 160, 10)})`}
            >
              <TumblerP />
            </g>
          )}
          {f >= 195 && (
            <g
              transform={`translate(360 ${GROUND - 116}) scale(${0.75 * pop(f, 195, 10)})`}
            >
              <BagP />
            </g>
          )}
          {ITEMS.map((it, i) =>
            f >= it.at && f < it.at + 30 ? (
              <Sparkle
                key={i}
                x={540 + (i % 2 ? 120 : -120)}
                y={GROUND - 300 - i * 30}
                s={1.2}
                o={interpolate(f, [it.at, it.at + 30], [1, 0], CL)}
              />
            ) : null,
          )}
        </Cam>
      </svg>
      <BigText
        f={f}
        at={4}
        lines={[
          { t: "PERSIAPAN:", size: 60, color: "#9fd0ff" },
          { t: "2 JAM", size: 110, color: C.yellow },
        ]}
        top={150}
      />
      {ITEMS.map((it) => (
        <Callout
          key={it.text}
          f={f}
          at={it.at}
          text={it.text}
          x={it.x}
          y={it.y}
        />
      ))}
      <div style={{ position: "absolute", top: 1660, left: 0, right: 0 }}>
        <Meter label="GAYA" value={gaya} color={C.yellow} f={f} at={30} y={0} />
      </div>
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

const T3 = 180;
const S3Pemanasan: React.FC = () => {
  const f = useCurrentFrame();
  const t = (Math.sin(f * 0.07) + 1) / 2; // slow-motion stretching
  const z = interpolate(f, [0, 180], [1.1, 1.25], CL);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Defs />
        <Cam z={z} fx={540} fy={1200}>
          <FutsalSet />
          <Chibi
            kit={MATES[0].kit}
            pose={POSES.stand}
            x={240}
            y={GROUND - 40}
            s={0.85}
            hair={MATES[0].hair}
            build={MATES[0].build}
          />
          <Chibi
            kit={MATES[1].kit}
            pose={f > 100 ? POSES.scared : POSES.stand}
            x={860}
            y={GROUND - 30}
            s={0.85}
            hair={MATES[1].hair}
            build={MATES[1].build}
            flip
          />
          <Chibi
            kit={HERO_STYLED}
            pose={lerpPose(STRETCH_A, STRETCH_B, t)}
            x={540}
            y={GROUND}
            s={1.05}
            hair="spiky"
          />
          <Headband x={540} y={GROUND} s={1.05} tilt={-6 + 14 * t} on={1} />
        </Cam>
      </svg>
      <BigText
        f={f}
        at={4}
        lines={[
          { t: "PEMANASAN", size: 92 },
          { t: "ALA PEMAIN EROPA", size: 62, color: C.yellow },
        ]}
        top={150}
      />
      <Callout f={f} at={40} text="Durasi: 25 menit" x={540} y={560} />
      <Callout
        f={f}
        at={100}
        text="Sewa lapangan: jalan terus…"
        x={720}
        y={1120}
      />
      {[30, 55, 80, 130].map((a) =>
        f >= a && f < a + 14 ? (
          <div
            key={a}
            style={{
              position: "absolute",
              left: 120 + (a % 3) * 300,
              top: 700 + (a % 2) * 160,
              fontFamily: "Archivo Black",
              fontSize: 52,
              color: "#fff",
              WebkitTextStroke: "8px #14244a",
              paintOrder: "stroke fill",
              rotate: "-8deg",
              scale: String(pop(f, a, 6)),
            }}
          >
            CEKREK!
          </div>
        ) : null,
      )}
      <Flash f={f} at={[30, 55, 80, 130]} />
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

const T4 = 240;
const S4Aksi: React.FC = () => {
  const f = useCurrentFrame();
  // ball passed in from the left, hero strikes a pose, kicks air, spins down
  const ballX =
    interpolate(f, [10, 60], [160, 600], {
      ...CL,
      easing: Easing.out(Easing.quad),
    }) + interpolate(f, [150, 230], [0, 26], CL);
  const charge = interpolate(f, [60, 80], [0, 1], CL);
  const fall = interpolate(f, [130, 150], [0, 1], {
    ...CL,
    easing: Easing.in(Easing.quad),
  });
  const z = interpolate(f, [60, 110, 130, 150], [1.15, 1.6, 1.6, 1.2], CL);
  const pose =
    f < 60
      ? POSES.stand
      : f < 125
        ? lerpPose(POSES.stand, POSE_PRO, charge)
        : lerpPose(
            POSE_PRO,
            POSES.cheer,
            interpolate(f, [125, 140], [0, 1], CL),
          );
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Defs />
        <Cam z={z} fx={540} fy={1250}>
          <FutsalSet />
          <Chibi
            kit={MATES[2].kit}
            pose={f < 60 ? POSES.point : POSES.stand}
            x={150}
            y={GROUND - 30}
            s={0.85}
            hair={MATES[2].hair}
          />
          <Chibi
            kit={MATES[0].kit}
            pose={f > 150 ? POSES.scared : POSES.stand}
            x={900}
            y={GROUND - 40}
            s={0.85}
            hair={MATES[0].hair}
            build={MATES[0].build}
            flip
          />
          <g transform={`rotate(${fall * -85} 540 ${GROUND})`}>
            <Chibi
              kit={HERO_STYLED}
              pose={pose}
              x={540}
              y={GROUND}
              s={1.05}
              hair="spiky"
              shadow={fall < 0.2}
              rot={Math.sin(f * 0.8) * 6 * (f > 125 && f < 135 ? 1 : 0)}
            />
            <Headband x={540} y={GROUND} s={1.05} on={1} />
          </g>
          {fall > 0.5 && (
            <ellipse
              cx={540 - 200}
              cy={GROUND + 6}
              rx={240}
              ry={22}
              fill="rgba(0,0,0,0.22)"
            />
          )}
          <g
            transform={`translate(${ballX} ${GROUND - 34}) rotate(${ballX * 1.5})`}
          >
            <BallP r={34} />
          </g>
          {f > 80 && f < 125 && (
            <g>
              {Array.from({ length: 14 }).map((_, i) => (
                <line
                  key={i}
                  x1={540}
                  y1={GROUND - 200}
                  x2={540 + Math.cos(i * 0.45 + f * 0.05) * 700}
                  y2={GROUND - 200 + Math.sin(i * 0.45 + f * 0.05) * 700}
                  stroke="rgba(255,240,170,0.35)"
                  strokeWidth={10}
                />
              ))}
            </g>
          )}
        </Cam>
      </svg>
      <BigText
        f={f}
        at={70}
        out={128}
        lines={[
          { t: "JURUS", size: 80 },
          { t: "PAMUNGKAS…", size: 96, color: C.yellow },
        ]}
        top={200}
      />
      {f >= 132 && f < 160 && (
        <div
          style={{
            position: "absolute",
            top: 820,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: "Archivo Black",
            fontSize: 120,
            color: "#fff",
            WebkitTextStroke: "16px #14244a",
            paintOrder: "stroke fill",
            scale: String(pop(f, 132, 8)),
          }}
        >
          WUSHHH
        </div>
      )}
      {f >= 160 && (
        <BigText
          f={f}
          at={160}
          lines={[
            { t: "SKILL:", size: 90 },
            { t: "1%", size: 200, color: "#ff5a5a" },
          ]}
          top={300}
        />
      )}
      <Callout f={f} at={175} text="Bola: masih di tempat" x={640} y={1460} />
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

const T5 = 180;
const S5Foto: React.FC = () => {
  const f = useCurrentFrame();
  const shot = 110;
  const frozen = f >= shot;
  const ff = frozen ? shot : f;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Defs />
        <Cam z={1.15} fx={540} fy={1200}>
          <FutsalSet />
          <Chibi
            kit={MATES[1].kit}
            pose={POSES.cheer}
            x={300}
            y={GROUND - 120}
            s={0.85}
            hair={MATES[1].hair}
            build={MATES[1].build}
          />
          <Chibi
            kit={MATES[0].kit}
            pose={POSES.cheer}
            x={540}
            y={GROUND - 150}
            s={0.85}
            hair={MATES[0].hair}
            build={MATES[0].build}
          />
          <Chibi
            kit={MATES[2].kit}
            pose={POSES.cheer}
            x={780}
            y={GROUND - 120}
            s={0.85}
            hair={MATES[2].hair}
          />
          <Chibi
            kit={HERO_STYLED}
            pose={ff > 30 ? KNEEL : POSES.stand}
            x={540 + interpolate(ff, [0, 30], [300, 0], CL)}
            y={GROUND + 40}
            s={1.1}
            hair="spiky"
          />
          <Headband
            x={540 + interpolate(ff, [0, 30], [300, 0], CL)}
            y={GROUND + 40}
            s={1.1}
            on={1}
          />
          {frozen && <Sparkle x={700} y={GROUND - 300} s={1.4} />}
        </Cam>
      </svg>
      {/* phone camera UI */}
      <AbsoluteFill
        style={{
          border: "26px solid #111",
          borderRadius: 60,
          boxSizing: "border-box",
          opacity: interpolate(f, [40, 50], [0, 1], CL),
        }}
      >
        <div
          style={{
            position: "absolute",
            bottom: 60,
            left: "50%",
            translate: "-50% 0",
            width: 130,
            height: 130,
            borderRadius: "50%",
            border: "10px solid #fff",
            background: frozen ? "#ff5a5a" : "rgba(255,255,255,0.3)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 50,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: "Montserrat",
            fontWeight: 800,
            fontSize: 34,
            color: "#fff",
          }}
        >
          FOTO · 0.5x · HDR
        </div>
      </AbsoluteFill>
      <Flash f={f} at={[shot]} />
      <BigText
        f={f}
        at={4}
        out={100}
        lines={[
          { t: "YANG PENTING", size: 72 },
          { t: "FOTONYA BAGUS", size: 92, color: C.yellow },
        ]}
        top={200}
      />
      {frozen && (
        <div
          style={{
            position: "absolute",
            top: 620,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              scale: String(1.6 - 0.6 * pop(f, shot + 6, 8)),
              rotate: "-10deg",
              border: "12px solid #ffcf2e",
              color: "#ffcf2e",
              fontFamily: "Archivo Black",
              fontSize: 110,
              padding: "10px 40px",
              borderRadius: 24,
              background: "rgba(20,36,74,0.7)",
            }}
          >
            GAYA 99%
          </div>
        </div>
      )}
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

const T6 = 150;
const S6Penutup: React.FC = () => {
  const f = useCurrentFrame();
  const jump = (i: number) => Math.abs(Math.sin(f * 0.22 + i)) * 50;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Defs />
        <Cam z={1.05} fx={540} fy={1180}>
          <FutsalSet />
          {[
            { k: MATES[1], x: 240 },
            { k: MATES[0], x: 430 },
            { k: MATES[2], x: 840 },
          ].map(({ k, x }, i) => (
            <Chibi
              key={x}
              kit={k.kit}
              pose={POSES.cheer}
              x={x}
              y={GROUND - jump(i)}
              s={0.85}
              hair={k.hair}
              build={k.build}
            />
          ))}
          <Chibi
            kit={HERO_STYLED}
            pose={POSES.cheer}
            x={640}
            y={GROUND + 30 - jump(5)}
            s={1}
            hair="spiky"
          />
          <Headband x={640} y={GROUND + 30 - jump(5)} s={1} on={1} />
        </Cam>
      </svg>
      <BigText
        f={f}
        at={6}
        top={170}
        lines={[
          { t: "1% SKILL", size: 84 },
          { t: "99% GAYA", size: 100, color: C.yellow },
          { t: "100% BAHAGIA", size: 112, color: "#7dffb0" },
        ]}
      />
      <div
        style={{
          position: "absolute",
          top: 720,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: "Montserrat",
          fontWeight: 800,
          fontSize: 40,
          color: "#fff",
          opacity: interpolate(f, [50, 62], [0, 1], CL),
        }}
      >
        Skill bisa dilatih, yang penting kumpul dan sehat.
      </div>
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

// ================================================================== full video
export const GAYA_SCENES = [
  { id: "G1-Judul", C: S1Title, dur: T1 },
  { id: "G2-Persiapan", C: S2Persiapan, dur: T2 },
  { id: "G3-Pemanasan", C: S3Pemanasan, dur: T3 },
  { id: "G4-Aksi", C: S4Aksi, dur: T4 },
  { id: "G5-Foto", C: S5Foto, dur: T5 },
  { id: "G6-Penutup", C: S6Penutup, dur: T6 },
];
export const GAYA_TOTAL = GAYA_SCENES.reduce((a, s) => a + s.dur, 0);

export const FunFootballGaya: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Series>
      {GAYA_SCENES.map(({ id, C: Comp, dur }) => (
        <Series.Sequence key={id} durationInFrames={dur} name={id}>
          <Comp />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);
