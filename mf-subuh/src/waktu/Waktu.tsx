import React from "react";
import { AbsoluteFill, Easing, interpolate, random, Series, useCurrentFrame } from "remotion";
import { CL, pop } from "../lib/anim";
import { ChibiPose, OUT, POSES, kitKeeper } from "../chibi/Chibi";
import { BallP, C } from "../chibi/Props";
import { BigText, Callout, Swipe } from "../gaya/Gaya";
import { FORMATION_LAWAN, FORMATION_MF, hairOf, lawanKit, mfKit, PitchDefs, PitchSet, Player, Players, proj, Time } from "./Pitch";

const W = 1080;
const H = 1920;
const KEEPER = kitKeeper("#d49a5d");

const lerpPose = (a: ChibiPose, b: ChibiPose, t: number): ChibiPose => {
  const l = (x: [number, number], y: [number, number]): [number, number] => [x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t];
  return { armL: l(a.armL, b.armL), armR: l(a.armR, b.armR), legL: l(a.legL, b.legL), legR: l(a.legR, b.legR), lean: (a.lean ?? 0) * (1 - t) + (b.lean ?? 0) * t };
};
const RUN_B: ChibiPose = { ...POSES.run, armL: POSES.run.armR, armR: POSES.run.armL, legL: POSES.run.legR, legR: POSES.run.legL };
const jog = (f: number, i: number) => lerpPose(POSES.run, RUN_B, (Math.sin(f * 0.35 + i) + 1) / 2);

/** both teams jogging around their formation spots; `mfPresent` limits how many MF players turned up */
const teams = (f: number, mfPresent = 11, moving = true): Player[] => [
  ...FORMATION_LAWAN.map(([u, v], i) => ({ u: u + (moving ? Math.sin(f * 0.02 + i) * 0.06 : 0), v: v + (moving ? Math.cos(f * 0.017 + i) * 0.03 : 0), kit: i === 0 ? KEEPER : lawanKit(i + 1), hair: hairOf(i), pose: moving ? jog(f, i) : POSES.stand, dy: moving ? -Math.abs(Math.sin(f * 0.35 + i)) * 10 : 0 })),
  ...FORMATION_MF.slice(0, mfPresent).map(([u, v], i) => ({ u: u + (moving ? Math.sin(f * 0.02 + i * 2) * 0.06 : 0), v: v * 0.85 + (moving ? Math.cos(f * 0.019 + i) * 0.03 : 0), kit: mfKit(i + 1), hair: hairOf(i + 2), pose: moving ? jog(f, i + 5) : POSES.stand, flip: true, dy: moving ? -Math.abs(Math.sin(f * 0.35 + i + 5)) * 10 : 0 })),
];

const Zoom: React.FC<{ z: number; fx: number; fy: number; children: React.ReactNode }> = ({ z, fx, fy, children }) => (
  <g transform={`translate(540 960) scale(${z}) translate(${-fx} ${-fy})`}>{children}</g>
);

const TimeBadge: React.FC<{ f: number; label: string; clock: string; color: string }> = ({ f, label, clock, color }) => (
  <div style={{ position: "absolute", top: 110, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
    <div style={{ scale: String(pop(f, 2, 12)), display: "flex", alignItems: "center", gap: 18, background: "#14244a", border: "6px solid #fff", borderRadius: 999, padding: "10px 34px" }}>
      <div style={{ width: 56, height: 56, borderRadius: "50%", background: color, boxShadow: `0 0 24px ${color}` }} />
      <div style={{ fontFamily: "Archivo Black", fontSize: 72, color: "#fff" }}>{label}</div>
      <div style={{ fontFamily: "Montserrat", fontWeight: 800, fontSize: 40, color: C.yellow }}>{clock}</div>
    </div>
  </div>
);

const Ratings: React.FC<{ f: number; at: number; items: { label: string; v: number; color: string }[] }> = ({ f, at, items }) =>
  f < at ? null : (
    <div style={{ position: "absolute", top: 1500, left: 90, right: 90, background: "rgba(10,16,40,0.85)", border: "5px solid #fff", borderRadius: 30, padding: "22px 30px", scale: String(pop(f, at, 12)) }}>
      {items.map((it, i) => {
        const v = interpolate(f, [at + 6 + i * 8, at + 26 + i * 8], [0, it.v], CL);
        return (
          <div key={it.label} style={{ display: "flex", alignItems: "center", gap: 18, marginTop: i ? 14 : 0 }}>
            <div style={{ width: 300, fontFamily: "Archivo Black", fontSize: 38, color: "#fff" }}>{it.label}</div>
            <div style={{ flex: 1, height: 30, borderRadius: 16, background: "rgba(255,255,255,0.15)", overflow: "hidden" }}>
              <div style={{ width: `${v * 10}%`, height: "100%", background: it.color, borderRadius: 16 }} />
            </div>
            <div style={{ width: 110, textAlign: "right", fontFamily: "Archivo Black", fontSize: 38, color: it.color }}>{Math.round(v)}/10</div>
          </div>
        );
      })}
    </div>
  );

const Scene: React.FC<{ time: Time; z: number; fx: number; fy: number; extra?: React.ReactNode; list: Player[] }> = ({ time, z, fx, fy, extra, list }) => (
  <svg width={W} height={H}>
    <PitchDefs />
    <Zoom z={z} fx={fx} fy={fy}>
      <PitchSet time={time} />
      <Players list={list} />
      {extra}
    </Zoom>
  </svg>
);

// ================================================================== 1. title: three time panels
const T1 = 110;
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const times: Time[] = ["morning", "evening", "night"];
  const labels = ["PAGI", "SORE", "MALAM"];
  return (
    <AbsoluteFill style={{ background: "#14244a" }}>
      <svg width={W} height={H}>
        <PitchDefs />
        <defs>
          {times.map((t, i) => (
            <clipPath key={t} id={`col-${i}`}>
              <rect x={i * 360} y={0} width={360} height={H} />
            </clipPath>
          ))}
        </defs>
        {times.map((t, i) => (
          <g key={t} clipPath={`url(#col-${i})`} transform={`translate(0 ${(1 - pop(f, i * 8, 16)) * 1900})`}>
            <PitchSet time={t} />
          </g>
        ))}
        {[360, 720].map((x) => (
          <line key={x} x1={x} y1={0} x2={x} y2={H} stroke="#fff" strokeWidth={8} />
        ))}
      </svg>
      {labels.map((l, i) => (
        <div key={l} style={{ position: "absolute", top: 1250, left: i * 360, width: 360, textAlign: "center", fontFamily: "Archivo Black", fontSize: 70, color: "#fff", WebkitTextStroke: "12px #14244a", paintOrder: "stroke fill", scale: String(pop(f, 30 + i * 8, 12)) }}>
          {l}
        </div>
      ))}
      <BigText f={f} at={40} top={170} lines={[{ t: "ENAK MAIN BOLA", size: 80 }, { t: "JAM BERAPA?", size: 110, color: C.yellow }]} />
    </AbsoluteFill>
  );
};

// ================================================================== 2. morning
const T2 = 250;
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const ZOOM_AT = 130;
  const present = Math.min(11, 5 + Math.floor(Math.max(0, f - 200) / 10));
  const z = interpolate(f, [ZOOM_AT, ZOOM_AT + 25], [1, 2.4], { ...CL, easing: Easing.inOut(Easing.cubic) });
  const near = proj(0.2, 0.9);
  const slip = interpolate(f, [ZOOM_AT + 40, ZOOM_AT + 55], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
  const list = teams(f, present);
  return (
    <AbsoluteFill>
      <Scene
        time="morning"
        z={z}
        fx={interpolate(z, [1, 2.4], [540, near.x])}
        fy={interpolate(z, [1, 2.4], [960, near.y - 160])}
        list={list}
        extra={
          <g transform={`rotate(${-80 * slip} ${near.x + 60} ${near.y})`}>
            <Players list={[{ u: 0.2, v: 0.9, kit: mfKit(10), hair: "spiky", pose: slip > 0 ? POSES.cheer : POSES.run }]} />
          </g>
        }
      />
      <TimeBadge f={f} label="PAGI" clock="06.15" color="#ffe066" />
      <Callout f={f} at={20} to={ZOOM_AT} text="Udara segar, habis Subuh ✓" x={540} y={330} />
      {f < ZOOM_AT && (
        <div style={{ position: "absolute", top: 420, left: 0, right: 0, textAlign: "center", fontFamily: "Archivo Black", fontSize: 56, color: "#fff", WebkitTextStroke: "10px #14244a", paintOrder: "stroke fill", opacity: interpolate(f, [50, 60], [0, 1], CL) }}>
          PEMAIN MF HADIR: <span style={{ color: "#ff5a5a" }}>{present}/11</span>
        </div>
      )}
      <Callout f={f} at={80} to={ZOOM_AT} text="Sisanya: masih di kasur" x={540} y={520} />
      {f >= ZOOM_AT + 50 && <BigText f={f} at={ZOOM_AT + 50} top={330} lines={[{ t: "LICIN, EMBUN!", size: 110, color: C.yellow }]} />}
      <Ratings f={f} at={ZOOM_AT + 70} items={[{ label: "SEGAR", v: 9, color: "#5ee08a" }, { label: "TIM LENGKAP", v: 3, color: "#ff5a5a" }]} />
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

// ================================================================== 3. evening
const T3 = 260;
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const ZOOM_AT = 70;
  const goal = proj(0, 0);
  const z = interpolate(f, [ZOOM_AT, ZOOM_AT + 25, 175, 195], [1, 3.2, 3.2, 1], { ...CL, easing: Easing.inOut(Easing.cubic) });
  const ballT = interpolate(f, [ZOOM_AT + 30, ZOOM_AT + 55], [0, 1], CL);
  const shooter = proj(0.1, 0.2);
  const bx = shooter.x + (goal.x + 14 - shooter.x) * ballT;
  const by = shooter.y - 10 + (goal.y - 30 - shooter.y) * ballT - Math.sin(ballT * Math.PI) * 30;
  const list = teams(f).map((p, i) => (i === 0 ? { ...p, u: -0.04, v: 0.03, pose: f > ZOOM_AT + 55 ? { ...POSES.scared } : { ...POSES.stand, armL: [100, 60] as [number, number], armR: [20, 10] as [number, number] }, dy: 0 } : p));
  return (
    <AbsoluteFill>
      <Scene
        time="evening"
        z={z}
        fx={interpolate(z, [1, 3.2], [540, goal.x])}
        fy={interpolate(z, [1, 3.2], [960, goal.y - 40])}
        list={list}
        extra={
          f > ZOOM_AT + 25 && f < ZOOM_AT + 90 ? (
            <g transform={`translate(${bx} ${by}) scale(0.35)`}>
              <BallP r={34} />
            </g>
          ) : null
        }
      />
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, rgba(255,240,180,0.95), rgba(255,180,90,0.4) 45%, rgba(255,160,80,0) 75%)", opacity: interpolate(f, [ZOOM_AT + 28, ZOOM_AT + 40, ZOOM_AT + 58, ZOOM_AT + 75], [0, 1, 1, 0], CL) }} />
      <TimeBadge f={f} label="SORE" clock="16.30" color="#ff9a5a" />
      <Callout f={f} at={14} to={ZOOM_AT} text="Pas pulang kerja ✓" x={540} y={330} />
      {f >= ZOOM_AT + 58 && f < 180 && <BigText f={f} at={ZOOM_AT + 58} top={330} lines={[{ t: "SILAU, BANG!", size: 110, color: C.yellow }]} />}
      <Callout f={f} at={ZOOM_AT + 80} to={180} text="(kali ini alasannya valid)" x={540} y={520} />
      <Callout f={f} at={190} text="Adzan Maghrib: semua berhenti ✓" x={540} y={330} />
      <Ratings f={f} at={200} items={[{ label: "SUASANA", v: 10, color: "#5ee08a" }, { label: "DURASI MAIN", v: 4, color: "#ff9a5a" }]} />
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

// ================================================================== 4. night
const T4 = 250;
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const ZOOM_AT = 100;
  const near = proj(-0.2, 0.85);
  const z = interpolate(f, [ZOOM_AT, ZOOM_AT + 25], [1, 2.4], { ...CL, easing: Easing.inOut(Easing.cubic) });
  const swat = f > ZOOM_AT + 30;
  return (
    <AbsoluteFill>
      <Scene
        time="night"
        z={z}
        fx={interpolate(z, [1, 2.4], [540, near.x])}
        fy={interpolate(z, [1, 2.4], [960, near.y - 160])}
        list={teams(f)}
        extra={
          <>
            <Players list={[{ u: -0.2, v: 0.85, kit: mfKit(7), hair: "curly", pose: swat ? lerpPose(POSES.shout, POSES.cheer, (Math.sin(f * 0.6) + 1) / 2) : POSES.stand }]} />
            {swat &&
              Array.from({ length: 6 }).map((_, i) => {
                const a = f * 0.25 + i;
                const x = near.x + Math.cos(a * 1.3) * 120 + (random(`mq${i}`) - 0.5) * 60;
                const y = near.y - 250 + Math.sin(a * 1.7) * 90;
                return (
                  <g key={i} transform={`translate(${x} ${y})`}>
                    <ellipse cx={-5} cy={-4} rx={6} ry={3} fill="rgba(255,255,255,0.7)" transform={`rotate(${Math.sin(f * 2 + i) * 30})`} />
                    <ellipse cx={5} cy={-4} rx={6} ry={3} fill="rgba(255,255,255,0.7)" transform={`rotate(${-Math.sin(f * 2 + i) * 30})`} />
                    <ellipse cx={0} cy={0} rx={5} ry={2.5} fill={OUT} />
                  </g>
                );
              })}
          </>
        }
      />
      <TimeBadge f={f} label="MALAM" clock="20.00" color="#c9d6ff" />
      <Callout f={f} at={14} to={ZOOM_AT} text="Lampu stadion: berasa Liga Champions ✓" x={540} y={330} />
      {[30, 50, 70].map((a) =>
        f >= a && f < a + 6 ? <AbsoluteFill key={a} style={{ background: "#fff", opacity: 0.35 }} /> : null,
      )}
      {f >= ZOOM_AT + 30 && f < 200 && <BigText f={f} at={ZOOM_AT + 30} top={330} lines={[{ t: "NYAMUK", size: 100 }, { t: "IKUT MAIN", size: 90, color: C.yellow }]} />}
      <Callout f={f} at={170} text="Pulang jam 11, besok kerja" x={540} y={600} />
      <Ratings f={f} at={190} items={[{ label: "GAYA", v: 10, color: "#5ee08a" }, { label: "JAM TIDUR", v: 2, color: "#ff5a5a" }]} />
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

// ================================================================== 5. verdict
const T5 = 180;
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const list = teams(f, 11, false).map((p, i) => ({ ...p, pose: POSES.cheer, dy: -Math.abs(Math.sin(f * 0.22 + i)) * 40 }));
  return (
    <AbsoluteFill>
      <Scene time="evening" z={1} fx={540} fy={960} list={list} />
      <BigText
        f={f}
        at={6}
        top={160}
        lines={[
          { t: "JAWABANNYA…", size: 70, color: "#fff" },
          { t: "KAPAN AJA", size: 120, color: C.yellow },
          { t: "ASAL BARENG-BARENG", size: 72, color: "#7dffb0" },
        ]}
      />
      <div style={{ position: "absolute", top: 1560, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: interpolate(f, [50, 62], [0, 1], CL) }}>
        <div style={{ background: "#14244a", color: "#fff", fontFamily: "Montserrat", fontWeight: 800, fontSize: 40, padding: "16px 34px", borderRadius: 999, border: "5px solid #fff" }}>Kamu tim pagi, sore, atau malam? Komen!</div>
      </div>
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

export const WAKTU_SCENES = [
  { id: "W1-Judul", C: S1, dur: T1 },
  { id: "W2-Pagi", C: S2, dur: T2 },
  { id: "W3-Sore", C: S3, dur: T3 },
  { id: "W4-Malam", C: S4, dur: T4 },
  { id: "W5-Jawaban", C: S5, dur: T5 },
];
export const WAKTU_TOTAL = WAKTU_SCENES.reduce((a, s) => a + s.dur, 0);
export const MainPagiSoreMalam: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Series>
      {WAKTU_SCENES.map(({ id, C: Comp, dur }) => (
        <Series.Sequence key={id} durationInFrames={dur} name={id}>
          <Comp />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);
