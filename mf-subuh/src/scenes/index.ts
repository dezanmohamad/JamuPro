import { S1Opening, S1_DUR } from "./S1Opening";
import { S2Episode1, S2_DUR } from "./S2Episode1";
import { S3Episode2, S3_DUR } from "./S3Episode2";
import { S4Adzan, S4_DUR } from "./S4Adzan";
import { S5Twist, S5_DUR } from "./S5Twist";
import { S6Closing, S6_DUR } from "./S6Closing";

/** audio: [start, end] in seconds of public/narasi.mp3 spoken during the scene (cut at pauses) */
export const SCENES = [
  {
    id: "S1-Pembuka",
    name: "Pembuka",
    C: S1Opening,
    dur: S1_DUR,
    audio: [0, 7.6],
  },
  {
    id: "S2-Episode1",
    name: "Episode 1: Kick-off 04.30",
    C: S2Episode1,
    dur: S2_DUR,
    audio: [7.6, 17.6],
  },
  {
    id: "S3-Episode2",
    name: "Episode 2: 5 menit lagi",
    C: S3Episode2,
    dur: S3_DUR,
    audio: [17.6, 25.95],
  },
  {
    id: "S4-Episode3",
    name: "Episode 3: Adzan",
    C: S4Adzan,
    dur: S4_DUR,
    audio: [25.95, 40.65],
  },
  {
    id: "S5-Twist",
    name: "Twist: Matahari terbit",
    C: S5Twist,
    dur: S5_DUR,
    audio: [40.65, 51.55],
  },
  {
    id: "S6-Penutup",
    name: "Penutup",
    C: S6Closing,
    dur: S6_DUR,
    audio: [51.55, 63.79],
  },
] as const;
