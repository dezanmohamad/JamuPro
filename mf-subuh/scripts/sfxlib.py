"""Tiny synth library for teaser sound design (no samples)."""
import sys
import wave

import numpy as np

SR = 48000
rng = np.random.default_rng(7)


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


class Track:
    def __init__(self, dur):
        self.n = int(SR * dur)
        self.L = np.zeros(self.n)
        self.R = np.zeros(self.n)

    def add(self, sig, at, gain=1.0, pan=0.0):
        i = int(at * SR)
        j = min(self.n, i + len(sig))
        if j <= i:
            return
        s = sig[: j - i] * gain
        self.L[i:j] += s * np.sqrt((1 - pan) / 2) * 1.414
        self.R[i:j] += s * np.sqrt((1 + pan) / 2) * 1.414

    def duck(self, a, b, k=0.05):
        for ch in (self.L, self.R):
            ch[int(a * SR) : int(b * SR)] *= k

    def write(self, path):
        mix = np.stack([self.L, self.R], 1)
        mix = np.tanh(mix / (np.abs(mix).max() + 1e-9) * 1.4)
        mix *= 0.89 / np.abs(mix).max()
        with wave.open(path, "wb") as w:
            w.setnchannels(2)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes((mix * 32767).astype("<i2").tobytes())
        print("wrote", path)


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


