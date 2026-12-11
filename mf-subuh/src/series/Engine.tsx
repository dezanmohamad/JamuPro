import React from "react";
import { AbsoluteFill, Easing, interpolate, Series, useCurrentFrame } from "remotion";
import { CL, pop } from "../lib/anim";
import { Chibi, ChibiKit, ChibiPose, Hair, kitKeeper, kitMF, OUT, POSES } from "../chibi/Chibi";
import { BagP, BallP, BenchP, BibP, BootP, C, CardsP, ClockP, ConeP, F, GoalP, KneeP, PhoneP, SandalP, TumblerP, WhistleP } from "../chibi/Props";
import { BigText, Cam, Callout, Defs, Flash, FutsalSet, GROUND, H, lerpPose, Sparkle, Swipe, W } from "../gaya/Gaya";

// ------------------------------------------------------------------ cast
export type Who = { kit: ChibiKit; hair: Hair; build?: "slim" | "normal" | "belly" | "kid" };
export const CAST: Record<string, Who> = {
  hero: { kit: { ...kitMF(10, "#e0ac69"), boots: C.dark }, hair: "spiky" },
  dedi: { kit: kitMF(7, "#a86b3c"), hair: "curly", build: "slim" },
  asep: { kit: kitMF(4, "#d49a5d", "#6b665f"), hair: "peci", build: "belly" },
  ujang: { kit: kitMF(9, "#c68642"), hair: "short" },
  kiper: { kit: kitKeeper("#d49a5d"), hair: "short", build: "belly" },
  lawan: { kit: { ...kitMF(5, "#f1c27d"), shirt: C.orange, socks: C.orange }, hair: "short" },
};
export const SERIES_COLORS = [C.orange, C.neon, "#ffcf2e", "#14244a", "#d49a5d"];

export type Anim =
  | { k: "idle" }
  | { k: "pose"; pose: keyof typeof POSES | ChibiPose }
  | { k: "swap"; a: keyof typeof POSES | ChibiPose; b: keyof typeof POSES | ChibiPose; speed?: number }
  | { k: "run"; x1: number; from: number; to: number }
  | { k: "fall"; at: number }
  | { k: "jump" }
  | { k: "change"; at: number; to: keyof typeof POSES | ChibiPose };

export type Actor = { who: keyof typeof CAST; x: number; y?: number; s?: number; flip?: boolean; anim?: Anim; band?: boolean; knee?: boolean; holdPhone?: boolean };
export type PropKind = "ball" | "tumbler" | "bag" | "phone" | "cone" | "bench" | "clock" | "cards" | "whistle" | "knee" | "boot" | "bib" | "sandal" | "goal";
export type Prop = { kind: PropKind; x: number; y: number; s?: number; at?: number; path?: { f: number; x: number; y: number }[]; spin?: boolean };
export type Pop = { at: number; to?: number; text: string; size?: number; color?: string; top?: number };
export type Note = { at: number; to?: number; text: string; x: number; y: number };

const P = (p: keyof typeof POSES | ChibiPose): ChibiPose => (typeof p === "string" ? POSES[p] : p);
export const STRETCH_A: ChibiPose = { armL: [170, 0], armR: [170, 0], legL: [14, 0], legR: [14, 0], lean: -8 };
export const STRETCH_B: ChibiPose = { armL: [100, 60], armR: [170, 10], legL: [22, 0], legR: [4, 0], lean: 14 };
export const HIP_TWIST: ChibiPose = { armL: [80, 80], armR: [80, 80], legL: [16, 0], legR: [16, 0], lean: -18 };
export const PHONE_POSE: ChibiPose = { armL: [12, 10], armR: [120, 120], legL: [6, 0], legR: [6, 0], headTilt: 8 };
export const CROUCH: ChibiPose = { armL: [60, 40], armR: [60, 40], legL: [30, 40], legR: [30, 40], lean: 10 };
export const KICK: ChibiPose = { armL: [80, 20], armR: [40, 30], legL: [6, 0], legR: [70, 10], lean: -10 };

const propNode = (k: PropKind) =>
  k === "ball" ? <BallP r={34} /> : k === "tumbler" ? <TumblerP /> : k === "bag" ? <BagP /> : k === "phone" ? <PhoneP /> : k === "cone" ? <ConeP /> : k === "bench" ? <BenchP /> : k === "clock" ? <ClockP h={9} m={0} /> : k === "cards" ? <CardsP /> : k === "whistle" ? <WhistleP /> : k === "knee" ? <KneeP /> : k === "boot" ? <BootP /> : k === "bib" ? <BibP /> : k === "sandal" ? <SandalP /> : <GoalP w={460} h={260} />;

const pathAt = (path: { f: number; x: number; y: number }[], f: number) => {
  if (f <= path[0].f) return path[0];
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i];
    const b = path[i + 1];
    if (f <= b.f) {
      const t = Easing.inOut(Easing.quad)((f - a.f) / (b.f - a.f));
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
    }
  }
  return path[path.length - 1];
};

export const ActorView: React.FC<{ a: Actor; f: number }> = ({ a, f }) => {
  const who = CAST[a.who];
  const s = a.s ?? 1;
  let x = a.x;
  let y = GROUND + (a.y ?? 0);
  let pose = POSES.stand;
  let rot = 0;
  const an = a.anim ?? { k: "idle" };
  if (an.k === "idle") {
    pose = POSES.stand;
    y += Math.sin(f * 0.12 + a.x) * 3;
  } else if (an.k === "pose") pose = P(an.pose);
  else if (an.k === "swap") pose = lerpPose(P(an.a), P(an.b), (Math.sin(f * (an.speed ?? 0.15)) + 1) / 2);
  else if (an.k === "run") {
    const t = interpolate(f, [an.from, an.to], [0, 1], CL);
    x = a.x + (an.x1 - a.x) * t;
    const moving = f > an.from && f < an.to;
    pose = moving ? lerpPose(POSES.run, { ...POSES.run, armL: POSES.run.armR, armR: POSES.run.armL, legL: POSES.run.legR, legR: POSES.run.legL }, (Math.sin(f * 0.5) + 1) / 2) : POSES.stand;
    y -= moving ? Math.abs(Math.sin(f * 0.5)) * 14 : 0;
  } else if (an.k === "fall") {
    const t = interpolate(f, [an.at, an.at + 14], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
    pose = t > 0 ? POSES.cheer : POSES.stand;
    rot = -85 * t;
  } else if (an.k === "jump") {
    pose = POSES.cheer;
    y -= Math.abs(Math.sin(f * 0.22 + a.x)) * 50;
  } else if (an.k === "change") pose = f < an.at ? POSES.stand : lerpPose(POSES.stand, P(an.to), interpolate(f, [an.at, an.at + 10], [0, 1], CL));
  const flip = an.k === "run" ? an.x1 < a.x : a.flip;
  return (
    <g transform={rot ? `rotate(${rot} ${x} ${GROUND + (a.y ?? 0)})` : undefined}>
      <Chibi kit={who.kit} pose={pose} x={x} y={y} s={s} hair={who.hair} build={who.build} flip={flip} shadow={!rot} />
      {a.band && (
        <g transform={`translate(${x} ${y - 316 * s}) scale(${s})`}>
          <rect x={-80} y={-36} width={160} height={30} rx={14} fill={F(C.red)} stroke={OUT} strokeWidth={3.5} />
        </g>
      )}
      {a.knee &&
        [-1, 1].map((sd) => <rect key={sd} x={x + sd * 26 * s - 18 * s} y={y - 64 * s} width={36 * s} height={30 * s} rx={10} fill={F(C.white)} stroke={OUT} strokeWidth={3} />)}
      {a.holdPhone && (
        <g transform={`translate(${x + (flip ? -1 : 1) * 70 * s} ${y - 250 * s}) scale(${0.45 * s})`}>
          <PhoneP title="Rekam" msg="● REC" />
        </g>
      )}
    </g>
  );
};

export const PropView: React.FC<{ p: Prop; f: number }> = ({ p, f }) => {
  if (p.at !== undefined && f < p.at) return null;
  const pos = p.path ? pathAt(p.path, f) : { x: p.x, y: p.y };
  const sc = (p.s ?? 1) * (p.at !== undefined ? pop(f, p.at, 10) : 1);
  return <g transform={`translate(${pos.x} ${pos.y}) scale(${sc}) rotate(${p.spin ? f * 9 : 0})`}>{propNode(p.kind)}</g>;
};

// ------------------------------------------------------------------ cards
export type Card =
  | { type: "title"; dur: number; kicker: string; title: string; accent?: string; sub?: string; actors?: Actor[] }
  | { type: "scene"; dur: number; head?: { kicker?: string; title: string; color?: string; no?: number }; actors: Actor[]; props?: Prop[]; pops?: Pop[]; notes?: Note[]; zoom?: [number, number]; focusY?: number; flashes?: number[] }
  | { type: "split"; dur: number; top: { label: string; actors: Actor[]; props?: Prop[]; pop?: Pop }; bottom: { label: string; actors: Actor[]; props?: Prop[]; pop?: Pop }; title?: string }
  | { type: "items"; dur: number; head: string; items: { kind: PropKind; label: string }[] }
  | { type: "end"; dur: number; lines: { t: string; color?: string; size?: number }[]; sub?: string };

const Stage: React.FC<{ z?: number; fy?: number; children: React.ReactNode; blur?: boolean }> = ({ z = 1.15, fy = 1250, children, blur }) => (
  <svg width={W} height={H}>
    <Defs extra={SERIES_COLORS} />
    <Cam z={z} fx={540} fy={fy}>
      <FutsalSet blur={blur} />
      {children}
    </Cam>
  </svg>
);

const NumberBadge: React.FC<{ no: number; f: number }> = ({ no, f }) => (
  <div style={{ position: "absolute", top: 120, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
    <div style={{ scale: String(pop(f, 2, 10)), width: 120, height: 120, borderRadius: "50%", background: "#ff6b4a", border: "7px solid #14244a", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Archivo Black", fontSize: 72, color: "#fff" }}>{no}</div>
  </div>
);

const TitleCard: React.FC<{ c: Extract<Card, { type: "title" }> }> = ({ c }) => {
  const f = useCurrentFrame();
  const rise = (1 - pop(f, 16, 18)) * 600;
  return (
    <AbsoluteFill>
      <Stage blur z={1} fy={960}>
        <rect x={-400} y={-200} width={1880} height={2400} fill="rgba(6,10,30,0.3)" />
        {(c.actors ?? [{ who: "hero", x: 540, anim: { k: "pose", pose: "cheer" }, s: 1.15 }]).map((a, i) => (
          <g key={i} transform={`translate(0 ${rise})`}>
            <ActorView a={a} f={f} />
          </g>
        ))}
      </Stage>
      <BigText f={f} at={4} top={160} lines={[{ t: c.kicker, size: 58, color: "#9fd0ff" }, { t: c.title, size: c.title.length > 14 ? 92 : 116 }, ...(c.accent ? [{ t: c.accent, size: 104, color: C.yellow }] : [])]} />
      {c.sub && <div style={{ position: "absolute", top: 760, left: 80, right: 80, textAlign: "center", fontFamily: "Montserrat", fontWeight: 800, fontSize: 40, color: "#fff", opacity: interpolate(f, [30, 40], [0, 1], CL) }}>{c.sub}</div>}
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

const SceneCard: React.FC<{ c: Extract<Card, { type: "scene" }> }> = ({ c }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, c.dur], c.zoom ?? [1.15, 1.25], CL);
  return (
    <AbsoluteFill>
      <Stage z={z} fy={c.focusY ?? 1250}>
        {(c.props ?? []).filter((p) => p.kind === "goal" || p.kind === "bench").map((p, i) => <PropView key={`b${i}`} p={p} f={f} />)}
        {[...c.actors].sort((a, b) => (a.y ?? 0) - (b.y ?? 0)).map((a, i) => <ActorView key={i} a={a} f={f} />)}
        {(c.props ?? []).filter((p) => p.kind !== "goal" && p.kind !== "bench").map((p, i) => <PropView key={`p${i}`} p={p} f={f} />)}
        {(c.flashes ?? []).some((a) => f >= a && f < a + 20) && <Sparkle x={700} y={GROUND - 420} s={1.3} />}
      </Stage>
      {c.head?.no !== undefined && <NumberBadge no={c.head.no} f={f} />}
      {c.head && <BigText f={f} at={4} top={c.head.no !== undefined ? 260 : 160} lines={[...(c.head.kicker ? [{ t: c.head.kicker, size: 52, color: "#9fd0ff" }] : []), { t: c.head.title, size: c.head.title.length > 16 ? 80 : 100, color: c.head.color ?? "#fff" }]} />}
      {(c.notes ?? []).map((n, i) => <Callout key={i} f={f} at={n.at} to={n.to} text={n.text} x={n.x} y={n.y} />)}
      {(c.pops ?? []).map((p, i) => (f >= p.at && f < (p.to ?? 99999) ? <BigText key={i} f={f} at={p.at} top={p.top ?? 700} lines={[{ t: p.text, size: p.size ?? 110, color: p.color ?? C.yellow }]} /> : null))}
      <Flash f={f} at={c.flashes ?? []} />
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

const Half: React.FC<{ label: string; actors: Actor[]; props?: Prop[]; pop?: Pop; f: number; top: boolean }> = ({ label, actors, props = [], pop: pp, f, top }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: top ? 0 : 960, height: 960, overflow: "hidden", borderBottom: top ? "8px solid #fff" : undefined }}>
    <div style={{ position: "absolute", top: -380, left: 0 }}>
      <Stage z={1} fy={1150}>
        {actors.map((a, i) => <ActorView key={i} a={a} f={f} />)}
        {props.map((p, i) => <PropView key={i} p={p} f={f} />)}
      </Stage>
    </div>
    <div style={{ position: "absolute", top: 30, left: 30, background: top ? "#2fa36a" : "#ff6b4a", color: "#fff", fontFamily: "Archivo Black", fontSize: 50, padding: "8px 28px", borderRadius: 16, border: "5px solid #14244a" }}>{label}</div>
    {pp && f >= pp.at && (
      <div style={{ position: "absolute", top: pp.top ?? 200, left: 0, right: 0, textAlign: "center", fontFamily: "Archivo Black", fontSize: pp.size ?? 90, color: pp.color ?? C.yellow, WebkitTextStroke: `${(pp.size ?? 90) * 0.16}px #14244a`, paintOrder: "stroke fill", scale: String(pop(f, pp.at, 10)) }}>{pp.text}</div>
    )}
  </div>
);

const SplitCard: React.FC<{ c: Extract<Card, { type: "split" }> }> = ({ c }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Half label={c.top.label} actors={c.top.actors} props={c.top.props} pop={c.top.pop} f={f} top />
      <Half label={c.bottom.label} actors={c.bottom.actors} props={c.bottom.props} pop={c.bottom.pop} f={f} top={false} />
      {c.title && (
        <div style={{ position: "absolute", top: 900, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <div style={{ background: "#14244a", color: "#fff", fontFamily: "Archivo Black", fontSize: 50, padding: "12px 36px", borderRadius: 999, border: "6px solid #fff", scale: String(pop(f, 2, 10)) }}>{c.title}</div>
        </div>
      )}
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

const ItemsCard: React.FC<{ c: Extract<Card, { type: "items" }> }> = ({ c }) => {
  const f = useCurrentFrame();
  const n = c.items.length;
  const step = Math.floor((c.dur - 40) / n);
  return (
    <AbsoluteFill>
      <Stage z={1} fy={960} blur>
        <rect x={-400} y={-200} width={1880} height={2400} fill="rgba(6,10,30,0.35)" />
        <g transform={`translate(540 1720) scale(1.6) rotate(${Math.sin(f * 0.6) * (f % step < 8 ? 4 : 0)})`}>
          <BagP />
        </g>
        {c.items.map((it, i) => {
          const at = 20 + i * step;
          if (f < at) return null;
          const col = i % 2;
          const row = Math.floor(i / 2);
          const tx = 300 + col * 480;
          const ty = 620 + row * 260;
          const t = interpolate(f, [at, at + 16], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
          const x = 540 + (tx - 540) * t;
          const y = 1600 + (ty - 1600) * t - Math.sin(t * Math.PI) * 220;
          return (
            <g key={i}>
              <g transform={`translate(${x} ${y}) scale(${0.55 + 0.2 * t})`}>{propNode(it.kind)}</g>
            </g>
          );
        })}
      </Stage>
      {c.items.map((it, i) => {
        const at = 20 + i * step;
        const col = i % 2;
        const row = Math.floor(i / 2);
        return <Callout key={i} f={f} at={at + 12} text={it.label} x={300 + col * 480} y={720 + row * 260} />;
      })}
      <BigText f={f} at={4} top={120} lines={[{ t: c.head, size: 70 }]} />
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

const EndCard: React.FC<{ c: Extract<Card, { type: "end" }> }> = ({ c }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage z={1.05} fy={1180}>
        {(["asep", "dedi", "hero", "ujang"] as const).map((w, i) => (
          <ActorView key={w} a={{ who: w, x: 220 + i * 210, y: i % 2 ? -40 : 0, s: 0.85, anim: { k: "jump" } }} f={f} />
        ))}
      </Stage>
      <BigText f={f} at={6} top={170} lines={c.lines.map((l) => ({ t: l.t, size: l.size ?? 88, color: l.color }))} />
      {c.sub && <div style={{ position: "absolute", top: 800, left: 80, right: 80, textAlign: "center", fontFamily: "Montserrat", fontWeight: 800, fontSize: 42, color: "#fff", opacity: interpolate(f, [40, 52], [0, 1], CL) }}>{c.sub}</div>}
      <Swipe f={f} />
    </AbsoluteFill>
  );
};

const CardView: React.FC<{ c: Card }> = ({ c }) =>
  c.type === "title" ? <TitleCard c={c} /> : c.type === "scene" ? <SceneCard c={c} /> : c.type === "split" ? <SplitCard c={c} /> : c.type === "items" ? <ItemsCard c={c} /> : <EndCard c={c} />;

export const makeEpisode = (cards: Card[]) => {
  const total = cards.reduce((a, c) => a + c.dur, 0);
  const Comp: React.FC = () => (
    <AbsoluteFill style={{ background: "#000" }}>
      <Series>
        {cards.map((c, i) => (
          <Series.Sequence key={i} durationInFrames={c.dur}>
            <CardView c={c} />
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
  return { Comp, total };
};
