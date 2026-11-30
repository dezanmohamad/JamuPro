import cfg from "./pace.json";

/**
 * The narration was slowed down by lengthening its pauses (see scripts/pace_audio.py).
 * N maps a time in the original recording to the paced recording; inside a pause the
 * extra time is spread evenly, so animation slows down during pauses instead of freezing.
 */
const S = cfg.silences as [number, number][];
const P = cfg.pads;
const before = (k: number) => P.slice(0, k).reduce((a, b) => a + b, 0);
const TOTAL_PAD = before(P.length);

export const N = (t: number) => {
  for (let k = 0; k < S.length; k++) {
    const [s, e] = S[k];
    if (t < s) return t + before(k);
    if (t <= e) return s + before(k) + ((t - s) * (e - s + P[k])) / (e - s);
  }
  return t + TOTAL_PAD;
};

const FPS = 30;
const B = cfg.sceneBounds;

/** real/choreography keyframes and real duration of scene i (choreography = original timing) */
export const sceneTiming = (i: number) => {
  const a = B[i];
  const b = i === B.length - 2 ? B[i + 1] + cfg.tail : B[i + 1];
  const times = [a, ...S.flat().filter((t) => t > a && t < b), b];
  const R = times.map((t) => (N(t) - N(a)) * FPS);
  const O = times.map((t) => (t - a) * FPS);
  return { dur: Math.round(R[R.length - 1]), R, O };
};
