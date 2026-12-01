import React from "react";
import { AbsoluteFill, random, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";

loadFont({
  family: "Cinzel Decorative",
  url: staticFile("fonts/CinzelDecorative.woff2"),
  weight: "900",
});
loadFont({
  family: "Press Start 2P",
  url: staticFile("fonts/PressStart2P.woff2"),
});
loadFont({
  family: "Fredoka",
  url: staticFile("fonts/Fredoka.woff2"),
  weight: "700",
});
loadFont({
  family: "Patrick Hand",
  url: staticFile("fonts/PatrickHand.woff2"),
});
loadFont({
  family: "Permanent Marker",
  url: staticFile("fonts/PermanentMarker.woff2"),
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
}> = ({ text, sub, color, bg, font, size = 60 }) => (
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

// ================================================================== E. WAYANG
/** wayang-style shadow puppet footballer in profile, feet at (x,y) */
const Wayang: React.FC<{
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  num: number;
  shout?: boolean;
  id: string;
}> = ({ x, y, s = 1, flip, num, shout, id }) => {
  const ink = "#1b120b";
  const gold = "#d8ad55";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <defs>
        <pattern
          id={`holes-${id}`}
          width="22"
          height="22"
          patternUnits="userSpaceOnUse"
        >
          <rect width="22" height="22" fill="white" />
          <circle cx="11" cy="11" r="4" fill="black" />
        </pattern>
        <mask id={`m-${id}`}>
          <rect x={-300} y={-700} width={600} height={800} fill="white" />
          <rect
            x={-55}
            y={-350}
            width={110}
            height={110}
            fill={`url(#holes-${id})`}
          />
          <rect
            x={-100}
            y={-225}
            width={210}
            height={100}
            fill={`url(#holes-${id})`}
          />
        </mask>
      </defs>
      {/* control rods (gapit) */}
      <g stroke="#7a5230" strokeWidth={6} strokeLinecap="round">
        <line x1={0} y1={-300} x2={10} y2={260} />
        <line
          x1={shout ? 150 : 120}
          y1={shout ? -470 : -200}
          x2={150}
          y2={260}
        />
        <line x1={-60} y1={-185} x2={-70} y2={260} />
      </g>
      <g
        mask={`url(#m-${id})`}
        fill={ink}
        stroke={gold}
        strokeWidth={3}
        strokeLinejoin="round"
      >
        {/* legs */}
        <path d="M-25 -130 L-95 -8 L-60 -8 L-5 -120 Z" />
        <path d="M20 -130 L85 -8 L120 -8 L45 -125 Z" />
        <path d="M-110 -10 L-50 -10 L-50 6 L-115 6 Z" />
        <path d="M75 -10 L135 -10 L140 6 L75 6 Z" />
        {/* kain / shorts flaring */}
        <path d="M-60 -235 L60 -235 L112 -125 L-102 -125 Z" />
        {/* jersey torso */}
        <path d="M-48 -360 L48 -360 L62 -235 L-62 -235 Z" />
        {/* back arm */}
        <path d="M-40 -345 L-95 -265 L-62 -188 L-50 -196 L-75 -265 L-28 -330 Z" />
        {/* front arm */}
        {shout ? (
          <path d="M38 -350 L105 -410 L150 -472 L162 -462 L118 -398 L50 -332 Z" />
        ) : (
          <path d="M38 -350 L100 -285 L122 -205 L108 -200 L86 -280 L30 -330 Z" />
        )}
        {/* neck + head in profile with the long wayang nose, plus peci */}
        <path d="M-14 -372 L18 -372 L14 -356 L-12 -356 Z" />
        <path d="M-30 -382 C-60 -420 -50 -478 -6 -486 L32 -484 L100 -448 L40 -440 L44 -424 L28 -418 L22 -398 L-4 -384 Z" />
        <path d="M-36 -480 L32 -488 L34 -516 L-30 -516 Z" />
      </g>
      {/* gold details */}
      <path d="M20 -462 Q32 -468 44 -460 Q32 -456 20 -462 Z" fill={gold} />
      <text
        x={0}
        y={-276}
        textAnchor="middle"
        fontFamily="Cinzel Decorative"
        fontSize={56}
        fill={gold}
        transform={flip ? "scale(-1 1)" : undefined}
      >
        {num}
      </text>
      <path d="M-60 -235 L60 -235" stroke={gold} strokeWidth={5} />
      {shout && (
        <path
          d="M100 -440 l30 -8 m-30 18 l32 4 m-32 10 l28 14"
          stroke={gold}
          strokeWidth={4}
          strokeLinecap="round"
        />
      )}
    </g>
  );
};

export const StyleWayang: React.FC = () => (
  <AbsoluteFill style={{ background: "#1a0f08" }}>
    <svg width={W} height={H}>
      <defs>
        <radialGradient id="kelir" cx="50%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#fff3cf" />
          <stop offset="45%" stopColor="#f0b860" />
          <stop offset="80%" stopColor="#8a4a1c" />
          <stop offset="100%" stopColor="#2a160a" />
        </radialGradient>
        <filter id="soft">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <pattern
          id="batik"
          width="60"
          height="60"
          patternUnits="userSpaceOnUse"
        >
          <rect width="60" height="60" fill="#3a1f0e" />
          <path
            d="M30 6 Q44 30 30 54 Q16 30 30 6 Z"
            fill="none"
            stroke="#c9963f"
            strokeWidth="3"
          />
          <circle cx="30" cy="30" r="5" fill="#c9963f" />
          <circle cx="0" cy="0" r="6" fill="#c9963f" />
          <circle cx="60" cy="0" r="6" fill="#c9963f" />
          <circle cx="0" cy="60" r="6" fill="#c9963f" />
          <circle cx="60" cy="60" r="6" fill="#c9963f" />
        </pattern>
      </defs>
      <rect x={40} y={120} width={W - 80} height={1460} fill="url(#kelir)" />
      {/* gunungan */}
      <g transform="translate(540 1120)" filter="url(#soft)" opacity={0.85}>
        <path d="M0 0 Q170 -220 0 -620 Q-170 -220 0 0 Z" fill="#2b1a0f" />
        {Array.from({ length: 9 }).map((_, i) => (
          <path
            key={i}
            d={`M0 ${-60 - i * 60} Q${50 - i * 3} ${-90 - i * 60} ${70 - i * 6} ${-140 - i * 55}`}
            stroke="#d8ad55"
            strokeWidth={3}
            fill="none"
          />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <path
            key={`b${i}`}
            d={`M0 ${-60 - i * 60} Q${-50 + i * 3} ${-90 - i * 60} ${-70 + i * 6} ${-140 - i * 55}`}
            stroke="#d8ad55"
            strokeWidth={3}
            fill="none"
          />
        ))}
      </g>
      <g filter="url(#soft)">
        <Wayang x={330} y={1380} s={1.15} num={10} shout id="a" />
        <Wayang x={790} y={1380} s={1.05} num={7} flip id="b" />
        <g transform="translate(560 1360)">
          <circle r={34} fill="#1b120b" stroke="#d8ad55" strokeWidth={3} />
          <circle r={8} fill="#f0b860" />
          {[0, 1, 2, 3, 4].map((k) => (
            <circle
              key={k}
              cx={Math.cos((k / 5) * 6.28) * 20}
              cy={Math.sin((k / 5) * 6.28) * 20}
              r={5}
              fill="#f0b860"
            />
          ))}
        </g>
      </g>
      {/* banana trunk (gedebog) where puppets are stuck */}
      <rect
        x={40}
        y={1580}
        width={W - 80}
        height={120}
        rx={30}
        fill="#6b7a3a"
      />
      {Array.from({ length: 14 }).map((_, i) => (
        <line
          key={i}
          x1={60 + i * 70}
          y1={1590}
          x2={80 + i * 70}
          y2={1690}
          stroke="#4f5a2a"
          strokeWidth={4}
        />
      ))}
      {/* blencong lamp */}
      <g transform="translate(540 150)">
        <path d="M-40 0 L40 0 L20 40 L-20 40 Z" fill="#8a6a2a" />
        <ellipse cx={0} cy={-18} rx={14} ry={26} fill="#ffcf5a" />
        <circle cx={0} cy={-10} r={60} fill="rgba(255,210,120,0.35)" />
      </g>
      {/* batik frame */}
      <rect x={0} y={0} width={W} height={120} fill="url(#batik)" />
      <rect x={0} y={1700} width={W} height={220} fill="url(#batik)" />
      <rect x={0} y={0} width={40} height={H} fill="url(#batik)" />
      <rect x={W - 40} y={0} width={40} height={H} fill="url(#batik)" />
      {/* title */}
      <text
        x={540}
        y={330}
        textAnchor="middle"
        fontFamily="Cinzel Decorative"
        fontSize={54}
        fill="#5a2e0e"
      >
        LAKON KAPISAN
      </text>
      <text
        x={540}
        y={430}
        textAnchor="middle"
        fontFamily="Cinzel Decorative"
        fontSize={104}
        fill="#2b1a0f"
      >
        Si Ngegas
      </text>
      <path
        d="M300 470 Q540 500 780 470"
        stroke="#8a4a1c"
        strokeWidth={5}
        fill="none"
      />
      <text
        x={300}
        y={640}
        textAnchor="middle"
        fontFamily="Cinzel Decorative"
        fontSize={64}
        fill="#2b1a0f"
      >
        “Oper!!”
      </text>
    </svg>
    <Label
      text="E. WAYANG KULIT"
      sub="pemain jadi wayang: siluet berukir, dalang & kelir"
      color="#2b1a0f"
      bg="#d8ad55"
      font="Cinzel Decorative"
      size={52}
    />
  </AbsoluteFill>
);

// ================================================================== F. PIXEL RPG
const SPRITE = [
  "....kkkkkkkk....",
  "...khhhhhhhhk...",
  "..khhhhhhhhhhk..",
  "..kssssssssssk..",
  ".kssksssssskssk.",
  "..ksssrrrrsssk..",
  "...kssssssssk...",
  "....kkkkkkkk....",
  "..kkbbbbbbbbkk..",
  ".ksbbbbbbbbbbsk.",
  ".ksbbbbbbbbbbsk.",
  ".ksbbbbbbbbbbsk.",
  ".ksbbbbbbbbbbsk.",
  ".ksbbbbbbbbbbsk.",
  "..kbbbbbbbbbbk..",
  "..kwwwwwwwwwwk..",
  "..kwwwwkkwwwwk..",
  "...kssk..kssk...",
  "...kbbk..kbbk...",
  "..kkkkk..kkkkk..",
];
const SCARED = SPRITE.map((r, i) =>
  i === 4 ? ".ksswkssssskwsk." : i === 5 ? "..ksssskkssssk.." : r,
);
const BALL = [
  "..kkkk..",
  ".kwwkwk.",
  "kwkkwwwk",
  "kwwwwkwk",
  "kwkwwwwk",
  "kwwkkwwk",
  ".kwwwwk.",
  "..kkkk..",
];

const Sprite: React.FC<{
  rows: string[];
  x: number;
  y: number;
  px: number;
  pal: Record<string, string>;
  flip?: boolean;
}> = ({ rows, x, y, px, pal, flip }) => (
  <g transform={`translate(${x} ${y})`} shapeRendering="crispEdges">
    {rows.map((r, j) =>
      r
        .split("")
        .map((c, i) =>
          c === "." ? null : (
            <rect
              key={`${i}-${j}`}
              x={(flip ? r.length - 1 - i : i) * px}
              y={j * px}
              width={px}
              height={px}
              fill={pal[c]}
            />
          ),
        ),
    )}
  </g>
);

export const StylePixel: React.FC = () => {
  const px = 16;
  const pal = {
    k: "#1a1c2c",
    h: "#1a1c2c",
    s: "#e8b27a",
    b: "#3b7dff",
    w: "#f4f4f4",
    r: "#b13e53",
  };
  const pal2 = { ...pal, s: "#c68642" };
  return (
    <AbsoluteFill style={{ background: "#41a6f6" }}>
      <svg width={W} height={H} shapeRendering="crispEdges">
        {/* sky bands */}
        {["#41a6f6", "#5bb8ff", "#73c6ff", "#94d6ff"].map((c, i) => (
          <rect key={c} x={0} y={i * 160} width={W} height={160} fill={c} />
        ))}
        {/* pixel clouds */}
        {[
          [120, 300],
          [640, 420],
        ].map(([x, y], i) => (
          <g key={i} fill="#f4f4f4">
            <rect x={x} y={y} width={192} height={32} />
            <rect x={x + 32} y={y - 32} width={128} height={32} />
            <rect x={x + 64} y={y - 64} width={64} height={32} />
          </g>
        ))}
        {/* pixel mosque far away */}
        <g fill="#5d275d">
          <rect x={760} y={720} width={160} height={120} />
          <rect x={800} y={672} width={80} height={48} />
          <rect x={816} y={656} width={48} height={16} />
          <rect x={936} y={608} width={32} height={232} />
          <rect x={944} y={592} width={16} height={16} />
        </g>
        {/* grass tiles */}
        {Array.from({ length: 14 }).map((_, j) =>
          Array.from({ length: 14 }).map((__, i) => (
            <rect
              key={`${i}-${j}`}
              x={i * 80}
              y={840 + j * 80}
              width={80}
              height={80}
              fill={(i + j) % 2 ? "#38b764" : "#2f9e57"}
            />
          )),
        )}
        {Array.from({ length: 50 }).map((_, i) => (
          <rect
            key={`g${i}`}
            x={Math.floor(random(`px${i}`) * 66) * 16}
            y={860 + Math.floor(random(`py${i}`) * 60) * 16}
            width={16}
            height={16}
            fill="#a7f070"
          />
        ))}
        <rect x={0} y={1160} width={W} height={16} fill="#f4f4f4" />
        {/* pixel goal */}
        <g fill="#f4f4f4">
          <rect x={720} y={900} width={16} height={180} />
          <rect x={1000} y={900} width={16} height={180} />
          <rect x={720} y={900} width={296} height={16} />
        </g>
        {Array.from({ length: 8 }).map((_, i) => (
          <rect
            key={`n${i}`}
            x={736 + i * 34}
            y={916}
            width={4}
            height={164}
            fill="#c2c3c7"
          />
        ))}
        {/* characters */}
        <Sprite rows={SPRITE} x={180} y={1180} px={px} pal={pal} />
        <Sprite rows={SCARED} x={660} y={1180} px={px} pal={pal2} flip />
        {[
          [180, "10"],
          [660, "7"],
        ].map(([x, n]) => (
          <text
            key={n}
            x={(x as number) + 8 * px}
            y={1180 + 13.3 * px}
            textAnchor="middle"
            fontFamily="'Press Start 2P'"
            fontSize={44}
            fill="#f4f4f4"
          >
            {n}
          </text>
        ))}
        <Sprite
          rows={BALL}
          x={500}
          y={1370}
          px={12}
          pal={{ k: "#1a1c2c", w: "#f4f4f4" }}
        />
        {/* "!" and sweat */}
        <rect x={300} y={1080} width={16} height={48} fill="#ef7d57" />
        <rect x={300} y={1140} width={16} height={16} fill="#ef7d57" />
        <rect x={900} y={1210} width={16} height={32} fill="#73eff7" />
        {/* HUD */}
        <rect x={50} y={80} width={980} height={200} fill="#1a1c2c" />
        <rect
          x={58}
          y={88}
          width={964}
          height={184}
          fill="none"
          stroke="#f4f4f4"
          strokeWidth={8}
        />
        <text
          x={90}
          y={150}
          fontFamily="'Press Start 2P'"
          fontSize={36}
          fill="#ffcd75"
        >
          SI NGEGAS
        </text>
        <text
          x={700}
          y={150}
          fontFamily="'Press Start 2P'"
          fontSize={28}
          fill="#f4f4f4"
        >
          LV.99
        </text>
        <text
          x={90}
          y={225}
          fontFamily="'Press Start 2P'"
          fontSize={26}
          fill="#f4f4f4"
        >
          EMOSI
        </text>
        <rect x={260} y={196} width={720} height={36} fill="#333c57" />
        <rect x={260} y={196} width={700} height={36} fill="#b13e53" />
        <text
          x={540}
          y={380}
          textAnchor="middle"
          fontFamily="'Press Start 2P'"
          fontSize={40}
          fill="#1a1c2c"
        >
          TIPE 1 MUNCUL!
        </text>
        {/* dialog box */}
        <rect x={50} y={1460} width={980} height={220} fill="#1a1c2c" />
        <rect
          x={58}
          y={1468}
          width={964}
          height={204}
          fill="none"
          stroke="#f4f4f4"
          strokeWidth={8}
        />
        <text
          x={90}
          y={1540}
          fontFamily="'Press Start 2P'"
          fontSize={32}
          fill="#ffcd75"
        >
          SI NGEGAS:
        </text>
        <text
          x={90}
          y={1610}
          fontFamily="'Press Start 2P'"
          fontSize={40}
          fill="#f4f4f4"
        >
          "WOI! OPER!!"
        </text>
        <path d="M960 1630 l24 0 l-12 16 z" fill="#f4f4f4" />
      </svg>
      <Label
        text="F. PIXEL GAME RPG"
        sub="pemain jadi sprite game jadul + HUD & kotak dialog"
        color="#1a1c2c"
        bg="#ffcd75"
        font="'Press Start 2P'"
        size={34}
      />
    </AbsoluteFill>
  );
};

// ================================================================== G. CLAY
const Clay: React.FC<{
  x: number;
  y: number;
  s?: number;
  color: string;
  num: number;
  mood: "angry" | "scared";
  skin: string;
}> = ({ x, y, s = 1, color, num, mood, skin }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#clay)">
    <ellipse
      cx={0}
      cy={6}
      rx={120}
      ry={22}
      fill="rgba(0,0,0,0.18)"
      filter="url(#blur)"
    />
    {/* stubby feet */}
    <ellipse cx={-42} cy={-10} rx={34} ry={20} fill="#2b2b33" />
    <ellipse cx={42} cy={-10} rx={34} ry={20} fill="#2b2b33" />
    {/* pear body = jersey */}
    <path
      d="M-95 -40 C-110 -170 -60 -250 0 -250 C60 -250 110 -170 95 -40 C70 0 -70 0 -95 -40 Z"
      fill={color}
    />
    <path
      d="M-95 -60 C-60 -30 60 -30 95 -60 L95 -40 C70 0 -70 0 -95 -40 Z"
      fill="#f4f4f4"
    />
    {/* number sticker */}
    <circle cx={0} cy={-140} r={42} fill="#fff6e0" />
    <text
      x={0}
      y={-122}
      textAnchor="middle"
      fontFamily="Fredoka"
      fontWeight={700}
      fontSize={54}
      fill={color}
    >
      {num}
    </text>
    {/* stubby arms */}
    {mood === "angry" ? (
      <>
        <ellipse
          cx={-112}
          cy={-210}
          rx={22}
          ry={46}
          fill={skin}
          transform="rotate(-35 -112 -210)"
        />
        <ellipse
          cx={112}
          cy={-150}
          rx={22}
          ry={40}
          fill={skin}
          transform="rotate(40 112 -150)"
        />
      </>
    ) : (
      <>
        <ellipse
          cx={-70}
          cy={-270}
          rx={20}
          ry={40}
          fill={skin}
          transform="rotate(-15 -70 -270)"
        />
        <ellipse
          cx={70}
          cy={-270}
          rx={20}
          ry={40}
          fill={skin}
          transform="rotate(15 70 -270)"
        />
      </>
    )}
    {/* big round head with peci */}
    <circle cx={0} cy={-330} r={96} fill={skin} />
    <path
      d="M-70 -400 Q0 -440 70 -400 L66 -440 Q0 -470 -66 -440 Z"
      fill="#232329"
    />
    {/* googly eyes */}
    {mood === "angry" ? (
      <>
        <circle cx={-34} cy={-340} r={26} fill="#fff" />
        <circle cx={34} cy={-340} r={26} fill="#fff" />
        <circle cx={-28} cy={-334} r={12} fill="#111" />
        <circle cx={28} cy={-334} r={12} fill="#111" />
        <path
          d="M-64 -378 L-12 -362"
          stroke="#3a2412"
          strokeWidth={12}
          strokeLinecap="round"
        />
        <path
          d="M64 -378 L12 -362"
          stroke="#3a2412"
          strokeWidth={12}
          strokeLinecap="round"
        />
        <ellipse cx={0} cy={-278} rx={34} ry={26} fill="#7a1f2a" />
        <ellipse cx={0} cy={-268} rx={18} ry={10} fill="#ff7a8a" />
      </>
    ) : (
      <>
        <circle cx={-34} cy={-345} r={30} fill="#fff" />
        <circle cx={34} cy={-345} r={30} fill="#fff" />
        <circle cx={-40} cy={-352} r={9} fill="#111" />
        <circle cx={28} cy={-356} r={9} fill="#111" />
        <path
          d="M-26 -282 Q-13 -294 0 -282 Q13 -270 26 -282"
          stroke="#3a2412"
          strokeWidth={8}
          fill="none"
          strokeLinecap="round"
        />
        <path d="M82 -380 Q96 -350 82 -340 Q68 -350 82 -380 Z" fill="#8fd3ff" />
      </>
    )}
  </g>
);

export const StyleClay: React.FC = () => (
  <AbsoluteFill style={{ background: "#ffe3c2" }}>
    <svg width={W} height={H}>
      <defs>
        <filter id="clay" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.035"
            numOctaves="3"
            seed="4"
            result="n"
          />
          <feDiffuseLighting
            in="n"
            surfaceScale="3"
            lightingColor="#ffffff"
            result="light"
          >
            <feDistantLight azimuth="225" elevation="60" />
          </feDiffuseLighting>
          <feComposite
            in="light"
            in2="SourceGraphic"
            operator="in"
            result="lit"
          />
          <feBlend in="SourceGraphic" in2="lit" mode="multiply" result="tex" />
          <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="sa" />
          <feSpecularLighting
            in="sa"
            surfaceScale="6"
            specularConstant="0.7"
            specularExponent="18"
            lightingColor="#ffffff"
            result="spec"
          >
            <feDistantLight azimuth="225" elevation="50" />
          </feSpecularLighting>
          <feComposite
            in="spec"
            in2="SourceAlpha"
            operator="in"
            result="spec2"
          />
          <feComposite
            in="tex"
            in2="spec2"
            operator="arithmetic"
            k1="0"
            k2="1"
            k3="0.55"
            k4="0"
            result="shiny"
          />
          <feDropShadow
            dx="0"
            dy="14"
            stdDeviation="10"
            floodColor="#5a3a1a"
            floodOpacity="0.35"
          />
        </filter>
        <filter id="blur">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>
      {/* clay sky + sun + hills */}
      <rect width={W} height={H} fill="#ffd9a8" />
      <circle cx={830} cy={560} r={110} fill="#ffb347" filter="url(#clay)" />
      <path
        d="M-40 1000 Q250 780 520 950 Q780 800 1120 960 L1120 1300 L-40 1300 Z"
        fill="#9fd18b"
        filter="url(#clay)"
      />
      <path
        d="M-40 1060 Q540 990 1120 1060 L1120 1960 L-40 1960 Z"
        fill="#6cc06a"
        filter="url(#clay)"
      />
      {/* clay goal */}
      <g filter="url(#clay)">
        <rect x={720} y={980} width={26} height={200} rx={13} fill="#fff" />
        <rect x={980} y={980} width={26} height={200} rx={13} fill="#fff" />
        <rect x={720} y={970} width={286} height={26} rx={13} fill="#fff" />
      </g>
      <Clay
        x={320}
        y={1560}
        s={1.05}
        color={BLUE}
        num={10}
        mood="angry"
        skin="#d9a066"
      />
      <Clay
        x={780}
        y={1540}
        s={0.9}
        color={BLUE}
        num={7}
        mood="scared"
        skin="#b97a45"
      />
      <g transform="translate(560 1520)" filter="url(#clay)">
        <circle r={40} fill="#fff" />
        <circle r={14} fill="#222" />
      </g>
      {/* clay speech blob */}
      <g filter="url(#clay)">
        <path
          d="M110 1010 Q110 900 300 900 Q490 900 490 990 Q490 1080 330 1080 L290 1140 L290 1080 Q110 1080 110 1010 Z"
          fill="#fff"
        />
      </g>
      <text
        x={300}
        y={1015}
        textAnchor="middle"
        fontFamily="Fredoka"
        fontWeight={700}
        fontSize={76}
        fill="#e8402f"
      >
        OPER!!
      </text>
      {/* clay title */}
      <g filter="url(#clay)">
        <rect x={150} y={200} width={780} height={240} rx={60} fill="#fff4e0" />
      </g>
      <text
        x={540}
        y={290}
        textAnchor="middle"
        fontFamily="Fredoka"
        fontWeight={700}
        fontSize={60}
        fill="#e8823a"
      >
        TIPE 1
      </text>
      <text
        x={540}
        y={400}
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
      text="G. CLAYMATION / PLASTISIN"
      sub="karakter gembul dari 'lilin mainan', mata bulat lucu"
      color="#fff"
      bg="#e8823a"
      font="Fredoka"
      size={54}
    />
  </AbsoluteFill>
);

// ================================================================== H. BALLPOINT DOODLE (ball-headed characters)
const BallHead: React.FC<{
  x: number;
  y: number;
  s?: number;
  num: number;
  shout?: boolean;
}> = ({ x, y, s = 1, num, shout }) => {
  const ink = "#1d3fa8";
  const st = {
    stroke: ink,
    strokeWidth: 6,
    fill: "none",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#wobble)">
      {/* stick legs + sneakers */}
      <path d="M-20 -150 L-45 -10 L-80 -6" {...st} />
      <path d="M20 -150 L48 -10 L84 -6" {...st} />
      {/* jersey with hatching */}
      <path d="M-55 -330 L55 -330 L48 -150 L-48 -150 Z" {...st} />
      {Array.from({ length: 12 }).map((_, i) => (
        <line
          key={i}
          x1={-48 + i * 9}
          y1={-325}
          x2={-60 + i * 9 + 20}
          y2={-155}
          stroke={ink}
          strokeWidth={2.5}
          opacity={0.6}
        />
      ))}
      <rect x={-28} y={-285} width={56} height={70} fill="#fffdf4" />
      <text
        x={0}
        y={-228}
        textAnchor="middle"
        fontFamily="Permanent Marker"
        fontSize={58}
        fill={ink}
      >
        {num}
      </text>
      {/* stick arms */}
      {shout ? (
        <path d="M-55 -315 L-120 -400 M55 -315 L130 -280" {...st} />
      ) : (
        <path d="M-55 -315 L-90 -220 M55 -315 L90 -220" {...st} />
      )}
      {/* the head IS a football */}
      <circle cx={0} cy={-420} r={88} {...st} fill="#fffdf4" />
      <polygon points="0,-470 32,-446 20,-410 -20,-410 -32,-446" fill={ink} />
      <path
        d="M0 -470 L0 -508 M32 -446 L72 -460 M20 -410 L44 -372 M-20 -410 L-44 -372 M-32 -446 L-72 -460"
        {...st}
        strokeWidth={4}
      />
      {/* face drawn on the ball */}
      {shout ? (
        <>
          <path d="M-46 -420 l22 10 M46 -420 l-22 10" {...st} />
          <ellipse cx={0} cy={-370} rx={22} ry={16} fill={ink} />
        </>
      ) : (
        <>
          <circle cx={-34} cy={-414} r={8} fill={ink} />
          <circle cx={34} cy={-414} r={8} fill={ink} />
          <path d="M-18 -372 q18 -14 36 0" {...st} />
          <path
            d="M84 -470 q10 20 0 30 q-10 -10 0 -30"
            {...st}
            strokeWidth={4}
          />
        </>
      )}
      {/* tiny peci */}
      <path d="M-38 -504 L38 -504 L34 -530 L-34 -530 Z" fill={ink} />
    </g>
  );
};

export const StyleDoodle: React.FC = () => {
  const ink = "#1d3fa8";
  return (
    <AbsoluteFill style={{ background: "#fffdf4" }}>
      <svg width={W} height={H}>
        <defs>
          <filter id="wobble">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.02"
              numOctaves="2"
              seed="11"
              result="t"
            />
            <feDisplacementMap in="SourceGraphic" in2="t" scale="7" />
          </filter>
        </defs>
        {/* notebook lines + margin + holes */}
        {Array.from({ length: 34 }).map((_, i) => (
          <line
            key={i}
            x1={0}
            y1={160 + i * 52}
            x2={W}
            y2={160 + i * 52}
            stroke="#b9d3f2"
            strokeWidth={3}
          />
        ))}
        <line
          x1={150}
          y1={0}
          x2={150}
          y2={H}
          stroke="#f2a5a5"
          strokeWidth={4}
        />
        {[300, 900, 1500].map((y) => (
          <circle key={y} cx={70} cy={y} r={22} fill="#e9e4d6" />
        ))}
        <g filter="url(#wobble)">
          {/* highlighter + title */}
          <rect
            x={220}
            y={250}
            width={680}
            height={90}
            fill="rgba(255,226,60,0.75)"
            transform="rotate(-2 560 295)"
          />
          <text
            x={230}
            y={220}
            fontFamily="Patrick Hand"
            fontSize={60}
            fill={ink}
          >
            Tipe pemain no. 1 →
          </text>
          <text
            x={230}
            y={330}
            fontFamily="Permanent Marker"
            fontSize={110}
            fill={ink}
          >
            SI NGEGAS
          </text>
          {/* pitch doodle */}
          <path
            d="M190 1340 Q560 1320 1010 1345"
            stroke={ink}
            strokeWidth={6}
            fill="none"
          />
          <path
            d="M780 1340 L780 1150 L1000 1150 L1000 1340"
            stroke={ink}
            strokeWidth={6}
            fill="none"
          />
          {Array.from({ length: 6 }).map((_, i) => (
            <line
              key={i}
              x1={790 + i * 36}
              y1={1160}
              x2={790 + i * 36}
              y2={1335}
              stroke={ink}
              strokeWidth={2}
              opacity={0.5}
            />
          ))}
          <BallHead x={360} y={1340} s={1.15} num={10} shout />
          <BallHead x={720} y={1340} s={0.95} num={7} />
          <g transform="translate(560 1310)">
            <circle r={28} fill="#fffdf4" stroke={ink} strokeWidth={5} />
            <polygon points="0,-12 11,-4 7,10 -7,10 -11,-4" fill={ink} />
          </g>
          {/* scribbled speech + arrows + notes in margin */}
          <path
            d="M170 700 Q170 600 360 600 Q560 600 560 690 Q560 780 380 780 L340 850 L345 780 Q170 780 170 700 Z"
            stroke={ink}
            strokeWidth={6}
            fill="none"
          />
          <text
            x={365}
            y={712}
            textAnchor="middle"
            fontFamily="Permanent Marker"
            fontSize={70}
            fill="#d23a3a"
          >
            OPER!!
          </text>
          <path
            d="M640 760 q80 -60 150 20"
            stroke="#d23a3a"
            strokeWidth={5}
            fill="none"
          />
          <text
            x={700}
            y={720}
            fontFamily="Patrick Hand"
            fontSize={46}
            fill="#d23a3a"
          >
            temen jadi takut :(
          </text>
          <text
            x={175}
            y={1460}
            fontFamily="Patrick Hand"
            fontSize={44}
            fill={ink}
            transform="rotate(-3 175 1460)"
          >
            *jangan ditiru ya bapak-bapak
          </text>
          {/* little stars doodles */}
          {[
            [930, 560],
            [880, 960],
          ].map(([x, y], i) => (
            <path
              key={i}
              d={`M${x} ${y - 24} L${x + 7} ${y - 6} L${x + 26} ${y - 6} L${x + 10} ${y + 6} L${x + 16} ${y + 24} L${x} ${y + 12} L${x - 16} ${y + 24} L${x - 10} ${y + 6} L${x - 26} ${y - 6} L${x - 7} ${y - 6} Z`}
              stroke={ink}
              strokeWidth={4}
              fill="none"
            />
          ))}
        </g>
      </svg>
      <Label
        text="H. CORETAN PULPEN"
        sub="karakter 'kepala bola' digambar di buku tulis"
        color="#fffdf4"
        bg={ink}
        font="Permanent Marker"
        size={56}
      />
    </AbsoluteFill>
  );
};
