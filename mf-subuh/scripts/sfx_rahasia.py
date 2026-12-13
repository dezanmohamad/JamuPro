"""Synthesised sound design for Jersey-Rahasia (24 s teaser).

Every sound is generated here (no samples), then mixed into one stereo WAV.
usage: python3 scripts/sfx_rahasia.py out/sfx-rahasia.wav
"""
import sys
import wave

import numpy as np

SR = 48000
DUR = 24.0
N = int(SR * DUR)
rng = np.random.default_rng(7)
L = np.zeros(N)
R = np.zeros(N)


def t_(d):
    return np.arange(int(SR * d)) / SR


def band(x, lo=0.0, hi=None):
    """FFT brick-ish band filter with soft edges."""
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    m = np.ones_like(f)
    if lo:
        m *= 1 / (1 + (lo / np.maximum(f, 1)) ** 4)
    if hi:
        m *= 1 / (1 + (f / hi) ** 4)
    return np.fft.irfft(X * m, len(x))


def noise(d):
    return rng.standard_normal(int(SR * d))


def add(sig, at, gain=1.0, pan=0.0):
    i = int(at * SR)
    j = min(N, i + len(sig))
    if j <= i:
        return
    s = sig[: j - i] * gain
    L[i:j] += s * np.sqrt((1 - pan) / 2) * 1.414
    R[i:j] += s * np.sqrt((1 + pan) / 2) * 1.414


def echo(sig, delay=0.18, fb=0.45, n=6):
    out = np.zeros(len(sig) + int(SR * delay * n))
    for k in range(n):
        o = int(SR * delay * k)
        out[o : o + len(sig)] += sig * fb**k
    return out


def env(d, a=0.005, decay=0.3):
    t = t_(d)
    return np.minimum(t / a, 1) * np.exp(-t / decay)


# ---------------------------------------------------------------- instruments
def boom(d=2.5, big=1.0):
    t = t_(d)
    f = 35 + 110 * np.exp(-t * 9)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(d, 0.002, 0.55 * big)
    hit = band(noise(d), 0, 900) * env(d, 0.001, 0.06) * 0.6
    return echo(np.tanh((body + hit) * 1.6), 0.21, 0.35, 5)


def shine(d=2.5):
    t = t_(d)
    parts = [1870, 2630, 3410, 4720, 6150]
    s = sum(np.sin(2 * np.pi * p * t + i) / (i + 1) for i, p in enumerate(parts))
    return echo(s * env(d, 0.002, 0.5) * 0.35, 0.16, 0.4, 6)


def riser(d):
    t = t_(d)
    k = t / d
    f = 180 + 900 * k**2
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.5 * np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR)
    nz = band(noise(d), 1500, 9000)
    return (tone * 0.25 + nz * 0.25) * k**2.2


def whoosh(d=0.6, rev=False):
    t = t_(d)
    shape = np.sin(np.pi * t / d) ** 2
    lo = band(noise(d), 300, 1500)
    hi = band(noise(d), 1500, 6000)
    k = t / d if not rev else 1 - t / d
    return (lo * (1 - k) + hi * k) * shape * 0.6


def tick(hi=True):
    d = 0.05
    t = t_(d)
    f = 2400 if hi else 1700
    return (np.sin(2 * np.pi * f * t) + band(noise(d), 2000) * 0.5) * env(d, 0.0005, 0.008)


def thump(d=0.35, f0=95):
    t = t_(d)
    f = f0 * (1 + 1.5 * np.exp(-t * 40))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(d, 0.001, 0.09)


def typewriter(n=8, gap=0.055):
    out = np.zeros(int(SR * (n * gap + 0.1)))
    for i in range(n):
        c = band(noise(0.03), 1200, 7000) * env(0.03, 0.0003, 0.006)
        o = int(SR * (i * gap + rng.uniform(-0.01, 0.01)))
        o = max(o, 0)
        out[o : o + len(c)] += c * rng.uniform(0.6, 1)
    return out


def cloth(d=0.8):
    t = t_(d)
    am = 0.5 + 0.5 * np.sin(2 * np.pi * (9 + 5 * np.sin(t * 7)) * t)
    return band(noise(d), 200, 2500) * am * np.sin(np.pi * t / d) * 0.35


def shhh(d=1.2):
    t = t_(d)
    return band(noise(d), 2500, 9000) * np.sin(np.pi * t / d) ** 1.5 * 0.4


def crowd(d):
    t = t_(d)
    base = band(noise(d), 300, 2500)
    am = 0.6 + 0.4 * np.sin(2 * np.pi * 0.7 * t) * np.sin(2 * np.pi * 0.23 * t + 1)
    voices = sum(np.sin(2 * np.pi * (rng.uniform(220, 520) + 6 * np.sin(t * rng.uniform(3, 6))) * t) for _ in range(8)) / 8
    return (base * 0.5 + voices * 0.3) * am * np.minimum(t / 0.8, 1) * np.minimum((d - t) / 1.2, 1)


def pop():
    d = 0.12
    t = t_(d)
    f = 420 + 900 * t / d
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(d, 0.001, 0.04)


def drone(d):
    t = t_(d)
    lfo = 0.75 + 0.25 * np.sin(2 * np.pi * 0.15 * t)
    s = np.sin(2 * np.pi * 55 * t) + 0.6 * np.sin(2 * np.pi * 82.4 * t + 1) + 0.3 * np.sin(2 * np.pi * 110.2 * t)
    air = band(noise(d), 80, 400) * 0.25
    fade = np.minimum(t / 1.0, 1) * np.minimum((d - t) / 1.5, 1)
    return (s * 0.3 + air) * lfo * fade


# ---------------------------------------------------------------- timeline (seconds)
# 1. opener 0-4
add(drone(18.9), 0.0, 0.35)
add(shhh(0.5), 0.15, 0.4)
add(boom(2.5, 1.0), 0.4, 0.8)
add(boom(2.5, 0.8), 1.0, 0.5)
add(shine(2.5), 1.0, 0.7)
add(riser(2.6), 1.0, 0.5)
add(shhh(1.4), 2.0, 0.7)
add(whoosh(0.5), 3.55, 0.9)

# 2. hints 4-14: clock ticking, speeding up after the 3rd hint
tt, hi, gap = 4.1, True, 0.5
while tt < 13.8:
    add(tick(hi), tt, 0.35, -0.2 if hi else 0.2)
    hi = not hi
    tt += gap if tt < 10.6 else 0.25
for k, at in enumerate([4.67, 7.67, 10.67]):
    add(thump(0.4), at, 0.9 + 0.2 * k)
    add(typewriter(9 + 2 * k), at + 0.2, 0.45, 0.1)
for at in [5.6, 8.9, 12.0]:
    add(cloth(0.9), at, 0.6, -0.3)
add(riser(3.2), 10.7, 0.45)
add(whoosh(0.6), 13.6, 0.9)

# 3. team silhouettes 14-19
for i, at in enumerate(np.linspace(14.1, 16.1, 9)):
    add(thump(0.3, 70), at, 0.55 + 0.04 * i, -0.4 + 0.1 * i)
add(riser(2.3), 14.0, 0.5)
add(boom(2.2, 0.8), 16.33, 0.7)
add(crowd(2.4), 16.6, 0.5)
add(whoosh(0.4, rev=True), 18.55, 0.5)

# 4. final 19-24 (short silence before the hit)
add(boom(4.0, 1.4), 19.13, 1.0)
add(shine(3.0), 19.8, 0.9)
add(boom(3.0, 0.9), 19.8, 0.45)
add(drone(4.6), 19.4, 0.25)
add(pop(), 23.6, 0.6)

# ---------------------------------------------------------------- master
for ch in (L, R):
    ch[int(18.9 * SR) : int(19.13 * SR)] *= 0.05  # silence gap
mix = np.stack([L, R], 1)
mix = np.tanh(mix / (np.abs(mix).max() + 1e-9) * 1.4)
mix *= 0.89 / np.abs(mix).max()
pcm = (mix * 32767).astype("<i2")
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print("wrote", sys.argv[1])
