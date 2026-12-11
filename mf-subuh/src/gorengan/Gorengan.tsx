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
import { Chibi, kitKeeper, OUT, POSES, ChibiPose } from "../chibi/Chibi";
import { BallP, C, F, GoalP, TumblerP } from "../chibi/Props";
import {
  BigText,
  Cam,
  Callout,
  Defs,
  FutsalSet,
  GROUND,
  H,
  HERO_BASE,
  lerpPose,
  MATES,
  Meter,
  Sparkle,
  Swipe,
  W,
} from "../gaya/Gaya";

// ------------------------------------------------------------------ gorengan props
const G = {
  gold: "#e0a13d",
  brown: "#b8742a",
  tofu: "#efc87a",
  mendoan: "#c9a75a",
  plate: "#f7f5ef",
  chiliG: "#3fae4a",
  carrot: "#ff8a3d",
  leaf: "#5fbf4a",
};
const EXTRA = Object.values(G);
const KEEPER_K = kitKeeper("#d49a5d");
const ALL_EXTRA = [
  ...EXTRA,
  KEEPER_K.shirt,
  KEEPER_K.trim,
  KEEPER_K.skin,
  KEEPER_K.socks,
];

const Bakwan: React.FC<{ s?: number; seed?: number }> = ({
  s = 1,
  seed = 1,
}) => {
  const pts = Array.from({ length: 12 }).map((_, i) => {
    const a = (i / 12) * Math.PI * 2;
    const r = 40 + random(`bw${seed}-${i}`) * 12;
    return `${Math.cos(a) * r * 1.2},${Math.sin(a) * r * 0.62}`;
  });
  return (
    <g transform={`scale(${s})`}>
      <polygon
        points={pts.join(" ")}
        fill={F(G.gold)}
        stroke={OUT}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={-34 + i * 16}
          y={-10 + (i % 2) * 10}
          width={10}
          height={4}
          rx={2}
          fill={i % 2 ? G.carrot : G.leaf}
        />
      ))}
      <ellipse cx={-14} cy={-12} rx={14} ry={5} fill="rgba(255,255,255,0.45)" />
    </g>
  );
};
const TahuIsi: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path
      d="M-40 18 Q-46 -24 0 -36 Q46 -24 40 18 Q0 30 -40 18 Z"
      fill={F(G.tofu)}
      stroke={OUT}
      strokeWidth={3}
    />
    <path
      d="M-16 -14 Q0 -24 16 -14 Q0 -4 -16 -14 Z"
      fill="#fff6dc"
      stroke={OUT}
      strokeWidth={2}
    />
    <rect x={-6} y={-18} width={4} height={8} fill={G.carrot} />
  </g>
);
const Mendoan: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path
      d="M-56 0 Q-50 -22 -20 -18 Q0 -30 24 -18 Q54 -22 56 0 Q50 20 20 16 Q0 26 -22 16 Q-52 20 -56 0 Z"
      fill={F(G.mendoan)}
      stroke={OUT}
      strokeWidth={3}
    />
    <path d="M-30 -4 Q0 6 30 -4" stroke={G.leaf} strokeWidth={4} fill="none" />
  </g>
);
const Cabai: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path
      d="M-30 -6 Q0 10 30 -2 Q22 6 -26 4 Z"
      fill={F(G.chiliG)}
      stroke={OUT}
      strokeWidth={2.5}
    />
    <path d="M30 -2 Q38 -10 34 -16" stroke={OUT} strokeWidth={3} fill="none" />
  </g>
);
const Gorengan: React.FC<{ kind: number; s?: number; seed?: number }> = ({
  kind,
  s = 1,
  seed = 1,
}) =>
  kind % 4 === 0 ? (
    <Bakwan s={s} seed={seed} />
  ) : kind % 4 === 1 ? (
    <TahuIsi s={s} />
  ) : kind % 4 === 2 ? (
    <Mendoan s={s} />
  ) : (
    <Cabai s={s * 0.8} />
  );

/** a mound of gorengan; `left` = how many are still on it (0..n) */
const Pile: React.FC<{
  x: number;
  y: number;
  n: number;
  left: number;
  s?: number;
}> = ({ x, y, n, left, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse
      cx={0}
      cy={20}
      rx={260}
      ry={46}
      fill={F(G.plate)}
      stroke={OUT}
      strokeWidth={3.5}
    />
    {Array.from({ length: n }).map((_, i) => {
      if (i >= left) return null;
      const row = Math.floor(Math.sqrt(i * 2.2));
      const width = Math.max(40, 220 - row * 28);
      const px = (random(`px${i}`) - 0.5) * width * 2;
      const py = 6 - row * 34 - random(`py${i}`) * 10;
      return (
        <g
          key={i}
          transform={`translate(${px} ${py}) rotate(${(random(`pr${i}`) - 0.5) * 40})`}
        >
          <Gorengan kind={i} s={0.8} seed={i} />
        </g>
      );
    })}
  </g>
);

const Battery: React.FC<{ level: number; f: number; at: number }> = ({
  level,
  f,
  at,
}) => {
  const bars = Math.max(1, Math.round(level * 5));
  const col = bars <= 1 ? "#ff4f4f" : bars <= 2 ? C.yellow : "#5ee08a";
  return (
    <div
      style={{
        position: "absolute",
        top: 640,
        right: 90,
        scale: String(pop(f, at, 10)),
        display: "flex",
        alignItems: "center",
        gap: 14,
      }}
    >
      <div
        style={{
          fontFamily: "Archivo Black",
          fontSize: 40,
          color: "#fff",
          WebkitTextStroke: "7px #14244a",
          paintOrder: "stroke fill",
        }}
      >
        STAMINA
      </div>
      <div style={{ display: "flex", alignItems: "center" }}>
        <div
          style={{
            width: 170,
            height: 76,
            border: "7px solid #fff",
            borderRadius: 16,
            background: "rgba(10,16,40,0.8)",
            display: "flex",
            gap: 6,
            padding: 7,
            boxSizing: "border-box",
          }}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                borderRadius: 4,
                background: i < bars ? col : "transparent",
                opacity: i < bars && bars === 1 && f % 16 < 8 ? 0.4 : 1,
              }}
            />
          ))}
        </div>
        <div
          style={{
            width: 12,
            height: 30,
            background: "#fff",
            borderRadius: "0 6px 6px 0",
          }}
        />
      </div>
    </div>
  );
};

/** belly growth overlay (jersey-coloured), on top of a chibi at (x, y) scale s */
const Belly: React.FC<{ x: number; y: number; s: number; k: number }> = ({
  x,
  y,
  s,
  k,
}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y - 150 * s}) scale(${s})`}>
      <ellipse
        cx={0}
        cy={0}
        rx={52 + 34 * k}
        ry={40 + 22 * k}
        fill={F(C.blue)}
        stroke={OUT}
        strokeWidth={3.5}
      />
      <ellipse
        cx={-20}
        cy={-14}
        rx={20 + 8 * k}
        ry={9}
        fill="rgba(255,255,255,0.3)"
      />
      <text
        x={0}
        y={14}
        textAnchor="middle"
        fontFamily="Archivo Black"
        fontSize={36}
        fill="#fff"
        stroke={OUT}
        strokeWidth={1.5}
      >
        10
      </text>
    </g>
  );

const HERO = { ...HERO_BASE, boots: C.dark };
const EAT_UP: ChibiPose = {
  armL: [12, 10],
  armR: [130, 120],
  legL: [6, 0],
  legR: [6, 0],
};
const EAT_DOWN: ChibiPose = {
  armL: [12, 10],
  armR: [40, 70],
  legL: [6, 0],
  legR: [6, 0],
};
const HEAVY: ChibiPose = {
  armL: [20, 30],
  armR: [20, 30],
  legL: [16, 10],
  legR: [12, 30],
  lean: 6,
};
const CRAMP: ChibiPose = {
  armL: [40, 100],
  armR: [30, 110],
  legL: [12, 20],
  legR: [8, 10],
  lean: 24,
  headTilt: 12,
};
const LYING_P: ChibiPose = {
  armL: [150, 20],
  armR: [60, 40],
  legL: [10, 0],
  legR: [20, 30],
};

// ================================================================== scenes
const T1 = 100;
const S1Judul: React.FC = () => {
  const f = useCurrentFrame();
  const rise = interpolate(f, [10, 70], [0, 100], {
    ...CL,
    easing: Easing.out(Easing.cubic),
  });
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Defs extra={ALL_EXTRA} />
        <FutsalSet blur />
        <rect width={W} height={H} fill="rgba(6,10,30,0.3)" />
        <Pile x={540} y={1640} n={100} left={Math.round(rise)} s={1.5} />
        <Chibi
          kit={HERO}
          pose={POSES.scared}
          x={540 + 300}
          y={1700}
          s={0.9}
          hair="spiky"
          flip
        />
      </svg>
      <BigText
        f={f}
        at={4}
        top={150}
        lines={[
          { t: "APA YANG TERJADI KALAU", size: 56, color: "#9fd0ff" },
          { t: "MAKAN 100", size: 104 },
          { t: "GORENGAN", size: 130, color: C.yellow },
          { t: "SEBELUM FUN FOOTBALL?", size: 58 },
        ]}
      />
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

const T2 = 220;
const S2Makan: React.FC = () => {
  const f = useCurrentFrame();
  // eating speeds up: count follows an ease-in curve
  const count = Math.min(
    100,
    Math.floor(
      interpolate(f, [20, 180], [0, 100], {
        ...CL,
        easing: Easing.in(Easing.quad),
      }),
    ),
  );
  const bite = (f * 0.5) % (Math.PI * 2);
  const t = (Math.sin(bite) + 1) / 2;
  const belly = interpolate(count, [40, 100], [0, 1], CL);
  const z = interpolate(f, [0, 220], [1.35, 1.2], CL);
  const hx = 470;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Defs extra={ALL_EXTRA} />
        <Cam z={z} fx={540} fy={1300}>
          <FutsalSet />
          <Pile x={760} y={GROUND - 40} n={100} left={100 - count} s={0.75} />
          <Chibi
            kit={HERO}
            pose={
              f < 20 || count >= 100
                ? POSES.stand
                : lerpPose(EAT_DOWN, EAT_UP, t)
            }
            x={hx}
            y={GROUND}
            s={1}
            hair="spiky"
            build={count >= 40 ? "belly" : "normal"}
          />
          <Belly x={hx} y={GROUND} s={1} k={belly} />
          {/* a piece flying from the plate to the mouth */}
          {count < 100 && f > 20 && (
            <g
              transform={`translate(${interpolate(t, [0, 1], [700, hx + 40])} ${interpolate(t, [0, 1], [GROUND - 90, GROUND - 160]) - Math.sin(t * Math.PI) * 60})`}
            >
              <Gorengan kind={count} s={0.7} seed={count} />
            </g>
          )}
          {count >= 100 && <Sparkle x={hx + 130} y={GROUND - 420} s={1.4} />}
        </Cam>
      </svg>
      <div
        style={{
          position: "absolute",
          top: 170,
          left: 0,
          right: 0,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: "Archivo Black",
            fontSize: 54,
            color: "#9fd0ff",
            WebkitTextStroke: "9px #14244a",
            paintOrder: "stroke fill",
          }}
        >
          GORENGAN KE-
        </div>
        <div
          style={{
            fontFamily: "Archivo Black",
            fontSize: 200,
            lineHeight: 1,
            color: count >= 100 ? "#ff5a5a" : C.yellow,
            WebkitTextStroke: "22px #14244a",
            paintOrder: "stroke fill",
            scale: String(1 + (count >= 100 ? 0.15 * pop(f, 180, 10) : 0)),
          }}
        >
          {count}
        </div>
      </div>
      <Callout f={f} at={110} text="Kalori: ±15.000 kkal" x={540} y={1450} />
      <Callout f={f} at={150} text="= jatah makan seminggu" x={540} y={1530} />
      <div style={{ position: "absolute", top: 1640, left: 0, right: 0 }}>
        <Meter
          label="BERAT BADAN"
          value={interpolate(count, [0, 100], [0, 100], CL)}
          color="#ff8a3d"
          f={f}
          at={20}
          y={0}
        />
      </div>
      {count >= 100 && (
        <BigText
          f={f}
          at={184}
          top={520}
          lines={[{ t: "+5 KG", size: 110, color: "#ff8a3d" }]}
        />
      )}
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

const T3 = 180;
const S3KickOff: React.FC = () => {
  const f = useCurrentFrame();
  const heroX = interpolate(f, [10, 180], [200, 420], CL);
  const ph = f * 0.18;
  const stamina = interpolate(f, [20, 150], [1, 0.05], CL);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Defs extra={ALL_EXTRA} />
        <Cam z={1.15} fx={540} fy={1250}>
          <FutsalSet />
          {/* teammates zooming past */}
          {[0, 1, 2].map((i) => {
            const x = interpolate(f, [i * 20, i * 20 + 70], [-200, 1300], CL);
            return (
              <Chibi
                key={i}
                kit={MATES[i].kit}
                pose={POSES.run}
                x={x}
                y={GROUND - 80 - i * 40}
                s={0.8}
                hair={MATES[i].hair}
                build={MATES[i].build}
              />
            );
          })}
          {[0, 1, 2].map((i) => {
            const x = interpolate(f, [i * 20, i * 20 + 70], [-200, 1300], CL);
            return x > -100 && x < 1200 ? (
              <line
                key={`l${i}`}
                x1={x - 260}
                y1={GROUND - 200 - i * 40}
                x2={x - 90}
                y2={GROUND - 200 - i * 40}
                stroke="rgba(255,255,255,0.6)"
                strokeWidth={8}
                strokeLinecap="round"
              />
            ) : null;
          })}
          <Chibi
            kit={HERO}
            pose={lerpPose(HEAVY, POSES.run, (Math.sin(ph) + 1) / 4)}
            x={heroX}
            y={GROUND + 40 + Math.abs(Math.sin(ph)) * -10}
            s={1}
            hair="spiky"
            build="belly"
          />
          <Belly x={heroX} y={GROUND + 40} s={1} k={1} />
          <g transform={`translate(${heroX + 120} ${GROUND + 10})`}>
            <BallP r={34} />
          </g>
          {[0, 1].map((i) => (
            <ellipse
              key={i}
              cx={heroX + 90 - ((f * 3 + i * 30) % 60)}
              cy={GROUND - 380 + ((f * 2 + i * 20) % 60)}
              rx={8}
              ry={12}
              fill="#8fd3ff"
              stroke={OUT}
              strokeWidth={2}
            />
          ))}
        </Cam>
      </svg>
      <BigText
        f={f}
        at={4}
        top={160}
        lines={[
          { t: "KICK-OFF!", size: 100 },
          { t: "LARI RASA BAWA KARUNG BERAS", size: 48, color: C.yellow },
        ]}
      />
      <Battery level={stamina} f={f} at={20} />
      <Callout
        f={f}
        at={90}
        text="Teman: sudah di gawang lawan"
        x={540}
        y={1460}
      />
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

const T4 = 240;
const EFFECTS = [
  { at: 0, title: "KRAM PERUT", sub: "darah sibuk ke pencernaan", icon: "⚡" },
  { at: 80, title: "SENDAWA", sub: "aroma: bakwan level 100", icon: "BURP~" },
  {
    at: 160,
    title: "NAPAS 1 BAR",
    sub: "lambung menekan diafragma",
    icon: "…",
  },
];
const S4Efek: React.FC = () => {
  const f = useCurrentFrame();
  const idx = f < 80 ? 0 : f < 160 ? 1 : 2;
  const e = EFFECTS[idx];
  const local = f - e.at;
  const shake = idx === 0 ? Math.sin(f * 1.4) * 4 : 0;
  const pose =
    idx === 0
      ? CRAMP
      : idx === 1
        ? lerpPose(POSES.stand, POSES.shout, (Math.sin(local * 0.3) + 1) / 2)
        : lerpPose(CRAMP, HEAVY, (Math.sin(local * 0.15) + 1) / 2);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Defs extra={ALL_EXTRA} />
        <Cam z={1.5} fx={540} fy={1330}>
          <FutsalSet />
          <g transform={`translate(${shake} 0)`}>
            <Chibi
              kit={HERO}
              pose={pose}
              x={540}
              y={GROUND}
              s={1}
              hair="spiky"
              build="belly"
            />
            <Belly x={540} y={GROUND} s={1} k={1} />
          </g>
          {idx === 0 && (
            <path
              d={`M540 ${GROUND - 210} l-30 50 h40 l-30 60`}
              fill="none"
              stroke="#ffd23f"
              strokeWidth={12}
              strokeLinejoin="round"
              opacity={f % 10 < 6 ? 1 : 0.3}
            />
          )}
          {idx === 1 && local > 10 && (
            <g
              transform={`translate(${640 + local * 1.5} ${GROUND - 420 - local * 2}) scale(${Math.min(1, local / 15)})`}
              opacity={interpolate(local, [50, 78], [1, 0], CL)}
            >
              <circle
                r={70}
                fill="rgba(255,240,200,0.85)"
                stroke={OUT}
                strokeWidth={3}
              />
              <Bakwan s={0.7} seed={3} />
            </g>
          )}
          {idx === 2 && (
            <g transform={`translate(700 ${GROUND - 360})`}>
              {[0, 1, 2].map((k) => (
                <circle
                  key={k}
                  cx={k * 40}
                  cy={0}
                  r={12}
                  fill="#fff"
                  opacity={local % 30 > k * 10 ? 1 : 0.2}
                />
              ))}
            </g>
          )}
        </Cam>
      </svg>
      <div
        style={{
          position: "absolute",
          top: 170,
          left: 0,
          right: 0,
          textAlign: "center",
        }}
      >
        <div
          key={idx}
          style={{
            fontFamily: "Archivo Black",
            fontSize: 50,
            color: "#9fd0ff",
            WebkitTextStroke: "8px #14244a",
            paintOrder: "stroke fill",
          }}
        >
          EFEK {idx + 1}/3
        </div>
        <div
          style={{
            fontFamily: "Archivo Black",
            fontSize: 108,
            color: idx === 1 ? C.yellow : "#ff6b6b",
            WebkitTextStroke: "16px #14244a",
            paintOrder: "stroke fill",
            scale: String(pop(f, e.at, 12)),
          }}
        >
          {e.title}
        </div>
        <div
          style={{
            display: "inline-block",
            marginTop: 10,
            background: "#14244a",
            color: "#fff",
            fontFamily: "Montserrat",
            fontWeight: 800,
            fontSize: 38,
            padding: "10px 28px",
            borderRadius: 999,
            border: "4px solid #fff",
            scale: String(pop(f, e.at + 8, 10)),
          }}
        >
          {e.sub}
        </div>
      </div>
      {idx === 1 && local > 14 && local < 60 && (
        <div
          style={{
            position: "absolute",
            top: 760,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: "Archivo Black",
            fontSize: 130,
            color: "#fff",
            WebkitTextStroke: "16px #14244a",
            paintOrder: "stroke fill",
            rotate: "-8deg",
            scale: String(pop(f, e.at + 14, 8)),
          }}
        >
          BURP~
        </div>
      )}
      <Swipe f={local} />
    </AbsoluteFill>
  );
};

const T5 = 160;
const S5Kiper: React.FC = () => {
  const f = useCurrentFrame();
  const CATCH = 50;
  const SLIP = 70;
  const ballX =
    f < CATCH
      ? interpolate(f, [0, CATCH], [900, 560], CL)
      : f < SLIP
        ? 560
        : interpolate(f, [SLIP, SLIP + 40], [560, 520], CL);
  const ballY =
    f < CATCH
      ? interpolate(f, [0, CATCH], [GROUND - 60, GROUND - 160], CL)
      : f < SLIP
        ? GROUND - 160 + Math.sin(f * 2) * 6
        : interpolate(
            f,
            [SLIP, SLIP + 10, SLIP + 40],
            [GROUND - 160, GROUND - 300, GROUND - 40],
            { ...CL, easing: Easing.in(Easing.quad) },
          );
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Defs extra={ALL_EXTRA} />
        <Cam z={1.35} fx={540} fy={1250}>
          <FutsalSet />
          <g transform={`translate(540 ${GROUND - 40}) scale(1.5)`}>
            <GoalP w={460} h={260} />
          </g>
          <Chibi
            kit={KEEPER_K}
            pose={
              f < CATCH
                ? POSES.stand
                : f < SLIP
                  ? { ...POSES.cheer, armL: [110, 60], armR: [110, 60] }
                  : POSES.scared
            }
            x={540}
            y={GROUND + 40}
            s={1}
            hair="short"
            build="belly"
          />
          <g transform={`translate(${ballX} ${ballY}) rotate(${f * 8})`}>
            <BallP r={36} />
          </g>
          {/* oil drops flying off the gloves */}
          {f >= SLIP &&
            f < SLIP + 30 &&
            [0, 1, 2, 3, 4].map((k) => (
              <ellipse
                key={k}
                cx={560 + Math.cos(k * 1.3) * (f - SLIP) * 6}
                cy={GROUND - 160 + Math.sin(k * 1.3) * (f - SLIP) * 5}
                rx={8}
                ry={12}
                fill="#ffd86b"
                stroke={OUT}
                strokeWidth={2}
              />
            ))}
        </Cam>
      </svg>
      <BigText
        f={f}
        at={4}
        top={160}
        out={SLIP}
        lines={[
          { t: "KIPERNYA JUGA", size: 70 },
          { t: "IKUT MAKAN…", size: 90, color: C.yellow },
        ]}
      />
      {f >= SLIP + 4 && (
        <BigText
          f={f}
          at={SLIP + 4}
          top={200}
          lines={[{ t: "LICIN, BANG!", size: 130, color: C.yellow }]}
        />
      )}
      <Callout
        f={f}
        at={SLIP + 30}
        text="Sarung tangan: berminyak"
        x={540}
        y={1500}
      />
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

const T6 = 190;
const S6Penutup: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Defs extra={ALL_EXTRA} />
        <Cam z={1.2} fx={540} fy={1240}>
          <FutsalSet />
          {/* hero lying on the court, teammates offering water */}
          <g transform={`rotate(-88 520 ${GROUND + 20})`}>
            <Chibi
              kit={HERO}
              pose={LYING_P}
              x={520}
              y={GROUND + 20}
              s={1}
              hair="spiky"
              build="belly"
              shadow={false}
            />
            <Belly x={520} y={GROUND + 20} s={1} k={1} />
          </g>
          <ellipse
            cx={360}
            cy={GROUND + 30}
            rx={260}
            ry={24}
            fill="rgba(0,0,0,0.22)"
          />
          <Chibi
            kit={MATES[0].kit}
            pose={POSES.point}
            x={760}
            y={GROUND - 40}
            s={0.85}
            hair={MATES[0].hair}
            build={MATES[0].build}
            flip
          />
          <g
            transform={`translate(${650 - pop(f, 30, 12) * 20} ${GROUND - 120}) scale(0.6) rotate(-20)`}
          >
            <TumblerP />
          </g>
          <Chibi
            kit={MATES[1].kit}
            pose={POSES.scared}
            x={250}
            y={GROUND - 70}
            s={0.8}
            hair={MATES[1].hair}
            build={MATES[1].build}
          />
        </Cam>
      </svg>
      <BigText
        f={f}
        at={10}
        top={150}
        lines={[
          { t: "GORENGAN BOLEH…", size: 80 },
          { t: "TAPI SETELAH MAIN", size: 86, color: C.yellow },
          { t: "& SECUKUPNYA", size: 92, color: "#7dffb0" },
        ]}
      />
      <div
        style={{
          position: "absolute",
          top: 1560,
          left: 80,
          right: 80,
          textAlign: "center",
          opacity: interpolate(f, [60, 72], [0, 1], CL),
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: "#14244a",
            color: "#fff",
            fontFamily: "Montserrat",
            fontWeight: 800,
            fontSize: 36,
            padding: "16px 30px",
            borderRadius: 24,
            border: "4px solid #fff",
            lineHeight: 1.35,
          }}
        >
          Tips: makan berat 2–3 jam sebelum main,
          <br />
          camilan ringan 30–60 menit sebelumnya
        </div>
      </div>
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

export const GORENGAN_SCENES = [
  { id: "R1-Judul", C: S1Judul, dur: T1 },
  { id: "R2-Makan", C: S2Makan, dur: T2 },
  { id: "R3-KickOff", C: S3KickOff, dur: T3 },
  { id: "R4-Efek", C: S4Efek, dur: T4 },
  { id: "R5-Kiper", C: S5Kiper, dur: T5 },
  { id: "R6-Penutup", C: S6Penutup, dur: T6 },
];
export const GORENGAN_TOTAL = GORENGAN_SCENES.reduce((a, s) => a + s.dur, 0);

export const Gorengan100: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Series>
      {GORENGAN_SCENES.map(({ id, C: Comp, dur }) => (
        <Series.Sequence key={id} durationInFrames={dur} name={id}>
          <Comp />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);
