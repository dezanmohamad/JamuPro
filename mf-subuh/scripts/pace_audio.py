"""Builds public/narasi-dulu-pelan.mp3: the narration with longer pauses.
Pads (seconds) are inserted in the middle of each detected pause; must match src/dulu/pace.ts."""
import json, subprocess, sys
root = sys.argv[1]
cfg = json.load(open(f"{root}/src/dulu/pace.json"))
src = f"{root}/public/narasi-dulu.mp3"
cuts = [(s + e) / 2 for s, e in cfg["silences"]]
pads = cfg["pads"]
parts, inputs, n = [], ["-i", src], 0
prev = 0.0
for k, (c, p) in enumerate(zip(cuts, pads)):
    parts.append(f"[0:a]atrim={prev}:{c},asetpts=PTS-STARTPTS[a{k}];")
    parts.append(f"anullsrc=r=44100:cl=mono,atrim=0:{p}[s{k}];")
    prev = c
parts.append(f"[0:a]atrim={prev},asetpts=PTS-STARTPTS[end];")
order = "".join(f"[a{k}][s{k}]" for k in range(len(cuts))) + "[end]"
parts.append(f"{order}concat=n={2*len(cuts)+1}:v=0:a=1[out]")
cmd = ["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", "".join(parts), "-map", "[out]", "-ar", "44100", "-ac", "1", "-b:a", "160k", f"{root}/public/narasi-dulu-pelan.mp3"]
subprocess.run(cmd, check=True)
