import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  interpolateColors,
  random,
  useCurrentFrame,
} from "remotion";
import { CL, pop } from "../lib/anim";
import { useF } from "../lib/time";
import { C, TITLE_FONT, UI_FONT } from "../lib/theme";

const outline = (color: string, w: number): React.CSSProperties => ({
  WebkitTextStroke: `${w}px ${color}`,
  paintOrder: "stroke fill",
});

/** Sky gradient + stars + sun behind the transparent 3D canvas */
export const Sky: React.FC<{
  dawn: number;
  sun?: { x: number; y: number };
}> = ({ dawn, sun }) => {
  const top = interpolateColors(
    dawn,
    [0, 0.5, 1],
    ["#06102b", "#3a3f78", "#7fb2e6"],
  );
  const mid = interpolateColors(
    dawn,
    [0, 0.5, 1],
    ["#12275a", "#b0607a", "#ffc98a"],
  );
  const bot = interpolateColors(
    dawn,
    [0, 0.5, 1],
    ["#1f3f80", "#ff9a5a", "#ffe2b0"],
  );
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${top} 0%, ${mid} 55%, ${bot} 100%)`,
      }}
    >
      {Array.from({ length: 90 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${random(`sx${i}`) * 100}%`,
            top: `${random(`sy${i}`) * 55}%`,
            width: 3 + random(`ss${i}`) * 4,
            height: 3 + random(`ss${i}`) * 4,
            borderRadius: 9,
            background: "#fff",
            opacity: (1 - dawn) * (0.4 + random(`so${i}`) * 0.6),
          }}
        />
      ))}
      {sun && dawn > 0.05 && (
        <div
          style={{
            position: "absolute",
            left: sun.x - 220,
            top: sun.y - 220,
            width: 440,
            height: 440,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, #fffbe6 0%, #fff3c4 22%, rgba(255,220,150,0.55) 38%, rgba(255,200,120,0) 70%)",
            opacity: dawn,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

export const Title: React.FC<{
  line1: string;
  line2: string;
  from?: number;
  to?: number;
  top?: number;
}> = ({ line1, line2, from = 8, to = 99999, top = 150 }) => {
  const f = useF();
  const out = interpolate(f, [to - 10, to], [1, 0], CL);
  const p1 = pop(f, from, 16);
  const p2 = pop(f, from + 6, 16);
  return (
    <AbsoluteFill
      style={{ alignItems: "center", top, height: "auto", opacity: out }}
    >
      <div
        style={{
          fontFamily: TITLE_FONT,
          fontSize: 92,
          color: C.gold,
          lineHeight: 1,
          scale: String(p1),
          ...outline("#3b2508", 16),
          textShadow: "0 8px 0 rgba(0,0,0,0.35)",
          textAlign: "center",
        }}
      >
        {line1}
      </div>
      <div
        style={{
          fontFamily: TITLE_FONT,
          fontSize: 104,
          color: "#fff",
          lineHeight: 1.05,
          marginTop: 6,
          scale: String(p2),
          ...outline("#262a45", 18),
          textShadow: "0 9px 0 rgba(0,0,0,0.35)",
          textAlign: "center",
          maxWidth: 980,
        }}
      >
        {line2}
      </div>
    </AbsoluteFill>
  );
};

export const Badge: React.FC<{ text: string; from?: number }> = ({
  text,
  from = 0,
}) => {
  const f = useF();
  return (
    <div
      style={{
        position: "absolute",
        top: 70,
        right: 60,
        background: "#7a5532",
        color: "#fff",
        fontFamily: UI_FONT,
        fontWeight: 800,
        fontSize: 34,
        padding: "10px 26px",
        borderRadius: 16,
        border: "3px solid #4a3018",
        scale: String(pop(f, from, 12)),
        letterSpacing: 1,
      }}
    >
      {text}
    </div>
  );
};

export const Scoreboard: React.FC<{
  left: string;
  right: string;
  score: string;
  leftColor?: string;
  rightColor?: string;
  sub?: string;
  from: number;
  to?: number;
  top?: number;
  tag?: string;
}> = ({
  left,
  right,
  score,
  leftColor = C.mfBlue,
  rightColor = C.sleepyGrey,
  sub,
  from,
  to = 99999,
  top = 1270,
  tag,
}) => {
  const f = useF();
  const inP = interpolate(f, [from, from + 14], [0, 1], {
    ...CL,
    easing: Easing.out(Easing.back(1.6)),
  });
  const out = interpolate(f, [to - 8, to], [1, 0], CL);
  if (f < from) return null;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: out,
        translate: `0px ${(1 - inP) * 120}px`,
        scale: String(0.6 + 0.4 * inP),
      }}
    >
      <div
        style={{
          display: "flex",
          height: 124,
          borderRadius: 24,
          overflow: "hidden",
          boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
          fontFamily: UI_FONT,
          fontWeight: 800,
          border: "4px solid rgba(255,255,255,0.85)",
          position: "relative",
        }}
      >
        <div
          style={{
            background: leftColor,
            color: "#fff",
            fontSize: 44,
            width: 300,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {left}
        </div>
        <div
          style={{
            background: "#141a33",
            color: "#fff",
            fontSize: 76,
            width: 230,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            letterSpacing: 2,
          }}
        >
          {score}
        </div>
        <div
          style={{
            background: rightColor,
            color: "#fff",
            fontSize: 44,
            width: 300,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {right}
        </div>
      </div>
      {tag && (
        <div
          style={{
            position: "absolute",
            top: -34,
            right: 110,
            background: "#e8402f",
            color: "#fff",
            fontFamily: UI_FONT,
            fontWeight: 800,
            fontSize: 34,
            padding: "4px 18px",
            borderRadius: 12,
            rotate: "6deg",
            scale: String(pop(f, from + 12, 12)),
          }}
        >
          {tag}
        </div>
      )}
      {sub && (
        <div
          style={{
            marginTop: 14,
            fontFamily: UI_FONT,
            fontWeight: 700,
            fontSize: 36,
            color: C.gold,
            ...outline("#2b1a05", 8),
          }}
        >
          {sub}
        </div>
      )}
    </div>
  );
};

/** dark pill label with a leader line to a point on screen (like "Kulit pisang") */
export const Callout: React.FC<{
  text: string;
  target: { x: number; y: number };
  offset: { x: number; y: number };
  from: number;
  to: number;
}> = ({ text, target, offset, from, to }) => {
  const f = useF();
  if (f < from || f > to) return null;
  const line = interpolate(f, [from, from + 10], [0, 1], {
    ...CL,
    easing: Easing.out(Easing.cubic),
  });
  const out = interpolate(f, [to - 8, to], [1, 0], CL);
  const lx = target.x + offset.x;
  const ly = target.y + offset.y;
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <svg width="1080" height="1920" style={{ position: "absolute" }}>
        <line
          x1={target.x}
          y1={target.y}
          x2={target.x + offset.x * line}
          y2={target.y + offset.y * line}
          stroke="#fff"
          strokeWidth={4}
        />
        <circle
          cx={target.x}
          cy={target.y}
          r={9}
          fill="#fff"
          stroke="#141a33"
          strokeWidth={3}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          left: lx,
          top: ly,
          translate: "-50% -50%",
          scale: String(pop(f, from + 8, 12)),
          background: "#141a33",
          color: "#fff",
          fontFamily: UI_FONT,
          fontWeight: 700,
          fontSize: 40,
          padding: "10px 26px",
          borderRadius: 999,
          border: "3px solid #fff",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

/** big golden pop word like "×2" / "SAVE!" */
export const BigPop: React.FC<{
  text: string;
  x: number;
  y: number;
  from: number;
  to?: number;
  size?: number;
  rotate?: number;
  color?: string;
}> = ({
  text,
  x,
  y,
  from,
  to = from + 45,
  size = 150,
  rotate = -6,
  color = C.gold,
}) => {
  const f = useF();
  if (f < from || f > to) return null;
  const out = interpolate(f, [to - 10, to], [1, 0], CL);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: "-50% -50%",
        fontFamily: TITLE_FONT,
        fontSize: size,
        color,
        ...outline("#3b2508", size * 0.13),
        textShadow: "0 10px 0 rgba(0,0,0,0.35)",
        scale: String(pop(f, from, 12)),
        rotate: `${rotate}deg`,
        opacity: out,
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};

export type Cue = { from: number; to: number; text: string };
export const Captions: React.FC<{ cues: Cue[]; choreo?: boolean }> = ({
  cues,
  choreo = false,
}) => {
  const real = useCurrentFrame();
  const ch = useF();
  const f = choreo ? ch : real;
  const cue = cues.find((c) => f >= c.from && f < c.to);
  if (!cue) return null;
  const p = interpolate(f, [cue.from, cue.from + 8], [0, 1], {
    ...CL,
    easing: Easing.out(Easing.cubic),
  });
  return (
    <div
      style={{
        position: "absolute",
        bottom: 190,
        left: 70,
        right: 70,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "rgba(12,16,38,0.78)",
          color: "#fff",
          fontFamily: UI_FONT,
          fontWeight: 700,
          fontSize: 46,
          lineHeight: 1.3,
          padding: "18px 34px",
          borderRadius: 24,
          textAlign: "center",
          opacity: p,
          translate: `0px ${(1 - p) * 20}px`,
        }}
      >
        {cue.text}
      </div>
    </div>
  );
};

/** whoosh speed-lines used at scene cuts */
export const SpeedLines: React.FC<{ from?: number; dur?: number }> = ({
  from = 0,
  dur = 14,
}) => {
  const f = useF();
  const t = (f - from) / dur;
  if (t < 0 || t > 1) return null;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background: "#fff",
          opacity: interpolate(t, [0, 0.15, 0.6], [0.7, 0.35, 0], CL),
        }}
      />
      {Array.from({ length: 26 }).map((_, i) => {
        const y = random(`ly${i}`) * 1920;
        const len = 200 + random(`ll${i}`) * 500;
        const x = interpolate(t, [0, 1], [1300, -900 - random(`lx${i}`) * 600]);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: y,
              left: x,
              width: len,
              height: 4 + random(`lh${i}`) * 5,
              borderRadius: 4,
              background: "rgba(255,255,255,0.85)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

export const Dim: React.FC<{ amount: number }> = ({ amount }) => (
  <AbsoluteFill style={{ background: "#050816", opacity: amount }} />
);
