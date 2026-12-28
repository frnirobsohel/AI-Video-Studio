#!/usr/bin/env python3
"""Verify local video production toolchain (node, npm, ffmpeg, ffprobe, python, faster-whisper)."""
import importlib.util, shutil, subprocess, sys

for tool, arg in [("node", "-v"), ("npm", "-v"), ("ffmpeg", "-version"), ("ffprobe", "-version")]:
    path = shutil.which(tool)
    if not path:
        print("MISSING", tool)
        continue
    out = subprocess.run([path, arg], capture_output=True, text=True).stdout
    print("OK", tool, out.splitlines()[0] if out else "")
print("OK python", sys.version.split()[0])
print("OK" if importlib.util.find_spec("faster_whisper") else "MISSING", "faster-whisper")
