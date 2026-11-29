import * as THREE from "three";
import { Easing, interpolate } from "remotion";

export type Vec3 = [number, number, number];
export type Pose = { pos: Vec3; look: Vec3; fov?: number };
export type CamKey = Pose & { f: number; ease?: (t: number) => number };

export const CL = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const lerp3 = (a: Vec3, b: Vec3, t: number): Vec3 => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
  lerp(a[2], b[2], t),
];

/** 0..1 progress between frames a and b, clamped, with optional easing */
export const prog = (
  f: number,
  a: number,
  b: number,
  ease: (t: number) => number = Easing.inOut(Easing.cubic),
) => interpolate(f, [a, b], [0, 1], { ...CL, easing: ease });

/** Camera keyframes -> pose at frame f */
export const camAt = (keys: CamKey[], f: number): Pose => {
  if (f <= keys[0].f) return keys[0];
  const last = keys[keys.length - 1];
  if (f >= last.f) return last;
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (f >= a.f && f <= b.f) {
      const ease = b.ease ?? Easing.inOut(Easing.cubic);
      const t = ease((f - a.f) / (b.f - a.f));
      return {
        pos: lerp3(a.pos, b.pos, t),
        look: lerp3(a.look, b.look, t),
        fov: lerp(a.fov ?? 50, b.fov ?? 50, t),
      };
    }
  }
  return last;
};

const projCam = new THREE.PerspectiveCamera(50, 9 / 16, 0.1, 2000);
/** World point -> screen pixel position for a given camera pose */
export const toScreen = (pose: Pose, p: Vec3, w: number, h: number) => {
  projCam.fov = pose.fov ?? 50;
  projCam.aspect = w / h;
  projCam.position.set(...pose.pos);
  projCam.lookAt(...pose.look);
  projCam.updateProjectionMatrix();
  projCam.updateMatrixWorld();
  const v = new THREE.Vector3(...p).project(projCam);
  return { x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h, front: v.z < 1 };
};

/** a cartoon bounce: 0 -> 1 with overshoot */
export const pop = (f: number, from: number, dur = 14) => {
  const t = Math.min(Math.max((f - from) / dur, 0), 1);
  return Easing.out(Easing.back(2.2))(t);
};
