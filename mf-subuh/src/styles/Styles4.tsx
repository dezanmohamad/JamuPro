import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";

loadFont({
  family: "Fredoka",
  url: staticFile("fonts/Fredoka.woff2"),
  weight: "700",
});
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

const Label: React.FC<{
  text: string;
  sub: string;
  color: string;
  bg: string;
  font: string;
  size?: number;
}> = ({ text, sub, color, bg, font, size = 56 }) => (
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

// ================================================================== M. PICTOGRAM
/** Olympic-style pictogram: head circle + thick limb strokes */
const Picto: React.FC<{
  x: number;
  y: number;
  s?: number;
  c: string;
  pose: "shout" | "scared";
}> = ({ x, y, s = 1, c, pose }) => {
  const limb = {
    stroke: c,
    strokeWidth: 46,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={pose === "shout" ? 10 : 0} cy={-420} r={50} fill={c} />
      <path
        d={pose === "shout" ? "M0 -340 L-10 -180" : "M0 -340 L0 -180"}
        {...limb}
        strokeWidth={70}
      />
      {pose === "shout" ? (
        <>
          <path d="M-10 -320 L-100 -400 L-120 -470" {...limb} />
          <path d="M-10 -320 L90 -300 L150 -340" {...limb} />
          <path d="M-10 -180 L-70 -90 L-90 0" {...limb} />
          <path d="M-10 -180 L50 -90 L60 0" {...limb} />
        </>
      ) : (
        <>
          <path d="M0 -320 L-95 -360 L-110 -440" {...limb} />
          <path d="M0 -320 L95 -360 L110 -440" {...limb} />
          <path d="M0 -180 L-40 -90 L-50 0" {...limb} />
          <path d="M0 -180 L40 -90 L50 0" {...limb} />
        </>
      )}
    </g>
  );
};

export const StylePicto: React.FC = () => (
  <AbsoluteFill style={{ background: BLUE }}>
    <svg width={W} height={H}>
      <circle cx={540} cy={1150} r={430} fill="#2b70ec" />
      <circle cx={540} cy={1150} r={300} fill="#3a7cf2" />
      <Picto x={360} y={1460} s={1.05} c="#ffffff" pose="shout" />
      <Picto x={760} y={1460} s={0.95} c="#ffd23f" pose="scared" />
      <circle cx={560} cy={1430} r={34} fill="#ffffff" />
      {/* shout marks */}
      <path
        d="M210 900 l-40 -50 M260 880 l0 -64 M310 900 l40 -50"
        stroke="#ffffff"
        strokeWidth={16}
        strokeLinecap="round"
      />
      <path
        d="M880 960 l20 -40 M905 990 l40 -20"
        stroke="#ffd23f"
        strokeWidth={14}
        strokeLinecap="round"
      />
      <line
        x1={120}
        y1={1470}
        x2={960}
        y2={1470}
        stroke="#ffffff"
        strokeWidth={8}
      />
      <text
        x={540}
        y={270}
        textAnchor="middle"
        fontFamily="Archivo Black"
        fontSize={56}
        fill="#ffd23f"
      >
        TIPE 1
      </text>
      <text
        x={540}
        y={410}
        textAnchor="middle"
        fontFamily="Archivo Black"
        fontSize={140}
        fill="#ffffff"
      >
        NGEGAS
      </text>
      <text
        x={540}
        y={500}
        textAnchor="middle"
        fontFamily="Archivo Black"
        fontSize={44}
        fill="#9fc0ff"
      >
        “OPER!!” — sambil teriak
      </text>
    </svg>
    <Label
      text="M. PIKTOGRAM"
      sub="seperti ikon Olimpiade: kepala bulat + garis tebal"
      color={BLUE}
      bg="#ffd23f"
      font="Archivo Black"
      size={48}
    />
  </AbsoluteFill>
);

// ================================================================== N. BEAN MASCOTS
const Bean: React.FC<{
  x: number;
  y: number;
  s?: number;
  c: string;
  num: number;
  mood: "angry" | "scared";
  tilt?: number;
}> = ({ x, y, s = 1, c, num, mood, tilt = 0 }) => {
  const line = "#22223a";
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
      <ellipse cx={0} cy={8} rx={110} ry={20} fill="rgba(0,0,0,0.12)" />
      <rect x={-50} y={-50} width={26} height={50} rx={13} fill={line} />
      <rect x={24} y={-50} width={26} height={50} rx={13} fill={line} />
      {/* one bean-shaped body: head + jersey together */}
      <path
        d="M-100 -150 C-110 -330 -60 -420 0 -420 C60 -420 110 -330 100 -150 C95 -60 -95 -60 -100 -150 Z"
        fill="#f5c89a"
        stroke={line}
        strokeWidth={8}
      />
      <path
        d="M-104 -190 C-60 -170 60 -170 104 -190 C100 -60 -100 -60 -104 -190 Z"
        fill={c}
        stroke={line}
        strokeWidth={8}
      />
      <text
        x={0}
        y={-100}
        textAnchor="middle"
        fontFamily="Fredoka"
        fontWeight={700}
        fontSize={56}
        fill="#fff"
      >
        {num}
      </text>
      <path
        d="M-62 -380 Q0 -420 62 -380 L58 -404 Q0 -440 -58 -404 Z"
        fill={line}
      />
      {mood === "angry" ? (
        <>
          <path
            d="M-56 -320 l36 12 M56 -320 l-36 12"
            stroke={line}
            strokeWidth={9}
            strokeLinecap="round"
          />
          <circle cx={-34} cy={-290} r={9} fill={line} />
          <circle cx={34} cy={-290} r={9} fill={line} />
          <path
            d="M-26 -250 Q0 -210 26 -250 Z"
            fill="#c0392b"
            stroke={line}
            strokeWidth={6}
            strokeLinejoin="round"
          />
          <path
            d="M-150 -300 L-110 -230"
            stroke={line}
            strokeWidth={22}
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <circle
            cx={-34}
            cy={-296}
            r={14}
            fill="#fff"
            stroke={line}
            strokeWidth={5}
          />
          <circle
            cx={34}
            cy={-296}
            r={14}
            fill="#fff"
            stroke={line}
            strokeWidth={5}
          />
          <circle cx={-34} cy={-296} r={5} fill={line} />
          <circle cx={34} cy={-296} r={5} fill={line} />
          <path
            d="M-18 -246 q9 -8 18 0 q9 8 18 0"
            stroke={line}
            strokeWidth={6}
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M84 -350 q12 24 0 34 q-12 -10 0 -34"
            fill="#7fd0ff"
            stroke={line}
            strokeWidth={4}
          />
        </>
      )}
      <circle cx={-62} cy={-262} r={14} fill="rgba(255,110,110,0.4)" />
      <circle cx={62} cy={-262} r={14} fill="rgba(255,110,110,0.4)" />
    </g>
  );
};

export const StyleBean: React.FC = () => (
  <AbsoluteFill style={{ background: "#fdf0e6" }}>
    <svg width={W} height={H}>
      <rect x={0} y={1100} width={W} height={820} fill="#bfe8c3" />
      <path
        d="M0 1100 Q540 1060 1080 1100"
        stroke="#22223a"
        strokeWidth={8}
        fill="none"
      />
      <rect
        x={760}
        y={950}
        width={240}
        height={160}
        rx={20}
        fill="none"
        stroke="#22223a"
        strokeWidth={10}
      />
      <circle cx={880} cy={430} r={90} fill="#ffd166" />
      <Bean x={330} y={1520} s={1.1} c={BLUE} num={10} mood="angry" tilt={-4} />
      <Bean x={780} y={1500} s={0.95} c={BLUE} num={7} mood="scared" tilt={5} />
      <g transform="translate(560 1480)">
        <circle r={34} fill="#fff" stroke="#22223a" strokeWidth={7} />
        <polygon points="0,-14 13,-4 8,11 -8,11 -13,-4" fill="#22223a" />
      </g>
      <g>
        <rect
          x={110}
          y={790}
          width={360}
          height={130}
          rx={65}
          fill="#fff"
          stroke="#22223a"
          strokeWidth={8}
        />
        <path
          d="M260 916 L300 990 L320 916"
          fill="#fff"
          stroke="#22223a"
          strokeWidth={8}
          strokeLinejoin="round"
        />
        <rect x={250} y={906} width={80} height={14} fill="#fff" />
        <text
          x={290}
          y={880}
          textAnchor="middle"
          fontFamily="Fredoka"
          fontWeight={700}
          fontSize={70}
          fill="#e8402f"
        >
          OPER!!
        </text>
      </g>
      <rect x={160} y={180} width={760} height={260} rx={130} fill={BLUE} />
      <text
        x={540}
        y={280}
        textAnchor="middle"
        fontFamily="Fredoka"
        fontWeight={700}
        fontSize={54}
        fill="#ffd166"
      >
        TIPE 1
      </text>
      <text
        x={540}
        y={395}
        textAnchor="middle"
        fontFamily="Fredoka"
        fontWeight={700}
        fontSize={112}
        fill="#fff"
      >
        Si Ngegas
      </text>
    </svg>
    <Label
      text="N. MASKOT KACANG"
      sub="badan+kepala satu bentuk kacang, garis tebal, warna pastel"
      color="#fff"
      bg="#22223a"
      font="Fredoka"
    />
  </AbsoluteFill>
);

// ================================================================== O. MONOLINE
const Mono: React.FC<{
  x: number;
  y: number;
  s?: number;
  c: string;
  num: number;
  shout?: boolean;
}> = ({ x, y, s = 1, c, num, shout }) => {
  const st = {
    stroke: c,
    strokeWidth: 7,
    fill: "none",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* one continuous-looking line figure */}
      <path
        d={
          shout
            ? "M-70 0 L-40 -150 L0 -170 L40 -150 L70 0 M-40 -150 L-55 -330 Q0 -350 55 -330 L40 -150 M-55 -330 L-130 -430 M55 -330 L140 -300"
            : "M-60 0 L-35 -150 L0 -165 L35 -150 L60 0 M-35 -150 L-50 -330 Q0 -350 50 -330 L35 -150 M-50 -330 L-40 -440 M50 -330 L40 -440"
        }
        {...st}
      />
      <circle cx={0} cy={-420} r={62} {...st} />
      <path d="M-50 -455 Q0 -500 50 -455" {...st} />
      {shout ? (
        <>
          <path d="M-30 -428 l16 6 M30 -428 l-16 6" {...st} strokeWidth={5} />
          <ellipse cx={0} cy={-388} rx={14} ry={11} {...st} strokeWidth={5} />
        </>
      ) : (
        <>
          <circle cx={-20} cy={-425} r={4} fill={c} />
          <circle cx={20} cy={-425} r={4} fill={c} />
          <path d="M-12 -388 q12 -10 24 0" {...st} strokeWidth={5} />
        </>
      )}
      <text
        x={0}
        y={-220}
        textAnchor="middle"
        fontFamily="Fredoka"
        fontWeight={700}
        fontSize={72}
        fill="none"
        stroke={c}
        strokeWidth={3}
      >
        {num}
      </text>
    </g>
  );
};

export const StyleMono: React.FC = () => {
  const bg = "#ff6b4a";
  const ink = "#fff7ef";
  return (
    <AbsoluteFill style={{ background: bg }}>
      <svg width={W} height={H}>
        <circle
          cx={540}
          cy={1200}
          r={420}
          fill="none"
          stroke={ink}
          strokeWidth={5}
          opacity={0.4}
        />
        <line
          x1={80}
          y1={1500}
          x2={1000}
          y2={1500}
          stroke={ink}
          strokeWidth={6}
        />
        <path
          d="M780 1500 L780 1300 L990 1300 L990 1500"
          stroke={ink}
          strokeWidth={6}
          fill="none"
        />
        <Mono x={330} y={1500} s={1.1} c={ink} num={10} shout />
        <Mono x={720} y={1500} s={0.95} c={ink} num={7} />
        <circle
          cx={540}
          cy={1472}
          r={28}
          fill="none"
          stroke={ink}
          strokeWidth={6}
        />
        <path
          d="M120 820 Q120 740 270 740 Q420 740 420 810 Q420 880 290 880 L260 930 L262 880 Q120 880 120 820 Z"
          stroke={ink}
          strokeWidth={6}
          fill="none"
        />
        <text
          x={270}
          y={835}
          textAnchor="middle"
          fontFamily="Fredoka"
          fontWeight={700}
          fontSize={64}
          fill={ink}
        >
          OPER!!
        </text>
        <text
          x={90}
          y={280}
          fontFamily="Fredoka"
          fontWeight={700}
          fontSize={58}
          fill={ink}
          opacity={0.8}
        >
          tipe 1 —
        </text>
        <text
          x={90}
          y={420}
          fontFamily="Fredoka"
          fontWeight={700}
          fontSize={150}
          fill={ink}
        >
          si ngegas.
        </text>
      </svg>
      <Label
        text="O. GARIS TUNGGAL"
        sub="cuma garis putih di atas 1 warna latar, rapi & elegan"
        color={bg}
        bg="#fff7ef"
        font="Fredoka"
      />
    </AbsoluteFill>
  );
};

// ================================================================== P. GEOMETRIC FLAT
const Geo: React.FC<{
  x: number;
  y: number;
  s?: number;
  num: number;
  skin: string;
  shout?: boolean;
}> = ({ x, y, s = 1, num, skin, shout }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* legs: two tall rectangles */}
    <rect x={-46} y={-170} width={36} height={170} fill="#22223a" />
    <rect x={10} y={-170} width={36} height={170} fill="#22223a" />
    {/* body: big square jersey */}
    <rect x={-80} y={-360} width={160} height={200} rx={8} fill={BLUE} />
    <text
      x={0}
      y={-238}
      textAnchor="middle"
      fontFamily="Archivo Black"
      fontSize={72}
      fill="#fff"
    >
      {num}
    </text>
    {/* arms: half circles / bars */}
    {shout ? (
      <rect
        x={-118}
        y={-470}
        width={34}
        height={150}
        rx={17}
        fill={skin}
        transform="rotate(-25 -101 -320)"
      />
    ) : (
      <rect x={-114} y={-350} width={34} height={140} rx={17} fill={skin} />
    )}
    <rect x={80} y={-350} width={34} height={140} rx={17} fill={skin} />
    {/* head: perfect circle with half-circle cap */}
    <circle cx={0} cy={-440} r={76} fill={skin} />
    <path d="M-76 -450 A76 76 0 0 1 76 -450 Z" fill="#22223a" />
    {shout ? (
      <>
        <rect
          x={-40}
          y={-438}
          width={26}
          height={8}
          fill="#22223a"
          transform="rotate(15 -27 -434)"
        />
        <rect
          x={14}
          y={-438}
          width={26}
          height={8}
          fill="#22223a"
          transform="rotate(-15 27 -434)"
        />
        <path d="M-24 -400 A24 24 0 0 0 24 -400 Z" fill="#22223a" />
      </>
    ) : (
      <>
        <circle cx={-26} cy={-428} r={8} fill="#22223a" />
        <circle cx={26} cy={-428} r={8} fill="#22223a" />
        <rect x={-14} y={-396} width={28} height={6} fill="#22223a" />
      </>
    )}
  </g>
);

export const StyleGeo: React.FC = () => (
  <AbsoluteFill style={{ background: "#f4ede1" }}>
    <svg width={W} height={H}>
      {/* bold geometric backdrop */}
      <rect x={0} y={1080} width={W} height={840} fill="#2f9e6a" />
      <circle cx={860} cy={520} r={170} fill="#ff6b4a" />
      <rect x={60} y={720} width={300} height={360} fill="#ffd23f" />
      <path d="M380 1080 L560 760 L740 1080 Z" fill="#22223a" />
      <rect
        x={780}
        y={900}
        width={240}
        height={180}
        fill="none"
        stroke="#fff"
        strokeWidth={14}
      />
      <Geo x={330} y={1560} s={1.0} num={10} skin="#e0ac69" shout />
      <Geo x={790} y={1540} s={0.88} num={7} skin="#c68642" />
      <circle cx={560} cy={1525} r={36} fill="#fff" />
      <circle cx={560} cy={1525} r={12} fill="#22223a" />
      {/* speech: simple rect + triangle */}
      <rect x={110} y={820} width={380} height={130} fill="#fff" />
      <path d="M280 948 L320 1010 L340 948 Z" fill="#fff" />
      <text
        x={300}
        y={910}
        textAnchor="middle"
        fontFamily="Archivo Black"
        fontSize={66}
        fill="#ff6b4a"
      >
        OPER!!
      </text>
      <rect x={80} y={190} width={120} height={120} fill="#ff6b4a" />
      <text
        x={140}
        y={276}
        textAnchor="middle"
        fontFamily="Archivo Black"
        fontSize={80}
        fill="#fff"
      >
        1
      </text>
      <text
        x={230}
        y={250}
        fontFamily="Archivo Black"
        fontSize={60}
        fill="#22223a"
      >
        SI
      </text>
      <text
        x={80}
        y={430}
        fontFamily="Archivo Black"
        fontSize={140}
        fill="#22223a"
      >
        NGEGAS
      </text>
    </svg>
    <Label
      text="P. GEOMETRIS FLAT"
      sub="dibangun dari lingkaran, kotak & segitiga, warna berani"
      color="#fff"
      bg="#22223a"
      font="Archivo Black"
      size={48}
    />
  </AbsoluteFill>
);
