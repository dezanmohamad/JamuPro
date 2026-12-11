import React from "react";
import * as THREE from "three";

/**
 * Faceless chibi footballer for 2.5D motion: big round head, solid limbs,
 * full kit, soft gradient shading (light from the top-left).
 * Origin = between the feet; the figure is ~400 units tall at s = 1.
 */

export type ChibiKit = {
  shirt: string;
  trim: string;
  shorts: string;
  socks: string;
  boots: string;
  skin: string;
  hair: string;
  num?: number;
  numColor?: string;
};
export type Hair = "short" | "spiky" | "curly" | "peci" | "bald";
export type Build = "slim" | "normal" | "belly" | "kid";

/** limb angles in degrees. arms: 0 = hanging down, 90 = straight out sideways, 170 = up.
 *  `bend` folds the forearm inwards. legs: `out` spreads the thigh, `bend` folds the shin back. */
export type ChibiPose = {
  armL: [number, number];
  armR: [number, number];
  legL: [number, number];
  legR: [number, number];
  lean?: number; // whole upper body tilt (deg)
  headTilt?: number;
};

export const POSES: Record<string, ChibiPose> = {
  stand: { armL: [10, 8], armR: [10, 8], legL: [4, 0], legR: [4, 0] },
  cheer: { armL: [160, 10], armR: [160, 10], legL: [10, 0], legR: [10, 0] },
  scared: {
    armL: [135, 125],
    armR: [135, 125],
    legL: [6, 0],
    legR: [6, 0],
    headTilt: -6,
  },
  shout: {
    armL: [150, 20],
    armR: [70, -10],
    legL: [14, 0],
    legR: [8, 0],
    lean: 4,
  },
  point: { armL: [12, 10], armR: [95, 0], legL: [6, 0], legR: [6, 0] },
  run: {
    armL: [35, 75],
    armR: [20, 95],
    legL: [8, 0],
    legR: [40, 110],
    lean: 6,
  },
  tired: {
    armL: [-20, 40],
    armR: [-20, 40],
    legL: [10, 30],
    legR: [10, 30],
    lean: 22,
    headTilt: 10,
  },
  dive: { armL: [170, 0], armR: [170, 0], legL: [18, 10], legR: [4, 20] },
};

// ------------------------------------------------------------------ colour helpers
export const mix = (hex: string, k: number) => {
  const c = new THREE.Color(hex);
  if (k > 0) c.lerp(new THREE.Color("#ffffff"), k);
  else c.multiplyScalar(1 + k);
  return `#${c.getHexString()}`;
};
export const gid = (hex: string) => `g${hex.replace("#", "")}`;

/** one vertical-ish gradient per colour used: light top-left, darker bottom-right */
export const ChibiDefs: React.FC<{ colors: string[] }> = ({ colors }) => (
  <defs>
    {[...new Set(colors)].map((c) => (
      <linearGradient key={c} id={gid(c)} x1="0.15" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stopColor={mix(c, 0.28)} />
        <stop offset="55%" stopColor={c} />
        <stop offset="100%" stopColor={mix(c, -0.28)} />
      </linearGradient>
    ))}
    <radialGradient id="chibiHeadLight" cx="0.35" cy="0.3" r="0.75">
      <stop offset="0%" stopColor="rgba(255,255,255,0.45)" />
      <stop offset="45%" stopColor="rgba(255,255,255,0.08)" />
      <stop offset="100%" stopColor="rgba(0,0,0,0.18)" />
    </radialGradient>
  </defs>
);
export const kitColors = (k: ChibiKit) => [
  k.shirt,
  k.trim,
  k.shorts,
  k.socks,
  k.boots,
  k.skin,
  k.hair,
  mix(k.skin, -0.12),
];

export const OUT = "#1f1a2e";
export const LW = 3.5;

// ------------------------------------------------------------------ parts
const Limb: React.FC<{
  len: number;
  w: number;
  fill: string;
  children?: React.ReactNode;
  sleeve?: { len: number; fill: string; trim: string };
}> = ({ len, w, fill, children, sleeve }) => (
  <g>
    <rect
      x={-w / 2}
      y={-w / 2}
      width={w}
      height={len + w}
      rx={w / 2}
      fill={`url(#${gid(fill)})`}
      stroke={OUT}
      strokeWidth={LW}
    />
    {sleeve && (
      <>
        <rect
          x={-w / 2 - 4}
          y={-w / 2 - 4}
          width={w + 8}
          height={sleeve.len}
          rx={(w + 8) / 2.4}
          fill={`url(#${gid(sleeve.fill)})`}
          stroke={OUT}
          strokeWidth={LW}
        />
        <rect
          x={-w / 2 - 4}
          y={-w / 2 - 4 + sleeve.len - 8}
          width={w + 8}
          height={8}
          rx={3}
          fill={sleeve.trim}
          stroke={OUT}
          strokeWidth={2}
        />
      </>
    )}
    <g transform={`translate(0 ${len})`}>{children}</g>
  </g>
);

const HairShape: React.FC<{ style: Hair; color: string }> = ({
  style,
  color,
}) => {
  const f = `url(#${gid(color)})`;
  if (style === "bald") return null;
  if (style === "spiky")
    return (
      <path
        d="M-80 -8 Q-84 -70 -40 -86 L-30 -104 L-12 -88 L4 -110 L18 -88 L40 -102 L44 -80 Q82 -66 80 -8 Q60 -40 0 -46 Q-56 -42 -80 -8 Z"
        fill={f}
        stroke={OUT}
        strokeWidth={LW}
      />
    );
  if (style === "curly")
    return (
      <g fill={f} stroke={OUT} strokeWidth={LW}>
        {[
          [-62, -40, 26],
          [-40, -66, 28],
          [-8, -80, 30],
          [26, -72, 28],
          [56, -48, 26],
          [70, -14, 18],
          [-74, -10, 18],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} />
        ))}
      </g>
    );
  // short (also the base under a peci)
  return (
    <g>
      <path
        d="M-80 0 Q-86 -74 0 -84 Q86 -74 80 0 Q74 -28 52 -34 Q20 -50 -14 -40 Q-52 -36 -66 -20 Z"
        fill={f}
        stroke={OUT}
        strokeWidth={LW}
      />
      {style === "peci" && (
        <path
          d="M-64 -46 L-60 -96 Q0 -112 60 -96 L64 -46 Q0 -58 -64 -46 Z"
          fill="url(#gfaceless-peci)"
          stroke={OUT}
          strokeWidth={LW}
        />
      )}
    </g>
  );
};

export const Chibi: React.FC<{
  kit: ChibiKit;
  pose: ChibiPose;
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  rot?: number;
  hair?: Hair;
  build?: Build;
  shadow?: boolean;
}> = ({
  kit,
  pose,
  x,
  y,
  s = 1,
  flip = false,
  rot = 0,
  hair = "short",
  build = "normal",
  shadow = true,
}) => {
  const belly = build === "belly";
  const kid = build === "kid";
  const slim = build === "slim";
  const headR = kid ? 84 : 76;
  const shW = slim ? 52 : belly ? 60 : 56; // half shoulder width
  const hipW = slim ? 44 : belly ? 62 : 48;
  const torsoTop = -218;
  const torsoBot = -112;
  const legLen = kid ? 34 : 40;
  const shinLen = kid ? 40 : 48;
  const limbW = belly ? 28 : 26;
  const arm = (side: 1 | -1, [out, bend]: [number, number]) => (
    <g
      transform={`translate(${side * (shW - 6)} ${torsoTop + 16}) rotate(${-side * out})`}
    >
      <Limb
        len={50}
        w={limbW + 2}
        fill={kit.skin}
        sleeve={{ len: 52, fill: kit.shirt, trim: kit.trim }}
      >
        <g transform={`rotate(${side * bend})`}>
          <Limb len={44} w={limbW} fill={kit.skin}>
            <circle
              cx={0}
              cy={8}
              r={18}
              fill={`url(#${gid(kit.skin)})`}
              stroke={OUT}
              strokeWidth={LW}
            />
          </Limb>
        </g>
      </Limb>
    </g>
  );
  const leg = (side: 1 | -1, [out, bend]: [number, number]) => (
    <g
      transform={`translate(${side * (hipW - 22)} ${torsoBot + 30}) rotate(${-side * out})`}
    >
      <Limb len={legLen} w={limbW + 2} fill={kit.skin}>
        <g transform={`rotate(${side * bend * 0.4})`}>
          <Limb len={shinLen} w={limbW} fill={kit.socks}>
            <rect
              x={-limbW / 2 - 1}
              y={-shinLen * 0.15}
              width={limbW + 2}
              height={7}
              fill={kit.trim}
              stroke={OUT}
              strokeWidth={2}
            />
            <path
              d={`M${-limbW / 2 - 6} 2 Q${-limbW / 2 - 8} -16 0 -16 Q${limbW / 2 + 22} -14 ${limbW / 2 + 22} 4 Q${limbW / 2 + 20} 14 0 14 Q${-limbW / 2 - 6} 14 ${-limbW / 2 - 6} 2 Z`}
              fill={`url(#${gid(kit.boots)})`}
              stroke={OUT}
              strokeWidth={LW}
              transform={side === -1 ? "scale(-1 1)" : undefined}
            />
          </Limb>
        </g>
      </Limb>
    </g>
  );
  const torsoPath = belly
    ? `M${-shW} ${torsoTop + 8} Q0 ${torsoTop - 10} ${shW} ${torsoTop + 8} Q${hipW + 22} ${(torsoTop + torsoBot) / 2 + 20} ${hipW} ${torsoBot} L${-hipW} ${torsoBot} Q${-hipW - 22} ${(torsoTop + torsoBot) / 2 + 20} ${-shW} ${torsoTop + 8} Z`
    : `M${-shW} ${torsoTop + 8} Q0 ${torsoTop - 8} ${shW} ${torsoTop + 8} L${hipW} ${torsoBot} L${-hipW} ${torsoBot} Z`;
  const lean = pose.lean ?? 0;
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}
    >
      {shadow && (
        <ellipse cx={0} cy={8} rx={92} ry={16} fill="rgba(0,0,0,0.22)" />
      )}
      {leg(-1, pose.legL)}
      {leg(1, pose.legR)}
      <g transform={`rotate(${lean} 0 ${torsoBot})`}>
        {/* shorts */}
        <path
          d={`M${-hipW - 4} ${torsoBot - 14} L${hipW + 4} ${torsoBot - 14} L${hipW + 10} ${torsoBot + 44} L6 ${torsoBot + 44} L0 ${torsoBot + 20} L-6 ${torsoBot + 44} L${-hipW - 10} ${torsoBot + 44} Z`}
          fill={`url(#${gid(kit.shorts)})`}
          stroke={OUT}
          strokeWidth={LW}
          strokeLinejoin="round"
        />
        <rect
          x={hipW - 2}
          y={torsoBot - 10}
          width={7}
          height={50}
          fill={kit.trim}
          transform={`rotate(-6 ${hipW} ${torsoBot})`}
        />
        <rect
          x={-hipW - 5}
          y={torsoBot - 10}
          width={7}
          height={50}
          fill={kit.trim}
          transform={`rotate(6 ${-hipW} ${torsoBot})`}
        />
        {arm(-1, pose.armL)}
        {/* torso / jersey */}
        <path
          d={torsoPath}
          fill={`url(#${gid(kit.shirt)})`}
          stroke={OUT}
          strokeWidth={LW}
          strokeLinejoin="round"
        />
        {/* side panels + collar */}
        <path
          d={`M${-shW + 6} ${torsoTop + 22} L${-hipW + 4} ${torsoBot - 4}`}
          stroke={kit.trim}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <path
          d={`M${shW - 6} ${torsoTop + 22} L${hipW - 4} ${torsoBot - 4}`}
          stroke={kit.trim}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <path
          d={`M-22 ${torsoTop - 2} L0 ${torsoTop + 22} L22 ${torsoTop - 2}`}
          fill="none"
          stroke={kit.trim}
          strokeWidth={7}
          strokeLinejoin="round"
        />
        {kit.num !== undefined && (
          <text
            x={0}
            y={torsoBot - 26}
            textAnchor="middle"
            fontFamily="Archivo Black"
            fontSize={44}
            fill={kit.numColor ?? "#fff"}
            stroke={OUT}
            strokeWidth={1.5}
            transform={flip ? `scale(-1 1)` : undefined}
          >
            {kit.num}
          </text>
        )}
        {arm(1, pose.armR)}
        {/* neck + head */}
        <rect
          x={-14}
          y={torsoTop - 20}
          width={28}
          height={26}
          rx={8}
          fill={`url(#${gid(mix(kit.skin, -0.12))})`}
          stroke={OUT}
          strokeWidth={LW}
        />
        <g
          transform={`translate(0 ${torsoTop - 20 - headR + 12}) rotate(${pose.headTilt ?? 0})`}
        >
          {[-1, 1].map((sd) => (
            <ellipse
              key={sd}
              cx={sd * (headR - 4)}
              cy={6}
              rx={13}
              ry={17}
              fill={`url(#${gid(kit.skin)})`}
              stroke={OUT}
              strokeWidth={LW}
            />
          ))}
          <circle
            r={headR}
            fill={`url(#${gid(kit.skin)})`}
            stroke={OUT}
            strokeWidth={LW}
          />
          <circle r={headR - 2} fill="url(#chibiHeadLight)" />
          <g transform={`scale(${headR / 80})`}>
            <HairShape style={hair} color={kit.hair} />
          </g>
        </g>
      </g>
    </g>
  );
};

export const PECI_DEF = (
  <linearGradient id="gfaceless-peci" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stopColor="#3a3a46" />
    <stop offset="100%" stopColor="#0e0e14" />
  </linearGradient>
);

export const kitMF = (
  num?: number,
  skin = "#e0ac69",
  hair = "#1d1510",
): ChibiKit => ({
  shirt: "#1f63e0",
  trim: "#ffffff",
  shorts: "#ffffff",
  socks: "#1f63e0",
  boots: "#1b1b24",
  skin,
  hair,
  num,
  numColor: "#ffffff",
});
export const kitKeeper = (skin = "#c68642"): ChibiKit => ({
  shirt: "#ffcf2e",
  trim: "#14244a",
  shorts: "#14244a",
  socks: "#ffcf2e",
  boots: "#14244a",
  skin,
  hair: "#1d1510",
  num: 1,
  numColor: "#14244a",
});
