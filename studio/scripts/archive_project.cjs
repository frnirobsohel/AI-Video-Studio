const fs = require("fs");
const path = require("path");

const STUDIO = path.resolve(__dirname, "..");
const REPO = path.resolve(STUDIO, "..");
const slug = process.argv[2];

if (!slug || !/^[a-z0-9_-]+$/i.test(slug)) {
  console.error("Usage: node scripts/archive_project.cjs <project-slug>");
  process.exit(1);
}

const stamp = new Date().toISOString().slice(0, 10);
const dest = path.join(REPO, "archive", "projects", `${stamp}_${slug}`);
fs.mkdirSync(dest, { recursive: true });

function copyIfExists(src, dst) {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dst, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      if (entry === ".gitkeep") continue;
      copyIfExists(path.join(src, entry), path.join(dst, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
  }
}

// 1. Archive storyboard, subtitles, scene components, active_project brief
copyIfExists(path.join(STUDIO, "storyboard", "storyboard.json"), path.join(dest, "storyboard.json"));
copyIfExists(path.join(STUDIO, "src", "micro_subtitles.json"), path.join(dest, "micro_subtitles.json"));
copyIfExists(path.join(REPO, "active_project"), path.join(dest, "active_project"));

for (const f of fs.readdirSync(path.join(STUDIO, "src", "components"))) {
  if (/(Scenes|Props|Thumbnail)\.tsx$/i.test(f) && !/^(Editorial|Visual|BootMotion|Film|Subtitle|Print|Doc|News)/.test(f)) {
    copyIfExists(path.join(STUDIO, "src", "components", f), path.join(dest, "components", f));
  }
}

// 2. Ensure any out/*.mp4 or out/*.png/*.jpg are copied neatly into output/
const outDir = path.join(STUDIO, "out");
if (fs.existsSync(outDir)) {
  for (const f of fs.readdirSync(outDir)) {
    const full = path.join(outDir, f);
    if (!fs.statSync(full).isFile()) continue;
    if (/\.mp4$/i.test(f)) copyIfExists(full, path.join(REPO, "output", "videos", `${slug}_${f}`));
    else if (/\.(png|jpg|jpeg)$/i.test(f)) copyIfExists(full, path.join(REPO, "output", "thumbnails", `${slug}_${f}`));
    else if (/\.(md|txt)$/i.test(f)) copyIfExists(full, path.join(REPO, "output", "metadata", `${slug}_${f}`));
  }
}

console.log(`Archived project "${slug}" -> ${dest}`);
console.log("Final outputs synced to output/{videos,thumbnails,metadata}/ cleanly.");
