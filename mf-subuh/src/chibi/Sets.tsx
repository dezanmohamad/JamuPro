import React from "react";
import { AbsoluteFill, random, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
import {
  Chibi,
  ChibiDefs,
  kitColors,
  kitKeeper,
  kitMF,
  mix,
  OUT,
  PECI_DEF,
  POSES,
} from "./Chibi";
import {
  BagP,
  BallP,
  BenchP,
  BibP,
  BootP,
  Bunting,
  C,
  CardsP,
  ClockP,
  ConeP,
  F,
  FloodP,
  GoalP,
  House,
  KneeP,
  Mosque,
  PALETTE,
  Palm,
  PhoneP,
  SandalP,
  ScoreP,
  Stars,
  TumblerP,
  WhistleP,
} from "./Props";

loadFont({
  family: "Archivo Black",
  url: staticFile("fonts/ArchivoBlack.woff2"),
});
loadFont({
  family: "Montserrat",
  url: staticFile("fonts/Montserrat-800.woff2"),
  weight: "800",
});

const KITS = [
  kitMF(10),
  kitMF(7, "#a86b3c"),
  kitMF(4, "#d49a5d", "#6b665f"),
  kitKeeper(),
  { ...kitMF(11, "#f1c27d"), shirt: C.red, socks: C.red },
];
const ALL = [...PALETTE, ...KITS.flatMap(kitColors)];
const Defs: React.FC = () => (
  <>
    <ChibiDefs colors={ALL} />
    <defs>
      {PECI_DEF}
      <filter id="dof">
        <feGaussianBlur stdDeviation="4" />
      </filter>
      <pattern
        id="fence"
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
    </defs>
  </>
);
const Title: React.FC<{ t: string; s: string; dark?: boolean }> = ({
  t,
  s,
  dark,
}) => (
  <div
    style={{
      position: "absolute",
      top: 70,
      left: 0,
      right: 0,
      textAlign: "center",
    }}
  >
    <div
      style={{
        fontFamily: "Archivo Black",
        fontSize: 58,
        color: dark ? "#fff" : C.navy,
        WebkitTextStroke: dark ? "10px #14244a" : undefined,
        paintOrder: "stroke fill",
      }}
    >
      {t}
    </div>
    <div
      style={{
        fontFamily: "Montserrat",
        fontWeight: 800,
        fontSize: 30,
        color: dark ? C.yellow : C.blue,
        marginTop: 6,
      }}
    >
      {s}
    </div>
  </div>
);

// ================================================================== PROPS SHEET
const ITEMS: [string, React.ReactNode, number][] = [
  ["Bola", <BallP key="a" r={70} />, -70],
  ["Gawang futsal", <GoalP key="b" w={240} h={140} net="#b9c3d4" />, 0],
  ["Kerucut", <ConeP key="c" />, 0],
  ["Tumbler", <TumblerP key="d" />, 0],
  ["Sepatu bola", <BootP key="e" />, -10],
  ["Rompi latihan", <BibP key="f" />, 0],
  ["Peluit", <WhistleP key="g" />, 0],
  ["Kartu", <CardsP key="h" />, 0],
  ["Tas olahraga", <BagP key="i" />, 0],
  ["Sandal jepit", <SandalP key="j" />, 0],
  ["Deker + koyo", <KneeP key="k" />, 0],
  ["Grup WA", <PhoneP key="l" />, 0],
  ["Jam dinding", <ClockP key="m" h={4} m={0} />, -70],
  ["Papan skor", <ScoreP key="n" />, 0],
  ["Bangku cadangan", <BenchP key="o" w={220} />, 0],
  [
    "Lampu sorot",
    <g key="p" transform="translate(0 40) scale(0.42)">
      <FloodP h={420} />
    </g>,
    0,
  ],
];

export const PropsSheet: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        "radial-gradient(circle at 50% 30%, #fdfbf5 0%, #e3ece6 100%)",
    }}
  >
    <svg width={1080} height={1920}>
      <Defs />
      {ITEMS.map(([label, node, dy], i) => {
        const cx = 140 + (i % 4) * 267;
        const cy = 520 + Math.floor(i / 4) * 360;
        return (
          <g key={label}>
            <rect
              x={cx - 120}
              y={cy - 230}
              width={240}
              height={300}
              rx={28}
              fill="#ffffff"
              stroke="rgba(20,36,74,0.08)"
              strokeWidth={3}
            />
            <ellipse
              cx={cx}
              cy={cy + 8}
              rx={80}
              ry={12}
              fill="rgba(0,0,0,0.1)"
            />
            <g transform={`translate(${cx} ${cy + dy})`}>{node}</g>
            <text
              x={cx}
              y={cy + 52}
              textAnchor="middle"
              fontFamily="Montserrat"
              fontWeight={800}
              fontSize={24}
              fill={C.navy}
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
    <Title
      t="PROPERTI FUN FOOTBALL"
      s="gaya sama dengan karakter: garis tepi, gradasi, bentuk membulat"
    />
  </AbsoluteFill>
);

// ================================================================== BG 1: FUTSAL MALAM
export const BgFutsal: React.FC = () => (
  <AbsoluteFill>
    <svg width={1080} height={1920}>
      <Defs />
      <defs>
        <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070d26" />
          <stop offset="100%" stopColor="#2a3b78" />
        </linearGradient>
        <linearGradient id="court" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e7a50" />
          <stop offset="100%" stopColor="#34ac6c" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#nightSky)" />
      <Stars />
      <path
        d="M880 230 a60 60 0 1 0 0.1 0 a46 46 0 1 1 -0.1 0"
        fill="#fff3c4"
      />
      {/* far: city skyline (blurred = depth) */}
      <g filter="url(#dof)">
        {[
          [-20, 200, 420],
          [170, 150, 520],
          [330, 190, 380],
          [520, 160, 560],
          [690, 200, 440],
          [880, 220, 500],
        ].map(([x, w, h], i) => (
          <g key={i}>
            <rect x={x} y={900 - h} width={w} height={h} fill="#1a2550" />
            {Array.from({ length: 20 }).map((_, k) => (
              <rect
                key={k}
                x={x + 16 + (k % 4) * 44}
                y={900 - h + 26 + Math.floor(k / 4) * 60}
                width={20}
                height={28}
                fill={random(`w${i}-${k}`) < 0.5 ? "#ffd98a" : "#2b3766"}
              />
            ))}
          </g>
        ))}
      </g>
      {/* mid: masjid next door */}
      <Mosque x={170} base={900} s={0.8} dome={C.blue} lit />
      {/* fence + posts */}
      <rect x={0} y={640} width={1080} height={340} fill="url(#fence)" />
      {[60, 360, 660, 960].map((x) => (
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
        x={0}
        y={626}
        width={1080}
        height={12}
        fill={F(C.silver)}
        stroke={OUT}
        strokeWidth={2.5}
      />
      <g transform="translate(760 780)">
        <ScoreP />
      </g>
      {/* lights with rays */}
      {[40, 1040].map((x) => (
        <g key={x}>
          <polygon
            points={`${x},420 ${x - 320},1500 ${x + 320},1500`}
            fill="rgba(255,250,215,0.06)"
          />
          <g transform={`translate(${x} 980)`}>
            <FloodP h={560} />
          </g>
        </g>
      ))}
      {/* court */}
      <polygon points="0,980 1080,980 1080,1920 0,1920" fill="url(#court)" />
      <polygon
        points="-300,1920 400,980 680,980 1380,1920"
        fill="rgba(255,255,255,0.05)"
      />
      <g stroke="#fff" strokeWidth={8} fill="none">
        <line x1={0} y1={1030} x2={1080} y2={1030} />
        <path d="M200 1030 Q540 1250 880 1030" />
        <line x1={540} y1={1030} x2={540} y2={1920} opacity={0.6} />
      </g>
      <g transform="translate(540 1010)">
        <GoalP w={400} h={230} />
      </g>
      {/* side props */}
      <g transform="translate(230 1520)">
        <BenchP />
      </g>
      <g transform="translate(70 1520) scale(0.8)">
        <BagP />
      </g>
      <g transform="translate(250 1440) scale(0.7)">
        <TumblerP />
      </g>
      <g transform="translate(940 1760) scale(0.8)">
        <ConeP />
      </g>
      {/* characters for scale */}
      <Chibi
        kit={KITS[0]}
        pose={POSES.run}
        x={560}
        y={1640}
        s={0.85}
        hair="spiky"
      />
      <Chibi
        kit={KITS[2]}
        pose={POSES.tired}
        x={820}
        y={1560}
        s={0.8}
        hair="peci"
        build="belly"
        flip
      />
      <g transform="translate(660 1640)">
        <BallP r={34} />
      </g>
    </svg>
    <Title
      t="LATAR 1: FUTSAL MALAM"
      s="kota (blur) · masjid · pagar · lampu · lapangan"
      dark
    />
  </AbsoluteFill>
);

// ================================================================== BG 2: KAMPUNG SORE
export const BgKampung: React.FC = () => (
  <AbsoluteFill>
    <svg width={1080} height={1920}>
      <Defs />
      <defs>
        <linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff9f5a" />
          <stop offset="100%" stopColor="#ffe4ad" />
        </linearGradient>
        <radialGradient id="sun">
          <stop offset="0%" stopColor="#fffbe0" />
          <stop offset="60%" stopColor="#ffe9a0" />
          <stop offset="100%" stopColor="rgba(255,233,160,0)" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#duskSky)" />
      <circle cx={780} cy={620} r={220} fill="url(#sun)" />
      {/* far hills (blur) */}
      <g filter="url(#dof)">
        <polygon points="-200,1000 120,700 440,1000" fill="#c98aa0" />
        <polygon points="260,1000 640,640 1020,1000" fill="#b77a98" />
        <polygon points="780,1000 1080,760 1380,1000" fill="#c98aa0" />
      </g>
      <Bunting y={520} />
      {/* power line */}
      <line x1={-20} y1={760} x2={1100} y2={740} stroke={OUT} strokeWidth={3} />
      {[90, 640].map((x) => (
        <g key={x}>
          <rect
            x={x - 7}
            y={720}
            width={14}
            height={300}
            fill={F(C.silver)}
            stroke={OUT}
            strokeWidth={2.5}
          />
          <rect
            x={x - 44}
            y={730}
            width={88}
            height={10}
            fill={F(C.silver)}
            stroke={OUT}
            strokeWidth={2}
          />
        </g>
      ))}
      {/* houses + musholla + toa */}
      <House x={-40} base={1010} w={170} h={140} wall="#f1e3c6" />
      <Palm x={200} base={1010} />
      <House x={240} base={1010} w={180} h={150} wall="#d8ecf0" />
      <Mosque x={720} base={1010} s={0.75} dome={C.green} />
      <g>
        <rect
          x={1000}
          y={680}
          width={12}
          height={330}
          fill={F(C.silver)}
          stroke={OUT}
          strokeWidth={2.5}
        />
        <path
          d="M1004 684 L956 660 Q948 690 956 720 L1004 698 Z"
          fill={F(C.white)}
          stroke={OUT}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <ellipse
          cx={956}
          cy={690}
          rx={8}
          ry={30}
          fill={F(C.silver)}
          stroke={OUT}
          strokeWidth={3}
        />
      </g>
      {/* dirt field with grass edge */}
      <rect x={0} y={1000} width={1080} height={920} fill={F(C.dirt)} />
      {Array.from({ length: 34 }).map((_, i) => (
        <ellipse
          key={i}
          cx={random(`dx${i}`) * 1080}
          cy={1060 + random(`dy${i}`) * 820}
          rx={30 + random(`dr${i}`) * 60}
          ry={10 + random(`dq${i}`) * 14}
          fill={random(`dc${i}`) < 0.5 ? mix(C.dirt, -0.12) : mix(C.dirt, 0.12)}
        />
      ))}
      <path
        d={`M0 1000 ${Array.from({ length: 28 })
          .map(
            (_, i) =>
              `L${i * 40 + 10} 970 L${i * 40 + 20} 1000 L${i * 40 + 30} 975 L${i * 40 + 40} 1000`,
          )
          .join(" ")} L1080 1030 L0 1030 Z`}
        fill={F(C.grass)}
        stroke={OUT}
        strokeWidth={2.5}
      />
      {/* sandal goals */}
      {[140, 940].map((x) => (
        <g key={x}>
          <g transform={`translate(${x - 80} 1500) scale(0.45)`}>
            <SandalP color={C.blue} />
          </g>
          <g transform={`translate(${x + 80} 1500) scale(0.45)`}>
            <SandalP color={C.green} />
          </g>
        </g>
      ))}
      {/* kids for scale */}
      <Chibi
        kit={KITS[4]}
        pose={POSES.run}
        x={430}
        y={1600}
        s={0.72}
        build="kid"
      />
      <Chibi
        kit={{ ...KITS[4], shirt: C.yellow, socks: C.yellow, num: 5 }}
        pose={POSES.cheer}
        x={660}
        y={1570}
        s={0.7}
        build="kid"
        hair="curly"
      />
      <g transform="translate(540 1620)">
        <BallP r={30} />
      </g>
    </svg>
    <Title
      t="LATAR 2: KAMPUNG SORE"
      s="bukit (blur) · umbul-umbul · rumah · musholla · lapangan tanah"
    />
  </AbsoluteFill>
);

// ================================================================== BG 3: HALAMAN MASJID
export const BgMasjid: React.FC = () => (
  <AbsoluteFill>
    <svg width={1080} height={1920}>
      <Defs />
      <defs>
        <linearGradient id="mSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#060b20" />
          <stop offset="100%" stopColor="#24356e" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#mSky)" />
      <Stars n={80} maxY={900} />
      <path
        d="M840 300 a70 70 0 1 0 0.1 0 a55 55 0 1 1 -0.1 0"
        fill="#fff3c4"
      />
      <g filter="url(#dof)">
        <Palm x={-30} base={1160} h={420} />
        <Palm x={1100} base={1160} h={440} />
      </g>
      <Mosque x={500} base={1160} s={1.7} dome={C.blue} lit />
      {/* courtyard + path */}
      <rect
        x={0}
        y={1150}
        width={1080}
        height={770}
        fill={F(mix(C.green, -0.2))}
      />
      <polygon
        points="430,1150 650,1150 900,1920 180,1920"
        fill={F(C.silver)}
        stroke={OUT}
        strokeWidth={3}
      />
      {[260, 820].map((x) => (
        <g key={x}>
          <circle cx={x} cy={980} r={90} fill="rgba(255,233,168,0.18)" />
          <rect
            x={x - 7}
            y={985}
            width={14}
            height={180}
            fill={F(C.silver)}
            stroke={OUT}
            strokeWidth={2.5}
          />
          <circle
            cx={x}
            cy={978}
            r={22}
            fill="#ffe9a8"
            stroke={OUT}
            strokeWidth={3}
          />
        </g>
      ))}
      {/* sandals lined up at the door */}
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i} transform={`translate(${398 + i * 40} 1176) scale(0.22)`}>
          <SandalP color={[C.blue, C.green, C.red, C.yellow][i % 4]} />
        </g>
      ))}
      {/* characters walking in */}
      <Chibi
        kit={KITS[0]}
        pose={POSES.stand}
        x={470}
        y={1560}
        s={0.75}
        hair="peci"
      />
      <Chibi
        kit={KITS[1]}
        pose={POSES.stand}
        x={640}
        y={1600}
        s={0.78}
        hair="peci"
      />
      <Chibi
        kit={KITS[4]}
        pose={POSES.stand}
        x={560}
        y={1700}
        s={0.6}
        hair="peci"
        build="kid"
      />
    </svg>
    <Title
      t="LATAR 3: HALAMAN MASJID"
      s="bulan sabit · masjid berlampu · lampu taman · sandal di pintu"
      dark
    />
  </AbsoluteFill>
);
