import React from "react";
import { AbsoluteFill, Easing, interpolate, Series, useCurrentFrame } from "remotion";
import { CL, pop } from "../lib/anim";
import { ChibiDefs, OUT } from "../chibi/Chibi";
import { C, F } from "../chibi/Props";
import { GROUND, Sparkle } from "../gaya/Gaya";
import { JerseyFront, PLAIN } from "./Polosan";
import { DarkStage } from "./Rahasia";
import { CoveredJersey } from "./Teaser";

const CX = 540;
const STAND_Y = GROUND - 40;
const JY = STAND_Y - 300; // jersey centre under the cloth
const NAVY = "#0b1640";

const Caption: React.FC<{ f: number; at: number; to?: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ f, at, to = 99999, top, children, size = 64, color = "#fff" }) =>
  f < at || f > to ? null : (
    <div style={{ position: "absolute", top, left: 40, right: 40, textAlign: "center", scale: String(pop(f, at, 12)) }}>
      <span style={{ fontFamily: "Archivo Black", fontSize: size, color, WebkitTextStroke: `12px ${NAVY}`, paintOrder: "stroke fill", lineHeight: 1.15 }}>{children}</span>
    </div>
  );

// ================================================================== 1. the guesses
const T1 = 150;
const GUESSES = [
  { t: "Biru kan?", x: 120, y: 520 },
  { t: "Hijau kayaknya", x: 560, y: 680 },
  { t: "Merah putih!", x: 150, y: 860 },
  { t: "Kuning stabilo", x: 520, y: 1040 },
  { t: "Hitam???", x: 200, y: 1220 },
];
const S1: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #13245a 0%, #03050f 75%)" }}>
      <div style={{ position: "absolute", top: 260, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat", fontWeight: 800, fontSize: 46, color: "#9fb6ff", letterSpacing: "0.25em", opacity: interpolate(f, [4, 14], [0, 1], CL) }}>
        TEBAKAN KALIAN
      </div>
      {GUESSES.map((g, i) => {
        const at = 14 + i * 12;
        const last = i === GUESSES.length - 1;
        const glow = last && f > 100 ? 1 : 0;
        return f < at ? null : (
          <div
            key={g.t}
            style={{
              position: "absolute",
              left: g.x,
              top: g.y,
              scale: String(pop(f, at, 10) * (glow ? 1.15 : 1)),
              background: last && glow ? C.yellow : "#fff",
              color: NAVY,
              fontFamily: "Montserrat",
              fontWeight: 800,
              fontSize: 48,
              padding: "18px 34px",
              borderRadius: "36px 36px 36px 6px",
              boxShadow: glow ? "0 0 60px rgba(255,201,60,0.8)" : "0 8px 0 rgba(0,0,0,0.3)",
              opacity: !last && f > 100 ? 0.35 : 1,
            }}
          >
            {g.t}
          </div>
        );
      })}
      <Caption f={f} at={100} top={1460} size={66}>
        Ada yang <span style={{ color: C.yellow }}>hampir bener</span>…
      </Caption>
    </AbsoluteFill>
  );
};

// ================================================================== 2. peeks
/** cloth with soft holes punched where the jersey peeks through */
const PeekJersey: React.FC<{ f: number; holes: { x: number; y: number; r: number }[] }> = ({ f, holes }) => (
  <g>
    <defs>
      <radialGradient id="holeG">
        <stop offset="0%" stopColor="#000" />
        <stop offset="72%" stopColor="#000" />
        <stop offset="100%" stopColor="#fff" />
      </radialGradient>
      <mask id="peekM" maskUnits="userSpaceOnUse" x={-2000} y={-2000} width={6000} height={6000}>
        <rect x={-2000} y={-2000} width={6000} height={6000} fill="#fff" />
        {holes.map((h, i) => (h.r > 1 ? <circle key={i} cx={h.x} cy={h.y} r={h.r} fill="url(#holeG)" /> : null))}
      </mask>
    </defs>
    <ChibiDefs colors={[PLAIN.body, "#2f6df0"]} />
    <JerseyFront x={CX} y={JY} s={0.8} />
    <g mask="url(#peekM)">
      <CoveredJersey f={f} lift={0} />
    </g>
    {/* frayed rim around each hole so it reads as lifted cloth */}
    {holes.map((h, i) =>
      h.r > 1 ? <circle key={i} cx={h.x} cy={h.y} r={h.r * 0.86} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={5} strokeDasharray="14 10" /> : null,
    )}
  </g>
);

const SLEEVE = { x: CX + 135, y: JY - 75 };
const COLLAR = { x: CX, y: JY - 150 };
const grow = (f: number, at: number, r: number) => interpolate(f, [at, at + 18], [0, r], { ...CL, easing: Easing.out(Easing.back(1.6)) });

const T2 = 270;
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 60, 120, 150, 230, 270], [1.05, 1.6, 1.6, 1.6, 1.25, 1.25], { ...CL, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <DarkStage f={f} z={z}>
        <PeekJersey
          f={f}
          holes={[
            { ...SLEEVE, r: grow(f, 34, 80) },
            { ...COLLAR, r: grow(f, 140, 85) },
          ]}
        />
        {f >= 40 && f < 60 && <Sparkle x={SLEEVE.x + 60} y={SLEEVE.y - 70} s={1.3} />}
        {f >= 146 && f < 166 && <Sparkle x={COLLAR.x + 90} y={COLLAR.y - 60} s={1.3} />}
      </DarkStage>
      <Caption f={f} at={10} to={130} top={220} size={60}>
        BOCORAN #1
      </Caption>
      <Caption f={f} at={56} to={130} top={1500} size={70}>
        Lengannya… <span style={{ color: C.yellow }}>gelap</span>
      </Caption>
      <Caption f={f} at={130} top={220} size={60}>
        BOCORAN #2
      </Caption>
      <Caption f={f} at={162} to={225} top={1500} size={70}>
        Kerahnya… ada <span style={{ color: C.yellow }}>garis rahasia</span>
      </Caption>
      <Caption f={f} at={226} top={1500} size={62}>
        Baru <span style={{ color: C.yellow }}>10%</span> yang kelihatan…
      </Caption>
    </AbsoluteFill>
  );
};

// ================================================================== 3. caught!
const T3 = 150;
const Hand: React.FC<{ x: number; y: number; rot: number }> = ({ x, y, rot }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={0} y={-34} width={520} height={68} rx={30} fill={F("#2f6df0")} stroke={OUT} strokeWidth={5} />
    <rect x={0} y={-34} width={40} height={68} rx={10} fill="#ffffff" stroke={OUT} strokeWidth={4} />
    <ellipse cx={-30} cy={0} rx={52} ry={44} fill="#d49a5d" stroke={OUT} strokeWidth={5} />
    <ellipse cx={-70} cy={-22} rx={26} ry={14} fill="#d49a5d" stroke={OUT} strokeWidth={4} />
    <ellipse cx={-74} cy={6} rx={26} ry={14} fill="#d49a5d" stroke={OUT} strokeWidth={4} />
  </g>
);
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const reach = interpolate(f, [6, 26], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
  const pull = interpolate(f, [30, 42], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
  const shake = f >= 42 && f < 54 ? Math.sin(f * 3) * 8 : 0;
  const handX = interpolate(reach, [0, 1], [1300, SLEEVE.x + 40]) + pull * 40;
  const handY = interpolate(pull, [0, 1], [SLEEVE.y - 40, SLEEVE.y + 10]);
  return (
    <AbsoluteFill style={{ background: "#000", translate: `${shake}px 0` }}>
      <DarkStage f={f + 270} z={1.25}>
        <PeekJersey
          f={f + 270}
          holes={[
            { ...SLEEVE, r: 80 * (1 - pull) },
            { ...COLLAR, r: 85 * (1 - interpolate(f, [36, 46], [0, 1], CL)) },
          ]}
        />
        {f < 90 && <Hand x={handX} y={handY} rot={-8 + pull * 6} />}
      </DarkStage>
      {f >= 44 && <AbsoluteFill style={{ background: "#fff", opacity: interpolate(f, [44, 52], [0.7, 0], CL) }} />}
      <Caption f={f} at={46} top={300} size={130} color={C.yellow}>
        EITS!
      </Caption>
      <Caption f={f} at={58} top={470} size={78}>
        BELUM WAKTUNYA
      </Caption>
    </AbsoluteFill>
  );
};

// ================================================================== 4. end card
const T4 = 120;
const S4: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #1e1e28 0%, #050507 75%)", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
      <div style={{ display: "flex", gap: 18, scale: String(pop(f, 4, 14)) }}>
        <div style={{ width: 130, height: 130, borderRadius: 30, background: "#16161c", border: "8px solid #fff" }} />
        <div style={{ fontFamily: "Archivo Black", fontSize: 120, color: "#fff", alignSelf: "center" }}>+</div>
        <div style={{ width: 130, height: 130, borderRadius: 30, background: "#fff", border: `8px solid #fff` }} />
        <div style={{ fontFamily: "Archivo Black", fontSize: 120, color: "#fff", alignSelf: "center" }}>+</div>
        <div style={{ width: 130, height: 130, borderRadius: 30, background: "#8a1c3a", border: "8px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Archivo Black", fontSize: 90, color: "#fff" }}>?</div>
      </div>
      <div style={{ marginTop: 60, fontFamily: "Archivo Black", fontSize: 92, color: "#fff", scale: String(pop(f, 18, 14)) }}>
        TEBAKAN KAMU
      </div>
      <div style={{ fontFamily: "Archivo Black", fontSize: 110, color: C.yellow, scale: String(pop(f, 26, 14)), textShadow: "0 0 50px rgba(255,201,60,0.5)" }}>
        BENER?
      </div>
      <div style={{ marginTop: 70, fontFamily: "Montserrat", fontWeight: 800, fontSize: 44, color: "#cfd6ea", letterSpacing: "0.15em", opacity: interpolate(f, [50, 62], [0, 1], CL) }}>
        BOCORAN BERIKUTNYA SEGERA
      </div>
      <div style={{ marginTop: 18, fontFamily: "Montserrat", fontWeight: 800, fontSize: 38, color: "#7f8aa8", letterSpacing: "0.3em", opacity: interpolate(f, [62, 74], [0, 1], CL) }}>
        JERSEY MF BANDUNG
      </div>
    </AbsoluteFill>
  );
};

export const BOCORAN_SCENES = [
  { id: "B1-Tebakan", C: S1, dur: T1 },
  { id: "B2-Bocoran", C: S2, dur: T2 },
  { id: "B3-Eits", C: S3, dur: T3 },
  { id: "B4-Akhir", C: S4, dur: T4 },
];
export const BOCORAN_TOTAL = BOCORAN_SCENES.reduce((a, s) => a + s.dur, 0);
export const JerseyBocoran: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Series>
      {BOCORAN_SCENES.map(({ id, C: Comp, dur }) => (
        <Series.Sequence key={id} durationInFrames={dur} name={id}>
          <Comp />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);
