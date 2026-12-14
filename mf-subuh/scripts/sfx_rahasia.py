"""Sound design for Jersey-Rahasia (24 s teaser).
usage: python3 scripts/sfx_rahasia.py out/sfx-rahasia.wav
"""
import sys

import numpy as np

from sfxlib import Track, boom, cloth, crowd, drone, pop, riser, shhh, shine, thump, tick, typewriter, whoosh

T = Track(24.0)
# 1. opener 0-4
T.add(drone(18.9), 0.0, 0.35)
T.add(shhh(0.5), 0.15, 0.4)
T.add(boom(2.5, 1.0), 0.4, 0.8)
T.add(boom(2.5, 0.8), 1.0, 0.5)
T.add(shine(2.5), 1.0, 0.7)
T.add(riser(2.6), 1.0, 0.5)
T.add(shhh(1.4), 2.0, 0.7)
T.add(whoosh(0.5), 3.55, 0.9)

# 2. hints 4-14: clock ticking, speeding up after the 3rd hint
tt, hi, gap = 4.1, True, 0.5
while tt < 13.8:
    T.add(tick(hi), tt, 0.35, -0.2 if hi else 0.2)
    hi = not hi
    tt += gap if tt < 10.6 else 0.25
for k, at in enumerate([4.67, 7.67, 10.67]):
    T.add(thump(0.4), at, 0.9 + 0.2 * k)
    T.add(typewriter(9 + 2 * k), at + 0.2, 0.45, 0.1)
for at in [5.6, 8.9, 12.0]:
    T.add(cloth(0.9), at, 0.6, -0.3)
T.add(riser(3.2), 10.7, 0.45)
T.add(whoosh(0.6), 13.6, 0.9)

# 3. team silhouettes 14-19
for i, at in enumerate(np.linspace(14.1, 16.1, 9)):
    T.add(thump(0.3, 70), at, 0.55 + 0.04 * i, -0.4 + 0.1 * i)
T.add(riser(2.3), 14.0, 0.5)
T.add(boom(2.2, 0.8), 16.33, 0.7)
T.add(crowd(2.4), 16.6, 0.5)
T.add(whoosh(0.4, rev=True), 18.55, 0.5)

# 4. final 19-24 (short silence before the hit)
T.add(boom(4.0, 1.4), 19.13, 1.0)
T.add(shine(3.0), 19.8, 0.9)
T.add(boom(3.0, 0.9), 19.8, 0.45)
T.add(drone(4.6), 19.4, 0.25)
T.add(pop(), 23.6, 0.6)

T.duck(18.9, 19.13)
T.write(sys.argv[1])
