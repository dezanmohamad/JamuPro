import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/fonts";

loadFont({
  family: "Montserrat",
  url: staticFile("fonts/Montserrat-800.woff2"),
  weight: "800",
});
loadFont({
  family: "Montserrat",
  url: staticFile("fonts/Montserrat-700.woff2"),
  weight: "700",
});

export const GREEN = "#11533a";
export const GOLD = "#d6a21e";
export const CREAM = "#f4f0e8";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** animation state of each logo part, all 0..1 */
export type LogoAnim = {
  circle: number;
  ring: number;
  book: number;
  ballDrop: number; // 0 = above, 1 = in place
  ballSpin: number;
  beads: number; // how many of the beads are shown (0..1)
  shine: number; // -1..2 sweep position
};
export const LOGO_DONE: LogoAnim = {
  circle: 1,
  ring: 1,
  book: 1,
  ballDrop: 1,
  ballSpin: 0,
  beads: 1,
  shine: -1,
};

/**
 * The MF Bandung Mengaji emblem rebuilt as vectors (radius 176, centred at 0,0).
 * variant "main": green disc / white ball; "profile": white disc / green ball.
 */
export const Emblem: React.FC<{
  a: LogoAnim;
  variant?: "main" | "profile";
  id: string;
}> = ({ a, variant = "main", id }) => {
  const disc = variant === "main" ? GREEN : "#ffffff";
  const ball = variant === "main" ? "#ffffff" : GREEN;
  const mark = variant === "main" ? GREEN : "#ffffff";
  const edge = variant === "main" ? "#ffffff" : GREEN;
  const ringLen = 2 * Math.PI * 158;
  const pent = (r: number) =>
    [0, 1, 2, 3, 4].map((k) => {
      const t = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
      return [Math.cos(t) * r, Math.sin(t) * r] as const;
    });
  const ballY = interpolate(a.ballDrop, [0, 1], [-420, -44]);
  const beadsShown = Math.round(a.beads * 6);
  return (
    <g>
      <defs>
        <clipPath id={`disc-${id}`}>
          <circle r={176} />
        </clipPath>
        <linearGradient id={`shine-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.55)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>
      <g transform={`scale(${a.circle})`}>
        <circle r={176} fill={disc} />
      </g>
      {/* gold ring drawing itself from the top */}
      <circle
        r={158}
        fill="none"
        stroke={GOLD}
        strokeWidth={5.5}
        strokeDasharray={ringLen}
        strokeDashoffset={ringLen * (1 - a.ring)}
        transform="rotate(-90)"
      />
      <g clipPath={`url(#disc-${id})`}>
        {/* tasbih thread + beads */}
        {a.beads > 0 && (
          <>
            <line
              x1={0}
              y1={-157}
              x2={0}
              y2={-157 + 58 * a.beads}
              stroke={GOLD}
              strokeWidth={3}
            />
            {Array.from({ length: beadsShown }).map((_, i) => (
              <circle
                key={i}
                cx={0}
                cy={-150 + i * 9.2}
                r={i === 5 ? 6.2 : 5.2}
                fill={GOLD}
              />
            ))}
          </>
        )}
        {/* ball */}
        <g transform={`translate(0 ${ballY}) rotate(${a.ballSpin})`}>
          <circle r={52} fill={ball} />
          {pent(30).map(([x, y], k) => (
            <line
              key={k}
              x1={x * 0.72}
              y1={y * 0.72}
              x2={x * 1.72}
              y2={y * 1.72}
              stroke={mark}
              strokeWidth={4.5}
              strokeLinecap="round"
            />
          ))}
          <polygon
            points={pent(22)
              .map(([x, y]) => `${x},${y}`)
              .join(" ")}
            fill={mark}
          />
        </g>
        {/* open book: pages unfold from the spine */}
        <g transform="translate(0 52)">
          {([-1, 1] as const).map((s) => (
            <g key={s} transform={`scale(${s * a.book} 1)`}>
              <path d="M2 -3 Q45 -18 90 -3 L90 46 Q45 34 2 48 Z" fill={GOLD} />
              <path
                d="M0 52 Q45 37 92 50"
                fill="none"
                stroke={edge}
                strokeWidth={6}
                strokeLinecap="round"
              />
              <path
                d="M90 -3 L90 46"
                fill="none"
                stroke={edge}
                strokeWidth={3}
              />
            </g>
          ))}
        </g>
        {/* shine sweep */}
        {a.shine > -0.9 && a.shine < 1.9 && (
          <rect
            x={-176 + a.shine * 352 - 90}
            y={-200}
            width={120}
            height={400}
            fill={`url(#shine-${id})`}
            transform="rotate(20)"
          />
        )}
      </g>
    </g>
  );
};

const Sparkles: React.FC<{ f: number; at: number; x: number; y: number }> = ({
  f,
  at,
  x,
  y,
}) => {
  const t = (f - at) / 22;
  if (t < 0 || t > 1) return null;
  return (
    <g>
      {Array.from({ length: 12 }).map((_, i) => {
        const ang = (i / 12) * Math.PI * 2 + random(`sp${i}`) * 0.4;
        const d = 30 + t * (90 + random(`sd${i}`) * 60);
        return (
          <circle
            key={i}
            cx={x + Math.cos(ang) * d}
            cy={y + Math.sin(ang) * d}
            r={(1 - t) * 7}
            fill={GOLD}
          />
        );
      })}
    </g>
  );
};

const Letters: React.FC<{
  text: string;
  f: number;
  from: number;
  stagger?: number;
  style: React.CSSProperties;
}> = ({ text, f, from, stagger = 2, style }) => {
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", justifyContent: "center", ...style }}>
      {text.split("").map((ch, i) => {
        const p = spring({
          frame: f - from - i * stagger,
          fps,
          config: { damping: 12, stiffness: 140 },
        });
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              whiteSpace: "pre",
              opacity: Math.min(1, p * 1.5),
              translate: `0px ${(1 - p) * 60}px`,
              scale: String(0.6 + 0.4 * p),
            }}
          >
            {ch}
          </span>
        );
      })}
    </div>
  );
};

// ================================================================== INTRO
export const INTRO_DUR = 105;

export const LogoIntro: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = (from: number, cfg = { damping: 11, stiffness: 120 }) =>
    spring({ frame: f - from, fps, config: cfg });
  const a: LogoAnim = {
    circle: sp(0, { damping: 10, stiffness: 110 }),
    ring: interpolate(f, [8, 30], [0, 1], {
      ...CL,
      easing: Easing.inOut(Easing.cubic),
    }),
    book: sp(18, { damping: 9, stiffness: 120 }),
    ballDrop: interpolate(f, [26, 40, 45, 50], [0, 1, 0.93, 1], {
      ...CL,
      easing: Easing.out(Easing.quad),
    }),
    ballSpin: interpolate(f, [26, 50], [-200, 0], {
      ...CL,
      easing: Easing.out(Easing.cubic),
    }),
    beads: interpolate(f, [38, 52], [0, 1], CL),
    shine: interpolate(f, [72, 92], [-0.8, 1.8], CL),
  };
  const float = Math.sin(f * 0.08) * 6 * interpolate(f, [80, 95], [0, 1], CL);
  const line = interpolate(f, [58, 74], [0, 1], {
    ...CL,
    easing: Easing.out(Easing.cubic),
  });
  const out = interpolate(f, [96, 105], [1, 0], CL);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 42%, #ffffff 0%, ${CREAM} 70%)`,
        opacity: out,
      }}
    >
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <g transform={`translate(540 ${820 + float}) scale(1.55)`}>
          <Emblem a={a} id="intro" />
          <Sparkles f={f} at={40} x={0} y={-44} />
        </g>
      </svg>
      <div style={{ position: "absolute", top: 1170, left: 0, right: 0 }}>
        <Letters
          text="MF BANDUNG"
          f={f}
          from={46}
          style={{
            fontFamily: "Montserrat",
            fontWeight: 800,
            fontSize: 118,
            color: GREEN,
            letterSpacing: 2,
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
            marginTop: 18,
          }}
        >
          <div
            style={{
              width: 90 * line,
              height: 7,
              background: GOLD,
              borderRadius: 4,
            }}
          />
          <div
            style={{
              fontFamily: "Montserrat",
              fontWeight: 800,
              fontSize: 60,
              color: GOLD,
              letterSpacing: `${interpolate(f, [60, 78], [0.05, 0.42], { ...CL, easing: Easing.out(Easing.cubic) })}em`,
              opacity: interpolate(f, [60, 68], [0, 1], CL),
              marginRight: "-0.4em",
            }}
          >
            MENGAJI
          </div>
          <div
            style={{
              width: 90 * line,
              height: 7,
              background: GOLD,
              borderRadius: 4,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ================================================================== OUTRO
export const OUTRO_DUR = 150;

const Pill: React.FC<{ text: string; f: number; at: number }> = ({
  text,
  f,
  at,
}) => {
  const { fps } = useVideoConfig();
  const p = spring({
    frame: f - at,
    fps,
    config: { damping: 10, stiffness: 140 },
  });
  return (
    <div
      style={{
        scale: String(p),
        background: "#ffffff",
        color: GREEN,
        fontFamily: "Montserrat",
        fontWeight: 800,
        fontSize: 40,
        padding: "16px 36px",
        borderRadius: 999,
        border: `5px solid ${GOLD}`,
      }}
    >
      {text}
    </div>
  );
};

export const LogoOutro: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = (from: number) =>
    spring({ frame: f - from, fps, config: { damping: 11, stiffness: 120 } });
  const a: LogoAnim = {
    circle: sp(4),
    ring: interpolate(f, [10, 34], [0, 1], {
      ...CL,
      easing: Easing.inOut(Easing.cubic),
    }),
    book: sp(16),
    ballDrop: interpolate(f, [20, 34, 39, 44], [0, 1, 0.93, 1], {
      ...CL,
      easing: Easing.out(Easing.quad),
    }),
    ballSpin: interpolate(f, [20, 44], [-200, 0], {
      ...CL,
      easing: Easing.out(Easing.cubic),
    }),
    beads: interpolate(f, [32, 46], [0, 1], CL),
    shine: interpolate(f, [100, 120], [-0.8, 1.8], CL),
  };
  // end: everything gathers back into the emblem, which shrinks away
  const endT = interpolate(f, [128, 146], [0, 1], {
    ...CL,
    easing: Easing.in(Easing.cubic),
  });
  const textOut = interpolate(f, [124, 134], [1, 0], CL);
  const ringSpin = f * 0.6;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 40%, #1a6b4c 0%, ${GREEN} 65%, #0c3d2b 100%)`,
      }}
    >
      {/* soft star-pattern ornament */}
      <svg
        width={1080}
        height={1920}
        style={{ position: "absolute", opacity: 0.08 }}
      >
        {Array.from({ length: 7 }).map((_, r) =>
          Array.from({ length: 5 }).map((__, c) => {
            const x = 108 + c * 216 + (r % 2) * 108;
            const y = 140 + r * 280;
            return (
              <g
                key={`${r}-${c}`}
                transform={`translate(${x} ${y}) rotate(${f * 0.3})`}
              >
                <rect
                  x={-40}
                  y={-40}
                  width={80}
                  height={80}
                  fill="none"
                  stroke="#fff"
                  strokeWidth={4}
                />
                <rect
                  x={-40}
                  y={-40}
                  width={80}
                  height={80}
                  fill="none"
                  stroke="#fff"
                  strokeWidth={4}
                  transform="rotate(45)"
                />
              </g>
            );
          }),
        )}
      </svg>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <g
          transform={`translate(540 ${760 - endT * 40}) scale(${1.5 * (1 - endT * 0.92)})`}
          opacity={1 - interpolate(f, [140, 150], [0, 1], CL)}
        >
          <circle
            r={196}
            fill="none"
            stroke={GOLD}
            strokeWidth={3}
            strokeDasharray="8 14"
            transform={`rotate(${ringSpin})`}
            opacity={a.ring}
          />
          <circle r={176} fill="#ffffff" transform={`scale(${a.circle})`} />
          <Emblem a={a} variant="profile" id="outro" />
          <Sparkles f={f} at={34} x={0} y={-44} />
        </g>
      </svg>
      <div
        style={{
          position: "absolute",
          top: 1110,
          left: 0,
          right: 0,
          opacity: textOut,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: "Montserrat",
            fontWeight: 700,
            fontSize: 40,
            color: GOLD,
            letterSpacing: "0.25em",
            opacity: interpolate(f, [44, 54], [0, 1], CL),
          }}
        >
          JAZAKUMULLAHU KHAIRAN
        </div>
        <Letters
          text="MF BANDUNG"
          f={f}
          from={50}
          style={{
            fontFamily: "Montserrat",
            fontWeight: 800,
            fontSize: 104,
            color: "#ffffff",
            marginTop: 16,
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            marginTop: 12,
            opacity: interpolate(f, [62, 72], [0, 1], CL),
          }}
        >
          <div
            style={{ width: 70, height: 6, background: GOLD, borderRadius: 3 }}
          />
          <div
            style={{
              fontFamily: "Montserrat",
              fontWeight: 800,
              fontSize: 52,
              color: GOLD,
              letterSpacing: "0.4em",
              marginRight: "-0.4em",
            }}
          >
            MENGAJI
          </div>
          <div
            style={{ width: 70, height: 6, background: GOLD, borderRadius: 3 }}
          />
        </div>
        <div style={{ display: "flex", gap: 22, marginTop: 70 }}>
          <Pill text="FOLLOW" f={f} at={78} />
          <Pill text="LIKE" f={f} at={84} />
          <Pill text="SHARE" f={f} at={90} />
        </div>
        <div
          style={{
            fontFamily: "Montserrat",
            fontWeight: 700,
            fontSize: 38,
            color: "#e8efe9",
            marginTop: 46,
            opacity: interpolate(f, [96, 106], [0, 1], CL),
          }}
        >
          Sampai jumpa di konten berikutnya
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** still of the finished emblem, for checking against the reference */
export const LogoStill: React.FC = () => (
  <AbsoluteFill style={{ background: CREAM }}>
    <svg width={1080} height={1080}>
      <g transform="translate(300 360)">
        <Emblem a={LOGO_DONE} id="s1" />
      </g>
      <rect x={560} y={140} width={460} height={460} rx={30} fill={GREEN} />
      <g transform="translate(790 370)">
        <circle r={176} fill="#fff" />
        <Emblem a={LOGO_DONE} variant="profile" id="s2" />
      </g>
    </svg>
  </AbsoluteFill>
);
