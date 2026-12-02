import React from "react";
import { AbsoluteFill } from "remotion";
import { Stage } from "../scenes/common";
import { Player } from "./Player";
import { Kid, Bapak } from "../dulu/worlds";

/** close-up line-up of the 3D characters, used to review the model */
export const CharSheet: React.FC = () => (
  <AbsoluteFill>
    <Stage
      pose={{ pos: [0, 1.5, 9.5], look: [0, 1.0, 0], fov: 38 }}
      dawn={0.85}
    >
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[40, 40]} />
        <meshLambertMaterial color="#3dab5a" />
      </mesh>
      <Player
        position={[-1.6, 0, 0]}
        jersey="#1f63e0"
        number={10}
        skin="#e0ac69"
        mouth={0.8}
        armR={[0, 2.4]}
      />
      <Player
        position={[-0.55, 0, 0.4]}
        jersey="#e9e3d2"
        sarung={["#8a2b2b", "#d9b36a"]}
        skin="#c68642"
        eyesClosed
        mouth={0.4}
      />
      <Kid i={0} number={7} position={[0.35, 0, 0.6]} />
      <Bapak i={1} number={9} position={[1.35, 0, 0.2]} peci mouth={0.3} />
    </Stage>
  </AbsoluteFill>
);
