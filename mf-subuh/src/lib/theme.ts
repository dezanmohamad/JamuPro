import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Fonts are bundled in public/fonts so rendering works offline.
export const TITLE_FONT = "Lilita One";
export const UI_FONT = "Poppins";
export const ARABIC_FONT = "Amiri";

loadFont({
  family: TITLE_FONT,
  url: staticFile("fonts/LilitaOne.woff2"),
  weight: "400",
});
for (const w of ["600", "700", "800"]) {
  loadFont({
    family: UI_FONT,
    url: staticFile(`fonts/Poppins-${w}.woff2`),
    weight: w,
  });
}
loadFont({
  family: ARABIC_FONT,
  url: staticFile("fonts/Amiri-700-arabic.woff2"),
  weight: "700",
});

export const C = {
  mfBlue: "#1f63e0",
  mfBlueDark: "#0e3a8f",
  gold: "#ffc93c",
  goldDark: "#4a2f0c",
  navy: "#141a33",
  sleepyGrey: "#6b6f86",
  white: "#ffffff",
  ref: "#222428",
};

export const SKIN = ["#e0ac69", "#c68642", "#f1c27d", "#a86b3c", "#d49a5d"];

/** sleepers: [x, z, rotY] on the half MF attacks (towards -z) */
export const SLEEPERS: {
  x: number;
  z: number;
  r: number;
  shirt: string;
  plaid: [string, string];
}[] = [
  {
    x: 0.4,
    z: -2.2,
    r: Math.PI / 2,
    shirt: "#e9e3d2",
    plaid: ["#8a2b2b", "#d9b36a"],
  },
  {
    x: -3.4,
    z: -1.4,
    r: 0.35,
    shirt: "#c9d3dc",
    plaid: ["#2d5a3a", "#c8d06a"],
  },
  { x: 5.2, z: -10, r: -0.6, shirt: "#e0d3b0", plaid: ["#3a3f8a", "#d6d6e8"] },
  { x: -7, z: -8, r: 1.2, shirt: "#efe9dc", plaid: ["#6a2d6e", "#e6b8e0"] },
  { x: 1.6, z: -13.5, r: 2.5, shirt: "#d7ccb8", plaid: ["#8a5a2b", "#2b2b2b"] },
  { x: -2.2, z: -19, r: -0.4, shirt: "#c2c8cf", plaid: ["#2b5a8a", "#e8c66a"] },
  { x: 8, z: -18, r: 0.9, shirt: "#e9e3d2", plaid: ["#8a2b2b", "#2b2b4a"] },
  { x: -10, z: -15, r: -1.8, shirt: "#ddd6c6", plaid: ["#2d6a5a", "#f0e0a0"] },
  { x: 11, z: -6, r: 2.0, shirt: "#cfc6b0", plaid: ["#5a2b2b", "#c0c0c0"] },
  { x: -12, z: -3, r: 0.6, shirt: "#e4ddd0", plaid: ["#2b3a6a", "#a0c0e0"] },
];
export const KEEPER = {
  x: 0,
  z: -31.2,
  r: Math.PI / 2,
  shirt: "#d6a640",
  plaid: ["#7a1f1f", "#f2d27a"] as [string, string],
};
