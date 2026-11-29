import React from "react";
import { useCurrentFrame } from "remotion";
import { Vec3 } from "../lib/anim";
import { SKIN } from "../lib/theme";
import { Player, WorldText, Zzz } from "./Player";
import { Phone } from "./World";

export type SleeperDef = {
  x: number;
  z: number;
  r: number;
  shirt: string;
  plaid: [string, string];
};

export const headOf = (
  s: { x: number; z: number; r: number },
  lie = 1,
): Vec3 => {
  // head offset in yaw-local space: lying -> (0, .45, -1.56); standing -> (0, 1.56, 0)
  const lx = 0;
  const ly = 0.45 * lie + 1.56 * (1 - lie);
  const lz = -1.56 * lie;
  const c = Math.cos(s.r);
  const sn = Math.sin(s.r);
  return [s.x + lx * c + lz * sn, ly, s.z - lx * sn + lz * c];
};

export const Sleeper: React.FC<{
  s: SleeperDef;
  i: number;
  lie?: number;
  roll?: number;
  armR?: [number, number];
  armL?: [number, number];
  zzz?: number;
  phone?: "ring" | "off";
  y?: number;
  pillow?: boolean;
  belly?: number;
  bellySquash?: number;
  mark?: string;
  eyesClosed?: boolean;
  mouth?: number;
  scaleZ?: number;
}> = ({
  s,
  i,
  lie = 1,
  roll = 0,
  armR,
  armL,
  zzz = 1,
  phone,
  y = 0,
  pillow = true,
  belly = 0,
  bellySquash = 0,
  mark,
  eyesClosed,
  mouth,
  scaleZ = 1,
}) => {
  const frame = useCurrentFrame();
  const snore = 0.25 + 0.6 * (Math.sin(frame * 0.12 + i * 1.7) * 0.5 + 0.5);
  const head = headOf(s, lie);
  return (
    <group>
      <group position={[s.x, 0, s.z]} rotation={[0, s.r, 0]}>
        {pillow && (
          <mesh position={[0, 0.12, -1.62]}>
            <boxGeometry args={[0.85, 0.22, 0.55]} />
            <meshLambertMaterial color="#f4f1ea" />
          </mesh>
        )}
        {phone && (
          <Phone
            position={[0.62, 0, -1.0]}
            ringing={phone === "ring"}
            frame={frame + i * 3}
          />
        )}
      </group>
      <Player
        position={[s.x, y, s.z]}
        rotY={s.r}
        lie={lie}
        roll={roll}
        jersey={s.shirt}
        sarung={s.plaid}
        skin={SKIN[(i + 1) % SKIN.length]}
        eyesClosed={eyesClosed ?? lie > 0.5}
        mouth={mouth ?? (lie > 0.5 ? snore : 0.2)}
        armR={armR}
        armL={armL}
        belly={belly}
        bellySquash={bellySquash}
        shadow={y < 0.3}
        scale={scaleZ}
      />
      {zzz > 0 && (
        <Zzz
          position={[head[0], head[1] + 0.3, head[2]]}
          seed={i}
          size={1.1}
          opacity={zzz}
        />
      )}
      {mark && (
        <WorldText
          text={mark}
          position={[head[0], head[1] + 0.75, head[2]]}
          size={0.75}
        />
      )}
    </group>
  );
};
