#!/usr/bin/env python3
"""Audio -> voice.srt + words.json (word timestamps) using faster-whisper."""
import argparse, json, pathlib

def ts(s):
    ms = round(s * 1000)
    h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"

def cues(words, max_words=7, max_sec=3.0, gap=0.5):
    cur = []
    for w in words:
        if cur and (len(cur) >= max_words or w["end"] - cur[0]["start"] > max_sec or w["start"] - cur[-1]["end"] > gap):
            yield cur; cur = []
        cur.append(w)
        if w["word"].endswith((".", "?", "!", "।")):
            yield cur; cur = []
    if cur:
        yield cur

def main():
    p = argparse.ArgumentParser()
    p.add_argument("audio"); p.add_argument("--lang"); p.add_argument("--model", default="large-v3"); p.add_argument("--out", default="public")
    a = p.parse_args()
    from faster_whisper import WhisperModel
    model = WhisperModel(a.model, device="auto", compute_type="int8")
    segments, info = model.transcribe(a.audio, language=a.lang, word_timestamps=True, vad_filter=True)
    words = [{"word": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3)} for s in segments for w in s.words]
    if not words:
        raise SystemExit("No speech detected.")
    out = pathlib.Path(a.out); out.mkdir(parents=True, exist_ok=True)
    srt = "".join(f"{i}\n{ts(c[0]['start'])} --> {ts(c[-1]['end'])}\n{' '.join(w['word'] for w in c)}\n\n" for i, c in enumerate(cues(words), 1))
    (out / "voice.srt").write_text(srt, encoding="utf-8")
    (out / "words.json").write_text(json.dumps(words, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"language={info.language} words={len(words)} -> {out}/voice.srt")

if __name__ == "__main__":
    main()
