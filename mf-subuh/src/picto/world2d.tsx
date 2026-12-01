import React from "react";
import { Easing, interpolate, interpolateColors, random } from "remotion";
import { BLUE, NAVY, ORANGE, YEL } from "./body";

export const W = 1080;
export const H = 1920;

// ------------------------------------------------------------------ 2D camera
export type Cam = { x: number; y: number; z: number };
export type CamKey = Cam & { f: number };
export const cam2d = (keys: CamKey[], f: number): Cam => {
  if (f <= keys[0].f) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (f <= b.f) {
      const t = Easing.inOut(Easing.cubic)((f - a.f) / (b.f - a.f));
      return {
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t,
        z: a.z + (b.z - a.z) * t,
      };
    }
  }
  return keys[keys.length - 1];
};
const eff = (c: Cam, k: number): Cam => ({
  x: 540 + (c.x - 540) * k,
  y: 960 + (c.y - 960) * k,
  z: 1 + (c.z - 1) * k,
});
/** world group with parallax factor k (1 = moves with the camera) */
export const Layer: React.FC<{
  cam: Cam;
  k?: number;
  children: React.ReactNode;
}> = ({ cam, k = 1, children }) => {
  const e = eff(cam, k);
  return (
    <g
      transform={`translate(540 960) scale(${e.z}) translate(${-e.x} ${-e.y})`}
    >
      {children}
    </g>
  );
};
export const toScr = (cam: Cam, x: number, y: number, k = 1) => {
  const e = eff(cam, k);
  return { x: (x - e.x) * e.z + 540, y: (y - e.y) * e.z + 960 };
};

// ------------------------------------------------------------------ shared bits
export const GROUND = 1470;

const House: React.FC<{
  x: number;
  w: number;
  h: number;
  wall: string;
  roof?: string;
  base: number;
}> = ({ x, w, h, wall, roof = "#c4553a", base }) => (
  <g>
    <rect x={x} y={base - h} width={w} height={h} fill={wall} />
    <polygon
      points={`${x - 16},${base - h} ${x + w / 2},${base - h - h * 0.6} ${x + w + 16},${base - h}`}
      fill={roof}
    />
    <rect
      x={x + w * 0.4}
      y={base - h * 0.62}
      width={w * 0.2}
      height={h * 0.62}
      fill="#6b4423"
    />
    <rect
      x={x + w * 0.1}
      y={base - h * 0.75}
      width={w * 0.2}
      height={h * 0.25}
      fill="#ffe08a"
    />
    <rect
      x={x + w * 0.7}
      y={base - h * 0.75}
      width={w * 0.2}
      height={h * 0.25}
      fill="#ffe08a"
    />
  </g>
);

const Palm: React.FC<{ x: number; base: number; h?: number }> = ({
  x,
  base,
  h = 330,
}) => (
  <g>
    <path
      d={`M${x} ${base} Q${x + 30} ${base - h / 2} ${x + 10} ${base - h}`}
      stroke="#8a5a33"
      strokeWidth={22}
      fill="none"
      strokeLinecap="round"
    />
    {[-70, -30, 10, 50, 90, 140, 190].map((a) => (
      <ellipse
        key={a}
        cx={x + 10 + Math.cos((a * Math.PI) / 180) * 70}
        cy={base - h + Math.sin((a * Math.PI) / 180) * 35}
        rx={80}
        ry={20}
        fill="#2f8f4e"
        transform={`rotate(${a} ${x + 10 + Math.cos((a * Math.PI) / 180) * 70} ${base - h + Math.sin((a * Math.PI) / 180) * 35})`}
      />
    ))}
  </g>
);

export const Mosque2D: React.FC<{
  x: number;
  base: number;
  s?: number;
  dome?: string;
  glow?: boolean;
}> = ({ x, base, s = 1, dome = "#2fa36a", glow }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <rect x={-150} y={-170} width={300} height={170} fill="#fff4dc" />
    <path d="M-110 -170 A110 110 0 0 1 110 -170 Z" fill={dome} />
    <rect x={-6} y={-300} width={12} height={22} fill={YEL} />
    <path d="M-14 -300 a14 14 0 1 0 28 0 a10 10 0 1 1 -28 0" fill={YEL} />
    <rect x={180} y={-380} width={44} height={380} fill="#fff4dc" />
    <rect x={170} y={-300} width={64} height={14} fill="#e2d6b8" />
    <path d="M180 -380 A22 22 0 0 1 224 -380 Z" fill={dome} />
    {[-100, -40, 40, 100].map((wx) => (
      <path
        key={wx}
        d={`M${wx - 18} -40 L${wx - 18} -100 A18 18 0 0 1 ${wx + 18} -100 L${wx + 18} -40 Z`}
        fill={glow ? "#ffd98a" : "#2b4c8c"}
      />
    ))}
    <path
      d="M-26 0 L-26 -80 A26 26 0 0 1 26 -80 L26 0 Z"
      fill={glow ? "#ffe9b0" : "#6b4423"}
    />
  </g>
);

const Toa: React.FC<{ x: number; base: number }> = ({ x, base }) => (
  <g>
    <rect x={x - 6} y={base - 330} width={12} height={330} fill="#7d8496" />
    <polygon
      points={`${x},${base - 320} ${x - 60},${base - 350} ${x - 60},${base - 290}`}
      fill="#d8dbe2"
      stroke={NAVY}
      strokeWidth={4}
    />
    <polygon
      points={`${x},${base - 320} ${x + 60},${base - 350} ${x + 60},${base - 290}`}
      fill="#d8dbe2"
      stroke={NAVY}
      strokeWidth={4}
    />
  </g>
);
export const TOA_TOP = { x: 1000, y: 690 };

const Bunting: React.FC<{ y: number }> = ({ y }) => {
  const cols = ["#e8402f", "#ffffff", "#ffd23f", BLUE, "#41b36a"];
  return (
    <g>
      <path
        d={`M-100 ${y} Q540 ${y + 90} 1180 ${y}`}
        stroke="#5a3a1a"
        strokeWidth={4}
        fill="none"
      />
      {Array.from({ length: 16 }).map((_, i) => {
        const t = i / 15;
        const px = -100 + t * 1280;
        const py = y + 4 * 90 * t * (1 - t) * 0.5 * 2;
        return (
          <polygon
            key={i}
            points={`${px - 28},${py} ${px + 28},${py} ${px},${py + 52}`}
            fill={cols[i % cols.length]}
          />
        );
      })}
    </g>
  );
};

export const SandalGoal: React.FC<{ x: number; visible?: number }> = ({
  x,
  visible = 1,
}) =>
  visible <= 0 ? null : (
    <g opacity={visible}>
      {[-70, 70].map((dx, i) => (
        <g key={dx}>
          <rect
            x={x + dx - 24}
            y={GROUND - 30}
            width={22}
            height={52}
            rx={10}
            fill={i ? "#2fa35a" : "#2e7dd1"}
            stroke={NAVY}
            strokeWidth={3}
          />
          <rect
            x={x + dx + 4}
            y={GROUND - 26}
            width={22}
            height={52}
            rx={10}
            fill={i ? "#2fa35a" : "#2e7dd1"}
            stroke={NAVY}
            strokeWidth={3}
          />
        </g>
      ))}
    </g>
  );

/** DULU: kampung dirt field at golden hour (maghrib 0..1 shifts to dusk) */
export const Kampung: React.FC<{
  cam: { x: number; y: number; z: number };
  maghrib?: number;
  goals?: number;
  children?: React.ReactNode;
}> = ({ cam, maghrib = 0, goals = 1, children }) => {
  const top = interpolateColors(maghrib, [0, 1], ["#ffb46b", "#5b4a9c"]);
  const bot = interpolateColors(maghrib, [0, 1], ["#ffe2a8", "#ff8a5c"]);
  return (
    <>
      <defs>
        <linearGradient id="skyK" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={top} />
          <stop offset="100%" stopColor={bot} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#skyK)" />
      <Layer cam={cam} k={0.2}>
        <circle
          cx={780}
          cy={interpolate(maghrib, [0, 1], [640, 860])}
          r={110}
          fill={interpolateColors(maghrib, [0, 1], ["#fff1b0", "#ff6b4a"])}
        />
      </Layer>
      <Layer cam={cam} k={0.35}>
        <polygon
          points="-300,1010 0,780 300,1010"
          fill={interpolateColors(maghrib, [0, 1], ["#c48fb0", "#5a4a8a"])}
        />
        <polygon
          points="150,1010 520,720 900,1010"
          fill={interpolateColors(maghrib, [0, 1], ["#b07aa0", "#4a3a7a"])}
        />
        <polygon
          points="700,1010 1050,800 1400,1010"
          fill={interpolateColors(maghrib, [0, 1], ["#c48fb0", "#5a4a8a"])}
        />
      </Layer>
      <Layer cam={cam} k={0.6}>
        <Bunting y={560} />
      </Layer>
      <Layer cam={cam} k={0.75}>
        <line
          x1={-200}
          y1={760}
          x2={1300}
          y2={740}
          stroke={NAVY}
          strokeWidth={3}
        />
        {[-60, 560].map((x) => (
          <g key={x}>
            <rect x={x - 6} y={720} width={12} height={300} fill="#6c6f78" />
            <rect x={x - 40} y={730} width={80} height={8} fill="#6c6f78" />
          </g>
        ))}
        <House x={-180} w={170} h={140} wall="#f1e3c6" base={1010} />
        <House x={20} w={150} h={120} wall="#d8ecf0" base={1010} />
        <Palm x={210} base={1010} />
        <House x={250} w={180} h={150} wall="#f3d6d6" base={1010} />
        <House x={450} w={140} h={120} wall="#e6f0d0" base={1010} />
        <Mosque2D x={760} base={1010} s={0.85} />
        <Toa x={1000} base={1010} />
        <Palm x={1120} base={1010} h={360} />
      </Layer>
      <Layer cam={cam}>
        <rect x={-600} y={1000} width={2300} height={1400} fill="#d9a86a" />
        {Array.from({ length: 40 }).map((_, i) => (
          <ellipse
            key={i}
            cx={-400 + random(`d${i}`) * 1900}
            cy={1040 + random(`e${i}`) * 900}
            rx={30 + random(`r${i}`) * 60}
            ry={10 + random(`q${i}`) * 14}
            fill={random(`c${i}`) < 0.5 ? "#c99558" : "#e6b97e"}
          />
        ))}
        {Array.from({ length: 24 }).map((_, i) => (
          <path
            key={`g${i}`}
            d={`M${-500 + i * 95} 1012 l10 -30 l10 30 l10 -24 l10 24`}
            fill="#5aa04a"
          />
        ))}
        <SandalGoal x={110} visible={goals} />
        <SandalGoal x={970} visible={goals} />
        {children}
      </Layer>
      {maghrib > 0 && (
        <rect width={W} height={H} fill="#2a1a4a" opacity={maghrib * 0.18} />
      )}
    </>
  );
};

const signLines = ["SEWA LAPANGAN", "SATU JUTA LEBIH", "PER JAM"];

/** SEKARANG: rented futsal court at night */
export const Futsal: React.FC<{
  cam: { x: number; y: number; z: number };
  lights?: number;
  clock?: string;
  children?: React.ReactNode;
}> = ({ cam, lights = 1, clock = "21:47", children }) => (
  <>
    <defs>
      <linearGradient id="skyF" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#070d24" />
        <stop offset="100%" stopColor="#24346a" />
      </linearGradient>
      <pattern
        id="fence"
        width="40"
        height="40"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <rect width="40" height="40" fill="none" />
        <path
          d="M0 0 V40 M0 0 H40"
          stroke="rgba(220,230,255,0.45)"
          strokeWidth="3"
        />
      </pattern>
    </defs>
    <rect width={W} height={H} fill="url(#skyF)" />
    {Array.from({ length: 50 }).map((_, i) => (
      <circle
        key={i}
        cx={random(`sx${i}`) * W}
        cy={random(`sy${i}`) * 700}
        r={2 + random(`sr${i}`) * 3}
        fill="#fff"
        opacity={0.7}
      />
    ))}
    <Layer cam={cam} k={0.3}>
      {[
        [-160, 220, 420],
        [80, 150, 520],
        [250, 200, 380],
        [470, 170, 560],
        [660, 220, 440],
        [900, 160, 500],
        [1080, 220, 400],
      ].map(([x, w, h], i) => (
        <g key={i}>
          <rect x={x} y={1010 - h} width={w} height={h} fill="#18224a" />
          {Array.from({ length: Math.floor(h / 50) }).map((_, r) =>
            Array.from({ length: Math.floor(w / 40) }).map((__, c) => (
              <rect
                key={`${r}-${c}`}
                x={x + 12 + c * 40}
                y={1010 - h + 16 + r * 50}
                width={18}
                height={24}
                fill={random(`w${i}${r}${c}`) < 0.45 ? "#ffd98a" : "#26305c"}
              />
            )),
          )}
        </g>
      ))}
    </Layer>
    <Layer cam={cam} k={0.6}>
      <Mosque2D x={60} base={1010} s={1} dome="#2f7fe0" glow />
    </Layer>
    <Layer cam={cam}>
      {/* fence + posts */}
      <rect x={-600} y={600} width={2300} height={420} fill="url(#fence)" />
      {[-400, -100, 200, 500, 800, 1100, 1400].map((x) => (
        <rect
          key={x}
          x={x - 8}
          y={600}
          width={16}
          height={420}
          fill="#9aa3b8"
        />
      ))}
      <rect x={-600} y={596} width={2300} height={10} fill="#9aa3b8" />
      {/* floodlights */}
      {[-120, 1200].map((x) => (
        <g key={x}>
          <rect x={x - 10} y={380} width={20} height={640} fill="#5d6275" />
          <rect
            x={x - 80}
            y={330}
            width={160}
            height={60}
            rx={10}
            fill={NAVY}
          />
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              cx={x - 48 + i * 48}
              cy={360}
              r={18}
              fill={lights > 0.5 ? "#fffbe0" : "#555a66"}
            />
          ))}
          {lights > 0.5 && (
            <circle cx={x} cy={360} r={150} fill="rgba(255,250,210,0.18)" />
          )}
        </g>
      ))}
      {/* price sign on the fence */}
      <g transform="translate(560 640)">
        <rect
          x={0}
          y={0}
          width={330}
          height={210}
          rx={14}
          fill={NAVY}
          stroke={YEL}
          strokeWidth={8}
        />
        {signLines.map((t, i) => (
          <text
            key={t}
            x={165}
            y={i === 1 ? 128 : i === 0 ? 58 : 182}
            textAnchor="middle"
            fontFamily="Archivo Black"
            fontSize={i === 1 ? 34 : 28}
            fill={i === 1 ? YEL : "#fff"}
          >
            {t}
          </text>
        ))}
      </g>
      {/* digital rental clock */}
      <g transform="translate(140 700)">
        <rect
          width={200}
          height={90}
          rx={10}
          fill="#0b0d12"
          stroke="#3a3f55"
          strokeWidth={6}
        />
        <text
          x={100}
          y={64}
          textAnchor="middle"
          fontFamily="Archivo Black"
          fontSize={50}
          fill={lights > 0.5 ? "#ff5a3c" : "#3a1a14"}
        >
          {clock}
        </text>
      </g>
      {/* court */}
      <rect
        x={-600}
        y={1010}
        width={2300}
        height={1400}
        fill={lights > 0.5 ? "#2f8f63" : "#1d4a3a"}
      />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect
          key={i}
          x={-600}
          y={1010 + i * 150}
          width={2300}
          height={75}
          fill="rgba(255,255,255,0.04)"
        />
      ))}
      <g
        stroke="#fff"
        strokeWidth={8}
        fill="none"
        opacity={lights > 0.5 ? 1 : 0.5}
      >
        <line x1={-600} y1={1060} x2={1700} y2={1060} />
        <ellipse cx={540} cy={1560} rx={300} ry={80} />
        <line x1={540} y1={1060} x2={540} y2={2400} />
      </g>
      {/* futsal goal */}
      <g>
        <rect
          x={1180}
          y={900}
          width={260}
          height={150}
          fill="rgba(255,255,255,0.22)"
        />
        <rect
          x={1174}
          y={892}
          width={272}
          height={160}
          fill="none"
          stroke="#fff"
          strokeWidth={12}
        />
      </g>
      {/* bench */}
      <g transform="translate(-40 1400)">
        <rect x={-130} y={-70} width={260} height={22} rx={8} fill="#8a5a33" />
        <rect x={-110} y={-48} width={14} height={50} fill="#555" />
        <rect x={96} y={-48} width={14} height={50} fill="#555" />
      </g>
      {children}
    </Layer>
    {lights <= 0.5 && <rect width={W} height={H} fill="#000" opacity={0.35} />}
  </>
);

/** night exterior in front of the masjid (closing) */
export const MasjidNight: React.FC<{
  cam: { x: number; y: number; z: number };
  children?: React.ReactNode;
}> = ({ cam, children }) => (
  <>
    <defs>
      <linearGradient id="skyN" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#060b20" />
        <stop offset="100%" stopColor="#1e2d62" />
      </linearGradient>
    </defs>
    <rect width={W} height={H} fill="url(#skyN)" />
    {Array.from({ length: 70 }).map((_, i) => (
      <circle
        key={i}
        cx={random(`nx${i}`) * W}
        cy={random(`ny${i}`) * 900}
        r={2 + random(`nr${i}`) * 3}
        fill="#fff"
        opacity={0.75}
      />
    ))}
    <Layer cam={cam} k={0.3}>
      <path
        d="M840 300 a70 70 0 1 0 0.1 0 a55 55 0 1 1 -0.1 0"
        fill="#fff3c4"
      />
    </Layer>
    <Layer cam={cam}>
      <rect x={-600} y={1150} width={2300} height={1400} fill="#2d3e2c" />
      <polygon points="440,1150 640,1150 860,2400 220,2400" fill="#8c8576" />
      <Mosque2D x={500} base={1150} s={1.9} dome="#2f7fe0" glow />
      {[-200, 1260].map((x) => (
        <Palm key={x} x={x} base={1150} h={420} />
      ))}
      {[260, 820].map((x) => (
        <g key={x}>
          <rect x={x - 6} y={980} width={12} height={170} fill="#5d6275" />
          <circle cx={x} cy={975} r={20} fill="#ffe9a8" />
          <circle cx={x} cy={975} r={70} fill="rgba(255,233,168,0.18)" />
        </g>
      ))}
      {/* sandals lined up at the door */}
      {Array.from({ length: 12 }).map((_, i) => (
        <rect
          key={i}
          x={380 + i * 28}
          y={1158}
          width={16}
          height={34}
          rx={7}
          fill={["#2e7dd1", "#2fa35a", "#e8463c", "#f2c230"][i % 4]}
          stroke={NAVY}
          strokeWidth={2}
        />
      ))}
      {children}
    </Layer>
  </>
);

export const Rings2D: React.FC<{
  x: number;
  y: number;
  f: number;
  color?: string;
}> = ({ x, y, f, color = "255,235,170" }) => (
  <g>
    {[0, 1, 2, 3].map((k) => {
      const t = ((f + k * 12) % 48) / 48;
      return (
        <circle
          key={k}
          cx={x}
          cy={y}
          r={20 + t * 240}
          fill="none"
          stroke={`rgba(${color},${(1 - t) * 0.85})`}
          strokeWidth={8 - t * 6}
        />
      );
    })}
  </g>
);

export const Pop2D: React.FC<{
  text: string;
  x: number;
  y: number;
  size?: number;
  color?: string;
  rot?: number;
  scale?: number;
}> = ({ text, x, y, size = 80, color = ORANGE, rot = -6, scale = 1 }) => (
  <text
    x={x}
    y={y}
    textAnchor="middle"
    fontFamily="Archivo Black"
    fontSize={size}
    fill={color}
    stroke={NAVY}
    strokeWidth={size * 0.08}
    paintOrder="stroke"
    transform={`rotate(${rot} ${x} ${y}) translate(${x} ${y}) scale(${scale}) translate(${-x} ${-y})`}
  >
    {text}
  </text>
);
