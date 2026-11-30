import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { CL, pop } from "../lib/anim";
import { C, TITLE_FONT, UI_FONT } from "../lib/theme";

/** big DULU / SEKARANG tag under the title */
export const EraTag: React.FC<{
  era: "DULU" | "SEKARANG";
  from: number;
  to?: number;
  top?: number;
}> = ({ era, from, to = 99999, top = 360 }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  const dulu = era === "DULU";
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          scale: String(pop(f, from, 12)),
          rotate: dulu ? "-4deg" : "3deg",
          background: dulu ? "#f2b13a" : C.mfBlue,
          color: dulu ? "#3b2508" : "#fff",
          fontFamily: TITLE_FONT,
          fontSize: 62,
          padding: "6px 36px",
          borderRadius: 18,
          border: `5px solid ${dulu ? "#3b2508" : "#fff"}`,
          boxShadow: "0 8px 0 rgba(0,0,0,0.3)",
          letterSpacing: 3,
        }}
      >
        {era}
      </div>
    </div>
  );
};

/** warm nostalgic vignette + grain for DULU shots */
export const Nostalgia: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(90,45,0,0.45) 100%)",
        }}
      />
      <AbsoluteFill style={{ background: "rgba(255,170,60,0.08)" }} />
      {Array.from({ length: 40 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: random(`gx${i}-${f % 7}`) * 1080,
            top: random(`gy${i}-${f % 7}`) * 1920,
            width: 3,
            height: 3,
            background: "rgba(255,240,210,0.35)",
            borderRadius: 3,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

/** lined notebook page: "Cita-citaku: PEMAIN TIMNAS" */
export const NotebookCard: React.FC<{ from: number; to: number }> = ({
  from,
  to,
}) => {
  const f = useCurrentFrame();
  if (f < from || f > to) return null;
  const write = interpolate(f, [from + 10, from + 34], [0, 1], CL);
  const text = "PEMAIN TIMNAS!";
  return (
    <div
      style={{
        position: "absolute",
        top: 520,
        left: 150,
        width: 780,
        rotate: "-3deg",
        scale: String(pop(f, from, 14)),
        opacity: interpolate(f, [to - 8, to], [1, 0], CL),
        background:
          "repeating-linear-gradient(180deg, #fffdf4 0px, #fffdf4 52px, #a9c7ee 52px, #a9c7ee 55px)",
        borderLeft: "8px solid #e8706a",
        borderRadius: 12,
        padding: "30px 40px",
        boxShadow: "0 18px 40px rgba(0,0,0,0.35)",
        fontFamily: UI_FONT,
      }}
    >
      <div
        style={{
          fontSize: 40,
          fontWeight: 700,
          color: "#3a3f5c",
          fontStyle: "italic",
        }}
      >
        Cita-citaku kalau sudah besar:
      </div>
      <div
        style={{
          fontFamily: TITLE_FONT,
          fontSize: 92,
          color: "#d0342c",
          marginTop: 6,
        }}
      >
        {text.slice(0, Math.round(text.length * write))}
      </div>
      <svg
        width="90"
        height="90"
        viewBox="0 0 100 100"
        style={{
          position: "absolute",
          right: 30,
          bottom: 26,
          rotate: `${f * 4}deg`,
        }}
      >
        <circle
          cx="50"
          cy="50"
          r="44"
          fill="#fff"
          stroke="#222"
          strokeWidth="6"
        />
        <polygon points="50,30 68,43 61,64 39,64 32,43" fill="#222" />
      </svg>
    </div>
  );
};

/** grown-up's form: cita-cita crossed out */
export const FormCard: React.FC<{
  from: number;
  strikeAt: number;
  to: number;
}> = ({ from, strikeAt, to }) => {
  const f = useCurrentFrame();
  if (f < from || f > to) return null;
  const strike = interpolate(f, [strikeAt, strikeAt + 10], [0, 100], CL);
  return (
    <div
      style={{
        position: "absolute",
        top: 520,
        left: 120,
        width: 840,
        rotate: "2deg",
        scale: String(pop(f, from, 14)),
        opacity: interpolate(f, [to - 8, to], [1, 0], CL),
        background: "#f4f6fb",
        borderRadius: 18,
        border: "4px solid #141a33",
        padding: "28px 36px",
        boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
        fontFamily: UI_FONT,
        color: "#141a33",
      }}
    >
      <div
        style={{
          fontSize: 30,
          fontWeight: 800,
          letterSpacing: 2,
          color: "#6b6f86",
        }}
      >
        FORMULIR DATA DIRI
      </div>
      <div style={{ fontSize: 38, fontWeight: 700, marginTop: 16 }}>
        Pekerjaan: Karyawan
      </div>
      <div
        style={{
          fontSize: 38,
          fontWeight: 700,
          marginTop: 10,
          display: "flex",
          gap: 14,
          alignItems: "baseline",
        }}
      >
        Mimpi:
        <span style={{ position: "relative", color: "#6b6f86" }}>
          Bela Timnas
          <span
            style={{
              position: "absolute",
              left: 0,
              top: "52%",
              height: 6,
              width: `${strike}%`,
              background: "#e8402f",
              borderRadius: 4,
            }}
          />
        </span>
      </div>
      <div
        style={{
          fontFamily: TITLE_FONT,
          fontSize: 76,
          color: "#e8402f",
          marginTop: 10,
          rotate: "-4deg",
          scale: String(pop(f, strikeAt + 10, 12)),
        }}
      >
        NGGAK CEDERA
      </div>
    </div>
  );
};

/** WhatsApp-like group chat */
export const GroupChat: React.FC<{
  from: number;
  to: number;
  lastAt: number;
}> = ({ from, to, lastAt }) => {
  const f = useCurrentFrame();
  if (f < from || f > to) return null;
  const msgs = [
    {
      at: from + 4,
      who: "Admin Futsal",
      text: "Bapak-bapak, patungan Rp 75rb/orang ya. Transfer sebelum main",
      me: false,
    },
    { at: from + 22, who: "Pak Dedi", text: "Siap, otw transfer", me: false },
    {
      at: from + 34,
      who: "Pak Asep",
      text: "Nanti ya, abis gajian",
      me: false,
    },
    {
      at: lastAt,
      who: "Admin Futsal",
      text: "Update: yang udah transfer baru 3 orang dari 14",
      me: false,
    },
  ];
  return (
    <div
      style={{
        position: "absolute",
        top: 470,
        left: 110,
        width: 860,
        scale: String(pop(f, from, 14)),
        opacity: interpolate(f, [to - 8, to], [1, 0], CL),
        background: "#e9ded3",
        borderRadius: 30,
        overflow: "hidden",
        border: "5px solid #141a33",
        boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
        fontFamily: UI_FONT,
      }}
    >
      <div
        style={{
          background: "#0f6b5c",
          color: "#fff",
          padding: "18px 28px",
          fontSize: 36,
          fontWeight: 800,
        }}
      >
        FUTSAL MF BANDUNG
        <div style={{ fontSize: 24, fontWeight: 600, opacity: 0.85 }}>
          14 anggota
        </div>
      </div>
      <div
        style={{
          padding: "18px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 14,
          minHeight: 470,
        }}
      >
        {msgs
          .filter((m) => f >= m.at)
          .map((m, k) => (
            <div
              key={k}
              style={{
                background: "#fff",
                borderRadius: 18,
                padding: "12px 20px",
                maxWidth: 700,
                scale: String(pop(f, m.at, 8)),
                transformOrigin: "left top",
                boxShadow: "0 2px 0 rgba(0,0,0,0.1)",
              }}
            >
              <div style={{ fontSize: 24, fontWeight: 800, color: "#0f6b5c" }}>
                {m.who}
              </div>
              <div style={{ fontSize: 32, fontWeight: 600, color: "#1a1a1a" }}>
                {m.text}
              </div>
            </div>
          ))}
        {f >= lastAt && (
          <div
            style={{
              alignSelf: "center",
              marginTop: 6,
              fontFamily: TITLE_FONT,
              fontSize: 70,
              color: C.gold,
              WebkitTextStroke: "12px #3b2508",
              paintOrder: "stroke fill",
              scale: String(pop(f, lastAt + 6, 12)),
            }}
          >
            3 / 14 TRANSFER
          </div>
        )}
      </div>
    </div>
  );
};

/** phone notification sliding from the top */
export const PhoneNotif: React.FC<{
  from: number;
  to: number;
  who: string;
  text: string;
}> = ({ from, to, who, text }) => {
  const f = useCurrentFrame();
  if (f < from || f > to) return null;
  const y = interpolate(
    f,
    [from, from + 10, to - 8, to],
    [-260, 0, 0, -260],
    CL,
  );
  return (
    <div
      style={{
        position: "absolute",
        top: 60,
        left: 70,
        right: 70,
        translate: `0px ${y}px`,
      }}
    >
      <div
        style={{
          background: "rgba(250,250,252,0.97)",
          borderRadius: 34,
          padding: "22px 30px",
          display: "flex",
          gap: 22,
          alignItems: "center",
          boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
          fontFamily: UI_FONT,
          rotate: `${Math.sin(f * 1.8) * (f < from + 24 ? 1.2 : 0)}deg`,
        }}
      >
        <div
          style={{
            width: 84,
            height: 84,
            borderRadius: 20,
            background: "#25b35a",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: 50,
            fontWeight: 800,
          }}
        >
          ✆
        </div>
        <div>
          <div style={{ fontSize: 32, fontWeight: 800, color: "#141a33" }}>
            {who}
          </div>
          <div style={{ fontSize: 34, fontWeight: 600, color: "#333" }}>
            {text}
          </div>
        </div>
      </div>
    </div>
  );
};

/** list of reasons that stop the game now, ticking in */
export const ReasonList: React.FC<{
  items: { at: number; text: string }[];
  to: number;
}> = ({ items, to }) => {
  const f = useCurrentFrame();
  const shown = items.filter((i) => f >= i.at);
  if (shown.length === 0 || f > to) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: 1040,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        opacity: interpolate(f, [to - 8, to], [1, 0], CL),
      }}
    >
      <div
        style={{
          fontFamily: TITLE_FONT,
          fontSize: 64,
          color: C.gold,
          WebkitTextStroke: "12px #3b2508",
          paintOrder: "stroke fill",
          scale: String(0.8 + 0.2 * pop(f, shown[shown.length - 1].at, 8)),
        }}
      >
        ALASAN BERHENTI ×{shown.length}
      </div>
      {shown.map((it, k) => (
        <div
          key={k}
          style={{
            background: "#141a33",
            color: "#fff",
            fontFamily: UI_FONT,
            fontWeight: 800,
            fontSize: 38,
            padding: "8px 28px",
            borderRadius: 999,
            border: "3px solid #fff",
            scale: String(pop(f, it.at, 10)),
            rotate: `${(k % 2 ? 1 : -1) * 2}deg`,
          }}
        >
          {it.text}
        </div>
      ))}
    </div>
  );
};

/** closing statement lines */
export const BigLines: React.FC<{
  lines: { at: number; text: string; color?: string; size?: number }[];
  top: number;
  to?: number;
}> = ({ lines, top, to = 99999 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        top,
        height: "auto",
        alignItems: "center",
        opacity: interpolate(f, [to - 10, to], [1, 0], CL),
        paddingLeft: 60,
        paddingRight: 60,
      }}
    >
      {lines
        .filter((l) => f >= l.at)
        .map((l, k) => (
          <div
            key={k}
            style={{
              fontFamily: TITLE_FONT,
              fontSize: l.size ?? 86,
              lineHeight: 1.08,
              color: l.color ?? "#fff",
              WebkitTextStroke: `${(l.size ?? 86) * 0.16}px #262a45`,
              paintOrder: "stroke fill",
              textShadow: "0 8px 0 rgba(0,0,0,0.35)",
              textAlign: "center",
              scale: String(pop(f, l.at, 14)),
              marginBottom: 10,
            }}
          >
            {l.text}
          </div>
        ))}
    </AbsoluteFill>
  );
};
