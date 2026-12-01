import React from "react";
import { AbsoluteFill, random, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";

loadFont({
  family: "Archivo Black",
  url: staticFile("fonts/ArchivoBlack.woff2"),
});
loadFont({
  family: "Patrick Hand",
  url: staticFile("fonts/PatrickHand.woff2"),
});

const W = 1080;
const H = 1920;
const BLUE = "#1f63e0";
const NAVY = "#14244a";
const YEL = "#ffd23f";

type P = [number, number];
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

type Kit = {
  shirt: string;
  shorts: string;
  socks: string;
  boots: string;
  skin: string;
  hair: string;
  num?: number;
  numColor?: string;
};
export const MF_KIT: Kit = {
  shirt: BLUE,
  shorts: "#ffffff",
  socks: BLUE,
  boots: "#111827",
  skin: "#d9a066",
  hair: "#1b1b1f",
  numColor: "#ffffff",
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
const mid = (a: P, b: P, t = 0.5): P => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
];

/** full-colour pictogram footballer wearing a complete kit */
export const PictoPlayer: React.FC<{
  pose: Pose;
  kit: Kit;
  x?: number;
  y?: number;
  s?: number;
}> = ({ pose: p, kit, x = 0, y = 0, s = 1 }) => {
  const ang =
    (Math.atan2(p.hip[1] - p.neck[1], p.hip[0] - p.neck[0]) * 180) / Math.PI -
    90;
  const torsoMid = mid(p.neck, p.hip, 0.45);
  const legs = (knee: P, foot: P) => {
    const hipSide = p.hip;
    const thighTop = mid(hipSide, knee, 0.42);
    const ankle = mid(knee, foot, 0.85);
    return (
      <>
        {seg(hipSide, knee, kit.skin, 40)}
        {seg(hipSide, thighTop, kit.shorts, 46)}
        {seg(mid(knee, foot, 0.25), ankle, kit.socks, 38)}
        {seg(ankle, foot, kit.boots, 40)}
      </>
    );
  };
  const arm = (elbow: P, hand: P) => (
    <>
      {seg(p.neck, elbow, kit.shirt, 40)}
      {seg(mid(p.neck, elbow, 0.55), elbow, kit.skin, 34)}
      {seg(elbow, hand, kit.skin, 34)}
    </>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {legs(p.lKnee, p.lFoot)}
      {legs(p.rKnee, p.rFoot)}
      {arm(p.lElbow, p.lHand)}
      {/* torso: thick jersey bar */}
      {seg(p.neck, p.hip, kit.shirt, 84)}
      {seg(mid(p.neck, p.hip, 0.85), p.hip, kit.shorts, 84)}
      {kit.num !== undefined && (
        <text
          x={torsoMid[0]}
          y={torsoMid[1] + 20}
          textAnchor="middle"
          fontFamily="Archivo Black"
          fontSize={54}
          fill={kit.numColor ?? "#fff"}
          transform={`rotate(${ang} ${torsoMid[0]} ${torsoMid[1]})`}
        >
          {kit.num}
        </text>
      )}
      {arm(p.rElbow, p.rHand)}
      {/* head + hair cap (faceless pictogram) */}
      <circle cx={p.head[0]} cy={p.head[1]} r={50} fill={kit.skin} />
      <path
        d={`M${p.head[0] - 50} ${p.head[1] - 6} A50 50 0 0 1 ${p.head[0] + 50} ${p.head[1] - 6} Z`}
        fill={kit.hair}
      />
    </g>
  );
};

// poses (feet at y = 0, origin between the feet)
export const POSE_SHOUT: Pose = {
  head: [12, -455],
  neck: [0, -380],
  hip: [-8, -200],
  lElbow: [-95, -430],
  lHand: [-120, -520],
  rElbow: [80, -340],
  rHand: [160, -380],
  lKnee: [-60, -100],
  lFoot: [-85, 0],
  rKnee: [40, -100],
  rFoot: [60, 0],
};
export const POSE_SCARED: Pose = {
  head: [0, -455],
  neck: [0, -380],
  hip: [0, -200],
  lElbow: [-95, -400],
  lHand: [-90, -500],
  rElbow: [95, -400],
  rHand: [90, -500],
  lKnee: [-35, -100],
  lFoot: [-60, 0],
  rKnee: [35, -100],
  rFoot: [60, 0],
};
export const POSE_SLIDE: Pose = {
  head: [-250, -170],
  neck: [-180, -140],
  hip: [-20, -70],
  lElbow: [-270, -60],
  lHand: [-320, -20],
  rElbow: [-150, -250],
  rHand: [-90, -330],
  lKnee: [100, -50],
  lFoot: [230, -40],
  rKnee: [70, -20],
  rFoot: [180, 0],
};
export const POSE_FLIP: Pose = {
  head: [60, -150],
  neck: [40, -220],
  hip: [-40, -380],
  lElbow: [140, -250],
  lHand: [200, -200],
  rElbow: [-40, -150],
  rHand: [-80, -90],
  lKnee: [-140, -430],
  lFoot: [-230, -470],
  rKnee: [-60, -480],
  rFoot: [-90, -580],
};
export const POSE_REF: Pose = {
  head: [0, -455],
  neck: [0, -380],
  hip: [0, -200],
  lElbow: [-90, -330],
  lHand: [-110, -250],
  rElbow: [70, -470],
  rHand: [90, -560],
  lKnee: [-30, -100],
  lFoot: [-50, 0],
  rKnee: [30, -100],
  rFoot: [50, 0],
};

export const PBall: React.FC<{ x: number; y: number; r?: number }> = ({
  x,
  y,
  r = 34,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#fff" stroke={NAVY} strokeWidth={6} />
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

/** shared stadium backdrop full of football ornaments */
export const PictoStadium: React.FC<{ score: string; minute: string }> = ({
  score,
  minute,
}) => (
  <>
    {/* sky */}
    <rect width={W} height={H} fill="#8fd3ff" />
    {/* floodlights */}
    {[90, 990].map((x) => (
      <g key={x}>
        <rect x={x - 8} y={560} width={16} height={340} fill={NAVY} />
        <rect x={x - 70} y={500} width={140} height={70} rx={10} fill={NAVY} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={x - 42 + i * 42} cy={535} r={16} fill={YEL} />
        ))}
      </g>
    ))}
    {/* stands with dotted crowd */}
    <path d="M0 900 L80 740 L1000 740 L1080 900 Z" fill="#2b4c8c" />
    {Array.from({ length: 220 }).map((_, i) => (
      <circle
        key={i}
        cx={60 + random(`cx${i}`) * 960}
        cy={770 + random(`cy${i}`) * 120}
        r={7}
        fill={["#ffd23f", "#ffffff", "#ff6b4a", "#8fd3ff", BLUE][i % 5]}
      />
    ))}
    {/* ad boards */}
    <rect x={0} y={900} width={W} height={56} fill={BLUE} />
    {[0, 1, 2].map((i) => (
      <text
        key={i}
        x={40 + i * 360}
        y={940}
        fontFamily="Archivo Black"
        fontSize={30}
        fill="#fff"
      >
        MF BANDUNG •
      </text>
    ))}
    {/* striped pitch */}
    {Array.from({ length: 8 }).map((_, i) => (
      <rect
        key={i}
        x={0}
        y={956 + i * 120}
        width={W}
        height={120}
        fill={i % 2 ? "#34a853" : "#2e9a4b"}
      />
    ))}
    <g stroke="#fff" strokeWidth={8} fill="none">
      <line x1={0} y1={1240} x2={W} y2={1240} />
      <ellipse cx={540} cy={1240} rx={260} ry={70} />
      <path d="M700 956 L700 1060 L1080 1060" />
    </g>
    <circle cx={540} cy={1240} r={10} fill="#fff" />
    {/* goal with net */}
    <g>
      <rect
        x={780}
        y={900}
        width={260}
        height={130}
        fill="rgba(255,255,255,0.25)"
      />
      {Array.from({ length: 9 }).map((_, i) => (
        <line
          key={i}
          x1={780 + i * 32}
          y1={900}
          x2={780 + i * 32}
          y2={1030}
          stroke="#fff"
          strokeWidth={3}
        />
      ))}
      {Array.from({ length: 5 }).map((_, i) => (
        <line
          key={`h${i}`}
          x1={780}
          y1={900 + i * 32}
          x2={1040}
          y2={900 + i * 32}
          stroke="#fff"
          strokeWidth={3}
        />
      ))}
      <rect
        x={774}
        y={890}
        width={272}
        height={140}
        fill="none"
        stroke="#fff"
        strokeWidth={12}
      />
    </g>
    {/* corner flags */}
    {[40, 1040].map((x) => (
      <g key={x}>
        <line x1={x} y1={1700} x2={x} y2={1590} stroke="#fff" strokeWidth={6} />
        <path
          d={`M${x} 1590 L${x + (x < 500 ? 50 : -50)} 1605 L${x} 1620 Z`}
          fill="#ff6b4a"
        />
      </g>
    ))}
    {/* scoreboard ornament on top */}
    <g>
      <rect x={260} y={70} width={560} height={110} rx={22} fill={NAVY} />
      <rect x={260} y={70} width={170} height={110} rx={22} fill={BLUE} />
      <rect x={650} y={70} width={170} height={110} rx={22} fill="#ff6b4a" />
      <text
        x={345}
        y={143}
        textAnchor="middle"
        fontFamily="Archivo Black"
        fontSize={44}
        fill="#fff"
      >
        MF
      </text>
      <text
        x={540}
        y={145}
        textAnchor="middle"
        fontFamily="Archivo Black"
        fontSize={56}
        fill="#fff"
      >
        {score}
      </text>
      <text
        x={735}
        y={143}
        textAnchor="middle"
        fontFamily="Archivo Black"
        fontSize={36}
        fill="#fff"
      >
        LWN
      </text>
      <rect x={480} y={170} width={120} height={40} rx={10} fill={YEL} />
      <text
        x={540}
        y={200}
        textAnchor="middle"
        fontFamily="Archivo Black"
        fontSize={26}
        fill={NAVY}
      >
        {minute}
      </text>
    </g>
    {/* bottom ornament: row of balls */}
    {Array.from({ length: 9 }).map((_, i) => (
      <PBall key={i} x={60 + i * 120} y={1870} r={22} />
    ))}
  </>
);

const TitleCard: React.FC<{ no: string; name: string; tag: string }> = ({
  no,
  name,
  tag,
}) => (
  <>
    <g transform="rotate(-3 540 340)">
      <rect
        x={110}
        y={250}
        width={860}
        height={190}
        rx={26}
        fill="#fff"
        stroke={NAVY}
        strokeWidth={10}
      />
      <circle
        cx={190}
        cy={345}
        r={58}
        fill="#ff6b4a"
        stroke={NAVY}
        strokeWidth={8}
      />
      <text
        x={190}
        y={372}
        textAnchor="middle"
        fontFamily="Archivo Black"
        fontSize={70}
        fill="#fff"
      >
        {no}
      </text>
      <text
        x={600}
        y={372}
        textAnchor="middle"
        fontFamily="Archivo Black"
        fontSize={name.length > 10 ? 62 : 84}
        fill={NAVY}
      >
        {name}
      </text>
    </g>
    <rect
      x={640}
      y={440}
      width={330}
      height={60}
      rx={14}
      fill={YEL}
      stroke={NAVY}
      strokeWidth={6}
    />
    <text
      x={805}
      y={482}
      textAnchor="middle"
      fontFamily="Archivo Black"
      fontSize={30}
      fill={NAVY}
    >
      {tag}
    </text>
  </>
);

const Caption: React.FC<{ a: string; b: string }> = ({ a, b }) => (
  <div
    style={{
      position: "absolute",
      top: 1595,
      left: 0,
      right: 0,
      textAlign: "center",
      fontFamily: "Archivo Black",
      fontSize: 62,
      lineHeight: 1.1,
      color: "#fff",
      WebkitTextStroke: "12px #14244a",
      paintOrder: "stroke fill",
    }}
  >
    {a} <span style={{ color: YEL }}>{b}</span>
  </div>
);

export const StylePictoFull1: React.FC = () => (
  <AbsoluteFill>
    <svg width={W} height={H}>
      <PictoStadium score="0 - 0" minute="12'" />
      <TitleCard no="1" name="SI NGEGAS" tag="⚠ HINDARI" />
      {/* shout marks + speech */}
      <path
        d="M150 960 l-40 -50 M200 940 l0 -60 M250 960 l40 -50"
        stroke="#ff6b4a"
        strokeWidth={16}
        strokeLinecap="round"
      />
      <g>
        <rect
          x={110}
          y={640}
          width={420}
          height={140}
          rx={70}
          fill="#fff"
          stroke={NAVY}
          strokeWidth={8}
        />
        <path
          d="M270 776 L300 850 L330 776"
          fill="#fff"
          stroke={NAVY}
          strokeWidth={8}
          strokeLinejoin="round"
        />
        <rect x={262} y={768} width={76} height={14} fill="#fff" />
        <text
          x={320}
          y={735}
          textAnchor="middle"
          fontFamily="Archivo Black"
          fontSize={62}
          fill="#ff6b4a"
        >
          OPER!!
        </text>
      </g>
      <ellipse cx={330} cy={1530} rx={150} ry={22} fill="rgba(0,0,0,0.18)" />
      <ellipse cx={780} cy={1530} rx={130} ry={20} fill="rgba(0,0,0,0.18)" />
      <PictoPlayer
        pose={POSE_SHOUT}
        kit={{ ...MF_KIT, num: 10 }}
        x={330}
        y={1525}
        s={1.05}
      />
      <PictoPlayer
        pose={POSE_SCARED}
        kit={{ ...MF_KIT, num: 7, skin: "#b97a45" }}
        x={780}
        y={1525}
        s={0.95}
      />
      <path
        d="M860 1010 l20 -40 M890 1040 l40 -20"
        stroke={YEL}
        strokeWidth={12}
        strokeLinecap="round"
      />
      <PBall x={560} y={1495} />
    </svg>
    <Caption a="TEMAN JADI" b="TAKUT PEGANG BOLA" />
  </AbsoluteFill>
);

export const StylePictoFull2: React.FC = () => (
  <AbsoluteFill>
    <svg width={W} height={H}>
      <PictoStadium score="0 - 1" minute="38'" />
      <TitleCard no="2" name="SI TEKEL BRUTAL" tag="⚠ HINDARI" />
      {/* motion streaks behind the slide */}
      {[0, 1, 2].map((i) => (
        <line
          key={i}
          x1={60}
          y1={1400 + i * 40}
          x2={260}
          y2={1400 + i * 40}
          stroke="#fff"
          strokeWidth={10}
          strokeLinecap="round"
          opacity={0.7}
        />
      ))}
      <ellipse cx={420} cy={1530} rx={260} ry={22} fill="rgba(0,0,0,0.18)" />
      <PictoPlayer
        pose={POSE_SLIDE}
        kit={{ ...MF_KIT, num: 5 }}
        x={420}
        y={1525}
        s={1.0}
      />
      {/* opponent flipping in the air */}
      <PictoPlayer
        pose={POSE_FLIP}
        kit={{
          shirt: "#ff6b4a",
          shorts: NAVY,
          socks: "#ff6b4a",
          boots: "#111827",
          skin: "#e0ac69",
          hair: "#1b1b1f",
          num: 9,
        }}
        x={700}
        y={1360}
        s={0.9}
      />
      <text
        x={620}
        y={760}
        fontFamily="Archivo Black"
        fontSize={90}
        fill="#ff6b4a"
        stroke={NAVY}
        strokeWidth={6}
        transform="rotate(-8 620 760)"
      >
        AAAK!
      </text>
      {/* referee with yellow card */}
      <PictoPlayer
        pose={POSE_REF}
        kit={{
          shirt: "#111827",
          shorts: "#111827",
          socks: "#111827",
          boots: "#111827",
          skin: "#c68642",
          hair: "#1b1b1f",
        }}
        x={930}
        y={1525}
        s={0.78}
      />
      <rect
        x={980}
        y={1035}
        width={46}
        height={66}
        rx={6}
        fill={YEL}
        stroke={NAVY}
        strokeWidth={5}
        transform="rotate(10 1003 1068)"
      />
      <PBall x={880} y={1480} />
    </svg>
    <Caption a="KAYAK LAGI" b="REBUTAN PIALA" />
  </AbsoluteFill>
);
