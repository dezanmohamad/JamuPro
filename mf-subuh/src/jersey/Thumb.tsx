import React from "react";
import { AbsoluteFill } from "remotion";
import { C } from "../chibi/Props";
import { GROUND, Sparkle } from "../gaya/Gaya";
import { DarkStage } from "./Rahasia";
import { CoveredJersey } from "./Teaser";

const CX = 540;
const STAND_Y = GROUND - 40;

/** cover for the secret jersey teaser; text kept inside the 3:4 grid crop (y 240-1680) */
export const JerseyThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <DarkStage f={20} z={1.12}>
      <CoveredJersey f={20} lift={0.25} />
      <Sparkle x={CX - 250} y={STAND_Y - 760} s={1.4} />
      <Sparkle x={CX + 260} y={STAND_Y - 620} s={1.1} />
      <Sparkle x={CX + 180} y={STAND_Y - 900} s={0.8} />
    </DarkStage>
    <div style={{ position: "absolute", top: 270, left: 0, right: 0, textAlign: "center" }}>
      <div style={{ fontFamily: "Montserrat", fontWeight: 800, fontSize: 52, color: "#9fb6ff", letterSpacing: "0.3em" }}>JERSEY BARU</div>
      <div style={{ fontFamily: "Archivo Black", fontSize: 128, lineHeight: 1, color: "#fff", WebkitTextStroke: "14px #0b1640", paintOrder: "stroke fill", textShadow: "0 0 40px rgba(93,124,255,0.7)" }}>
        MF BANDUNG
      </div>
    </div>
    <div style={{ position: "absolute", top: 860, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          rotate: "-12deg",
          fontFamily: "Archivo Black",
          fontSize: 150,
          color: C.yellow,
          border: `12px solid ${C.yellow}`,
          borderRadius: 24,
          padding: "0 36px",
          background: "rgba(11,22,64,0.82)",
          textShadow: "0 0 50px rgba(255,201,60,0.6)",
          boxShadow: "0 0 60px rgba(255,201,60,0.35)",
        }}
      >
        RAHASIA
      </div>
    </div>
    <div style={{ position: "absolute", top: 1500, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: "Archivo Black", fontSize: 64, color: "#0b1640", background: "#fff", padding: "10px 46px", borderRadius: 999, letterSpacing: "0.12em" }}>
        SEGERA RILIS
      </div>
    </div>
  </AbsoluteFill>
);
