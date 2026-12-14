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
import { Chibi, ChibiKit, mix, OUT, POSES } from "../chibi/Chibi";
import { C, F } from "../chibi/Props";
import {
  BigText,
  Cam,
  Callout,
  Defs,
  FutsalSet,
  GROUND,
  H,
  Sparkle,
  Swipe,
  W,
} from "../gaya/Gaya";
import { CAST, SERIES_COLORS } from "../series/Engine";

/** jersey colour of the special plain edition (change here if the real one differs) */
export const PLAIN = { body: "#1c1c24", trim: "#ffffff" };
/** collar: dark band with white and burgundy accent lines */
export const COLLAR = { base: "#0d0d12", line1: "#ffffff", line2: "#8a1c3a" };
const PLAIN_TRIM = PLAIN.trim;
const EXTRA = [...SERIES_COLORS, PLAIN.body, PLAIN_TRIM, mix(PLAIN.body, -0.2)];
const plainKit = (k: ChibiKit): ChibiKit => ({
  ...k,
  shirt: PLAIN.body,
  trim: PLAIN_TRIM,
  socks: PLAIN.body,
  shorts: "#ffffff",
});

const CX = 540;
const STAND_Y = GROUND - 40;

/** the plain jersey on a mannequin, front view */
export const JerseyFront: React.FC<{ x: number; y: number; s?: number }> = ({
  x,
  y,
  s = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path
      d="M-70 -200 Q0 -180 70 -200 L170 -150 L200 -60 L130 -40 L120 -90 L118 120 Q0 136 -118 120 L-120 -90 L-130 -40 L-200 -60 L-170 -150 Z"
      fill={F(PLAIN.body)}
      stroke={OUT}
      strokeWidth={5}
      strokeLinejoin="round"
    />
    {/* dark collar with thin white + burgundy accent lines */}
    <path d="M-48 -194 Q0 -130 48 -194" fill="none" stroke={OUT} strokeWidth={26} strokeLinecap="round" />
    <path d="M-48 -194 Q0 -130 48 -194" fill="none" stroke={COLLAR.base} strokeWidth={20} strokeLinecap="round" />
    <path d="M-46 -198 Q0 -134 46 -198" fill="none" stroke={COLLAR.line1} strokeWidth={4} strokeLinecap="round" />
    <path d="M-46 -190 Q0 -126 46 -190" fill="none" stroke={COLLAR.line2} strokeWidth={4} strokeLinecap="round" />
    <path
      d="M-196 -66 L-128 -46 M196 -66 L128 -46"
      stroke="#ffffff"
      strokeWidth={10}
      strokeLinecap="round"
    />
    {/* small MF crest on the chest, nothing else: plain edition */}
    <g transform="translate(-62 -110)">
      <path
        d="M-22 -24 L22 -24 L22 6 Q0 26 -22 6 Z"
        fill="#ffffff"
        stroke={OUT}
        strokeWidth={3}
      />
      <text
        x={0}
        y={2}
        textAnchor="middle"
        fontFamily="Archivo Black"
        fontSize={16}
        fill={PLAIN.body}
      >
        MF
      </text>
    </g>
    {/* soft fabric shine */}
    <path
      d="M-90 -150 Q-60 -20 -80 100"
      stroke="rgba(255,255,255,0.22)"
      strokeWidth={22}
      fill="none"
      strokeLinecap="round"
    />
  </g>
);

const Mannequin: React.FC = () => (
  <g>
    <rect
      x={CX - 8}
      y={STAND_Y - 140}
      width={16}
      height={140}
      fill={F(C.silver)}
      stroke={OUT}
      strokeWidth={3}
    />
    <ellipse
      cx={CX}
      cy={STAND_Y}
      rx={90}
      ry={18}
      fill={F(C.dark)}
      stroke={OUT}
      strokeWidth={3}
    />
  </g>
);

const Cloth: React.FC<{ f: number; up: number }> = ({ f, up }) => {
  if (up >= 1) return null;
  const w = Math.sin(f * 0.2) * 12;
  const dy = -up * 900;
  return (
    <g
      transform={`translate(${up * 260} ${dy}) rotate(${up * 25} ${CX} ${STAND_Y - 450})`}
      opacity={1 - up * 0.6}
    >
      <path
        d={`M${CX - 70} ${STAND_Y - 470} Q${CX} ${STAND_Y - 520} ${CX + 70} ${STAND_Y - 470} L${CX + 210} ${STAND_Y - 420} Q${CX + 230 + w} ${STAND_Y - 300} ${CX + 190} ${STAND_Y - 120} Q${CX} ${STAND_Y - 100 + w} ${CX - 190} ${STAND_Y - 120} Q${CX - 230 - w} ${STAND_Y - 300} ${CX - 210} ${STAND_Y - 420} Z`}
        fill="#eef0f7"
        stroke={OUT}
        strokeWidth={4}
      />
    </g>
  );
};

const Stage: React.FC<{
  z?: number;
  fy?: number;
  blur?: boolean;
  children: React.ReactNode;
}> = ({ z = 1.15, fy = 1250, blur, children }) => (
  <svg width={W} height={H}>
    <Defs extra={EXTRA} />
    <Cam z={z} fx={CX} fy={fy}>
      <FutsalSet blur={blur} />
      {children}
    </Cam>
  </svg>
);

// ================================================================== A: opener
const TA = 120;
const SceneA: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 45%, #13245a 0%, #03050f 75%)",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          fontFamily: "Montserrat",
          fontWeight: 800,
          fontSize: 42,
          color: "#9fb6ff",
          letterSpacing: "0.3em",
          opacity: interpolate(f, [6, 18], [0, 1], CL),
        }}
      >
        JERSEY BARU
      </div>
      <div
        style={{
          fontFamily: "Archivo Black",
          fontSize: 110,
          color: "#fff",
          scale: String(pop(f, 12, 14)),
        }}
      >
        MF BANDUNG
      </div>
      <div
        style={{
          fontFamily: "Archivo Black",
          fontSize: 120,
          color: C.yellow,
          letterSpacing: interpolate(f, [30, 110], [2, 8], CL),
          textShadow: "0 0 50px rgba(255,201,60,0.55)",
          scale: String(pop(f, 30, 16)),
        }}
      >
        EDISI SPESIAL
      </div>
      <div
        style={{
          fontFamily: "Montserrat",
          fontWeight: 800,
          fontSize: 40,
          color: "#fff",
          marginTop: 40,
          opacity: interpolate(f, [60, 72], [0, 1], CL),
        }}
      >
        Tanpa sponsor. Sengaja.
      </div>
      <AbsoluteFill
        style={{
          background: "#fff",
          opacity: interpolate(f, [108, 116, 120], [0, 0.8, 0], CL),
        }}
      />
    </AbsoluteFill>
  );
};

// ================================================================== C: reveal
const TC = 210;
const SceneC: React.FC = () => {
  const f = useCurrentFrame();
  const PULL = 40;
  const up = interpolate(f, [PULL, PULL + 22], [0, 1], {
    ...CL,
    easing: Easing.in(Easing.quad),
  });
  const shown = f >= PULL + 10;
  const z = interpolate(f, [0, 210], [1.25, 1.45], CL);
  return (
    <AbsoluteFill>
      <Stage z={z} fy={1200}>
        {/* light rays behind the jersey */}
        {shown &&
          Array.from({ length: 16 }).map((_, i) => {
            const a = (i / 16) * Math.PI * 2 + f * 0.01;
            return (
              <polygon
                key={i}
                points={`${CX},${STAND_Y - 300} ${CX + Math.cos(a) * 900},${STAND_Y - 300 + Math.sin(a) * 900} ${CX + Math.cos(a + 0.12) * 900},${STAND_Y - 300 + Math.sin(a + 0.12) * 900}`}
                fill="rgba(255,240,180,0.13)"
              />
            );
          })}
        <Mannequin />
        {shown && (
          <JerseyFront
            x={CX}
            y={STAND_Y - 250}
            s={1.05 * (0.9 + 0.1 * pop(f, PULL + 10, 12))}
          />
        )}
        <Cloth f={f} up={up} />
        {shown &&
          Array.from({ length: 8 }).map((_, i) => (
            <Sparkle
              key={i}
              x={CX - 260 + random(`sx${i}`) * 520}
              y={STAND_Y - 520 + random(`sy${i}`) * 420}
              s={0.6 + 0.6 * Math.abs(Math.sin(f * 0.1 + i))}
            />
          ))}
      </Stage>
      <AbsoluteFill
        style={{
          background: "#fff",
          opacity: interpolate(
            f,
            [PULL + 8, PULL + 12, PULL + 26],
            [0, 0.9, 0],
            CL,
          ),
        }}
      />
      {f < PULL && (
        <BigText f={f} at={4} top={300} lines={[{ t: "INILAH…", size: 110 }]} />
      )}
      {shown && (
        <BigText
          f={f}
          at={PULL + 16}
          top={150}
          lines={[
            { t: "EDISI SPESIAL", size: 84, color: "#9fd0ff" },
            { t: "POLOSAN", size: 160, color: C.yellow },
          ]}
        />
      )}
      <Callout
        f={f}
        at={PULL + 60}
        text="Tanpa logo sponsor"
        x={600}
        y={1000}
      />
      <Callout
        f={f}
        at={PULL + 100}
        text="Cuma satu nama: MF Bandung"
        x={480}
        y={1500}
      />
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

// ================================================================== D: team in the plain kit
const TD = 150;
const SceneD: React.FC = () => {
  const f = useCurrentFrame();
  const team = (["asep", "dedi", "hero", "ujang"] as const).map((w) => ({
    w,
    kit: plainKit(CAST[w].kit),
  }));
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Defs extra={EXTRA} />
        <Cam z={1.1} fx={CX} fy={1200}>
          <FutsalSet />
          {team.map(({ w, kit }, i) => {
            const who = CAST[w];
            const x = 220 + i * 210;
            const y =
              GROUND - (i % 2 ? 40 : 0) - Math.abs(Math.sin(f * 0.22 + i)) * 50;
            return (
              <ChibiWrap
                key={w}
                kit={kit}
                hair={who.hair}
                build={who.build}
                x={x}
                y={y}
              />
            );
          })}
        </Cam>
      </svg>
      <BigText
        f={f}
        at={6}
        top={170}
        lines={[
          { t: "POLOS. RAPI.", size: 110 },
          { t: "KOMPAK.", size: 130, color: C.yellow },
        ]}
      />
      <Callout f={f} at={60} text="Yang dibawa cuma nama tim" x={540} y={620} />
      <Swipe f={f} />
    </AbsoluteFill>
  );
};
const ChibiWrap: React.FC<{
  kit: ChibiKit;
  hair: (typeof CAST)["hero"]["hair"];
  build?: (typeof CAST)["hero"]["build"];
  x: number;
  y: number;
}> = ({ kit, hair, build, x, y }) => (
  <Chibi
    kit={kit}
    pose={POSES.cheer}
    x={x}
    y={y}
    s={0.85}
    hair={hair}
    build={build}
  />
);

// ================================================================== E: end card
const TE = 150;
const SceneE: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 45%, #13245a 0%, #03050f 75%)",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
      }}
    >
      <svg width={420} height={460} style={{ scale: String(pop(f, 4, 16)) }}>
        <Defs extra={EXTRA} />
        <JerseyFront x={210} y={250} s={0.95} />
      </svg>
      <div
        style={{
          fontFamily: "Montserrat",
          fontWeight: 800,
          fontSize: 40,
          color: "#9fb6ff",
          letterSpacing: "0.3em",
          marginTop: 20,
          opacity: interpolate(f, [14, 24], [0, 1], CL),
        }}
      >
        JERSEY MF BANDUNG
      </div>
      <div
        style={{
          fontFamily: "Archivo Black",
          fontSize: 100,
          color: "#fff",
          scale: String(pop(f, 20, 14)),
        }}
      >
        EDISI POLOSAN
      </div>
      <div
        style={{
          fontFamily: "Archivo Black",
          fontSize: 104,
          whiteSpace: "nowrap",
          color: C.yellow,
          letterSpacing: interpolate(f, [30, 120], [2, 6], CL),
          textShadow: "0 0 50px rgba(255,201,60,0.55)",
          scale: String(pop(f, 30, 16)),
        }}
      >
        SEGERA HADIR
      </div>
      <div
        style={{
          fontFamily: "Montserrat",
          fontWeight: 800,
          fontSize: 38,
          color: "#fff",
          marginTop: 40,
          opacity: interpolate(f, [60, 72], [0, 1], CL),
        }}
      >
        Info pre-order menyusul
      </div>
      <AbsoluteFill
        style={{
          background: "#000",
          opacity: interpolate(f, [138, 150], [0, 1], CL),
        }}
      />
    </AbsoluteFill>
  );
};

export const POLOSAN_SCENES = [
  { id: "J1-Pembuka", C: SceneA, dur: TA },
  { id: "J3-Reveal", C: SceneC, dur: TC },
  { id: "J4-Tim", C: SceneD, dur: TD },
  { id: "J5-Akhir", C: SceneE, dur: TE },
];
export const POLOSAN_TOTAL = POLOSAN_SCENES.reduce((a, s) => a + s.dur, 0);
export const JerseyPolosan: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Series>
      {POLOSAN_SCENES.map(({ id, C: Comp, dur }) => (
        <Series.Sequence key={id} durationInFrames={dur} name={id}>
          <Comp />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);
