import * as THREE from "three";
import React from "react";
import { useCurrentFrame } from "remotion";
import { Vec3 } from "../lib/anim";
import { blobTex, plaidTex, textTex } from "./textures";

export type PlayerProps = {
  position: Vec3;
  rotY?: number;
  /** 0 = standing, 1 = lying flat on back */
  lie?: number;
  /** roll around the body axis while lying (hugging pose) */
  roll?: number;
  jersey: string;
  shorts?: string;
  number?: number;
  skin?: string;
  /** walking/running cycle phase (radians) & amount */
  walk?: number;
  walkAmt?: number;
  /** arm rotations [x (forward), z (sideways)] in radians */
  armL?: [number, number];
  armR?: [number, number];
  eyesClosed?: boolean;
  /** 0..1 how open the mouth is */
  mouth?: number;
  belly?: number;
  bellySquash?: number;
  sarung?: [string, string];
  peci?: boolean;
  sweat?: boolean;
  /** head tilt (sleepy nod) */
  headTilt?: number;
  scale?: number;
  shadow?: boolean;
  hair?: string;
  shoes?: string;
  /** extra head scale (kids have big heads) */
  headScale?: number;
};

const box = (w: number, h: number, d: number) => (
  <boxGeometry args={[w, h, d]} />
);

const Mat: React.FC<{
  c: string;
  map?: THREE.Texture;
  transparent?: boolean;
}> = ({ c, map, transparent }) => (
  <meshLambertMaterial color={c} map={map ?? null} transparent={transparent} />
);

export const Player: React.FC<PlayerProps> = ({
  position,
  rotY = 0,
  lie = 0,
  roll = 0,
  jersey,
  shorts = "#ffffff",
  number,
  skin = "#e0ac69",
  walk = 0,
  walkAmt = 0,
  armL = [0, 0],
  armR = [0, 0],
  eyesClosed = false,
  mouth = 0.15,
  belly = 0,
  bellySquash = 0,
  sarung,
  peci = false,
  sweat = false,
  headTilt = 0,
  scale = 1,
  shadow = true,
  hair = "#1d1510",
  shoes = "#1b1b1f",
  headScale = 1,
}) => {
  const frame = useCurrentFrame();
  const swing = Math.sin(walk) * 0.7 * walkAmt;
  const bob = Math.abs(Math.sin(walk)) * 0.06 * walkAmt;
  const numTex =
    number !== undefined
      ? textTex(String(number), { color: "#fff", stroke: "none", size: 190 })
      : null;

  return (
    <group position={position} rotation={[0, rotY, 0]} scale={scale}>
      {shadow && (
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.02, -0.85 * lie]}
          scale={[1.1 + lie * 0.2, 1.1 + lie * 1.6, 1]}
        >
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={blobTex()} transparent depthWrite={false} />
        </mesh>
      )}
      <group
        rotation={[(-Math.PI / 2) * lie, 0, 0]}
        position={[0, 0.16 * lie + bob, 0]}
      >
        <group rotation={[0, roll, 0]}>
          {/* legs */}
          {sarung ? (
            <mesh position={[0, 0.4, 0]}>
              <cylinderGeometry args={[0.26, 0.3, 0.8, 10]} />
              <Mat c="#ffffff" map={plaidTex(sarung[0], sarung[1])} />
            </mesh>
          ) : (
            ([-1, 1] as const).map((s) => (
              <group
                key={s}
                position={[s * 0.11, 0.55, 0]}
                rotation={[s * swing, 0, 0]}
              >
                <mesh position={[0, -0.14, 0]}>
                  {box(0.15, 0.28, 0.17)}
                  <Mat c={skin} />
                </mesh>
                <mesh position={[0, -0.38, 0]}>
                  {box(0.15, 0.22, 0.17)}
                  <Mat c={jersey} />
                </mesh>
                <mesh position={[0, -0.51, 0.04]}>
                  {box(0.17, 0.08, 0.26)}
                  <Mat c={shoes} />
                </mesh>
              </group>
            ))
          )}
          {/* shorts */}
          {!sarung && (
            <mesh position={[0, 0.63, 0]}>
              {box(0.42, 0.22, 0.27)}
              <Mat c={shorts} />
            </mesh>
          )}
          {/* torso */}
          <mesh position={[0, 1.0, 0]}>
            {box(0.46, 0.56, 0.28)}
            <Mat c={jersey} />
          </mesh>
          {belly > 0 && (
            <mesh
              position={[0, 0.92, 0.1]}
              scale={[1 + bellySquash * 0.35, 1, 1 - bellySquash * 0.45]}
            >
              <sphereGeometry args={[0.3 * belly, 16, 12]} />
              <Mat c={jersey} />
            </mesh>
          )}
          {numTex && (
            <>
              <mesh position={[0, 1.02, 0.142]}>
                <planeGeometry args={[0.3, 0.3]} />
                <meshBasicMaterial map={numTex} transparent />
              </mesh>
              <mesh position={[0, 1.02, -0.142]} rotation={[0, Math.PI, 0]}>
                <planeGeometry args={[0.36, 0.36]} />
                <meshBasicMaterial map={numTex} transparent />
              </mesh>
            </>
          )}
          {/* arms */}
          {(
            [
              [-1, armL],
              [1, armR],
            ] as const
          ).map(([s, a]) => (
            <group
              key={s}
              position={[s * 0.3, 1.22, 0]}
              rotation={[a[0] - s * swing * 0.8, 0, s * (0.08 + a[1])]}
            >
              <mesh position={[0, -0.1, 0]}>
                {box(0.15, 0.22, 0.17)}
                <Mat c={jersey} />
              </mesh>
              <mesh position={[0, -0.37, 0]}>
                {box(0.11, 0.36, 0.12)}
                <Mat c={skin} />
              </mesh>
            </group>
          ))}
          {/* head */}
          <group
            position={[0, 1.56 + (headScale - 1) * 0.2, 0]}
            rotation={[headTilt, 0, 0]}
            scale={headScale}
          >
            <mesh>
              <sphereGeometry args={[0.28, 20, 16]} />
              <Mat c={skin} />
            </mesh>
            <mesh position={[0, 0.07, -0.03]} scale={[1.04, 0.72, 1.04]}>
              <sphereGeometry
                args={[0.28, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]}
              />
              <Mat c={hair} />
            </mesh>
            {peci && (
              <mesh position={[0, 0.2, -0.01]}>
                <cylinderGeometry args={[0.24, 0.26, 0.16, 18]} />
                <Mat c="#15161c" />
              </mesh>
            )}
            {/* eyes */}
            {([-1, 1] as const).map((s) =>
              eyesClosed ? (
                <mesh key={s} position={[s * 0.1, 0.01, 0.262]}>
                  {box(0.1, 0.018, 0.02)}
                  <meshBasicMaterial color="#1a1a1a" />
                </mesh>
              ) : (
                <mesh key={s} position={[s * 0.1, 0.02, 0.25]}>
                  <sphereGeometry args={[0.04, 10, 8]} />
                  <meshBasicMaterial color="#141414" />
                </mesh>
              ),
            )}
            {/* mouth */}
            <mesh position={[0, -0.12, 0.25]} scale={[1, 0.15 + mouth, 1]}>
              <sphereGeometry args={[0.055, 12, 8]} />
              <meshBasicMaterial color="#5a1f1f" />
            </mesh>
            {sweat && (
              <mesh
                position={[0.24, 0.1 - ((frame % 24) / 24) * 0.25, 0.12]}
                scale={[1, 1.5, 1]}
              >
                <sphereGeometry args={[0.045, 8, 8]} />
                <meshBasicMaterial color="#8fd3ff" />
              </mesh>
            )}
          </group>
        </group>
      </group>
    </group>
  );
};

/** Floating "Z z z" for a sleeper, placed at the sleeper's head */
export const Zzz: React.FC<{
  position: Vec3;
  seed?: number;
  size?: number;
  opacity?: number;
}> = ({ position, seed = 0, size = 1, opacity = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <group position={position}>
      {[0, 1, 2].map((k) => {
        const t = ((((frame + seed * 13 + k * 22) % 66) + 66) % 66) / 66;
        const s = (0.22 + t * 0.35) * size;
        return (
          <sprite
            key={k}
            position={[
              Math.sin(t * 4 + seed) * 0.25 * size + t * 0.4 * size,
              t * 1.5 * size,
              0,
            ]}
            scale={[s, s, s]}
          >
            <spriteMaterial
              map={textTex("Z", { color: "#ffffff", stroke: "#24305e" })}
              transparent
              depthWrite={false}
              opacity={Math.sin(t * Math.PI) * opacity}
            />
          </sprite>
        );
      })}
    </group>
  );
};

/** Billboard text in the world ("!", "BUK!", etc.) */
export const WorldText: React.FC<{
  text: string;
  position: Vec3;
  size?: number;
  color?: string;
  stroke?: string;
  opacity?: number;
  w?: number;
  bg?: string;
}> = ({
  text,
  position,
  size = 1,
  color = "#ffc93c",
  stroke = "#3a1f05",
  opacity = 1,
  w = 256,
  bg,
}) => (
  <sprite position={position} scale={[size * (w / 256), size, size]}>
    <spriteMaterial
      map={textTex(text, {
        color,
        stroke,
        w,
        size: text.length > 3 && !bg ? 110 : 150,
        bg,
      })}
      transparent
      depthWrite={false}
      depthTest={false}
      opacity={opacity}
    />
  </sprite>
);
