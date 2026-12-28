#!/usr/bin/env python3
"""Checks that storyboard.json covers the SRT with continuous scenes."""
import json, re, sys

def main(board_path, srt_path):
    raw = json.load(open(board_path, encoding="utf-8"))
    scenes = raw["scenes"] if isinstance(raw, dict) and "scenes" in raw else raw
    srt = open(srt_path, encoding="utf-8-sig").read()
    sec = lambda g: int(g[0]) * 3600 + int(g[1]) * 60 + int(g[2]) + int(g[3]) / 1000
    stamps = re.findall(r"(\d+):(\d+):(\d+),(\d+)", srt)
    n_cues = len(stamps) // 2
    errors, prev, used = [], 0.0, []
    if not scenes or not n_cues:
        sys.exit("ERROR: empty storyboard or SRT")
    for s in scenes:
        start = s["start"] if "start" in s else s["from"] / 30.0
        end = s["end"] if "end" in s else s["to"] / 30.0
        sid = s.get("id", s.get("key", "?"))
        if abs(start - prev) > 0.05:
            errors.append(f"{sid}: starts {start:.2f}, expected {prev:.2f} (gap/overlap)")
        length = end - start
        if length <= 0:
            errors.append(f"{sid}: end must be after start")
        elif length > 8:
            print(f"warning: {sid} is {length:.1f}s, consider splitting")
        prev = end
        used += s.get("cues", [])
    last = sec(stamps[-1])
    if prev < last - 0.05:
        errors.append(f"storyboard ends {prev:.2f}, speech ends {last:.2f}")
    if used:
        missing = sorted(set(range(1, n_cues + 1)) - set(used))
        if missing:
            errors.append(f"cues not in any scene: {missing}")
    print("\n".join("ERROR: " + e for e in errors) or f"OK: {len(scenes)} scenes, {n_cues} cues")
    sys.exit(1 if errors else 0)

if __name__ == "__main__":
    main(*sys.argv[1:3])
