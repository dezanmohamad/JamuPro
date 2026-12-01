import React from "react";
import { AbsoluteFill, random, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";

loadFont({
  family: "Permanent Marker",
  url: staticFile("fonts/PermanentMarker.woff2"),
});
loadFont({ family: "Bangers", url: staticFile("fonts/Bangers.woff2") });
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

// ------------------------------------------------------------------ figure
type FigProps = {
  x: number;
  y: number;
  s?: number;
  jersey?: string;
  shorts?: string;
  skin?: string;
  hair?: string;
  num?: number;
  pose?: "stand" | "shout" | "scared";
  line?: string;
  lw?: number;
  filter?: string;
  numColor?: string;
  flip?: boolean;
};

/** a simple side-ish front-facing footballer, feet at (x, y) */
const Fig: React.FC<FigProps> = ({
  x,
  y,
  s = 1,
  jersey = BLUE,
  shorts = "#fff",
  skin = "#d49a5d",
  hair = "#1d1510",
  num,
  pose = "stand",
  line = "#1a1a1a",
  lw = 5,
  filter,
  numColor = "#fff",
  flip = false,
}) => {
  const shout = pose === "shout";
  const scared = pose === "scared";
  const st = {
    stroke: line,
    strokeWidth: lw,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
  };
  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}
      filter={filter}
    >
      {/* legs */}
      <rect x={-30} y={-80} width={22} height={70} rx={8} fill={skin} {...st} />
      <rect x={8} y={-80} width={22} height={70} rx={8} fill={skin} {...st} />
      <rect
        x={-32}
        y={-34}
        width={26}
        height={26}
        rx={6}
        fill={jersey}
        {...st}
      />
      <rect x={6} y={-34} width={26} height={26} rx={6} fill={jersey} {...st} />
      <ellipse cx={-22} cy={-6} rx={20} ry={9} fill="#222" {...st} />
      <ellipse cx={22} cy={-6} rx={20} ry={9} fill="#222" {...st} />
      {/* shorts */}
      <rect
        x={-38}
        y={-108}
        width={76}
        height={36}
        rx={8}
        fill={shorts}
        {...st}
      />
      {/* arms */}
      {shout ? (
        <>
          <path
            d="M-38 -175 L-90 -230"
            {...st}
            strokeWidth={22}
            stroke={line}
          />
          <path
            d="M-38 -175 L-90 -230"
            stroke={skin}
            strokeWidth={22 - lw * 2}
            strokeLinecap="round"
          />
          <path d="M38 -175 L95 -150" {...st} strokeWidth={22} stroke={line} />
          <path
            d="M38 -175 L95 -150"
            stroke={skin}
            strokeWidth={22 - lw * 2}
            strokeLinecap="round"
          />
        </>
      ) : scared ? (
        <>
          <path
            d="M-38 -175 L-30 -228"
            {...st}
            strokeWidth={22}
            stroke={line}
          />
          <path
            d="M-38 -175 L-30 -228"
            stroke={skin}
            strokeWidth={22 - lw * 2}
            strokeLinecap="round"
          />
          <path d="M38 -175 L30 -228" {...st} strokeWidth={22} stroke={line} />
          <path
            d="M38 -175 L30 -228"
            stroke={skin}
            strokeWidth={22 - lw * 2}
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <path
            d="M-40 -175 L-52 -110"
            {...st}
            strokeWidth={22}
            stroke={line}
          />
          <path
            d="M-40 -175 L-52 -110"
            stroke={skin}
            strokeWidth={22 - lw * 2}
            strokeLinecap="round"
          />
          <path d="M40 -175 L52 -110" {...st} strokeWidth={22} stroke={line} />
          <path
            d="M40 -175 L52 -110"
            stroke={skin}
            strokeWidth={22 - lw * 2}
            strokeLinecap="round"
          />
        </>
      )}
      {/* torso */}
      <path
        d="M-44 -185 Q0 -195 44 -185 L40 -104 L-40 -104 Z"
        fill={jersey}
        {...st}
      />
      {num !== undefined && (
        <text
          x={0}
          y={-130}
          textAnchor="middle"
          fontFamily="Archivo Black"
          fontSize={40}
          fill={numColor}
          transform={flip ? "scale(-1 1)" : undefined}
        >
          {num}
        </text>
      )}
      {/* head */}
      <circle cx={0} cy={-228} r={42} fill={skin} {...st} />
      <path
        d="M-42 -236 Q-40 -276 0 -276 Q40 -276 42 -236 Q20 -252 -42 -236 Z"
        fill={hair}
        {...st}
      />
      {/* face */}
      {shout ? (
        <>
          <path
            d="M-22 -240 L-8 -232"
            stroke="#1a1a1a"
            strokeWidth={5}
            strokeLinecap="round"
          />
          <path
            d="M22 -240 L8 -232"
            stroke="#1a1a1a"
            strokeWidth={5}
            strokeLinecap="round"
          />
          <ellipse cx={0} cy={-206} rx={15} ry={13} fill="#6a1f1f" />
        </>
      ) : scared ? (
        <>
          <circle
            cx={-14}
            cy={-232}
            r={7}
            fill="#fff"
            stroke="#1a1a1a"
            strokeWidth={3}
          />
          <circle
            cx={14}
            cy={-232}
            r={7}
            fill="#fff"
            stroke="#1a1a1a"
            strokeWidth={3}
          />
          <path
            d="M-12 -206 Q-6 -212 0 -206 Q6 -200 12 -206"
            stroke="#1a1a1a"
            strokeWidth={4}
            fill="none"
          />
          <path
            d="M40 -262 Q48 -246 40 -240 Q32 -246 40 -262 Z"
            fill="#8fd3ff"
            stroke="#1a1a1a"
            strokeWidth={2}
          />
        </>
      ) : (
        <>
          <circle cx={-14} cy={-232} r={5} fill="#1a1a1a" />
          <circle cx={14} cy={-232} r={5} fill="#1a1a1a" />
          <path
            d="M-12 -210 Q0 -200 12 -210"
            stroke="#1a1a1a"
            strokeWidth={4}
            fill="none"
            strokeLinecap="round"
          />
        </>
      )}
    </g>
  );
};

const Ball: React.FC<{
  x: number;
  y: number;
  r?: number;
  line?: string;
  filter?: string;
}> = ({ x, y, r = 26, line = "#1a1a1a", filter }) => (
  <g transform={`translate(${x} ${y})`} filter={filter}>
    <circle r={r} fill="#fff" stroke={line} strokeWidth={4} />
    <polygon
      points={`0,${-r * 0.4} ${r * 0.38},${-r * 0.12} ${r * 0.24},${r * 0.32} ${-r * 0.24},${r * 0.32} ${-r * 0.38},${-r * 0.12}`}
      fill={line}
    />
  </g>
);

const Label: React.FC<{
  text: string;
  sub: string;
  color: string;
  bg: string;
  font: string;
}> = ({ text, sub, color, bg, font }) => (
  <div
    style={{
      position: "absolute",
      bottom: 110,
      left: 0,
      right: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 10,
    }}
  >
    <div
      style={{
        background: bg,
        color,
        fontFamily: font,
        fontSize: 64,
        padding: "10px 36px",
        borderRadius: 16,
        letterSpacing: 1,
      }}
    >
      {text}
    </div>
    <div
      style={{
        background: "rgba(0,0,0,0.55)",
        color: "#fff",
        fontFamily: "Patrick Hand",
        fontSize: 40,
        padding: "6px 24px",
        borderRadius: 12,
      }}
    >
      {sub}
    </div>
  </div>
);

// ================================================================== A. CHALKBOARD
export const StyleChalk: React.FC = () => {
  const chalk = "#f4f1e6";
  return (
    <AbsoluteFill style={{ background: "#7a4b28" }}>
      <svg width={W} height={H}>
        <defs>
          <filter id="chalk" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="1.4"
              numOctaves="2"
              seed="3"
              result="n"
            />
            <feColorMatrix
              in="n"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.6"
              result="mask"
            />
            <feComposite
              in="SourceGraphic"
              in2="mask"
              operator="in"
              result="grain"
            />
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.04"
              numOctaves="2"
              seed="8"
              result="w"
            />
            <feDisplacementMap in="grain" in2="w" scale="6" />
          </filter>
          <radialGradient id="board" cx="50%" cy="45%" r="70%">
            <stop offset="0%" stopColor="#2f5a40" />
            <stop offset="100%" stopColor="#1c3527" />
          </radialGradient>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="5"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto"
          >
            <path d="M0 0 L10 5 L0 10 Z" fill="#ffd84a" />
          </marker>
        </defs>
        <rect
          x={34}
          y={34}
          width={W - 68}
          height={H - 68}
          rx={10}
          fill="url(#board)"
        />
        {/* eraser smudges */}
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse
            key={i}
            cx={150 + random(`e${i}`) * 800}
            cy={300 + random(`f${i}`) * 1300}
            rx={180}
            ry={60}
            fill="rgba(255,255,255,0.05)"
            transform={`rotate(${-20 + i * 9} ${500} ${900})`}
          />
        ))}
        <g filter="url(#chalk)">
          {/* pitch lines */}
          <g stroke={chalk} strokeWidth={7} fill="none" opacity={0.9}>
            <rect x={110} y={560} width={860} height={1000} rx={6} />
            <line x1={110} y1={1060} x2={970} y2={1060} />
            <circle cx={540} cy={1060} r={120} />
            <rect x={330} y={560} width={420} height={170} />
            <rect x={430} y={500} width={220} height={60} />
          </g>
          {/* X opponents */}
          {[
            [300, 820],
            [780, 800],
            [560, 900],
          ].map(([x, y], i) => (
            <g key={i} stroke="#ff8c8c" strokeWidth={10} strokeLinecap="round">
              <line x1={x - 26} y1={y - 26} x2={x + 26} y2={y + 26} />
              <line x1={x + 26} y1={y - 26} x2={x - 26} y2={y + 26} />
            </g>
          ))}
          {/* dashed run arrow */}
          <path
            d="M320 1330 Q 560 1150 520 760"
            stroke="#ffd84a"
            strokeWidth={9}
            fill="none"
            strokeDasharray="26 18"
            markerEnd="url(#arrow)"
          />
          <Fig
            x={300}
            y={1440}
            s={0.95}
            jersey="#5aa0ff"
            shorts={chalk}
            skin="#e8c9a0"
            line={chalk}
            lw={6}
            num={10}
            numColor="#1c3527"
            pose="shout"
          />
          <Fig
            x={770}
            y={1430}
            s={0.85}
            jersey="#5aa0ff"
            shorts={chalk}
            skin="#e8c9a0"
            line={chalk}
            lw={6}
            num={7}
            numColor="#1c3527"
            pose="scared"
            flip
          />
          <Ball x={850} y={1415} line={chalk} />
          {/* speech bubble */}
          <path
            d="M150 1060 Q140 960 300 950 Q470 945 480 1030 Q485 1110 340 1110 L300 1160 L300 1110 Q160 1115 150 1060 Z"
            stroke={chalk}
            strokeWidth={6}
            fill="none"
          />
          <text
            x={315}
            y={1052}
            textAnchor="middle"
            fontFamily="Permanent Marker"
            fontSize={62}
            fill={chalk}
          >
            OPER!!
          </text>
          {/* titles */}
          <text
            x={540}
            y={250}
            textAnchor="middle"
            fontFamily="Permanent Marker"
            fontSize={70}
            fill="#ffd84a"
          >
            TIPE 1:
          </text>
          <text
            x={540}
            y={370}
            textAnchor="middle"
            fontFamily="Permanent Marker"
            fontSize={130}
            fill={chalk}
          >
            SI NGEGAS
          </text>
          <path
            d="M260 410 Q540 440 820 405"
            stroke="#ff8c8c"
            strokeWidth={9}
            fill="none"
          />
          <text
            x={540}
            y={1650}
            textAnchor="middle"
            fontFamily="Permanent Marker"
            fontSize={58}
            fill={chalk}
          >
            teman jadi takut pegang bola
          </text>
        </g>
        {/* chalk tray */}
        <rect x={34} y={H - 70} width={W - 68} height={36} fill="#5e3a1f" />
        <rect x={180} y={H - 84} width={90} height={18} rx={8} fill="#f4f1e6" />
        <rect x={300} y={H - 82} width={70} height={16} rx={8} fill="#ffd84a" />
      </svg>
      <Label
        text="A. PAPAN TAKTIK KAPUR"
        sub="seperti coretan pelatih di papan strategi"
        color="#1c3527"
        bg="#ffd84a"
        font="Permanent Marker"
      />
    </AbsoluteFill>
  );
};

// ================================================================== B. PAPERCUT
export const StylePaper: React.FC = () => (
  <AbsoluteFill style={{ background: "#bfe3f2" }}>
    <svg width={W} height={H}>
      <defs>
        <filter id="ps" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="10"
            stdDeviation="8"
            floodColor="#000"
            floodOpacity="0.28"
          />
        </filter>
        <filter id="torn" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.05"
            numOctaves="3"
            seed="2"
            result="t"
          />
          <feDisplacementMap in="SourceGraphic" in2="t" scale="18" result="d" />
          <feDropShadow
            dx="0"
            dy="10"
            stdDeviation="8"
            floodColor="#000"
            floodOpacity="0.3"
          />
        </filter>
        <filter id="grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            seed="5"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.5  0 0 0 0 0.45  0 0 0 0 0.4  0 0 0 0.18 0"
          />
        </filter>
      </defs>
      {/* sun + clouds */}
      <circle cx={820} cy={520} r={120} fill="#ffcf4a" filter="url(#ps)" />
      {[
        [220, 470, 1],
        [600, 360, 0.8],
      ].map(([x, y, s], i) => (
        <g
          key={i}
          transform={`translate(${x} ${y}) scale(${s})`}
          filter="url(#ps)"
        >
          <ellipse cx={0} cy={0} rx={120} ry={46} fill="#fff" />
          <ellipse cx={-50} cy={-30} rx={60} ry={50} fill="#fff" />
          <ellipse cx={40} cy={-40} rx={70} ry={58} fill="#fff" />
        </g>
      ))}
      {/* hills */}
      <path
        d="M-40 980 Q200 760 460 900 Q700 720 1120 930 L1120 1300 L-40 1300 Z"
        fill="#8cc5a0"
        filter="url(#torn)"
      />
      {/* mosque + houses */}
      <g filter="url(#ps)">
        <rect x={140} y={900} width={240} height={150} fill="#fff4dc" />
        <path d="M180 900 Q260 780 340 900 Z" fill="#2fa38a" />
        <rect x={400} y={800} width={34} height={250} fill="#fff4dc" />
        <path d="M396 800 L417 755 L438 800 Z" fill="#2fa38a" />
        <rect x={600} y={940} width={170} height={110} fill="#ffd6c9" />
        <path d="M585 945 L685 870 L785 945 Z" fill="#d1604a" />
        <rect x={800} y={950} width={150} height={100} fill="#d9ecff" />
        <path d="M790 955 L875 890 L960 955 Z" fill="#d1604a" />
      </g>
      <path
        d="M-40 1060 Q300 1000 600 1050 Q850 1090 1120 1030 L1120 1960 L-40 1960 Z"
        fill="#5fae5a"
        filter="url(#torn)"
      />
      <path
        d="M-40 1160 Q540 1110 1120 1170"
        stroke="#fff"
        strokeWidth={6}
        strokeDasharray="22 16"
        fill="none"
      />
      {/* goal (cut paper) */}
      <g filter="url(#ps)">
        <rect
          x={700}
          y={1120}
          width={300}
          height={160}
          fill="none"
          stroke="#fff"
          strokeWidth={14}
        />
      </g>
      {/* paper puppets */}
      <Fig
        x={330}
        y={1560}
        s={1.25}
        jersey={BLUE}
        shorts="#fff"
        line="#21324d"
        lw={4}
        num={10}
        pose="shout"
        filter="url(#ps)"
      />
      <Fig
        x={760}
        y={1540}
        s={1.1}
        jersey={BLUE}
        shorts="#fff"
        skin="#c68642"
        line="#21324d"
        lw={4}
        num={7}
        pose="scared"
        flip
        filter="url(#ps)"
      />
      {/* brads at joints */}
      {[
        [330 - 48, 1560 - 218],
        [330 + 48, 1560 - 218],
        [760 - 42, 1540 - 194],
        [760 + 42, 1540 - 194],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={9}
          fill="#e0b13a"
          stroke="#8a6a1a"
          strokeWidth={2}
        />
      ))}
      <Ball x={560} y={1520} line="#21324d" filter="url(#ps)" />
      {/* speech bubble */}
      <g filter="url(#ps)">
        <path
          d="M120 1060 Q120 960 300 960 Q480 960 480 1050 Q480 1130 330 1130 L290 1190 L295 1130 Q120 1130 120 1060 Z"
          fill="#fff"
        />
        <text
          x={300}
          y={1072}
          textAnchor="middle"
          fontFamily="Lilita One"
          fontSize={70}
          fill="#d1304a"
        >
          OPER!!
        </text>
      </g>
      {/* masking tape title */}
      <g transform="rotate(-4 540 300)">
        <rect
          x={150}
          y={180}
          width={780}
          height={250}
          fill="rgba(240,225,180,0.92)"
        />
        <path
          d="M150 180 l-16 20 l16 20 l-16 20 l16 20 l-16 20 l16 20 l-16 20 l16 20 l-16 20 l16 20 l-16 20 l16 10"
          fill="rgba(240,225,180,0.92)"
        />
        <text
          x={540}
          y={260}
          textAnchor="middle"
          fontFamily="Lilita One"
          fontSize={64}
          fill="#d1604a"
        >
          TIPE 1
        </text>
        <text
          x={540}
          y={380}
          textAnchor="middle"
          fontFamily="Lilita One"
          fontSize={128}
          fill="#21324d"
        >
          SI NGEGAS
        </text>
      </g>
      <rect width={W} height={H} filter="url(#grain)" />
    </svg>
    <Label
      text="B. KOLASE KERTAS"
      sub="potongan kertas berlapis, ada bayangan & sobekan"
      color="#fff"
      bg="#21324d"
      font="Lilita One"
    />
  </AbsoluteFill>
);

// ================================================================== C. RISOGRAPH
export const StyleRiso: React.FC = () => {
  const pink = "#ff4f9a";
  const yellow = "#ffd23f";
  return (
    <AbsoluteFill style={{ background: "#f3eee2" }}>
      <svg width={W} height={H}>
        <defs>
          <pattern
            id="dotsB"
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(20)"
          >
            <circle cx="7" cy="7" r="4.2" fill={BLUE} />
          </pattern>
          <pattern
            id="dotsP"
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <circle cx="6" cy="6" r="3.4" fill={pink} />
          </pattern>
          <pattern
            id="dotsY"
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(70)"
          >
            <circle cx="8" cy="8" r="6" fill={yellow} />
          </pattern>
          <filter id="rgrain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="1.1"
              numOctaves="2"
              seed="9"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.2  0 0 0 0 0.2  0 0 0 0 0.25  0 0 0 0.22 0"
            />
          </filter>
        </defs>
        <g style={{ mixBlendMode: "multiply" }}>
          <circle cx={760} cy={720} r={260} fill="url(#dotsY)" />
          <circle cx={760} cy={720} r={170} fill={yellow} />
          {/* stadium stands in pink halftone */}
          <path d="M0 980 L180 760 L900 760 L1080 980 Z" fill="url(#dotsP)" />
          <rect
            x={0}
            y={980}
            width={W}
            height={940}
            fill="url(#dotsB)"
            opacity={0.55}
          />
          <g stroke={BLUE} strokeWidth={8} fill="none">
            <line x1={0} y1={1240} x2={W} y2={1240} />
            <circle cx={540} cy={1240} r={150} />
          </g>
          {/* misregistered pink copy of the players */}
          <g transform="translate(10 -8)" opacity={0.9}>
            <Fig
              x={320}
              y={1580}
              s={1.25}
              jersey={pink}
              shorts={pink}
              skin={pink}
              hair={pink}
              line={pink}
              lw={4}
              pose="shout"
            />
            <Fig
              x={770}
              y={1560}
              s={1.1}
              jersey={pink}
              shorts={pink}
              skin={pink}
              hair={pink}
              line={pink}
              lw={4}
              pose="scared"
              flip
            />
          </g>
          <Fig
            x={320}
            y={1580}
            s={1.25}
            jersey={BLUE}
            shorts="#f3eee2"
            skin="#f3eee2"
            hair={BLUE}
            line={BLUE}
            lw={4}
            num={10}
            numColor="#f3eee2"
            pose="shout"
          />
          <Fig
            x={770}
            y={1560}
            s={1.1}
            jersey={BLUE}
            shorts="#f3eee2"
            skin="#f3eee2"
            hair={BLUE}
            line={BLUE}
            lw={4}
            num={7}
            numColor="#f3eee2"
            pose="scared"
            flip
          />
          <Ball x={560} y={1555} line={BLUE} />
          {/* title */}
          <text
            x={78}
            y={330}
            fontFamily="Archivo Black"
            fontSize={170}
            fill={pink}
          >
            SI
          </text>
          <text
            x={70}
            y={322}
            fontFamily="Archivo Black"
            fontSize={170}
            fill={BLUE}
          >
            SI
          </text>
          <text
            x={78}
            y={500}
            fontFamily="Archivo Black"
            fontSize={170}
            fill={pink}
          >
            NGEGAS
          </text>
          <text
            x={70}
            y={492}
            fontFamily="Archivo Black"
            fontSize={170}
            fill={BLUE}
          >
            NGEGAS
          </text>
          <rect x={70} y={150} width={230} height={56} fill={pink} />
          <text
            x={86}
            y={192}
            fontFamily="Archivo Black"
            fontSize={38}
            fill="#f3eee2"
          >
            TIPE NO.1
          </text>
          {/* shout lines */}
          <g stroke={pink} strokeWidth={12} strokeLinecap="round">
            <line x1={190} y1={1170} x2={140} y2={1110} />
            <line x1={240} y1={1150} x2={240} y2={1080} />
            <line x1={290} y1={1170} x2={340} y2={1110} />
          </g>
          <text
            x={120}
            y={1060}
            fontFamily="Archivo Black"
            fontSize={84}
            fill={BLUE}
          >
            OPER!!
          </text>
        </g>
        <rect width={W} height={H} filter="url(#rgrain)" />
      </svg>
      <Label
        text="C. SABLON RISOGRAPH"
        sub="2–3 warna tinta, titik halftone, cetakan sedikit meleset"
        color="#f3eee2"
        bg={BLUE}
        font="Archivo Black"
      />
    </AbsoluteFill>
  );
};

// ================================================================== D. RETRO COMIC
export const StyleComic: React.FC = () => {
  const panel = (
    y: number,
    h: number,
    bg: string,
    children: React.ReactNode,
    id: string,
  ) => (
    <g>
      <clipPath id={id}>
        <rect x={60} y={y} width={960} height={h} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={60} y={y} width={960} height={h} fill={bg} />
        {children}
      </g>
      <rect
        x={60}
        y={y}
        width={960}
        height={h}
        fill="none"
        stroke="#111"
        strokeWidth={10}
      />
    </g>
  );
  return (
    <AbsoluteFill style={{ background: "#fff8e6" }}>
      <svg width={W} height={H}>
        <defs>
          <pattern
            id="benday"
            width="18"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="9" cy="9" r="4" fill="rgba(220,40,60,0.35)" />
          </pattern>
          <pattern
            id="bendayB"
            width="18"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="9" cy="9" r="4" fill="rgba(31,99,224,0.3)" />
          </pattern>
        </defs>
        {/* panel 1: caption */}
        {panel(
          60,
          300,
          "#ffd23f",
          <>
            <rect x={60} y={60} width={960} height={300} fill="url(#benday)" />
            <rect
              x={110}
              y={100}
              width={420}
              height={70}
              fill="#fff"
              stroke="#111"
              strokeWidth={6}
            />
            <text
              x={130}
              y={152}
              fontFamily="Bangers"
              fontSize={54}
              fill="#111"
              letterSpacing={2}
            >
              TIPE PEMAIN #1…
            </text>
            <text
              x={540}
              y={300}
              textAnchor="middle"
              fontFamily="Bangers"
              fontSize={150}
              fill="#e8402f"
              stroke="#111"
              strokeWidth={6}
              letterSpacing={4}
            >
              SI NGEGAS!
            </text>
          </>,
          "p1",
        )}
        {/* panel 2: the shout */}
        {panel(
          390,
          720,
          "#fff",
          <>
            {Array.from({ length: 28 }).map((_, i) => {
              const a = (i / 28) * Math.PI * 2;
              return (
                <polygon
                  key={i}
                  points={`540,780 ${540 + Math.cos(a) * 900},${780 + Math.sin(a) * 900} ${540 + Math.cos(a + 0.1) * 900},${780 + Math.sin(a + 0.1) * 900}`}
                  fill={i % 2 ? "#ffd23f" : "#fff"}
                />
              );
            })}
            <Fig
              x={540}
              y={1180}
              s={1.8}
              jersey={BLUE}
              line="#111"
              lw={6}
              num={10}
              pose="shout"
            />
            <path
              d="M600 470 Q600 400 790 400 Q980 400 980 480 Q980 560 820 560 L760 640 L770 560 Q600 560 600 470 Z"
              fill="#fff"
              stroke="#111"
              strokeWidth={8}
            />
            <text
              x={790}
              y={505}
              textAnchor="middle"
              fontFamily="Bangers"
              fontSize={88}
              fill="#111"
              letterSpacing={2}
            >
              WOI! OPER!!
            </text>
          </>,
          "p2",
        )}
        {/* panel 3: reaction */}
        {panel(
          1140,
          560,
          "#cfe0ff",
          <>
            <rect
              x={60}
              y={1140}
              width={960}
              height={560}
              fill="url(#bendayB)"
            />
            <Fig
              x={400}
              y={1640}
              s={1.3}
              jersey={BLUE}
              skin="#c68642"
              line="#111"
              lw={6}
              num={7}
              pose="scared"
            />
            <Ball x={640} y={1610} r={34} line="#111" />
            <g transform="rotate(-10 780 1330)">
              <text
                x={780}
                y={1360}
                textAnchor="middle"
                fontFamily="Bangers"
                fontSize={150}
                fill="#ffd23f"
                stroke="#111"
                strokeWidth={8}
                letterSpacing={4}
              >
                GLEK!
              </text>
            </g>
          </>,
          "p3",
        )}
      </svg>
      <Label
        text="D. KOMIK RETRO"
        sub="panel komik, titik Ben-Day, efek suara besar"
        color="#111"
        bg="#ffd23f"
        font="Bangers"
      />
    </AbsoluteFill>
  );
};
