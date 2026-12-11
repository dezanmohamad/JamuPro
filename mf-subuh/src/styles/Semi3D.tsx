import React from "react";
import { AbsoluteFill, random, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
import { Ball2D, CHEER, Kit, MF, Picto, SCARED, SHOUT } from "../picto/body";

loadFont({
  family: "Archivo Black",
  url: staticFile("fonts/ArchivoBlack.woff2"),
});
loadFont({
  family: "Montserrat",
  url: staticFile("fonts/Montserrat-800.woff2"),
  weight: "800",
});
loadFont({
  family: "Patrick Hand",
  url: staticFile("fonts/PatrickHand.woff2"),
});

const W = 1080;
const H = 1920;
const NAVY = "#14244a";
const GOLD = "#ffc93c";
const KEEPER: Kit = {
  shirt: "#ffd23f",
  shorts: "#14244a",
  socks: "#ffd23f",
  boots: "#111827",
  skin: "#c68642",
  hair: "#1b1b1f",
  num: 1,
  numColor: NAVY,
};
const SHOOTER: Kit = { ...MF, num: 10, skin: "#e0ac69" };
const MATE: Kit = { ...MF, num: 7, skin: "#a86b3c" };

/** filter that turns flat shapes into soft 3D-looking forms (bevel light + shadow) */
const ShadeDefs: React.FC<{ id: string; light?: number }> = ({
  id,
  light = 225,
}) => (
  <defs>
    <filter id={id} x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="blur" />
      <feSpecularLighting
        in="blur"
        surfaceScale="5"
        specularConstant="0.75"
        specularExponent="22"
        lightingColor="#ffffff"
        result="spec"
      >
        <feDistantLight azimuth={light} elevation="48" />
      </feSpecularLighting>
      <feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn" />
      <feDiffuseLighting
        in="blur"
        surfaceScale="4"
        diffuseConstant="1.05"
        lightingColor="#ffffff"
        result="diff"
      >
        <feDistantLight azimuth={light} elevation="55" />
      </feDiffuseLighting>
      <feComposite
        in="SourceGraphic"
        in2="diff"
        operator="arithmetic"
        k1="1"
        k2="0"
        k3="0"
        k4="0"
        result="shaded"
      />
      <feComposite
        in="shaded"
        in2="specIn"
        operator="arithmetic"
        k1="0"
        k2="1"
        k3="0.55"
        k4="0"
        result="lit"
      />
      <feDropShadow
        dx="0"
        dy="14"
        stdDeviation="10"
        floodColor="#000"
        floodOpacity="0.35"
      />
    </filter>
  </defs>
);

/** a pop-up label with real thickness (stacked offset layers) */
const PopLabel: React.FC<{
  x: number;
  y: number;
  w: number;
  num: string;
  text: string;
  tag?: string;
}> = ({ x, y, w, num, text, tag }) => (
  <g transform={`translate(${x} ${y}) rotate(-3)`}>
    {[10, 8, 6, 4, 2].map((d) => (
      <rect key={d} x={d} y={d} width={w} height={130} rx={26} fill="#0b1633" />
    ))}
    <rect
      width={w}
      height={130}
      rx={26}
      fill="#ffffff"
      stroke={NAVY}
      strokeWidth={6}
    />
    <circle
      cx={74}
      cy={65}
      r={46}
      fill="#ff6b4a"
      stroke={NAVY}
      strokeWidth={5}
    />
    <text
      x={74}
      y={86}
      textAnchor="middle"
      fontFamily="Archivo Black"
      fontSize={58}
      fill="#fff"
    >
      {num}
    </text>
    <text x={140} y={88} fontFamily="Archivo Black" fontSize={62} fill={NAVY}>
      {text}
    </text>
    {tag && (
      <g transform={`translate(${w - 230} 112)`}>
        <rect
          width={220}
          height={48}
          rx={12}
          fill={GOLD}
          stroke={NAVY}
          strokeWidth={4}
        />
        <text
          x={110}
          y={34}
          textAnchor="middle"
          fontFamily="Archivo Black"
          fontSize={24}
          fill={NAVY}
        >
          {tag}
        </text>
      </g>
    )}
  </g>
);

const Speech: React.FC<{ x: number; y: number; text: string }> = ({
  x,
  y,
  text,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={12} cy={16} rx={240} ry={80} fill="rgba(0,0,0,0.25)" />
    <ellipse
      cx={0}
      cy={0}
      rx={190}
      ry={78}
      fill="#fff"
      stroke={NAVY}
      strokeWidth={6}
    />
    <path
      d="M60 64 L110 130 L20 74 Z"
      fill="#fff"
      stroke={NAVY}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    <ellipse cx={0} cy={0} rx={234} ry={74} fill="#fff" />
    <text
      x={0}
      y={20}
      textAnchor="middle"
      fontFamily="Archivo Black"
      fontSize={58}
      fill="#ff4f4f"
    >
      {text}
    </text>
  </g>
);

const Caption: React.FC<{
  a: string;
  b: string;
  label: string;
  sub: string;
  dark?: boolean;
}> = ({ a, b, label, sub, dark }) => (
  <>
    <div
      style={{
        position: "absolute",
        top: 1500,
        left: 0,
        right: 0,
        textAlign: "center",
        fontFamily: "Archivo Black",
        fontSize: 64,
        lineHeight: 1.1,
        color: "#fff",
        WebkitTextStroke: "12px #14244a",
        paintOrder: "stroke fill",
      }}
    >
      {a} <span style={{ color: GOLD }}>{b}</span>
    </div>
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
          background: dark ? GOLD : NAVY,
          color: dark ? NAVY : "#fff",
          fontFamily: "Montserrat",
          fontWeight: 800,
          fontSize: 50,
          padding: "10px 32px",
          borderRadius: 16,
        }}
      >
        {label}
      </div>
      <div
        style={{
          background: "rgba(0,0,0,0.6)",
          color: "#fff",
          fontFamily: "Patrick Hand",
          fontSize: 38,
          padding: "6px 22px",
          borderRadius: 12,
        }}
      >
        {sub}
      </div>
    </div>
  </>
);

// ================================================================== A. Pictogram 2.5D (night futsal)
export const SemiA: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a1230" }}>
    <svg width={W} height={H}>
      <ShadeDefs id="shadeA" />
      <defs>
        <linearGradient id="skyA" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#060b22" />
          <stop offset="100%" stopColor="#25366e" />
        </linearGradient>
        <linearGradient id="courtA" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1f7a52" />
          <stop offset="100%" stopColor="#2fa36a" />
        </linearGradient>
        <radialGradient id="glowA">
          <stop offset="0%" stopColor="rgba(255,248,220,0.9)" />
          <stop offset="100%" stopColor="rgba(255,248,220,0)" />
        </radialGradient>
        <filter id="dofA">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <pattern
          id="fenceA"
          width="44"
          height="44"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <path
            d="M0 0 V44 M0 0 H44"
            stroke="rgba(210,225,255,0.35)"
            strokeWidth="3"
          />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#skyA)" />
      {/* far layer: city, blurred (depth of field) */}
      <g filter="url(#dofA)">
        {[
          [0, 220, 380],
          [200, 160, 480],
          [380, 210, 340],
          [600, 170, 520],
          [800, 220, 400],
        ].map(([x, w, h], i) => (
          <g key={i}>
            <rect x={x} y={900 - h} width={w} height={h} fill="#18224a" />
            {Array.from({ length: 24 }).map((_, k) => (
              <rect
                key={k}
                x={x + 16 + (k % 4) * 46}
                y={900 - h + 24 + Math.floor(k / 4) * 54}
                width={20}
                height={26}
                fill={random(`a${i}${k}`) < 0.5 ? "#ffd98a" : "#283463"}
              />
            ))}
          </g>
        ))}
      </g>
      {/* light rays from floodlights */}
      {[80, 1000].map((x) => (
        <g key={x}>
          <polygon
            points={`${x},330 ${x - 260},1300 ${x + 260},1300`}
            fill="rgba(255,250,215,0.07)"
          />
          <circle cx={x} cy={330} r={170} fill="url(#glowA)" />
          <rect
            x={x - 70}
            y={300}
            width={140}
            height={60}
            rx={10}
            fill={NAVY}
          />
          {[0, 1, 2].map((k) => (
            <circle
              key={k}
              cx={x - 42 + k * 42}
              cy={330}
              r={16}
              fill="#fffbe0"
            />
          ))}
          <rect x={x - 9} y={360} width={18} height={600} fill="#4d5468" />
        </g>
      ))}
      {/* fence layer */}
      <rect x={0} y={640} width={W} height={330} fill="url(#fenceA)" />
      <rect x={0} y={636} width={W} height={8} fill="#9aa3b8" />
      {/* court with perspective trapezoid + reflection sheen */}
      <polygon points="0,960 1080,960 1080,1920 0,1920" fill="url(#courtA)" />
      <polygon
        points="-200,1920 380,960 700,960 1280,1920"
        fill="rgba(255,255,255,0.05)"
      />
      <g stroke="#fff" strokeWidth={8} fill="none" opacity={0.9}>
        <line x1={0} y1={1010} x2={W} y2={1010} />
        <path d="M180 1010 Q540 1240 900 1010" />
      </g>
      {/* goal with depth: back frame + net + front frame */}
      <g>
        <rect
          x={330}
          y={700}
          width={420}
          height={250}
          fill="none"
          stroke="#c9d2e6"
          strokeWidth={8}
        />
        {Array.from({ length: 13 }).map((_, k) => (
          <line
            key={k}
            x1={300 + k * 40}
            y1={730}
            x2={330 + k * 36}
            y2={950}
            stroke="rgba(255,255,255,0.4)"
            strokeWidth={3}
          />
        ))}
        {Array.from({ length: 7 }).map((_, k) => (
          <line
            key={`h${k}`}
            x1={290}
            y1={760 + k * 38}
            x2={790}
            y2={760 + k * 38}
            stroke="rgba(255,255,255,0.35)"
            strokeWidth={3}
          />
        ))}
        <rect
          x={290}
          y={760}
          width={500}
          height={250}
          fill="none"
          stroke="#ffffff"
          strokeWidth={16}
          filter="url(#shadeA)"
        />
      </g>
      {/* ball in the net */}
      <g filter="url(#shadeA)">
        <Ball2D x={640} y={930} r={34} spin={20} />
      </g>
      {/* keeper diving too late */}
      <g filter="url(#shadeA)">
        <Picto pose={CHEER} kit={KEEPER} x={500} y={1000} s={0.62} rot={-72} />
      </g>
      {/* shooter + teammate in front (bigger, closer) */}
      <ellipse cx={300} cy={1420} rx={120} ry={20} fill="rgba(0,0,0,0.3)" />
      <ellipse cx={820} cy={1440} rx={110} ry={18} fill="rgba(0,0,0,0.3)" />
      <g filter="url(#shadeA)">
        <Picto pose={CHEER} kit={SHOOTER} x={300} y={1420} s={0.9} />
        <Picto pose={SCARED} kit={MATE} x={820} y={1440} s={0.85} flip />
      </g>
      {/* floating dust particles */}
      {Array.from({ length: 40 }).map((_, i) => (
        <circle
          key={i}
          cx={random(`px${i}`) * W}
          cy={300 + random(`py${i}`) * 1100}
          r={2 + random(`pr${i}`) * 4}
          fill="#fff6c8"
          opacity={0.2 + random(`po${i}`) * 0.5}
        />
      ))}
      <Speech x={300} y={560} text="SILAU, BANG!" />
      <PopLabel
        x={80}
        y={150}
        w={880}
        num="2"
        text="SI KIPER DADAKAN"
        tag="PASTI ADA"
      />
    </svg>
    <Caption
      a="KALAH SUIT,"
      b="JADI KIPER"
      label="A. PIKTOGRAM 2.5D"
      sub="karakter piktogram + shading, cahaya, kedalaman & blur"
    />
  </AbsoluteFill>
);

// ================================================================== B. Papercut 2.5D (kampung sore)
export const SemiB: React.FC = () => {
  const paper = (id: string, dy: number, op = 0.35) => (
    <filter id={id} x="-10%" y="-10%" width="120%" height="130%">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.035"
        numOctaves="3"
        seed="3"
        result="t"
      />
      <feDisplacementMap in="SourceGraphic" in2="t" scale="10" result="d" />
      <feDropShadow
        in="d"
        dx="0"
        dy={dy}
        stdDeviation={dy * 0.8}
        floodColor="#3a2410"
        floodOpacity={op}
      />
    </filter>
  );
  return (
    <AbsoluteFill style={{ background: "#ffd9a0" }}>
      <svg width={W} height={H}>
        <defs>
          {paper("pp1", 6)}
          {paper("pp2", 12)}
          {paper("pp3", 18, 0.4)}
          <filter id="grainB">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="3"
              seed="7"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.45  0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0.16 0"
            />
          </filter>
          <linearGradient id="skyB" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffb46b" />
            <stop offset="100%" stopColor="#ffe6b8" />
          </linearGradient>
          <filter id="shadeB" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow
              dx="0"
              dy="16"
              stdDeviation="10"
              floodColor="#3a2410"
              floodOpacity="0.4"
            />
          </filter>
        </defs>
        <rect width={W} height={H} fill="url(#skyB)" />
        <circle cx={800} cy={520} r={120} fill="#fff1b0" filter="url(#pp1)" />
        {/* paper layers, back to front, each with deeper shadow */}
        <path
          d="M-40 1000 L200 760 L420 1000 Z M300 1000 L620 700 L940 1000 Z M760 1000 L1000 800 L1240 1000 Z"
          fill="#d8909f"
          filter="url(#pp1)"
        />
        <g filter="url(#pp2)">
          <rect x={40} y={900} width={180} height={140} fill="#fff4dc" />
          <polygon points="20,900 130,820 240,900" fill="#d1604a" />
          <rect x={700} y={880} width={260} height={160} fill="#fff4dc" />
          <path d="M740 880 A90 90 0 0 1 920 880 Z" fill="#2fa36a" />
          <rect x={990} y={760} width={40} height={280} fill="#fff4dc" />
          <rect x={260} y={920} width={160} height={120} fill="#e6f0d0" />
          <polygon points="245,920 340,850 435,920" fill="#d1604a" />
        </g>
        <path
          d="M-40 1030 Q300 980 600 1020 Q850 1050 1120 1000 L1120 1960 L-40 1960 Z"
          fill="#7cbf5a"
          filter="url(#pp2)"
        />
        <path
          d="M-40 1180 Q540 1120 1120 1200 L1120 1960 L-40 1960 Z"
          fill="#c99558"
          filter="url(#pp3)"
        />
        {/* paper goal made of sandals + net card */}
        <g filter="url(#pp2)">
          <rect
            x={300}
            y={1120}
            width={480}
            height={200}
            fill="#ffffff"
            opacity={0.85}
          />
          {Array.from({ length: 11 }).map((_, k) => (
            <line
              key={k}
              x1={300 + k * 48}
              y1={1120}
              x2={300 + k * 48}
              y2={1320}
              stroke="#c9b9a0"
              strokeWidth={3}
            />
          ))}
          <rect x={290} y={1110} width={500} height={22} fill="#fff" />
          <rect x={290} y={1110} width={22} height={220} fill="#fff" />
          <rect x={768} y={1110} width={22} height={220} fill="#fff" />
        </g>
        <g filter="url(#shadeB)">
          <Ball2D x={640} y={1280} r={34} spin={20} />
          <Picto
            pose={CHEER}
            kit={KEEPER}
            x={360}
            y={1330}
            s={0.62}
            rot={-72}
          />
        </g>
        <g filter="url(#shadeB)">
          <Picto
            pose={SHOUT}
            kit={{ ...SHOOTER, shirt: "#e8463c", socks: "#e8463c" }}
            x={250}
            y={1470}
            s={0.85}
            headScale={1.15}
          />
          <Picto
            pose={SCARED}
            kit={{ ...MATE, shirt: "#3c8de8", socks: "#3c8de8" }}
            x={850}
            y={1470}
            s={0.8}
            flip
            headScale={1.15}
          />
        </g>
        {/* paper brads on joints for the craft feel */}
        {[
          [250, 1470 - 0.85 * 380],
          [850, 1470 - 0.8 * 380],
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
        <g filter="url(#pp2)">
          <Speech x={330} y={700} text="SILAU, BANG!" />
        </g>
        <g filter="url(#pp3)">
          <PopLabel
            x={80}
            y={150}
            w={880}
            num="2"
            text="SI KIPER DADAKAN"
            tag="PASTI ADA"
          />
        </g>
        <rect width={W} height={H} filter="url(#grainB)" />
      </svg>
      <Caption
        a="KALAH SUIT,"
        b="JADI KIPER"
        label="B. PAPERCUT 2.5D"
        sub="lapisan kertas tebal + bayangan antar-lapisan, tekstur kertas"
        dark
      />
    </AbsoluteFill>
  );
};

// ================================================================== C. Isometric
const ISO = { x0: 540, y0: 1000, a: 0.5 };
const iso = (x: number, y: number, z = 0) => ({
  x: ISO.x0 + (x - y) * 0.866,
  y: ISO.y0 + (x + y) * ISO.a - z,
});
const poly = (pts: { x: number; y: number }[]) =>
  pts.map((p) => `${p.x},${p.y}`).join(" ");

export const SemiC: React.FC = () => {
  const F = 380; // half pitch length on iso axis
  const G = 250; // half pitch width
  const c = (x: number, y: number, z = 0) => iso(x, y, z);
  const top = [c(-G, -F), c(G, -F), c(G, F), c(-G, F)];
  const depth = 40;
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #8fd3ff 0%, #d9f1ff 100%)",
      }}
    >
      <svg width={W} height={H}>
        <ShadeDefs id="shadeC" light={135} />
        {/* floating island base: side faces give thickness */}
        <polygon
          points={poly([c(-G, F), c(G, F), c(G, F, -depth), c(-G, F, -depth)])}
          fill="#6b4a2a"
        />
        <polygon
          points={poly([c(G, -F), c(G, F), c(G, F, -depth), c(G, -F, -depth)])}
          fill="#80583a"
        />
        <polygon
          points={poly([
            c(-G, F, -depth),
            c(G, F, -depth),
            c(G, F, -depth - 26),
            c(-G, F, -depth - 26),
          ])}
          fill="#4e3420"
        />
        <polygon
          points={poly([
            c(G, -F, -depth),
            c(G, F, -depth),
            c(G, F, -depth - 26),
            c(G, -F, -depth - 26),
          ])}
          fill="#5d3e26"
        />
        {/* striped turf */}
        <polygon points={poly(top)} fill="#34a853" />
        {Array.from({ length: 8 }).map((_, i) =>
          i % 2 ? null : (
            <polygon
              key={i}
              points={poly([
                c(-G, -F + (i * 2 * F) / 8),
                c(G, -F + (i * 2 * F) / 8),
                c(G, -F + ((i + 1) * 2 * F) / 8),
                c(-G, -F + ((i + 1) * 2 * F) / 8),
              ])}
              fill="#2e9a4b"
            />
          ),
        )}
        {/* lines */}
        <g fill="none" stroke="#fff" strokeWidth={5}>
          <polygon
            points={poly([
              c(-G + 20, -F + 20),
              c(G - 20, -F + 20),
              c(G - 20, F - 20),
              c(-G + 20, F - 20),
            ])}
          />
          <line
            x1={c(-G + 20, 0).x}
            y1={c(-G + 20, 0).y}
            x2={c(G - 20, 0).x}
            y2={c(G - 20, 0).y}
          />
          <polygon
            points={poly([
              c(-90, -F + 20),
              c(90, -F + 20),
              c(90, -F + 120),
              c(-90, -F + 120),
            ])}
          />
        </g>
        {/* stands as iso blocks on the far sides */}
        {[0, 1, 2, 3].map((k) => {
          const y0 = -F + k * 190;
          const h = 70;
          return (
            <g key={k}>
              <polygon
                points={poly([
                  c(-G - 120, y0),
                  c(-G - 20, y0),
                  c(-G - 20, y0, h),
                  c(-G - 120, y0, h + 60),
                ])}
                fill="#2b4c8c"
              />
              <polygon
                points={poly([
                  c(-G - 120, y0, h + 60),
                  c(-G - 20, y0, h),
                  c(-G - 20, y0 + 170, h),
                  c(-G - 120, y0 + 170, h + 60),
                ])}
                fill="#3d63ad"
              />
              {Array.from({ length: 10 }).map((_, i) => {
                const p = c(
                  -G - 110 + (i % 5) * 20,
                  y0 + 20 + Math.floor(i / 5) * 70,
                  h + 40,
                );
                return (
                  <circle
                    key={i}
                    cx={p.x}
                    cy={p.y}
                    r={7}
                    fill={["#ffd23f", "#fff", "#ff6b4a", BLUE_C][i % 4]}
                  />
                );
              })}
            </g>
          );
        })}
        {/* goal at the far end */}
        {(() => {
          const a = c(-60, -F + 20);
          const b = c(60, -F + 20);
          const a2 = c(-60, -F + 20, 90);
          const b2 = c(60, -F + 20, 90);
          const back = c(-60, -F - 20, 90);
          const back2 = c(60, -F - 20, 90);
          return (
            <g>
              <polygon
                points={poly([a2, b2, back2, back])}
                fill="rgba(255,255,255,0.35)"
              />
              <polygon
                points={poly([c(-60, -F - 20), c(60, -F - 20), back2, back])}
                fill="rgba(255,255,255,0.3)"
              />
              <g stroke="#fff" strokeWidth={8} strokeLinecap="round">
                <line x1={a.x} y1={a.y} x2={a2.x} y2={a2.y} />
                <line x1={b.x} y1={b.y} x2={b2.x} y2={b2.y} />
                <line x1={a2.x} y1={a2.y} x2={b2.x} y2={b2.y} />
              </g>
            </g>
          );
        })()}
        {/* floodlight */}
        {(() => {
          const p = c(G + 30, -F + 40);
          const q = c(G + 30, -F + 40, 380);
          return (
            <g>
              <line
                x1={p.x}
                y1={p.y}
                x2={q.x}
                y2={q.y}
                stroke="#4d5468"
                strokeWidth={10}
              />
              <rect
                x={q.x - 50}
                y={q.y - 30}
                width={100}
                height={44}
                rx={8}
                fill={NAVY}
              />
              {[0, 1, 2].map((k) => (
                <circle
                  key={k}
                  cx={q.x - 30 + k * 30}
                  cy={q.y - 8}
                  r={11}
                  fill="#fffbe0"
                />
              ))}
            </g>
          );
        })()}
        {/* players: small, placed on the iso grid */}
        <g filter="url(#shadeC)">
          {(() => {
            const k = c(-30, -F + 40);
            const ball = c(30, -F + 6, 30);
            const sh = c(70, -F + 230);
            const m1 = c(-140, -F + 300);
            const m2 = c(150, 60);
            const m3 = c(-80, 180);
            return (
              <>
                <Ball2D x={ball.x} y={ball.y} r={18} spin={30} />
                <Picto
                  pose={CHEER}
                  kit={KEEPER}
                  x={k.x}
                  y={k.y}
                  s={0.32}
                  rot={-70}
                />
                <Picto pose={CHEER} kit={SHOOTER} x={sh.x} y={sh.y} s={0.36} />
                <Picto
                  pose={SCARED}
                  kit={MATE}
                  x={m1.x}
                  y={m1.y}
                  s={0.36}
                  flip
                />
                <Picto
                  pose={SHOUT}
                  kit={{ ...MF, num: 4 }}
                  x={m2.x}
                  y={m2.y}
                  s={0.36}
                  flip
                />
                <Picto
                  pose={SCARED}
                  kit={{ ...MF, num: 9, skin: "#d49a5d" }}
                  x={m3.x}
                  y={m3.y}
                  s={0.36}
                />
              </>
            );
          })()}
        </g>
        {/* clouds */}
        {[
          [160, 560],
          [900, 470],
        ].map(([x, y], i) => (
          <g key={i} fill="#fff" opacity={0.9}>
            <ellipse cx={x} cy={y} rx={90} ry={34} />
            <ellipse cx={x - 40} cy={y - 24} rx={50} ry={36} />
            <ellipse cx={x + 36} cy={y - 30} rx={56} ry={40} />
          </g>
        ))}
        <Speech x={300} y={640} text="SILAU, BANG!" />
        <PopLabel
          x={80}
          y={150}
          w={880}
          num="2"
          text="SI KIPER DADAKAN"
          tag="PASTI ADA"
        />
      </svg>
      <Caption
        a="KALAH SUIT,"
        b="JADI KIPER"
        label="C. ISOMETRIK"
        sub="lapangan dilihat miring dari atas, seperti diorama mini"
      />
    </AbsoluteFill>
  );
};
const BLUE_C = "#1f63e0";
