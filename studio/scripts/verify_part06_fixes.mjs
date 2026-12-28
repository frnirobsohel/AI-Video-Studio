import path from "path";
import fs from "fs";
import { execFileSync } from "child_process";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill } from "@remotion/renderer";

const ROOT = "C:/Users/SOHEL/Desktop/AI-Video-Studio/studio";
const OUT_DIR = path.join(ROOT, "previews", "part06_audit");
fs.mkdirSync(OUT_DIR, { recursive: true });
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const sb = JSON.parse(fs.readFileSync(path.join(ROOT, "storyboard", "storyboard_part06.json"), "utf8"));
const targetIds = [3, 9, 11, 15, 18, 21];

const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src", "index.ts") });
const comp = await selectComposition({ serveUrl, id: "Part06-SilentDiscipline", browserExecutable: CHROME });

let idx = 1;
for (const id of targetIds) {
  const b = sb.find((x) => x.id === id);
  const f = Math.min(b.to - 2, b.from + Math.round((b.to - b.from) * 0.68));
  const outPng = path.join(OUT_DIR, `fix_${idx}.png`);
  await renderStill({ composition: comp, serveUrl, frame: f, output: outPng, imageFormat: "png", browserExecutable: CHROME });
  idx++;
}

execFileSync("ffmpeg", [
  "-y", "-hide_banner", "-v", "error",
  "-i", path.join(OUT_DIR, "fix_%d.png"),
  "-vf", "scale=480:-1,tile=3x2:padding=8:color=0x0b1020",
  "-frames:v", "1", "-q:v", "2",
  path.join(OUT_DIR, "part06_6fixes_verify.jpg"),
]);
console.log("PART 06 6-FIX VERIFICATION SHEET READY!");
