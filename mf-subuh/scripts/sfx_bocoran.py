"""Sound design for Jersey-Bocoran (23 s teaser 3).
usage: python3 scripts/sfx_bocoran.py out/sfx-bocoran.wav
"""
import sys

import numpy as np

from sfxlib import SR, Track, band, boom, cloth, drone, env, noise, pop, riser, shine, t_, thump, tick, typewriter, whoosh


def scratch(d=0.35):
    t = t_(d)
    f = 900 * np.exp(-t * 9) + 120
    tone = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.3
    return (tone + band(noise(d), 800, 5000) * 0.4) * env(d, 0.002, 0.12)


T = Track(23.0)
# 1. guesses
T.add(drone(4.9), 0.0, 0.3)
for i in range(5):
    T.add(pop(), 0.47 + 0.4 * i, 0.55, -0.4 + 0.2 * i)
T.add(shine(2.0), 3.33, 0.6)
T.add(thump(0.4), 3.33, 0.6)
T.add(whoosh(0.5), 4.75, 0.9)

# 2. peeks, clock ticking
T.add(drone(9.2), 4.9, 0.3)
tt, hi = 5.1, True
while tt < 13.9:
    T.add(tick(hi), tt, 0.3, -0.2 if hi else 0.2)
    hi = not hi
    tt += 0.5 if tt < 12.5 else 0.25
for at_caption, at_hole, at_text in [(5.33, 6.13, 6.87), (9.33, 9.67, 10.4)]:
    T.add(thump(0.4), at_caption, 0.9)
    T.add(cloth(0.7), at_hole - 0.1, 0.9, 0.3)
    T.add(shine(1.8), at_hole + 0.1, 0.55)
    T.add(typewriter(12), at_text, 0.45, 0.1)
T.add(riser(1.5), 12.5, 0.5)

# 3. caught
T.add(whoosh(0.6), 14.15, 0.8, 0.5)
T.add(cloth(0.5), 15.0, 1.0)
T.add(scratch(), 15.35, 0.9)
T.add(boom(2.0, 0.7), 15.5, 0.8)
T.add(thump(0.4), 15.93, 0.8)

# 4. end card
T.add(boom(3.0, 1.2), 19.13, 0.9)
T.add(thump(0.4), 19.6, 0.7)
T.add(shine(2.5), 19.87, 0.8)
T.add(pop(), 20.67, 0.5)
T.add(pop(), 21.07, 0.5)
T.add(drone(3.9), 19.1, 0.22)
T.duck(14.0, 14.1)
T.write(sys.argv[1])
