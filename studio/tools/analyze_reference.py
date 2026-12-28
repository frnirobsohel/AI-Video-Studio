#!/usr/bin/env python3
"""Reference video -> report.json + 2fps contact sheets (needs ffmpeg/ffprobe)."""
import argparse, json, pathlib, re, subprocess

def run(*cmd):
    return subprocess.run(cmd, capture_output=True, text=True, check=True)

def main():
    p = argparse.ArgumentParser()
    p.add_argument("video"); p.add_argument("--out", default="reference"); p.add_argument("--threshold", type=float, default=0.25)
    a = p.parse_args()
    out = pathlib.Path(a.out); out.mkdir(parents=True, exist_ok=True)
    info = json.loads(run("ffprobe", "-v", "error", "-print_format", "json", "-show_format", "-show_streams", a.video).stdout)
    v = next(s for s in info["streams"] if s["codec_type"] == "video")
    dur = float(info["format"]["duration"])
    log = run("ffmpeg", "-hide_banner", "-i", a.video, "-an", "-vf", f"select='gt(scene,{a.threshold})',showinfo", "-f", "null", "-").stderr
    cuts = [round(float(x), 2) for x in re.findall(r"pts_time:([\d.]+)", log)]
    # 2 frames per second, 12 frames per sheet (left to right, top to bottom)
    run("ffmpeg", "-y", "-v", "error", "-i", a.video, "-vf", "fps=2,scale=270:-2,tile=4x3:padding=6", str(out / "sheet_%02d.jpg"))
    report = {
        "width": v["width"],
        "height": v["height"],
        "fps": v["r_frame_rate"],
        "duration": round(dur, 2),
        "cuts": cuts,
        "avg_shot_seconds": round(dur / (len(cuts) + 1), 2),
        "has_audio": any(s["codec_type"] == "audio" for s in info["streams"]),
        "sheets": sorted(x.name for x in out.glob("sheet_*.jpg")),
        "seconds_per_sheet": 6,
    }
    (out / "report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report, indent=2))

if __name__ == "__main__":
    main()
