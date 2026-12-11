import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
import {
  Chibi,
  ChibiDefs,
  ChibiKit,
  kitColors,
  kitKeeper,
  kitMF,
  PECI_DEF,
  POSES,
  Hair,
  Build,
} from "./Chibi";

loadFont({
  family: "Archivo Black",
  url: staticFile("fonts/ArchivoBlack.woff2"),
});
loadFont({
  family: "Montserrat",
  url: staticFile("fonts/Montserrat-800.woff2"),
  weight: "800",
});

type Cell = {
  kit: ChibiKit;
  pose: keyof typeof POSES;
  hair: Hair;
  build: Build;
  label: string;
  rot?: number;
};
const CELLS: Cell[] = [
  {
    kit: kitMF(10),
    pose: "stand",
    hair: "short",
    build: "normal",
    label: "Berdiri",
  },
  {
    kit: kitMF(7, "#a86b3c"),
    pose: "cheer",
    hair: "curly",
    build: "slim",
    label: "Selebrasi",
  },
  {
    kit: kitMF(4, "#d49a5d", "#6b665f"),
    pose: "scared",
    hair: "peci",
    build: "belly",
    label: "Kaget",
  },
  {
    kit: kitMF(9, "#c68642"),
    pose: "shout",
    hair: "spiky",
    build: "normal",
    label: "Teriak",
  },
  {
    kit: kitKeeper(),
    pose: "dive",
    hair: "short",
    build: "normal",
    label: "Kiper melompat",
    rot: -62,
  },
  {
    kit: { ...kitMF(11, "#f1c27d"), shirt: "#e8463c", socks: "#e8463c" },
    pose: "run",
    hair: "short",
    build: "kid",
    label: "Anak-anak lari",
  },
];

export const ChibiSheet: React.FC = () => {
  const colors = CELLS.flatMap((c) => kitColors(c.kit));
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 35%, #fdfbf5 0%, #e8efe9 100%)",
      }}
    >
      <svg width={1080} height={1920}>
        <ChibiDefs colors={colors} />
        <defs>{PECI_DEF}</defs>
        <text
          x={540}
          y={150}
          textAnchor="middle"
          fontFamily="Archivo Black"
          fontSize={62}
          fill="#14244a"
        >
          KARAKTER CHIBI 2.5D
        </text>
        <text
          x={540}
          y={210}
          textAnchor="middle"
          fontFamily="Montserrat"
          fontWeight={800}
          fontSize={32}
          fill="#1f63e0"
        >
          tanpa wajah · jersey lengkap · shading lembut
        </text>
        {CELLS.map((c, i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const cx = 190 + col * 350;
          const cy = 820 + row * 720;
          return (
            <g key={i}>
              <ellipse
                cx={cx}
                cy={cy + 10}
                rx={140}
                ry={26}
                fill="rgba(20,36,74,0.06)"
              />
              <Chibi
                kit={c.kit}
                pose={POSES[c.pose]}
                x={c.rot ? cx + 120 : cx}
                y={c.rot ? cy - 120 : cy}
                s={c.build === "kid" ? 0.78 : 1}
                hair={c.hair}
                build={c.build}
                rot={c.rot ?? 0}
                shadow={!c.rot}
              />
              <text
                x={cx}
                y={cy + 80}
                textAnchor="middle"
                fontFamily="Montserrat"
                fontWeight={800}
                fontSize={34}
                fill="#14244a"
              >
                {c.label}
              </text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
