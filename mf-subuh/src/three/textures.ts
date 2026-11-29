import * as THREE from "three";
import { random } from "remotion";

const cache = new Map<string, THREE.CanvasTexture>();

const mk = (
  key: string,
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
) => {
  const hit = cache.get(key);
  if (hit) return hit;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  cache.set(key, t);
  return t;
};

const FONT = "'DejaVu Sans', 'Inter', sans-serif";

export const textTex = (
  text: string,
  opts: {
    color?: string;
    stroke?: string;
    w?: number;
    h?: number;
    size?: number;
    bg?: string;
    radius?: number;
  } = {},
) => {
  const {
    color = "#fff",
    stroke = "#1a1d33",
    w = 256,
    h = 256,
    size = 170,
    bg,
    radius = 40,
  } = opts;
  return mk(
    `txt-${text}-${color}-${stroke}-${w}-${h}-${size}-${bg}`,
    w,
    h,
    (ctx) => {
      if (bg) {
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.roundRect(4, 4, w - 8, h - 8, radius);
        ctx.fill();
      }
      ctx.font = `900 ${size}px ${FONT}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";
      if (stroke !== "none") {
        ctx.lineWidth = size * 0.16;
        ctx.strokeStyle = stroke;
        ctx.strokeText(text, w / 2, h / 2 + size * 0.05);
      }
      ctx.fillStyle = color;
      ctx.fillText(text, w / 2, h / 2 + size * 0.05);
    },
  );
};

export const plaidTex = (a: string, b: string) =>
  mk(`plaid-${a}-${b}`, 128, 128, (ctx, w, h) => {
    ctx.fillStyle = a;
    ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = b;
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(i * 32 + 4, 0, 10, h);
      ctx.fillRect(0, i * 32 + 4, w, 10);
    }
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = "#000";
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(i * 32 + 20, 0, 4, h);
      ctx.fillRect(0, i * 32 + 20, w, 4);
    }
  });

export const ballTex = () =>
  mk("ball", 256, 128, (ctx, w, h) => {
    ctx.fillStyle = "#fafafa";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#1b1b1b";
    const spots = [
      [30, 30],
      [100, 20],
      [170, 35],
      [235, 25],
      [60, 80],
      [135, 75],
      [205, 90],
      [20, 115],
      [95, 120],
      [170, 118],
    ];
    for (const [x, y] of spots) {
      ctx.beginPath();
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2 - Math.PI / 2;
        ctx.lineTo(x + Math.cos(a) * 13, y + Math.sin(a) * 13);
      }
      ctx.fill();
    }
  });

export const crowdTex = (seed: string, palette: string[], base: string) =>
  mk(`crowd-${seed}`, 1024, 512, (ctx, w, h) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    let i = 0;
    for (let row = 0; row < 46; row++) {
      const y = row * 11 + 4;
      for (let x = 2; x < w; x += 7 + random(`${seed}-g-${i}`) * 6) {
        i++;
        if (random(`${seed}-e-${i}`) < 0.12) continue;
        ctx.fillStyle =
          palette[Math.floor(random(`${seed}-c-${i}`) * palette.length)];
        const s = 4 + random(`${seed}-s-${i}`) * 3;
        ctx.fillRect(x, y + random(`${seed}-y-${i}`) * 3, s, s + 1);
      }
    }
  });

export const pitchTex = () =>
  mk("pitch", 640, 1024, (ctx, w, h) => {
    const bands = 14;
    for (let i = 0; i < bands; i++) {
      ctx.fillStyle = i % 2 ? "#3dab5a" : "#35a051";
      ctx.fillRect(0, (i * h) / bands, w, h / bands + 1);
    }
    const m = 16; // px per meter (40m x 64m)
    ctx.strokeStyle = "rgba(255,255,255,0.92)";
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 7 * m, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 6, 0, Math.PI * 2);
    ctx.fill();
    for (const top of [true, false]) {
      const y0 = top ? 4 : h - 4;
      const dir = top ? 1 : -1;
      const pbW = 26 * m;
      const pbD = 11 * m;
      ctx.strokeRect(w / 2 - pbW / 2, top ? y0 : y0 - pbD, pbW, pbD);
      const gbW = 12 * m;
      const gbD = 4 * m;
      ctx.strokeRect(w / 2 - gbW / 2, top ? y0 : y0 - gbD, gbW, gbD);
      ctx.beginPath();
      ctx.arc(w / 2, y0 + dir * 8 * m, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  });

export const glowTex = (color = "255,255,255") =>
  mk(`glow-${color}`, 128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, `rgba(${color},1)`);
    g.addColorStop(0.25, `rgba(${color},0.6)`);
    g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });

export const blobTex = () =>
  mk("blob", 128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, "rgba(0,0,0,0.45)");
    g.addColorStop(0.6, "rgba(0,0,0,0.25)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });

export const adTex = () =>
  mk("ad", 2048, 64, (ctx, w, h) => {
    ctx.fillStyle = "#1f63e0";
    ctx.fillRect(0, 0, w, h);
    ctx.font = `900 34px ${FONT}`;
    ctx.textBaseline = "middle";
    let x = 10;
    let k = 0;
    while (x < w) {
      const t = k % 2 ? "BANGUN SUBUH  •  " : "MUSLIM FOOTBALLERS BANDUNG  •  ";
      ctx.fillStyle = k % 2 ? "#ffc93c" : "#ffffff";
      ctx.fillText(t, x, h / 2 + 2);
      x += ctx.measureText(t).width;
      k++;
    }
  });

export const netTex = () =>
  mk("net", 128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(255,255,255,0.75)";
    ctx.lineWidth = 3;
    for (let i = 0; i <= 8; i++) {
      ctx.beginPath();
      ctx.moveTo((i * w) / 8, 0);
      ctx.lineTo((i * w) / 8, h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, (i * h) / 8);
      ctx.lineTo(w, (i * h) / 8);
      ctx.stroke();
    }
  });

export const boardTex = (text: string, color: string, bg = "#0b0d12") =>
  mk(`board-${text}-${color}-${bg}`, 512, 200, (ctx, w, h) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#3a3f55";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);
    ctx.font = `900 ${text.length > 6 ? 78 : 130}px ${FONT}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = color;
    ctx.shadowBlur = 24;
    ctx.fillStyle = color;
    ctx.fillText(text, w / 2, h / 2 + 6);
  });
