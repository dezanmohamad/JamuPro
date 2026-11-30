import * as THREE from "three";
import React from "react";
import { random } from "remotion";
import { Vec3 } from "../lib/anim";
import { Player, PlayerProps } from "../three/Player";
import { netTex, glowTex } from "../three/textures";
import { Mosque, Tree } from "../three/World";

// ---------- canvas textures (cached) ----------
const cache = new Map<string, THREE.CanvasTexture>();
const mk = (
  key: string,
  w: number,
  h: number,
  draw: (c: CanvasRenderingContext2D, w: number, h: number) => void,
) => {
  const hit = cache.get(key);
  if (hit) return hit;
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  draw(cv.getContext("2d")!, w, h);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  cache.set(key, t);
  return t;
};
const FONT = "'DejaVu Sans', sans-serif";

const dirtTex = () =>
  mk("dirt", 512, 768, (c, w, h) => {
    c.fillStyle = "#c49a62";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      c.fillStyle =
        random(`dc${i}`) < 0.5
          ? "rgba(150,110,60,0.35)"
          : "rgba(220,185,130,0.35)";
      const r = 4 + random(`dr${i}`) * 18;
      c.beginPath();
      c.ellipse(
        random(`dx${i}`) * w,
        random(`dy${i}`) * h,
        r,
        r * 0.6,
        0,
        0,
        Math.PI * 2,
      );
      c.fill();
    }
    // grass patches on the edges
    for (let i = 0; i < 140; i++) {
      const edge = random(`ge${i}`);
      const x = edge < 0.5 ? random(`gx${i}`) * 80 : w - random(`gx${i}`) * 80;
      c.fillStyle = "rgba(110,150,60,0.55)";
      c.beginPath();
      c.ellipse(
        x,
        random(`gy${i}`) * h,
        10 + random(`gr${i}`) * 26,
        8 + random(`gq${i}`) * 14,
        0,
        0,
        Math.PI * 2,
      );
      c.fill();
    }
  });

const courtTex = () =>
  mk("court", 400, 720, (c, w, h) => {
    c.fillStyle = "#2f8f63";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 12; i++) {
      c.fillStyle = i % 2 ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)";
      c.fillRect(0, (i * h) / 12, w, h / 12);
    }
    c.strokeStyle = "#ffffff";
    c.lineWidth = 5;
    c.strokeRect(6, 6, w - 12, h - 12);
    c.beginPath();
    c.moveTo(0, h / 2);
    c.lineTo(w, h / 2);
    c.stroke();
    c.beginPath();
    c.arc(w / 2, h / 2, 60, 0, Math.PI * 2);
    c.stroke();
    for (const top of [true, false]) {
      c.beginPath();
      if (top) c.arc(w / 2, 6, 110, 0, Math.PI);
      else c.arc(w / 2, h - 6, 110, Math.PI, Math.PI * 2);
      c.stroke();
    }
  });

const signTex = () =>
  mk("price-sign", 768, 400, (c, w, h) => {
    c.fillStyle = "#0f1530";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#ffc93c";
    c.lineWidth = 14;
    c.strokeRect(10, 10, w - 20, h - 20);
    c.textAlign = "center";
    c.fillStyle = "#ffffff";
    c.font = `900 64px ${FONT}`;
    c.fillText("SEWA LAPANGAN", w / 2, 105);
    c.fillStyle = "#ffc93c";
    c.font = `900 84px ${FONT}`;
    c.fillText("SATU JUTA", w / 2, 210);
    c.fillText("LEBIH", w / 2, 300);
    c.fillStyle = "#ffffff";
    c.font = `900 52px ${FONT}`;
    c.fillText("PER JAM", w / 2, 370);
  });

const windowsTex = (seed: string) =>
  mk(`win-${seed}`, 128, 256, (c, w, h) => {
    c.fillStyle = "#151a2e";
    c.fillRect(0, 0, w, h);
    for (let y = 10; y < h; y += 24) {
      for (let x = 10; x < w; x += 22) {
        const on = random(`${seed}${x}-${y}`) < 0.45;
        c.fillStyle = on
          ? random(`${seed}c${x}${y}`) < 0.5
            ? "#ffd98a"
            : "#cfe3ff"
          : "#262c45";
        c.fillRect(x, y, 12, 14);
      }
    }
  });

// ---------- small props ----------
export const Sandal: React.FC<{
  position: Vec3;
  color: string;
  rot?: number;
}> = ({ position, color, rot = 0 }) => (
  <group position={position} rotation={[0, rot, 0]}>
    <mesh position={[0, 0.03, 0]}>
      <boxGeometry args={[0.13, 0.05, 0.3]} />
      <meshLambertMaterial color={color} />
    </mesh>
    <mesh position={[0, 0.06, 0.03]} rotation={[0, 0, 0]}>
      <torusGeometry args={[0.05, 0.012, 6, 10, Math.PI]} />
      <meshLambertMaterial color="#f4f4f4" />
    </mesh>
  </group>
);

/** a goal made of two pairs of sandals */
export const SandalGoal: React.FC<{ z: number; visible?: number }> = ({
  z,
  visible = 1,
}) => (
  <group scale={[1, visible, 1]}>
    {[-1.6, 1.6].map((x) => (
      <group key={x}>
        <Sandal
          position={[x - 0.09, 0, z]}
          color={x < 0 ? "#2e7dd1" : "#2fa35a"}
          rot={0.2}
        />
        <Sandal
          position={[x + 0.09, 0, z + 0.05]}
          color={x < 0 ? "#2e7dd1" : "#2fa35a"}
          rot={-0.15}
        />
      </group>
    ))}
  </group>
);

const House: React.FC<{
  position: Vec3;
  rot?: number;
  wall: string;
  w?: number;
  d?: number;
}> = ({ position, rot = 0, wall, w = 6, d = 5 }) => (
  <group position={position} rotation={[0, rot, 0]}>
    <mesh position={[0, 1.5, 0]}>
      <boxGeometry args={[w, 3, d]} />
      <meshLambertMaterial color={wall} />
    </mesh>
    <mesh
      position={[0, 3.9, 0]}
      rotation={[0, 0, Math.PI / 2]}
      scale={[1, 1, 1]}
    >
      <cylinderGeometry args={[d * 0.62, d * 0.62, w + 0.6, 3]} />
      <meshLambertMaterial color="#b4532f" flatShading />
    </mesh>
    <mesh position={[0, 1.1, d / 2 + 0.01]}>
      <planeGeometry args={[0.9, 2.1]} />
      <meshLambertMaterial color="#6b4423" />
    </mesh>
    {[-1.8, 1.8].map((x) => (
      <mesh key={x} position={[x, 1.7, d / 2 + 0.01]}>
        <planeGeometry args={[1, 0.9]} />
        <meshBasicMaterial color="#ffe3a3" />
      </mesh>
    ))}
  </group>
);

const PowerPole: React.FC<{ position: Vec3 }> = ({ position }) => (
  <group position={position}>
    <mesh position={[0, 4, 0]}>
      <cylinderGeometry args={[0.12, 0.16, 8, 8]} />
      <meshLambertMaterial color="#6c6f78" />
    </mesh>
    <mesh position={[0, 7.4, 0]}>
      <boxGeometry args={[1.6, 0.12, 0.12]} />
      <meshLambertMaterial color="#6c6f78" />
    </mesh>
  </group>
);

const Toa: React.FC<{ position: Vec3 }> = ({ position }) => (
  <group position={position}>
    <mesh position={[0, 4, 0]}>
      <cylinderGeometry args={[0.1, 0.12, 8, 8]} />
      <meshLambertMaterial color="#8c8f98" />
    </mesh>
    {[0.6, -0.6].map((a) => (
      <mesh
        key={a}
        position={[Math.sin(a) * 0.35, 7.6, Math.cos(a) * 0.35]}
        rotation={[Math.PI / 2 - 0.2, 0, -a]}
      >
        <coneGeometry args={[0.32, 0.7, 10, 1, true]} />
        <meshLambertMaterial color="#d8dbe2" side={THREE.DoubleSide} />
      </mesh>
    ))}
  </group>
);

const Mountains: React.FC = () => (
  <group>
    {[
      [-70, -150, 45, 34],
      [-10, -170, 60, 46],
      [55, -155, 48, 30],
      [110, -140, 40, 24],
      [-120, -140, 38, 22],
    ].map(([x, z, r, h]) => (
      <mesh key={`${x}`} position={[x, h / 2 - 1, z]}>
        <coneGeometry args={[r, h, 7]} />
        <meshLambertMaterial color="#6f7fa8" flatShading />
      </mesh>
    ))}
  </group>
);

export const MUSHOLLA_POS: Vec3 = [13, 0, -27];
export const MUSHOLLA_TOP: Vec3 = [
  MUSHOLLA_POS[0] + 15 * 0.38,
  26 * 0.38,
  MUSHOLLA_POS[2] + 2 * 0.38,
];

/** DULU: kampung dirt field at golden hour */
export const Kampung: React.FC<{ goalsVisible?: number }> = ({
  goalsVisible = 1,
}) => {
  const dirt = dirtTex();
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[400, 400]} />
        <meshLambertMaterial color="#7fa24a" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[28, 42]} />
        <meshLambertMaterial map={dirt} />
      </mesh>
      <SandalGoal z={-18} visible={goalsVisible} />
      <SandalGoal z={18} visible={goalsVisible} />
      <Mountains />
      {/* houses around the field */}
      {[
        [-21, -14, 0.0, "#f1e3c6"],
        [-21, -4, 0.0, "#d8ecf0"],
        [-21, 7, 0.0, "#f3d6d6"],
        [-21, 17, 0.0, "#e6f0d0"],
        [-8, -30, Math.PI / 2, "#f6efe0"],
        [1, -31, Math.PI / 2, "#dfe6f6"],
        [21, -6, Math.PI, "#f0dcc0"],
        [21, 6, Math.PI, "#e2f0e4"],
        [21, 17, Math.PI, "#f3e6c9"],
      ].map(([x, z, r, c]) => (
        <House
          key={`${x}${z}`}
          position={[x as number, 0, z as number]}
          rot={(r as number) + Math.PI / 2}
          wall={c as string}
        />
      ))}
      <Mosque
        position={MUSHOLLA_POS}
        scale={0.38}
        domeColor="#2f9e6a"
        rotY={-0.35}
      />
      <Toa position={[11, 0, -19]} />
      {[-12, -2, 8].map((x) => (
        <PowerPole key={x} position={[x, 0, -24]} />
      ))}
      {[
        [-16, -24],
        [17, 24],
        [-17, 26],
        [16, -16],
        [-15, 12],
        [6, -26],
      ].map(([x, z]) => (
        <Tree key={`${x}${z}`} position={[x, 0, z]} s={1.4} />
      ))}
    </group>
  );
};

const LampPost: React.FC<{ position: Vec3; on: number }> = ({
  position,
  on,
}) => (
  <group position={position}>
    <mesh position={[0, 4.5, 0]}>
      <cylinderGeometry args={[0.12, 0.16, 9, 8]} />
      <meshLambertMaterial color="#9aa0ad" />
    </mesh>
    <mesh position={[0, 9.1, 0]}>
      <boxGeometry args={[1.6, 0.5, 0.8]} />
      <meshBasicMaterial color={on > 0.5 ? "#fffbe8" : "#555a66"} />
    </mesh>
    <sprite position={[0, 9.1, 0]} scale={[9 * on + 0.01, 9 * on + 0.01, 1]}>
      <spriteMaterial
        map={glowTex("255,250,225")}
        transparent
        depthWrite={false}
        opacity={0.8 * on}
      />
    </sprite>
  </group>
);

const FutsalGoal: React.FC<{ z: number }> = ({ z }) => {
  const dir = z < 0 ? -1 : 1;
  const net = React.useMemo(() => {
    const t = netTex().clone();
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3, 2);
    t.needsUpdate = true;
    return t;
  }, []);
  return (
    <group position={[0, 0, z]}>
      {[-1.5, 1.5].map((x) => (
        <mesh key={x} position={[x, 1, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 2, 8]} />
          <meshLambertMaterial color="#fff" />
        </mesh>
      ))}
      <mesh position={[0, 2, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.06, 0.06, 3, 8]} />
        <meshLambertMaterial color="#fff" />
      </mesh>
      <mesh position={[0, 1, dir * 0.9]}>
        <planeGeometry args={[3, 2]} />
        <meshBasicMaterial
          map={net}
          transparent
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
};

export const FUTSAL_MOSQUE: Vec3 = [-24, 0, -50];
export const FUTSAL_MINARET: Vec3 = [
  FUTSAL_MOSQUE[0] + 15 * 0.6,
  26 * 0.6,
  FUTSAL_MOSQUE[2] + 2 * 0.6,
];

/** SEKARANG: rented futsal court at night */
export const Futsal: React.FC<{ lights?: number }> = ({ lights = 1 }) => {
  const net = React.useMemo(() => {
    const t = netTex().clone();
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(20, 3);
    t.needsUpdate = true;
    return t;
  }, []);
  const net2 = React.useMemo(() => {
    const t = netTex().clone();
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(12, 3);
    t.needsUpdate = true;
    return t;
  }, []);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[400, 400]} />
        <meshLambertMaterial color="#3a3d47" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[26, 44]} />
        <meshLambertMaterial color="#2a2f3a" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 36]} />
        <meshLambertMaterial
          map={courtTex()}
          color={lights > 0.5 ? "#ffffff" : "#6f7690"}
        />
      </mesh>
      <FutsalGoal z={-18} />
      <FutsalGoal z={18} />
      {/* fence */}
      {[-12, 12].map((x) => (
        <mesh key={x} position={[x, 3, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[42, 6]} />
          <meshBasicMaterial
            map={net}
            transparent
            opacity={0.55}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
      {[-21, 21].map((z) => (
        <mesh key={z} position={[0, 3, z]}>
          <planeGeometry args={[24, 6]} />
          <meshBasicMaterial
            map={net2}
            transparent
            opacity={0.55}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
      {[
        [-12, -21],
        [12, -21],
        [-12, 21],
        [12, 21],
        [-12, 0],
        [12, 0],
      ].map(([x, z]) => (
        <LampPost key={`${x}${z}`} position={[x, 0, z]} on={lights} />
      ))}
      {/* bench */}
      <group position={[-10.5, 0, 6]}>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[0.6, 0.12, 4]} />
          <meshLambertMaterial color="#8a5a33" />
        </mesh>
        {[-1.7, 1.7].map((z) => (
          <mesh key={z} position={[0, 0.22, z]}>
            <boxGeometry args={[0.5, 0.44, 0.12]} />
            <meshLambertMaterial color="#555" />
          </mesh>
        ))}
      </group>
      {/* price sign at the entrance */}
      <group position={[5, 0, 24]} rotation={[0, Math.PI + 0.25, 0]}>
        {[-1.8, 1.8].map((x) => (
          <mesh key={x} position={[x, 1.4, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 2.8, 8]} />
            <meshLambertMaterial color="#777" />
          </mesh>
        ))}
        <mesh position={[0, 3.6, 0]}>
          <boxGeometry args={[4.4, 2.4, 0.12]} />
          <meshLambertMaterial color="#0f1530" />
        </mesh>
        <mesh position={[0, 3.6, 0.07]}>
          <planeGeometry args={[4.3, 2.25]} />
          <meshBasicMaterial map={signTex()} />
        </mesh>
        <mesh position={[0, 3.6, -0.07]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[4.3, 2.25]} />
          <meshBasicMaterial map={signTex()} />
        </mesh>
      </group>
      {/* city backdrop */}
      {[
        [-60, -80, 14, 30],
        [-30, -95, 18, 44],
        [10, -90, 14, 36],
        [40, -85, 20, 52],
        [75, -70, 14, 28],
        [-80, -40, 14, 24],
        [80, -20, 16, 34],
      ].map(([x, z, w, h], i) => {
        const t = windowsTex(`b${i}`);
        return (
          <mesh key={i} position={[x, h / 2, z]}>
            <boxGeometry args={[w, h, 12]} />
            <meshBasicMaterial map={t} />
          </mesh>
        );
      })}
      <Mosque position={FUTSAL_MOSQUE} scale={0.6} glow={1} rotY={0.5} />
    </group>
  );
};

// ---------- characters ----------
const KID_SHIRTS = [
  "#e8463c",
  "#f2c230",
  "#3c8de8",
  "#ffffff",
  "#41b36a",
  "#ff8a3d",
  "#b05ae0",
  "#f06a9e",
  "#2c3e75",
  "#e0e0e0",
];
const KID_SHORTS = ["#1f2a44", "#3a3a3a", "#2a4fa0", "#7a1f1f", "#2f5d3a"];
const SKINS = ["#c68642", "#a86b3c", "#e0ac69", "#d49a5d", "#8d5524"];

export const Kid: React.FC<
  Omit<PlayerProps, "jersey"> & { i: number; jersey?: string }
> = ({ i, jersey, ...rest }) => (
  <Player
    jersey={jersey ?? KID_SHIRTS[i % KID_SHIRTS.length]}
    shorts={KID_SHORTS[i % KID_SHORTS.length]}
    skin={SKINS[i % SKINS.length]}
    shoes={SKINS[i % SKINS.length]}
    scale={0.62}
    headScale={1.28}
    {...rest}
  />
);

export const BAPAK_HAIR = [
  "#1d1510",
  "#55504a",
  "#1d1510",
  "#8b8780",
  "#1d1510",
];
export const Bapak: React.FC<Omit<PlayerProps, "jersey"> & { i: number }> = ({
  i,
  ...rest
}) => (
  <Player
    jersey="#1f63e0"
    skin={SKINS[(i + 2) % SKINS.length]}
    hair={BAPAK_HAIR[i % BAPAK_HAIR.length]}
    shoes={i % 2 ? "#f2f2f2" : "#e8402f"}
    belly={1.1 + (i % 3) * 0.25}
    scale={1.04}
    {...rest}
  />
);
