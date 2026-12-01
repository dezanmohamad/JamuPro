import React from "react";
import { AbsoluteFill, random, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";

loadFont({ family: "Monoton", url: staticFile("fonts/Monoton.woff2") });
loadFont({ family: "Yellowtail", url: staticFile("fonts/Yellowtail.woff2") });
loadFont({ family: "Rye", url: staticFile("fonts/Rye.woff2") });
loadFont({
  family: "Fredoka",
  url: staticFile("fonts/Fredoka.woff2"),
  weight: "700",
});
loadFont({
  family: "Patrick Hand",
  url: staticFile("fonts/PatrickHand.woff2"),
});

const W = 1080;
const H = 1920;
const BLUE = "#1f63e0";

const Label: React.FC<{
  text: string;
  sub: string;
  color: string;
  bg: string;
  font: string;
  size?: number;
}> = ({ text, sub, color, bg, font, size = 58 }) => (
  <div
    style={{
      position: "absolute",
      bottom: 90,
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
        fontSize: size,
        padding: "12px 34px",
        borderRadius: 16,
      }}
    >
      {text}
    </div>
    <div
      style={{
        background: "rgba(0,0,0,0.6)",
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

// ================================================================== I. NEON SIGN
const NeonGuy: React.FC<{
  x: number;
  y: number;
  s?: number;
  c: string;
  num: number;
  shout?: boolean;
}> = ({ x, y, s = 1, c, num, shout }) => {
  const st = {
    stroke: c,
    strokeWidth: 9,
    fill: "none",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#neon)">
      <circle cx={0} cy={-330} r={55} {...st} />
      {shout ? (
        <>
          <path d="M-26 -350 l18 8 M26 -350 l-18 8" {...st} strokeWidth={7} />
          <ellipse cx={0} cy={-306} rx={16} ry={13} {...st} strokeWidth={7} />
        </>
      ) : (
        <>
          <circle cx={-20} cy={-340} r={6} fill={c} />
          <circle cx={20} cy={-340} r={6} fill={c} />
          <path d="M-16 -304 q16 -12 32 0" {...st} strokeWidth={7} />
        </>
      )}
      <path
        d="M-36 -382 L36 -382 L32 -404 L-32 -404 Z"
        {...st}
        strokeWidth={7}
      />
      <path d="M-60 -262 L60 -262 L52 -130 L-52 -130 Z" {...st} />
      <text
        x={0}
        y={-168}
        textAnchor="middle"
        fontFamily="Monoton"
        fontSize={70}
        fill="none"
        stroke={c}
        strokeWidth={3}
      >
        {num}
      </text>
      <path d="M-30 -130 L-50 -10 L-85 -6 M30 -130 L50 -10 L85 -6" {...st} />
      {shout ? (
        <path d="M-60 -255 L-130 -350 M60 -255 L130 -220" {...st} />
      ) : (
        <path d="M-60 -255 L-70 -350 M60 -255 L70 -350" {...st} />
      )}
    </g>
  );
};

export const StyleNeon: React.FC = () => {
  const cyan = "#3ef2ff";
  const pink = "#ff3ea5";
  const yellow = "#ffe94a";
  return (
    <AbsoluteFill style={{ background: "#0d0716" }}>
      <svg width={W} height={H}>
        <defs>
          <filter id="neon" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="14" result="b1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b2" />
            <feMerge>
              <feMergeNode in="b1" />
              <feMergeNode in="b1" />
              <feMergeNode in="b2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <pattern
            id="brick"
            width="120"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <rect width="120" height="60" fill="#1a0f26" />
            <path
              d="M0 0 H120 M0 30 H120 M60 0 V30 M0 30 V60 M120 30 V60"
              stroke="#26173a"
              strokeWidth="4"
            />
          </pattern>
          <radialGradient id="wash" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="rgba(255,62,165,0.18)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#brick)" />
        <rect width={W} height={H} fill="url(#wash)" />
        {/* neon title */}
        <g filter="url(#neon)">
          <text
            x={540}
            y={250}
            textAnchor="middle"
            fontFamily="Yellowtail"
            fontSize={110}
            fill={cyan}
          >
            Tipe 1
          </text>
          <text
            x={540}
            y={430}
            textAnchor="middle"
            fontFamily="Monoton"
            fontSize={120}
            fill={pink}
          >
            NGEGAS
          </text>
          <rect
            x={110}
            y={140}
            width={860}
            height={340}
            rx={40}
            fill="none"
            stroke={yellow}
            strokeWidth={6}
          />
        </g>
        {/* neon pitch */}
        <g filter="url(#neon)" stroke="#9b5bff" strokeWidth={6} fill="none">
          <path d="M60 1500 L1020 1500" />
          <path d="M900 1500 L900 1300 L1050 1300 L1050 1500" />
          <ellipse cx={540} cy={1500} rx={200} ry={40} />
        </g>
        <NeonGuy x={330} y={1490} s={1.15} c={cyan} num={10} shout />
        <NeonGuy x={760} y={1490} s={1.0} c={pink} num={7} />
        <g filter="url(#neon)">
          <circle
            cx={560}
            cy={1468}
            r={28}
            stroke={yellow}
            strokeWidth={7}
            fill="none"
          />
          <path
            d="M120 900 Q120 800 300 800 Q480 800 480 880 Q480 960 330 960 L290 1020 L295 960 Q120 960 120 900 Z"
            stroke={yellow}
            strokeWidth={7}
            fill="none"
          />
          <text
            x={300}
            y={905}
            textAnchor="middle"
            fontFamily="Monoton"
            fontSize={60}
            fill={yellow}
          >
            OPER!!
          </text>
        </g>
        {/* tubes' mounting wires */}
        {[150, 930].map((x) => (
          <line
            key={x}
            x1={x}
            y1={0}
            x2={x}
            y2={140}
            stroke="#3a2a4a"
            strokeWidth={4}
          />
        ))}
      </svg>
      <Label
        text="I. NEON MALAM"
        sub="semua digambar seperti lampu neon di tembok bata"
        color="#0d0716"
        bg="#3ef2ff"
        font="Monoton"
        size={44}
      />
    </AbsoluteFill>
  );
};

// ================================================================== J. ORIGAMI
const Origami: React.FC<{
  x: number;
  y: number;
  s?: number;
  c1: string;
  c2: string;
  skin: [string, string];
  num: number;
  shout?: boolean;
}> = ({ x, y, s = 1, c1, c2, skin, num, shout }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#fold)">
    {/* legs: two folded triangles */}
    <polygon points="-40,-150 -10,-150 -50,0" fill="#e9e3d6" />
    <polygon points="-10,-150 -50,0 -20,0" fill="#cfc7b6" />
    <polygon points="10,-150 40,-150 50,0" fill="#e9e3d6" />
    <polygon points="10,-150 50,0 20,0" fill="#cfc7b6" />
    {/* jersey body: two-tone halves */}
    <polygon points="-75,-330 0,-345 0,-150 -55,-150" fill={c1} />
    <polygon points="75,-330 0,-345 0,-150 55,-150" fill={c2} />
    <polygon points="-75,-330 -120,-260 -95,-250" fill={c1} />
    <polygon points="75,-330 120,-260 95,-250" fill={c2} />
    <text
      x={0}
      y={-210}
      textAnchor="middle"
      fontFamily="Fredoka"
      fontWeight={700}
      fontSize={64}
      fill="#fff"
    >
      {num}
    </text>
    {/* arms as triangles */}
    {shout ? (
      <>
        <polygon points="-110,-260 -170,-390 -140,-395" fill={skin[0]} />
        <polygon points="110,-260 190,-220 180,-200" fill={skin[1]} />
      </>
    ) : (
      <>
        <polygon points="-105,-255 -130,-160 -110,-158" fill={skin[0]} />
        <polygon points="105,-255 130,-160 110,-158" fill={skin[1]} />
      </>
    )}
    {/* head: faceted hexagon */}
    <polygon points="0,-470 70,-430 70,-370 0,-340 0,-405" fill={skin[1]} />
    <polygon points="0,-470 -70,-430 -70,-370 0,-340 0,-405" fill={skin[0]} />
    <polygon points="-55,-468 55,-468 45,-500 -45,-500" fill="#232329" />
    {shout ? (
      <>
        <polygon points="-40,-420 -12,-410 -40,-405" fill="#111" />
        <polygon points="40,-420 12,-410 40,-405" fill="#111" />
        <polygon points="-18,-382 18,-382 0,-356" fill="#7a1f2a" />
      </>
    ) : (
      <>
        <rect x={-38} y={-418} width={12} height={12} fill="#111" />
        <rect x={26} y={-418} width={12} height={12} fill="#111" />
        <polyline
          points="-16,-370 0,-380 16,-370"
          stroke="#111"
          strokeWidth={5}
          fill="none"
        />
      </>
    )}
  </g>
);

export const StyleOrigami: React.FC = () => (
  <AbsoluteFill style={{ background: "#f6efe2" }}>
    <svg width={W} height={H}>
      <defs>
        <filter id="fold" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow
            dx="6"
            dy="12"
            stdDeviation="6"
            floodColor="#4a3a2a"
            floodOpacity="0.3"
          />
        </filter>
      </defs>
      {/* folded paper backdrop: big triangles */}
      {[
        ["0,0 1080,0 540,700", "#ffe0b8"],
        ["0,0 540,700 0,1000", "#ffd09a"],
        ["1080,0 1080,1000 540,700", "#ffc785"],
        ["0,1000 540,700 1080,1000", "#f7b56e"],
      ].map(([p, c]) => (
        <polygon key={p} points={p} fill={c} />
      ))}
      {/* origami sun (folded square) */}
      <g transform="translate(830 430) rotate(15)" filter="url(#fold)">
        <polygon points="0,-90 90,0 0,90 -90,0" fill="#ff8c3a" />
        <polygon points="0,-90 90,0 0,0" fill="#ffa95c" />
        <polygon points="-90,0 0,90 0,0" fill="#e5732a" />
      </g>
      {/* paper mountains + mosque */}
      <g filter="url(#fold)">
        <polygon points="-40,1060 200,780 440,1060" fill="#7cbf8c" />
        <polygon points="200,780 440,1060 260,1060" fill="#5fa572" />
        <polygon points="300,1060 620,700 940,1060" fill="#8fd0a0" />
        <polygon points="620,700 940,1060 700,1060" fill="#6db582" />
        <polygon points="780,1060 980,900 1120,1060" fill="#7cbf8c" />
      </g>
      <g filter="url(#fold)">
        <polygon points="0,1040 1080,1000 1080,1920 0,1920" fill="#5fae5a" />
        <polygon points="0,1040 1080,1000 1080,1300" fill="#6cc06a" />
      </g>
      {/* paper goal */}
      <g filter="url(#fold)" fill="#fff">
        <polygon points="720,1060 740,1060 740,1260 720,1260" />
        <polygon points="980,1050 1000,1050 1000,1250 980,1250" />
        <polygon points="720,1060 1000,1050 1000,1070 720,1080" />
      </g>
      <Origami
        x={330}
        y={1590}
        s={1.05}
        c1={BLUE}
        c2="#1747a8"
        skin={["#e0ac69", "#c48e52"]}
        num={10}
        shout
      />
      <Origami
        x={790}
        y={1570}
        s={0.92}
        c1={BLUE}
        c2="#1747a8"
        skin={["#c68642", "#a86b3c"]}
        num={7}
      />
      <g transform="translate(560 1550)" filter="url(#fold)">
        {[0, 1, 2, 3, 4, 5].map((k) => {
          const a = (k / 6) * Math.PI * 2;
          const b = ((k + 1) / 6) * Math.PI * 2;
          return (
            <polygon
              key={k}
              points={`0,0 ${Math.cos(a) * 36},${Math.sin(a) * 36} ${Math.cos(b) * 36},${Math.sin(b) * 36}`}
              fill={k % 2 ? "#fff" : "#2b2b33"}
            />
          );
        })}
      </g>
      {/* folded speech + title */}
      <g filter="url(#fold)">
        <polygon
          points="120,830 500,800 520,960 330,970 290,1030 285,975 130,985"
          fill="#fff"
        />
        <polygon points="120,830 500,800 300,890" fill="#eef0f2" />
      </g>
      <text
        x={315}
        y={925}
        textAnchor="middle"
        fontFamily="Fredoka"
        fontWeight={700}
        fontSize={72}
        fill="#e8402f"
      >
        OPER!!
      </text>
      <g filter="url(#fold)">
        <polygon points="120,190 960,160 980,420 100,440" fill="#fff" />
        <polygon points="120,190 960,160 540,300" fill="#f1ede6" />
      </g>
      <text
        x={540}
        y={270}
        textAnchor="middle"
        fontFamily="Fredoka"
        fontWeight={700}
        fontSize={56}
        fill="#ff8c3a"
      >
        TIPE 1
      </text>
      <text
        x={540}
        y={390}
        textAnchor="middle"
        fontFamily="Fredoka"
        fontWeight={700}
        fontSize={120}
        fill={BLUE}
      >
        Si Ngegas
      </text>
    </svg>
    <Label
      text="J. ORIGAMI"
      sub="karakter dari lipatan kertas: bersudut, 2 nada warna"
      color="#fff"
      bg="#ff8c3a"
      font="Fredoka"
    />
  </AbsoluteFill>
);

// ================================================================== K. WOODEN PEG DOLLS
const Peg: React.FC<{
  x: number;
  y: number;
  s?: number;
  num: number;
  mood: "angry" | "scared";
}> = ({ x, y, s = 1, num, mood }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={110} ry={26} fill="rgba(0,0,0,0.28)" />
    {/* round base */}
    <ellipse cx={0} cy={0} rx={90} ry={24} fill="#8a5a2b" />
    <rect x={-90} y={-24} width={180} height={24} fill="#a8723b" />
    <ellipse cx={0} cy={-24} rx={90} ry={24} fill="url(#wood)" />
    {/* body capsule */}
    <path
      d="M-62 -30 L-62 -250 Q-62 -300 0 -300 Q62 -300 62 -250 L62 -30 Z"
      fill="url(#wood)"
    />
    {/* painted jersey band */}
    <path
      d="M-62 -130 L-62 -250 Q-62 -270 -40 -276 L40 -276 Q62 -270 62 -250 L62 -130 Z"
      fill={BLUE}
      opacity={0.92}
    />
    <rect
      x={-62}
      y={-130}
      width={124}
      height={34}
      fill="#f4f4f4"
      opacity={0.95}
    />
    <text
      x={0}
      y={-160}
      textAnchor="middle"
      fontFamily="Rye"
      fontSize={60}
      fill="#fff"
    >
      {num}
    </text>
    {/* round wooden head */}
    <circle cx={0} cy={-360} r={72} fill="url(#woodHead)" />
    <path
      d="M-60 -390 Q0 -460 60 -390 L56 -404 Q0 -460 -56 -404 Z"
      fill="#20201f"
    />
    <path
      d="M-62 -392 Q0 -440 62 -392"
      fill="none"
      stroke="#20201f"
      strokeWidth={22}
    />
    {/* painted face */}
    {mood === "angry" ? (
      <>
        <path
          d="M-36 -372 l22 8 M36 -372 l-22 8"
          stroke="#2a1a10"
          strokeWidth={7}
          strokeLinecap="round"
        />
        <circle cx={-22} cy={-352} r={7} fill="#2a1a10" />
        <circle cx={22} cy={-352} r={7} fill="#2a1a10" />
        <ellipse cx={0} cy={-318} rx={16} ry={12} fill="#8a2a2a" />
        <circle cx={-44} cy={-330} r={10} fill="rgba(230,90,90,0.5)" />
        <circle cx={44} cy={-330} r={10} fill="rgba(230,90,90,0.5)" />
      </>
    ) : (
      <>
        <circle
          cx={-22}
          cy={-354}
          r={9}
          fill="#fff"
          stroke="#2a1a10"
          strokeWidth={3}
        />
        <circle
          cx={22}
          cy={-354}
          r={9}
          fill="#fff"
          stroke="#2a1a10"
          strokeWidth={3}
        />
        <circle cx={-22} cy={-354} r={3} fill="#2a1a10" />
        <circle cx={22} cy={-354} r={3} fill="#2a1a10" />
        <path
          d="M-12 -318 q12 -10 24 0"
          stroke="#2a1a10"
          strokeWidth={5}
          fill="none"
        />
        <path d="M56 -392 q8 16 0 24 q-8 -8 0 -24" fill="#8fd3ff" />
      </>
    )}
    {/* gloss */}
    <ellipse
      cx={-26}
      cy={-392}
      rx={16}
      ry={8}
      fill="rgba(255,255,255,0.35)"
      transform="rotate(-30 -26 -392)"
    />
    <rect
      x={-48}
      y={-280}
      width={10}
      height={220}
      rx={5}
      fill="rgba(255,255,255,0.2)"
    />
  </g>
);

export const StyleWood: React.FC = () => (
  <AbsoluteFill style={{ background: "#3b2414" }}>
    <svg width={W} height={H}>
      <defs>
        <pattern
          id="woodGrain"
          width="400"
          height="60"
          patternUnits="userSpaceOnUse"
        >
          <rect width="400" height="60" fill="#c98f55" />
          <path
            d="M0 15 Q100 5 200 15 T400 15 M0 40 Q120 30 220 42 T400 38"
            stroke="#b07a42"
            strokeWidth="5"
            fill="none"
          />
        </pattern>
        <linearGradient id="wood" x1="0" x2="1">
          <stop offset="0%" stopColor="#c48a4f" />
          <stop offset="40%" stopColor="#e6b77f" />
          <stop offset="100%" stopColor="#a8723b" />
        </linearGradient>
        <radialGradient id="woodHead" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#f2d0a0" />
          <stop offset="100%" stopColor="#b9814a" />
        </radialGradient>
        <pattern id="felt" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#2f8a4a" />
          <circle cx="2" cy="3" r="1" fill="#3a9a55" />
          <circle cx="6" cy="6" r="1" fill="#287a40" />
        </pattern>
      </defs>
      {/* wall + shelf look: table seen from front */}
      <rect width={W} height={H} fill="#e9dcc6" />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={i * 90} y={0} width={4} height={900} fill="#dccbb0" />
      ))}
      {/* wooden sign */}
      <g transform="rotate(-3 540 300)">
        <line
          x1={300}
          y1={60}
          x2={260}
          y2={180}
          stroke="#6a4a2a"
          strokeWidth={6}
        />
        <line
          x1={780}
          y1={60}
          x2={820}
          y2={180}
          stroke="#6a4a2a"
          strokeWidth={6}
        />
        <rect
          x={160}
          y={170}
          width={760}
          height={270}
          rx={24}
          fill="url(#woodGrain)"
          stroke="#7a4f27"
          strokeWidth={10}
        />
        <text
          x={540}
          y={270}
          textAnchor="middle"
          fontFamily="Rye"
          fontSize={56}
          fill="#5a3212"
        >
          TIPE 1
        </text>
        <text
          x={540}
          y={390}
          textAnchor="middle"
          fontFamily="Rye"
          fontSize={104}
          fill="#3b1f0b"
        >
          SI NGEGAS
        </text>
      </g>
      {/* felt table */}
      <path d="M0 900 L1080 900 L1080 1700 L0 1700 Z" fill="url(#felt)" />
      <path
        d="M60 960 L1020 960 L1020 1640 L60 1640 Z"
        fill="none"
        stroke="#e9f5e9"
        strokeWidth={6}
        strokeDasharray="20 14"
      />
      <rect x={0} y={1700} width={W} height={220} fill="url(#woodGrain)" />
      <rect x={0} y={1700} width={W} height={16} fill="#7a4f27" />
      {/* little wooden goal */}
      <g fill="url(#wood)">
        <rect x={760} y={980} width={18} height={170} />
        <rect x={980} y={980} width={18} height={170} />
        <rect x={760} y={970} width={238} height={18} />
      </g>
      <Peg x={330} y={1500} s={1.05} num={10} mood="angry" />
      <Peg x={790} y={1470} s={0.9} num={7} mood="scared" />
      <g transform="translate(560 1450)">
        <circle r={34} fill="#f4f4f4" />
        <circle r={12} fill="#2a2a2a" />
        <ellipse
          cx={-10}
          cy={-12}
          rx={10}
          ry={5}
          fill="rgba(255,255,255,0.7)"
        />
      </g>
      {/* paper tag speech tied with string */}
      <path
        d="M330 1060 Q300 980 260 940"
        stroke="#8a6a4a"
        strokeWidth={3}
        fill="none"
      />
      <g transform="rotate(-6 260 880)">
        <path
          d="M110 820 L410 820 L440 880 L410 940 L110 940 Z"
          fill="#fff6dc"
          stroke="#b08a5a"
          strokeWidth={4}
        />
        <circle
          cx={420}
          cy={880}
          r={8}
          fill="#e9dcc6"
          stroke="#b08a5a"
          strokeWidth={3}
        />
        <text
          x={260}
          y={905}
          textAnchor="middle"
          fontFamily="Rye"
          fontSize={64}
          fill="#c23a2a"
        >
          OPER!!
        </text>
      </g>
    </svg>
    <Label
      text="K. BONEKA KAYU"
      sub="pemain jadi pion kayu dicat, di atas meja flanel"
      color="#fff"
      bg="#7a4f27"
      font="Rye"
      size={52}
    />
  </AbsoluteFill>
);

// ================================================================== L. ANIMAL TEAM
const Cat: React.FC<{ x: number; y: number; s?: number }> = ({
  x,
  y,
  s = 1,
}) => {
  const o = "#f2994a";
  const line = "#2a1a10";
  const st = {
    stroke: line,
    strokeWidth: 7,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* tail */}
      <path
        d="M60 -120 Q170 -150 150 -260 Q140 -300 110 -290"
        fill="none"
        {...st}
        strokeWidth={30}
      />
      <path
        d="M60 -120 Q170 -150 150 -260 Q140 -300 110 -290"
        fill="none"
        stroke={o}
        strokeWidth={16}
        strokeLinecap="round"
      />
      {/* legs + feet */}
      <rect x={-50} y={-110} width={36} height={100} rx={16} fill={o} {...st} />
      <rect x={14} y={-110} width={36} height={100} rx={16} fill={o} {...st} />
      <ellipse cx={-30} cy={-8} rx={30} ry={14} fill="#fff" {...st} />
      <ellipse cx={34} cy={-8} rx={30} ry={14} fill="#fff" {...st} />
      {/* jersey */}
      <path
        d="M-70 -280 Q0 -300 70 -280 L62 -100 L-62 -100 Z"
        fill={BLUE}
        {...st}
      />
      <text
        x={0}
        y={-160}
        textAnchor="middle"
        fontFamily="Fredoka"
        fontWeight={700}
        fontSize={70}
        fill="#fff"
      >
        10
      </text>
      {/* arms raised, shouting */}
      <path d="M-64 -260 L-140 -350" {...st} strokeWidth={34} />
      <path
        d="M-64 -260 L-140 -350"
        stroke={o}
        strokeWidth={20}
        strokeLinecap="round"
      />
      <path d="M64 -260 L140 -220" {...st} strokeWidth={34} />
      <path
        d="M64 -260 L140 -220"
        stroke={o}
        strokeWidth={20}
        strokeLinecap="round"
      />
      {/* head */}
      <polygon points="-90,-420 -70,-520 -20,-450" fill={o} {...st} />
      <polygon points="90,-420 70,-520 20,-450" fill={o} {...st} />
      <polygon points="-76,-440 -68,-500 -38,-455" fill="#ffc4b0" />
      <polygon points="76,-440 68,-500 38,-455" fill="#ffc4b0" />
      <ellipse cx={0} cy={-370} rx={105} ry={90} fill={o} {...st} />
      {/* tabby stripes */}
      <path
        d="M-20 -456 l6 26 M0 -460 l0 30 M20 -456 l-6 26"
        stroke="#c96a1f"
        strokeWidth={8}
        strokeLinecap="round"
      />
      {/* angry eyes + open mouth + whiskers */}
      <path
        d="M-62 -398 l40 14 M62 -398 l-40 14"
        stroke={line}
        strokeWidth={8}
        strokeLinecap="round"
      />
      <ellipse
        cx={-38}
        cy={-370}
        rx={14}
        ry={16}
        fill="#ffe24a"
        {...st}
        strokeWidth={5}
      />
      <ellipse
        cx={38}
        cy={-370}
        rx={14}
        ry={16}
        fill="#ffe24a"
        {...st}
        strokeWidth={5}
      />
      <ellipse cx={-38} cy={-370} rx={4} ry={12} fill={line} />
      <ellipse cx={38} cy={-370} rx={4} ry={12} fill={line} />
      <path
        d="M-30 -326 Q0 -270 30 -326 Z"
        fill="#7a1f2a"
        {...st}
        strokeWidth={5}
      />
      <polygon points="-8,-342 8,-342 0,-332" fill="#ff7a8a" />
      <path
        d="M-60 -340 l-70 -10 M-60 -328 l-70 8 M60 -340 l70 -10 M60 -328 l70 8"
        stroke={line}
        strokeWidth={4}
      />
    </g>
  );
};

const Goat: React.FC<{ x: number; y: number; s?: number }> = ({
  x,
  y,
  s = 1,
}) => {
  const w = "#f3efe6";
  const line = "#2a1a10";
  const st = {
    stroke: line,
    strokeWidth: 7,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-46} y={-110} width={30} height={100} rx={12} fill={w} {...st} />
      <rect x={16} y={-110} width={30} height={100} rx={12} fill={w} {...st} />
      <rect
        x={-50}
        y={-24}
        width={38}
        height={22}
        rx={6}
        fill="#3a3a3a"
        {...st}
      />
      <rect
        x={12}
        y={-24}
        width={38}
        height={22}
        rx={6}
        fill="#3a3a3a"
        {...st}
      />
      <path
        d="M-66 -270 Q0 -290 66 -270 L58 -100 L-58 -100 Z"
        fill={BLUE}
        {...st}
      />
      <text
        x={0}
        y={-160}
        textAnchor="middle"
        fontFamily="Fredoka"
        fontWeight={700}
        fontSize={70}
        fill="#fff"
      >
        7
      </text>
      {/* arms clutching head */}
      <path d="M-60 -250 L-70 -360" {...st} strokeWidth={30} />
      <path
        d="M-60 -250 L-70 -360"
        stroke={w}
        strokeWidth={16}
        strokeLinecap="round"
      />
      <path d="M60 -250 L70 -360" {...st} strokeWidth={30} />
      <path
        d="M60 -250 L70 -360"
        stroke={w}
        strokeWidth={16}
        strokeLinecap="round"
      />
      {/* horns */}
      <path
        d="M-30 -470 Q-70 -540 -110 -500"
        fill="none"
        {...st}
        strokeWidth={22}
        stroke="#8a6a4a"
      />
      <path
        d="M30 -470 Q70 -540 110 -500"
        fill="none"
        {...st}
        strokeWidth={22}
        stroke="#8a6a4a"
      />
      {/* floppy ears */}
      <ellipse
        cx={-92}
        cy={-420}
        rx={44}
        ry={18}
        fill={w}
        {...st}
        transform="rotate(25 -92 -420)"
      />
      <ellipse
        cx={92}
        cy={-420}
        rx={44}
        ry={18}
        fill={w}
        {...st}
        transform="rotate(-25 92 -420)"
      />
      {/* long head */}
      <path
        d="M-62 -440 Q-70 -330 -30 -290 Q0 -270 30 -290 Q70 -330 62 -440 Q0 -490 -62 -440 Z"
        fill={w}
        {...st}
      />
      {/* beard */}
      <path d="M-14 -284 L0 -240 L14 -284 Z" fill={w} {...st} />
      {/* scared eyes (goat pupils) + wobbly mouth + sweat */}
      <ellipse
        cx={-28}
        cy={-400}
        rx={18}
        ry={20}
        fill="#ffe8a0"
        {...st}
        strokeWidth={5}
      />
      <ellipse
        cx={28}
        cy={-400}
        rx={18}
        ry={20}
        fill="#ffe8a0"
        {...st}
        strokeWidth={5}
      />
      <rect x={-38} y={-404} width={20} height={7} rx={3} fill={line} />
      <rect x={18} y={-404} width={20} height={7} rx={3} fill={line} />
      <path
        d="M-20 -318 q10 -10 20 0 q10 10 20 0"
        stroke={line}
        strokeWidth={5}
        fill="none"
      />
      <path
        d="M70 -470 Q84 -440 70 -430 Q56 -440 70 -470 Z"
        fill="#8fd3ff"
        stroke={line}
        strokeWidth={3}
      />
    </g>
  );
};

export const StyleAnimals: React.FC = () => (
  <AbsoluteFill style={{ background: "#ffe9a8" }}>
    <svg width={W} height={H}>
      <rect width={W} height={H} fill="#ffe9a8" />
      {Array.from({ length: 12 }).map((_, i) => (
        <path
          key={i}
          d={`M540 700 L${540 + Math.cos((i / 12) * 6.283) * 1400} ${700 + Math.sin((i / 12) * 6.283) * 1400} L${540 + Math.cos(((i + 0.5) / 12) * 6.283) * 1400} ${700 + Math.sin(((i + 0.5) / 12) * 6.283) * 1400} Z`}
          fill="#ffdc7a"
        />
      ))}
      {/* kampung field */}
      <path
        d="M0 1080 Q540 1010 1080 1080 L1080 1920 L0 1920 Z"
        fill="#7cc46a"
        stroke="#2a1a10"
        strokeWidth={8}
      />
      <path
        d="M0 1180 Q540 1130 1080 1180"
        stroke="#fff"
        strokeWidth={8}
        fill="none"
      />
      <g stroke="#2a1a10" strokeWidth={8} fill="#fff">
        <rect x={760} y={980} width={22} height={200} rx={6} />
        <rect x={1000} y={970} width={22} height={200} rx={6} />
        <rect x={760} y={965} width={262} height={22} rx={6} />
      </g>
      {/* paw prints */}
      {Array.from({ length: 6 }).map((_, i) => (
        <g
          key={i}
          transform={`translate(${120 + i * 160} ${1760 - (i % 2) * 40}) rotate(${-20 + random(`pw${i}`) * 40})`}
          fill="#5fae5a"
        >
          <ellipse cx={0} cy={0} rx={22} ry={18} />
          <circle cx={-20} cy={-24} r={8} />
          <circle cx={-6} cy={-32} r={8} />
          <circle cx={10} cy={-32} r={8} />
          <circle cx={22} cy={-22} r={8} />
        </g>
      ))}
      <Cat x={320} y={1560} s={1.0} />
      <Goat x={790} y={1540} s={0.92} />
      <g transform="translate(560 1520)">
        <circle r={36} fill="#fff" stroke="#2a1a10" strokeWidth={7} />
        <polygon points="0,-15 14,-5 9,12 -9,12 -14,-5" fill="#2a1a10" />
      </g>
      {/* speech */}
      <g stroke="#2a1a10" strokeWidth={8} strokeLinejoin="round">
        <path
          d="M80 870 Q80 770 270 770 Q460 770 460 850 Q460 930 300 930 L250 990 L262 930 Q80 930 80 870 Z"
          fill="#fff"
        />
      </g>
      <text
        x={270}
        y={880}
        textAnchor="middle"
        fontFamily="Fredoka"
        fontWeight={700}
        fontSize={70}
        fill="#e8402f"
      >
        MEONG!!
      </text>
      <text
        x={270}
        y={968}
        textAnchor="middle"
        fontFamily="Patrick Hand"
        fontSize={40}
        fill="#2a1a10"
      >
        (artinya: OPER!!)
      </text>
      <g stroke="#2a1a10" strokeWidth={6}>
        <path
          d="M700 870 Q700 800 840 800 Q980 800 980 860 Q980 920 860 920 L870 960 L830 920 Q700 920 700 870 Z"
          fill="#fff"
        />
      </g>
      <text
        x={840}
        y={878}
        textAnchor="middle"
        fontFamily="Fredoka"
        fontWeight={700}
        fontSize={56}
        fill="#2a1a10"
      >
        mbeee…
      </text>
      {/* title */}
      <g transform="rotate(-3 540 300)">
        <rect
          x={140}
          y={170}
          width={800}
          height={260}
          rx={40}
          fill={BLUE}
          stroke="#2a1a10"
          strokeWidth={10}
        />
        <text
          x={540}
          y={265}
          textAnchor="middle"
          fontFamily="Fredoka"
          fontWeight={700}
          fontSize={56}
          fill="#ffe24a"
        >
          TIPE 1
        </text>
        <text
          x={540}
          y={385}
          textAnchor="middle"
          fontFamily="Fredoka"
          fontWeight={700}
          fontSize={116}
          fill="#fff"
        >
          Si Ngegas
        </text>
      </g>
    </svg>
    <Label
      text="L. TIM HEWAN KAMPUNG"
      sub="pemainnya hewan: kucing oren, kambing, ayam, dst."
      color="#fff"
      bg="#f2994a"
      font="Fredoka"
      size={52}
    />
  </AbsoluteFill>
);
