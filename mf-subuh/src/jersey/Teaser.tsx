import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import { CL, pop } from "../lib/anim";
import { OUT } from "../chibi/Chibi";
import { C, F } from "../chibi/Props";
import { Cam, Defs, FutsalSet, GROUND, H, W } from "../gaya/Gaya";
import { ActorView, SERIES_COLORS } from "../series/Engine";

export const TEASER1_DUR = 450;
const CX = 540;
const STAND_Y = GROUND - 40;

/** a jersey on a mannequin stand, covered by a cloth that flutters and lifts a little */
const CoveredJersey: React.FC<{ f: number; lift: number }> = ({ f, lift }) => {
  const w1 = Math.sin(f * 0.13) * 10;
  const w2 = Math.sin(f * 0.17 + 1) * 12;
  const hem = STAND_Y - 120 - lift * 90;
  return (
    <g>
      {/* stand */}
      <rect
        x={CX - 8}
        y={STAND_Y - 140}
        width={16}
        height={140}
        fill={F(C.silver)}
        stroke={OUT}
        strokeWidth={3}
      />
      <ellipse
        cx={CX}
        cy={STAND_Y}
        rx={90}
        ry={18}
        fill={F(C.dark)}
        stroke={OUT}
        strokeWidth={3}
      />
      {/* glimpse under the lifted cloth: only a glow, the design stays secret */}
      {lift > 0 && (
        <rect
          x={CX - 120}
          y={hem - 10}
          width={240}
          height={30 + lift * 60}
          rx={10}
          fill="rgba(255,220,120,0.9)"
        />
      )}
      {/* the cloth */}
      <path
        d={`M${CX - 70} ${STAND_Y - 470}
            Q${CX} ${STAND_Y - 520} ${CX + 70} ${STAND_Y - 470}
            L${CX + 190} ${STAND_Y - 420}
            Q${CX + 210 + w1} ${STAND_Y - 300} ${CX + 175 + w2} ${hem}
            Q${CX + 90} ${hem + 20 + w1} ${CX} ${hem - 6}
            Q${CX - 90} ${hem + 22 + w2} ${CX - 175 - w1} ${hem}
            Q${CX - 210 - w2} ${STAND_Y - 300} ${CX - 190} ${STAND_Y - 420} Z`}
        fill="url(#clothG)"
        stroke={OUT}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      {/* folds */}
      <path
        d={`M${CX - 60} ${STAND_Y - 430} Q${CX - 80 + w1} ${STAND_Y - 300} ${CX - 70} ${hem + 4}`}
        stroke="rgba(30,30,60,0.25)"
        strokeWidth={6}
        fill="none"
      />
      <path
        d={`M${CX + 50} ${STAND_Y - 430} Q${CX + 70 + w2} ${STAND_Y - 300} ${CX + 60} ${hem + 4}`}
        stroke="rgba(30,30,60,0.25)"
        strokeWidth={6}
        fill="none"
      />
      <text
        x={CX}
        y={STAND_Y - 300}
        textAnchor="middle"
        fontFamily="Archivo Black"
        fontSize={90}
        fill="rgba(20,36,74,0.18)"
      >
        ?
      </text>
    </g>
  );
};

export const JerseyTeaser1: React.FC = () => {
  const f = useCurrentFrame();
  const light1 = f >= 22 ? 1 : 0;
  const light2 = f >= 44 ? 1 : 0;
  const dark = interpolate(f, [0, 20], [1, 0.82], CL);
  const z = interpolate(f, [0, 330], [1.0, 1.35], {
    ...CL,
    easing: Easing.inOut(Easing.sin),
  });
  const teamIn = interpolate(f, [220, 300], [0, 1], {
    ...CL,
    easing: Easing.out(Easing.cubic),
  });
  const lift = interpolate(f, [300, 330, 345], [0, 1, 0.6], CL);
  const end = f >= 345;
  const beat = f < 330 && f % 30 < 4 ? 0.06 : 0; // heartbeat pulse
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={W} height={H}>
        <Defs extra={SERIES_COLORS} />
        <defs>
          <linearGradient id="clothG" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#e7e9f2" />
            <stop offset="100%" stopColor="#b9bfd3" />
          </linearGradient>
          <filter id="silF">
            <feFlood floodColor="#0b0f22" result="c" />
            <feComposite in="c" in2="SourceAlpha" operator="in" result="s" />
            <feMorphology
              in="SourceAlpha"
              operator="dilate"
              radius="2"
              result="d"
            />
            <feFlood floodColor="#5d7cff" floodOpacity="0.8" result="rim" />
            <feComposite in="rim" in2="d" operator="in" result="rimS" />
            <feMerge>
              <feMergeNode in="rimS" />
              <feMergeNode in="s" />
            </feMerge>
          </filter>
          <radialGradient id="spotG" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#000" />
            <stop offset="70%" stopColor="#000" />
            <stop offset="100%" stopColor="#fff" />
          </radialGradient>
          <mask id="darkMask">
            <rect width={W} height={H} fill="#fff" />
            {light1 > 0 && (
              <ellipse cx={CX}
                cy={1060}
                rx={380}
                ry={680} fill="url(#spotG)" />
            )}
          </mask>
        </defs>
        <Cam z={z * (1 + beat)} fx={CX} fy={1250}>
          <FutsalSet />
          {/* team silhouettes walking in behind the jersey */}
          <g filter="url(#silF)" opacity={teamIn}>
            {(["asep", "dedi", "ujang", "hero"] as const).map((w, i) => (
              <ActorView
                key={w}
                a={{
                  who: w,
                  x:
                    [180, 330, 750, 900][i] +
                    (i < 2 ? -200 : 200) * (1 - teamIn),
                  y: -60 - (i % 2) * 30,
                  s: 0.8,
                  flip: i >= 2,
                }}
                f={f}
              />
            ))}
          </g>
          {/* spotlight cones */}
          {light1 > 0 && (
            <polygon
              points={`${CX - 40},200 ${CX - 330},${STAND_Y + 30} ${CX + 330},${STAND_Y + 30} ${CX + 40},200`}
              fill="rgba(255,250,220,0.12)"
            />
          )}
          {light2 > 0 && (
            <polygon
              points={`${CX + 500},260 ${CX - 140},${STAND_Y + 20} ${CX + 200},${STAND_Y + 30}`}
              fill="rgba(180,200,255,0.08)"
            />
          )}
          <ellipse
            cx={CX}
            cy={STAND_Y + 6}
            rx={240 * light1}
            ry={40 * light1}
            fill="rgba(255,250,220,0.35)"
          />
          <CoveredJersey f={f} lift={lift} />
          {/* dust in the light beam */}
          {light1 > 0 &&
            Array.from({ length: 26 }).map((_, i) => (
              <circle
                key={i}
                cx={
                  CX -
                  220 +
                  random(`dx${i}`) * 440 +
                  Math.sin(f * 0.03 + i) * 20
                }
                cy={300 + ((random(`dy${i}`) * 1200 + f * 1.5) % 1200)}
                r={2 + random(`dr${i}`) * 3}
                fill="#fff6c8"
                opacity={0.5}
              />
            ))}
          {teamIn > 0.9 &&
            [180, 330, 750, 900].map((x, i) => (
              <text
                key={x}
                x={x}
                y={GROUND - 420 - (i % 2) * 30}
                textAnchor="middle"
                fontFamily="Archivo Black"
                fontSize={60}
                fill="#fff"
                opacity={interpolate(f, [300, 310], [0, 1], CL)}
                stroke={OUT}
                strokeWidth={3}
              >
                ?
              </text>
            ))}
        </Cam>
        <rect
          width={W}
          height={H}
          fill="#03050f"
          opacity={dark}
          mask="url(#darkMask)"
        />
      </svg>

      {/* light switch "klik" captions */}
      {[22, 44].map((a) =>
        f >= a && f < a + 16 ? (
          <div
            key={a}
            style={{
              position: "absolute",
              top: a === 22 ? 420 : 520,
              left: a === 22 ? 140 : 700,
              fontFamily: "Archivo Black",
              fontSize: 54,
              color: "#fff",
              opacity: 0.85,
              rotate: "-6deg",
            }}
          >
            KLIK!
          </div>
        ) : null,
      )}
      {/* story text */}
      {[
        { at: 70, to: 160, t: "SESUATU YANG BARU…", size: 70 },
        { at: 160, to: 230, t: "SEDANG DISIAPKAN", size: 76 },
        { at: 230, to: 330, t: "UNTUK MF BANDUNG", size: 64, color: C.yellow },
      ].map((l) =>
        f >= l.at && f < l.to ? (
          <div
            key={l.t}
            style={{
              position: "absolute",
              top: 1660,
              left: 40,
              right: 40,
              textAlign: "center",
              fontFamily: "Archivo Black",
              fontSize: l.size,
              color: l.color ?? "#fff",
              letterSpacing: interpolate(f, [l.at, l.to], [2, 5]),
              opacity: interpolate(
                f,
                [l.at, l.at + 12, l.to - 12, l.to],
                [0, 1, 1, 0],
                CL,
              ),
              textShadow: "0 0 30px rgba(120,150,255,0.6)",
            }}
          >
            {l.t}
          </div>
        ) : null,
      )}
      {/* flash at the lift, then the end card */}
      <AbsoluteFill
        style={{
          background: "#fff",
          opacity: interpolate(f, [326, 332, 345], [0, 1, 0], CL),
        }}
      />
      {end && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 45%, #13245a 0%, #03050f 75%)",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              fontFamily: "Montserrat",
              fontWeight: 800,
              fontSize: 40,
              color: "#9fb6ff",
              letterSpacing: "0.35em",
              opacity: interpolate(f, [348, 360], [0, 1], CL),
            }}
          >
            JERSEY BARU
          </div>
          <div
            style={{
              fontFamily: "Archivo Black",
              fontSize: 92,
              color: "#fff",
              marginTop: 10,
              scale: String(pop(f, 352, 14)),
            }}
          >
            MF BANDUNG
          </div>
          <div
            style={{
              fontFamily: "Archivo Black",
              fontSize: 190,
              color: C.yellow,
              marginTop: 20,
              letterSpacing: interpolate(f, [362, 420], [4, 18], CL),
              textShadow: "0 0 50px rgba(255,201,60,0.55)",
              scale: String(pop(f, 362, 16)),
            }}
          >
            SEGERA
          </div>
          <div
            style={{
              fontFamily: "Montserrat",
              fontWeight: 800,
              fontSize: 38,
              color: "#fff",
              marginTop: 50,
              opacity: interpolate(f, [390, 402], [0, 1], CL),
            }}
          >
            Tebak warnanya di kolom komentar!
          </div>
        </AbsoluteFill>
      )}
      <AbsoluteFill
        style={{
          background: "#000",
          opacity: interpolate(f, [438, 450], [0, 1], CL),
        }}
      />
    </AbsoluteFill>
  );
};
