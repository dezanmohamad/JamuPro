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
  /** hide eyes, brows, nose, mouth (pictogram-like faceless look) */
  faceless?: boolean;
};

// ---------------------------------------------------------------- toon look
const toonGradient = (() => {
  const data = new Uint8Array([
    90, 90, 90, 255, 175, 175, 175, 255, 255, 255, 255, 255,
  ]);
  const t = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  t.minFilter = THREE.NearestFilter;
  t.magFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.needsUpdate = true;
  return t;
})();

const OUTLINE = "#1c1a2b";

const Toon: React.FC<{ c: string; map?: THREE.Texture | null }> = ({
  c,
  map,
}) => (
  <meshToonMaterial color={c} gradientMap={toonGradient} map={map ?? null} />
);

/** a toon-shaded mesh with an inverted-hull outline */
const T: React.FC<{
  geo: React.ReactElement;
  c: string;
  map?: THREE.Texture | null;
  position?: Vec3;
  rotation?: Vec3;
  scale?: Vec3 | number;
  outline?: number;
}> = ({ geo, c, map, position, rotation, scale, outline = 0.045 }) => {
  const sc: Vec3 =
    typeof scale === "number" ? [scale, scale, scale] : (scale ?? [1, 1, 1]);
  return (
    <group position={position} rotation={rotation} scale={sc}>
      <mesh>
        {geo}
        <Toon c={c} map={map} />
      </mesh>
      {outline > 0 && (
        <mesh scale={1 + outline}>
          {geo}
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
      )}
    </group>
  );
};

const cap = (r: number, len: number) => (
  <capsuleGeometry args={[r, len, 6, 14]} />
);
const sph = (r: number, w = 20, h = 16) => <sphereGeometry args={[r, w, h]} />;

const darken = (hex: string, k: number) => {
  const c = new THREE.Color(hex);
  c.multiplyScalar(k);
  return `#${c.getHexString()}`;
};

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
  faceless = true,
}) => {
  const frame = useCurrentFrame();
  const swing = Math.sin(walk) * 0.7 * walkAmt;
  const bob = Math.abs(Math.sin(walk)) * 0.06 * walkAmt;
  const trim = "#ffffff";
  const isWhiteKit =
    new THREE.Color(jersey).getHSL({ h: 0, s: 0, l: 0 }).l > 0.8;
  const accent = isWhiteKit ? "#c9cbd6" : trim;
  const numTex =
    number !== undefined
      ? textTex(String(number), {
          color: "#fff",
          stroke: darken(jersey, 0.45),
          size: 170,
        })
      : null;
  const open = Math.max(0, Math.min(1, mouth));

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
          {/* ---------------- legs */}
          {sarung ? (
            <T
              geo={<cylinderGeometry args={[0.25, 0.3, 0.82, 16]} />}
              c="#ffffff"
              map={plaidTex(sarung[0], sarung[1])}
              position={[0, 0.41, 0]}
              outline={0.03}
            />
          ) : (
            ([-1, 1] as const).map((s) => (
              <group
                key={s}
                position={[s * 0.11, 0.55, 0]}
                rotation={[s * swing, 0, 0]}
              >
                <T geo={cap(0.075, 0.16)} c={skin} position={[0, -0.13, 0]} />
                <T geo={cap(0.072, 0.17)} c={jersey} position={[0, -0.36, 0]} />
                <mesh position={[0, -0.3, 0]}>
                  <cylinderGeometry args={[0.078, 0.078, 0.035, 14]} />
                  <Toon c={accent} />
                </mesh>
                {/* boot */}
                <T
                  geo={sph(0.1, 16, 12)}
                  c={shoes}
                  position={[0, -0.5, 0.05]}
                  scale={[0.85, 0.6, 1.35]}
                />
                <mesh position={[0, -0.545, 0.05]} scale={[0.86, 0.15, 1.36]}>
                  {sph(0.1, 16, 8)}
                  <Toon c="#f2f2f2" />
                </mesh>
              </group>
            ))
          )}
          {/* ---------------- shorts */}
          {!sarung && (
            <>
              <T
                geo={<cylinderGeometry args={[0.215, 0.235, 0.22, 18]} />}
                c={shorts}
                position={[0, 0.63, 0]}
                scale={[1, 1, 0.68]}
              />
              {([-1, 1] as const).map((s) => (
                <mesh
                  key={s}
                  position={[s * 0.222, 0.63, 0]}
                  rotation={[0, 0, s * 0.08]}
                >
                  <boxGeometry args={[0.012, 0.2, 0.06]} />
                  <Toon c={jersey} />
                </mesh>
              ))}
            </>
          )}
          {/* ---------------- torso */}
          <T
            geo={cap(0.2, 0.3)}
            c={jersey}
            position={[0, 1.0, 0]}
            scale={[1.18 + belly * 0.12, 1, 0.74 + belly * 0.22]}
          />
          {belly > 0 && (
            <T
              geo={sph(0.19 + 0.04 * belly)}
              outline={0}
              c={jersey}
              position={[0, 0.9, 0.05]}
              scale={[1 + bellySquash * 0.35, 1, 1 - bellySquash * 0.45]}
            />
          )}
          {/* collar */}
          <mesh
            position={[0, 1.255, 0.02]}
            rotation={[Math.PI / 2 - 0.15, 0, 0]}
          >
            <torusGeometry args={[0.095, 0.026, 8, 20]} />
            <Toon c={accent} />
          </mesh>
          {/* side panels */}
          {([-1, 1] as const).map((s) => (
            <mesh key={s} position={[s * 0.232, 1.0, 0]} scale={[0.3, 1, 0.74]}>
              {cap(0.06, 0.3)}
              <Toon c={accent} />
            </mesh>
          ))}
          {numTex && (
            <>
              <mesh position={[0, 1.04 + belly * 0.05, 0.152 + belly * 0.07]}>
                <planeGeometry args={[0.2, 0.2]} />
                <meshBasicMaterial map={numTex} transparent />
              </mesh>
              <mesh position={[0, 1.04, -0.152]} rotation={[0, Math.PI, 0]}>
                <planeGeometry args={[0.3, 0.3]} />
                <meshBasicMaterial map={numTex} transparent />
              </mesh>
            </>
          )}
          {/* ---------------- arms */}
          {(
            [
              [-1, armL],
              [1, armR],
            ] as const
          ).map(([s, a]) => (
            <group
              key={s}
              position={[s * 0.3, 1.2, 0]}
              rotation={[a[0] - s * swing * 0.8, 0, s * (0.1 + a[1])]}
            >
              <T geo={cap(0.08, 0.1)} c={jersey} position={[0, -0.08, 0]} />
              <mesh position={[0, -0.17, 0]}>
                <cylinderGeometry args={[0.083, 0.083, 0.03, 14]} />
                <Toon c={accent} />
              </mesh>
              <T geo={cap(0.06, 0.22)} c={skin} position={[0, -0.32, 0]} />
              <T
                geo={sph(0.072, 14, 12)}
                c={skin}
                position={[0, -0.48, 0.01]}
              />
            </group>
          ))}
          {/* ---------------- neck + head */}
          <T
            geo={<cylinderGeometry args={[0.07, 0.08, 0.12, 12]} />}
            c={skin}
            position={[0, 1.3, 0]}
            outline={0}
          />
          <group
            position={[0, 1.56 + (headScale - 1) * 0.2, 0]}
            rotation={[headTilt, 0, 0]}
            scale={headScale}
          >
            <T
              geo={sph(0.3, 28, 22)}
              c={skin}
              scale={[1, 0.96, 0.95]}
              outline={0.035}
            />
            {/* ears */}
            {([-1, 1] as const).map((s) => (
              <T
                key={s}
                geo={sph(0.065, 12, 10)}
                c={skin}
                position={[s * 0.29, -0.01, 0]}
                scale={[0.6, 1, 0.9]}
                outline={0.08}
              />
            ))}
            {/* hair cap tilted back + fringe */}
            <T
              geo={
                <sphereGeometry
                  args={[0.315, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.55]}
                />
              }
              c={hair}
              position={[0, 0.02, -0.02]}
              rotation={[-0.42, 0, 0]}
              outline={0.03}
            />
            {peci && (
              <T
                geo={<cylinderGeometry args={[0.245, 0.27, 0.17, 24]} />}
                c="#17171d"
                position={[0, 0.23, -0.02]}
                rotation={[-0.12, 0, 0]}
                outline={0.04}
              />
            )}
            {!faceless && (
              <>
                {/* eyes */}
                {([-1, 1] as const).map((s) =>
                  eyesClosed ? (
                    <mesh
                      key={s}
                      position={[s * 0.1, 0.0, 0.272]}
                      rotation={[0, 0, Math.PI]}
                    >
                      <torusGeometry args={[0.045, 0.012, 6, 14, Math.PI]} />
                      <meshBasicMaterial color="#1a1a1a" />
                    </mesh>
                  ) : (
                    <group key={s} position={[s * 0.1, 0.02, 0.25]}>
                      <mesh scale={[0.85, 1.1, 0.5]}>
                        {sph(0.068, 16, 12)}
                        <meshBasicMaterial color="#ffffff" />
                      </mesh>
                      <mesh
                        position={[s * -0.008, -0.005, 0.03]}
                        scale={[1, 1.15, 0.6]}
                      >
                        {sph(0.04, 14, 10)}
                        <meshBasicMaterial color="#17131c" />
                      </mesh>
                      <mesh position={[0.014, 0.022, 0.054]}>
                        {sph(0.013, 8, 6)}
                        <meshBasicMaterial color="#ffffff" />
                      </mesh>
                    </group>
                  ),
                )}
                {/* brows */}
                {([-1, 1] as const).map((s) => (
                  <mesh
                    key={s}
                    position={[s * 0.1, 0.12, 0.262]}
                    rotation={[0, 0, s * (open > 0.6 ? -0.35 : 0.08)]}
                  >
                    <boxGeometry args={[0.085, 0.02, 0.02]} />
                    <meshBasicMaterial color={darken(hair, 0.9)} />
                  </mesh>
                ))}
                {/* nose + cheeks */}
                <mesh position={[0, -0.045, 0.285]} scale={[1, 0.8, 0.8]}>
                  {sph(0.03, 10, 8)}
                  <Toon c={darken(skin, 0.88)} />
                </mesh>
                {([-1, 1] as const).map((s) => (
                  <mesh
                    key={s}
                    position={[s * 0.17, -0.07, 0.225]}
                    scale={[1, 0.6, 0.3]}
                  >
                    {sph(0.05, 12, 8)}
                    <meshBasicMaterial
                      color="#f08a8a"
                      transparent
                      opacity={0.45}
                    />
                  </mesh>
                ))}
                {/* mouth */}
                <mesh
                  position={[0, -0.135, 0.262]}
                  scale={[1.15, 0.25 + open * 1.1, 0.5]}
                >
                  {sph(0.05, 14, 10)}
                  <meshBasicMaterial color="#4a1620" />
                </mesh>
                {open > 0.4 && (
                  <mesh
                    position={[0, -0.135 - open * 0.03, 0.27]}
                    scale={[0.8, 0.35, 0.4]}
                  >
                    {sph(0.05, 12, 8)}
                    <meshBasicMaterial color="#ff7a8a" />
                  </mesh>
                )}
              </>
            )}
            {sweat && (
              <mesh
                position={[0.26, 0.1 - ((frame % 24) / 24) * 0.25, 0.12]}
                scale={[1, 1.5, 1]}
              >
                {sph(0.045, 8, 8)}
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
