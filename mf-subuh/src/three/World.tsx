import * as THREE from "three";
import React from "react";
import { useThree } from "@react-three/fiber";
import { interpolateColors } from "remotion";
import { Pose, Vec3 } from "../lib/anim";
import {
  adTex,
  ballTex,
  boardTex,
  crowdTex,
  glowTex,
  netTex,
  pitchTex,
  textTex,
} from "./textures";

export const CameraRig: React.FC<{ pose: Pose }> = ({ pose }) => {
  const { camera } = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  cam.fov = pose.fov ?? 50;
  cam.near = 0.1;
  cam.far = 2000;
  cam.position.set(...pose.pos);
  cam.lookAt(...pose.look);
  cam.updateProjectionMatrix();
  return null;
};

/** dawn: 0 = night under floodlights, 1 = warm sunrise */
export const Lights: React.FC<{ dawn: number }> = ({ dawn }) => {
  const amb = interpolateColors(dawn, [0, 1], ["#b9c8ff", "#ffe2c4"]);
  const key = interpolateColors(dawn, [0, 1], ["#e8eeff", "#ffc58a"]);
  return (
    <>
      <ambientLight color={amb} intensity={1.35} />
      <hemisphereLight
        args={[
          interpolateColors(dawn, [0, 1], ["#a9c1ff", "#ffd7a8"]),
          "#2c4a2a",
          0.9,
        ]}
      />
      <directionalLight
        color={key}
        intensity={1.9}
        position={dawn > 0.5 ? [-30, 20, 40] : [10, 40, 25]}
      />
      <directionalLight
        color="#8fb0ff"
        intensity={0.5}
        position={[-20, 15, -30]}
      />
    </>
  );
};

export const Ball: React.FC<{
  position: Vec3;
  spin?: number;
  scale?: number;
}> = ({ position, spin = 0, scale = 1 }) => (
  <group position={position} scale={scale}>
    <mesh rotation={[spin, spin * 0.3, 0]}>
      <sphereGeometry args={[0.22, 20, 14]} />
      <meshLambertMaterial map={ballTex()} />
    </mesh>
  </group>
);

const NIGHT_CROWD = [
  "#e8eefc",
  "#9fb7e8",
  "#3b5ea8",
  "#1f63e0",
  "#ffffff",
  "#f1c27d",
  "#5b6b8c",
  "#ffc93c",
];

const Stand: React.FC<{
  position: Vec3;
  rotY: number;
  length: number;
  depth?: number;
  height?: number;
  seed: string;
}> = ({ position, rotY, length, depth = 20, height = 15, seed }) => {
  const phi = Math.atan(depth / height);
  const slant = Math.hypot(depth, height);
  const tex = React.useMemo(() => {
    const t = crowdTex(seed, NIGHT_CROWD, "#1b2240").clone();
    t.wrapS = THREE.RepeatWrapping;
    t.repeat.set(length / 60, 1);
    t.needsUpdate = true;
    return t;
  }, [seed, length]);
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      <mesh position={[0, height / 2, -depth / 2]} rotation={[-phi, 0, 0]}>
        <planeGeometry args={[length, slant]} />
        <meshLambertMaterial map={tex} side={THREE.DoubleSide} />
      </mesh>
      {/* roof */}
      <mesh position={[0, height + 3.2, -depth + 3]} rotation={[0.18, 0, 0]}>
        <boxGeometry args={[length, 0.8, 12]} />
        <meshLambertMaterial color="#1a1d2e" />
      </mesh>
      <mesh position={[0, height / 2 + 1.5, -depth - 0.5]}>
        <boxGeometry args={[length, height + 3, 1]} />
        <meshLambertMaterial color="#20253a" />
      </mesh>
      {/* front wall */}
      <mesh position={[0, 0.6, 0.2]}>
        <boxGeometry args={[length, 1.2, 0.4]} />
        <meshLambertMaterial color="#2a3050" />
      </mesh>
    </group>
  );
};

const AdBoard: React.FC<{ position: Vec3; rotY: number; length: number }> = ({
  position,
  rotY,
  length,
}) => {
  const tex = React.useMemo(() => {
    const t = adTex().clone();
    t.wrapS = THREE.RepeatWrapping;
    t.repeat.set(length / 40, 1);
    t.needsUpdate = true;
    return t;
  }, [length]);
  return (
    <mesh position={position} rotation={[0, rotY, 0]}>
      <planeGeometry args={[length, 0.9]} />
      <meshBasicMaterial map={tex} side={THREE.DoubleSide} />
    </mesh>
  );
};

export const Goal: React.FC<{ z: number }> = ({ z }) => {
  const dir = z < 0 ? -1 : 1;
  const W = 7.3;
  const H = 2.44;
  const post = (p: Vec3, len: number, horizontal = false) => (
    <mesh position={p} rotation={horizontal ? [0, 0, Math.PI / 2] : [0, 0, 0]}>
      <cylinderGeometry args={[0.07, 0.07, len, 8]} />
      <meshLambertMaterial color="#ffffff" />
    </mesh>
  );
  const net = React.useMemo(() => {
    const t = netTex().clone();
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(6, 2);
    t.needsUpdate = true;
    return t;
  }, []);
  return (
    <group position={[0, 0, z]}>
      {post([-W / 2, H / 2, 0], H)}
      {post([W / 2, H / 2, 0], H)}
      {post([0, H, 0], W, true)}
      <mesh position={[0, H / 2, dir * 1.6]}>
        <planeGeometry args={[W, H]} />
        <meshBasicMaterial
          map={net}
          transparent
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, H, dir * 0.8]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[W, 1.6]} />
        <meshBasicMaterial
          map={net}
          transparent
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh
          key={s}
          position={[s * (W / 2), H / 2, dir * 0.8]}
          rotation={[0, Math.PI / 2, 0]}
        >
          <planeGeometry args={[1.6, H]} />
          <meshBasicMaterial
            map={net}
            transparent
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
};

const Floodlight: React.FC<{ position: Vec3; on: number }> = ({
  position,
  on,
}) => (
  <group position={position}>
    <mesh position={[0, 16, 0]}>
      <cylinderGeometry args={[0.35, 0.6, 32, 8]} />
      <meshLambertMaterial color="#5d6275" />
    </mesh>
    <mesh
      position={[0, 32.5, 0]}
      rotation={[0, Math.atan2(-position[0], -position[2]), 0]}
    >
      <boxGeometry args={[6, 3, 0.6]} />
      <meshBasicMaterial color={on > 0.5 ? "#fffbe8" : "#8a8f9e"} />
    </mesh>
    <sprite position={[0, 32.5, 0]} scale={[22 * on + 0.01, 22 * on + 0.01, 1]}>
      <spriteMaterial
        map={glowTex("255,250,225")}
        transparent
        depthWrite={false}
        opacity={0.85 * on}
      />
    </sprite>
  </group>
);

export const Mosque: React.FC<{
  position: Vec3;
  rotY?: number;
  glow?: number;
  domeColor?: string;
  scale?: number;
}> = ({ position, rotY = 0, glow = 0, domeColor = "#2f7fe0", scale = 1 }) => {
  const wall = "#f4ecd8";
  const dome = domeColor;
  const gold = "#ffcc4d";
  return (
    <group position={position} rotation={[0, rotY, 0]} scale={scale}>
      <mesh position={[0, 5, 0]}>
        <boxGeometry args={[22, 10, 16]} />
        <meshLambertMaterial color={wall} />
      </mesh>
      <mesh position={[0, 10.3, 0]}>
        <boxGeometry args={[23, 0.6, 17]} />
        <meshLambertMaterial color="#d9cdb0" />
      </mesh>
      {/* drum + dome */}
      <mesh position={[0, 11.6, 0]}>
        <cylinderGeometry args={[5.4, 5.4, 2.2, 24]} />
        <meshLambertMaterial color={wall} />
      </mesh>
      <mesh position={[0, 12.6, 0]}>
        <sphereGeometry args={[5.6, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshLambertMaterial color={dome} />
      </mesh>
      <mesh position={[0, 18.6, 0]}>
        <sphereGeometry args={[0.45, 12, 10]} />
        <meshLambertMaterial color={gold} />
      </mesh>
      <mesh position={[0, 19.8, 0]} rotation={[0, 0, -0.5]}>
        <torusGeometry args={[0.7, 0.16, 8, 20, Math.PI * 1.35]} />
        <meshLambertMaterial color={gold} />
      </mesh>
      {/* small side domes */}
      {[-8, 8].map((x) => (
        <group key={x} position={[x, 10.6, 5]}>
          <mesh position={[0, 0.6, 0]}>
            <cylinderGeometry args={[1.5, 1.5, 1.2, 16]} />
            <meshLambertMaterial color={wall} />
          </mesh>
          <mesh position={[0, 1.2, 0]}>
            <sphereGeometry
              args={[1.6, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]}
            />
            <meshLambertMaterial color={dome} />
          </mesh>
        </group>
      ))}
      {/* door + windows on +z face */}
      <mesh position={[0, 2.6, 8.02]}>
        <planeGeometry args={[3.4, 5.2]} />
        <meshBasicMaterial
          color={
            glow > 0
              ? interpolateColors(glow, [0, 1], ["#3a2a18", "#ffd98a"])
              : "#3a2a18"
          }
        />
      </mesh>
      <mesh position={[0, 5.2, 8.02]}>
        <circleGeometry args={[1.7, 20, 0, Math.PI]} />
        <meshBasicMaterial
          color={
            glow > 0
              ? interpolateColors(glow, [0, 1], ["#3a2a18", "#ffd98a"])
              : "#3a2a18"
          }
        />
      </mesh>
      {[-7.5, -4.5, 4.5, 7.5].map((x) => (
        <group key={x} position={[x, 5.4, 8.02]}>
          <mesh>
            <planeGeometry args={[1.5, 3]} />
            <meshBasicMaterial color={glow > 0 ? "#ffd27a" : "#2b3a5a"} />
          </mesh>
          <mesh position={[0, 1.5, 0]}>
            <circleGeometry args={[0.75, 14, 0, Math.PI]} />
            <meshBasicMaterial color={glow > 0 ? "#ffd27a" : "#2b3a5a"} />
          </mesh>
        </group>
      ))}
      {/* minaret */}
      <group position={[15, 0, 2]}>
        <mesh position={[0, 14, 0]}>
          <cylinderGeometry args={[1.1, 1.5, 28, 14]} />
          <meshLambertMaterial color={wall} />
        </mesh>
        {[9, 18].map((y) => (
          <mesh key={y} position={[0, y, 0]}>
            <cylinderGeometry args={[1.6, 1.6, 0.5, 14]} />
            <meshLambertMaterial color="#d9cdb0" />
          </mesh>
        ))}
        <mesh position={[0, 24, 0]}>
          <cylinderGeometry args={[2, 1.4, 1, 14]} />
          <meshLambertMaterial color="#d9cdb0" />
        </mesh>
        <mesh position={[0, 28.2, 0]}>
          <sphereGeometry
            args={[1.3, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]}
          />
          <meshLambertMaterial color={dome} />
        </mesh>
        <mesh position={[0, 30.2, 0]} rotation={[0, 0, -0.5]}>
          <torusGeometry args={[0.45, 0.11, 8, 16, Math.PI * 1.35]} />
          <meshLambertMaterial color={gold} />
        </mesh>
        {/* loudspeakers */}
        {[0, 2.1, 4.2].map((a) => (
          <mesh
            key={a}
            position={[Math.sin(a) * 1.3, 25.5, Math.cos(a) * 1.3]}
            rotation={[Math.PI / 2, 0, -a]}
          >
            <coneGeometry args={[0.35, 0.7, 10, 1, true]} />
            <meshLambertMaterial color="#9aa1b0" side={THREE.DoubleSide} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

export const MOSQUE_POS: Vec3 = [-14, 0, -82];
export const MINARET_TOP: Vec3 = [MOSQUE_POS[0] + 15, 26, MOSQUE_POS[2] + 2];

export const Stadium: React.FC<{
  dawn?: number;
  clock?: string;
  lights?: number;
  mosque?: boolean;
}> = ({ dawn = 0, clock = "04:30", lights = 1, mosque = true }) => {
  const pitch = pitchTex();
  return (
    <group>
      {/* ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[400, 400]} />
        <meshLambertMaterial
          color={interpolateColors(dawn, [0, 1], ["#2b8a45", "#4c9a4f"])}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[40, 64]} />
        <meshLambertMaterial map={pitch} />
      </mesh>
      <Goal z={-32} />
      <Goal z={32} />
      <AdBoard position={[-23.5, 0.45, 0]} rotY={Math.PI / 2} length={70} />
      <AdBoard position={[23.5, 0.45, 0]} rotY={-Math.PI / 2} length={70} />
      <AdBoard position={[0, 0.45, -36]} rotY={0} length={46} />
      <AdBoard position={[0, 0.45, 36]} rotY={Math.PI} length={46} />
      <Stand position={[-27, 0, 0]} rotY={Math.PI / 2} length={120} seed="w" />
      <Stand position={[27, 0, 0]} rotY={-Math.PI / 2} length={120} seed="e" />
      <Stand
        position={[0, 0, -40]}
        rotY={0}
        length={56}
        seed="n"
        height={12}
        depth={16}
      />
      <Stand position={[0, 0, 40]} rotY={Math.PI} length={56} seed="s" />
      {/* clock board on the north stand */}
      <group position={[0, 17, -57]}>
        <mesh position={[0, -5, -0.5]}>
          <boxGeometry args={[0.6, 10, 0.6]} />
          <meshLambertMaterial color="#3a3f55" />
        </mesh>
        <mesh>
          <boxGeometry args={[13, 5.4, 0.6]} />
          <meshLambertMaterial color="#14161f" />
        </mesh>
        <mesh position={[0, 0, 0.32]}>
          <planeGeometry args={[12.4, 4.8]} />
          <meshBasicMaterial map={boardTex(clock, "#ff5a3c")} />
        </mesh>
      </group>
      {[
        [-32, -46],
        [32, -46],
        [-32, 46],
        [32, 46],
      ].map(([x, z]) => (
        <Floodlight key={`${x}${z}`} position={[x, 0, z]} on={lights} />
      ))}
      {mosque && <Mosque position={MOSQUE_POS} />}
    </group>
  );
};

export const Tree: React.FC<{ position: Vec3; s?: number }> = ({
  position,
  s = 1,
}) => (
  <group position={position} scale={s}>
    <mesh position={[0, 1.5, 0]}>
      <cylinderGeometry args={[0.25, 0.35, 3, 8]} />
      <meshLambertMaterial color="#7a5233" />
    </mesh>
    <mesh position={[0, 4, 0]}>
      <icosahedronGeometry args={[1.9, 0]} />
      <meshLambertMaterial color="#3f9a4a" flatShading />
    </mesh>
    <mesh position={[0.8, 3.2, 0.5]}>
      <icosahedronGeometry args={[1.2, 0]} />
      <meshLambertMaterial color="#4fae55" flatShading />
    </mesh>
  </group>
);

export const Board: React.FC<{
  position: Vec3;
  text: string;
  color?: string;
  scale?: number;
}> = ({ position, text, color = "#3cff8a", scale = 1 }) => (
  <group position={position} scale={scale}>
    <mesh>
      <boxGeometry args={[1.5, 0.62, 0.08]} />
      <meshLambertMaterial color="#0b0d12" />
    </mesh>
    <mesh position={[0, 0, 0.045]}>
      <planeGeometry args={[1.44, 0.56]} />
      <meshBasicMaterial map={boardTex(text, color)} />
    </mesh>
    <mesh position={[0, 0, -0.045]} rotation={[0, Math.PI, 0]}>
      <planeGeometry args={[1.44, 0.56]} />
      <meshBasicMaterial map={boardTex(text, color)} />
    </mesh>
  </group>
);

export const Phone: React.FC<{
  position: Vec3;
  ringing: boolean;
  frame: number;
}> = ({ position, ringing, frame }) => {
  const shake = ringing ? Math.sin(frame * 2.3) * 0.05 : 0;
  return (
    <group
      position={[position[0] + shake, position[1], position[2]]}
      rotation={[0, ringing ? Math.sin(frame * 1.7) * 0.25 : 0, 0]}
    >
      <mesh position={[0, 0.03, 0]}>
        <boxGeometry args={[0.3, 0.05, 0.55]} />
        <meshLambertMaterial color="#15161c" />
      </mesh>
      <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.26, 0.5]} />
        <meshBasicMaterial
          color={ringing ? (frame % 8 < 4 ? "#ffb02e" : "#fff1c2") : "#20232e"}
        />
      </mesh>
      {ringing && (
        <sprite position={[0, 0.75, 0]} scale={[1.1, 0.55, 1]}>
          <spriteMaterial
            map={textTex("KRING!", {
              color: "#ffc93c",
              stroke: "#3a1f05",
              w: 512,
              h: 256,
              size: 130,
            })}
            transparent
            depthWrite={false}
          />
        </sprite>
      )}
    </group>
  );
};
