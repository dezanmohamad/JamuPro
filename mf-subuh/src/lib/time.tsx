import { createContext, useContext } from "react";
import { interpolate, useCurrentFrame } from "remotion";

/**
 * Scenes were choreographed on their own timeline, then re-timed to the voice-over.
 * Each scene maps the real frame -> choreography frame and shares it through this context.
 */
export const TimeCtx = createContext<number | null>(null);

/** choreography frame (falls back to the real frame) */
export const useF = () => {
  const real = useCurrentFrame();
  const v = useContext(TimeCtx);
  return v ?? real;
};

export const remap = (real: number, realKeys: number[], choreoKeys: number[]) =>
  interpolate(real, realKeys, choreoKeys, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
