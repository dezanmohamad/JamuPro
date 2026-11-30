import { Vec3 } from "../lib/anim";

/** kampung ball wandering around the dirt field */
export const kampungBall = (f: number): Vec3 => [
  6 * Math.sin(f * 0.035),
  0.16,
  9 * Math.sin(f * 0.022 + 1),
];

/** all kids chase the one ball (the classic "semua ngejar bola" swarm) */
export const swarm = (f: number, n = 10) => {
  const b = kampungBall(f);
  return Array.from({ length: n }).map((_, i) => {
    const a = i * 0.63 + f * 0.03;
    const r = 0.9 + (i % 4) * 0.45;
    const x = b[0] + Math.cos(a) * r - 0.6;
    const z = b[2] + Math.sin(a) * r + 0.8;
    return {
      pos: [x, Math.abs(Math.sin(f * 0.6 + i)) * 0.08, z] as Vec3,
      rotY: Math.atan2(b[0] - x, b[2] - z),
      walk: f * 0.7 + i,
    };
  });
};

/** lazy futsal ball and lazy bapak-bapak */
export const futsalBall = (f: number): Vec3 => [
  4.5 * Math.sin(f * 0.02),
  0.22,
  9 * Math.sin(f * 0.013),
];

export const BAPAK_N = 8;
export const bapakPlay = (f: number, i: number) => {
  const b = futsalBall(f - i * 6); // they react late
  const home: Vec3 = [
    ((i % 4) - 1.5) * 4,
    0,
    (i < 4 ? -1 : 1) * (3 + (i % 3) * 3),
  ];
  const k = 0.35; // how much they actually chase
  const x = home[0] + (b[0] - home[0]) * k;
  const z = home[2] + (b[2] - home[2]) * k;
  return {
    pos: [x, 0, z] as Vec3,
    rotY: Math.atan2(b[0] - x, b[2] - z),
    walk: f * 0.3 + i,
  };
};
