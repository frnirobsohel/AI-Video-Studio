<p align="center">
  <picture>
    <source me
dia="(prefers-color-scheme: dark)" srcset="br
and/logo/ffmpeg-skill-horizontal-on-dark.svg"
>
    <img src="brand/logo/ffmpeg-skill-horiz
ontal.svg" height="72" alt="ffmpeg-skill">
  
</picture>
</p>

<p align="center"><b>Give yo
ur coding agent a video editor.</b><br>
Claud
e Code, Cursor, Codex or any MCP client edits
 your footage with local FFmpeg, then checks 
its own output.<br>
No cloud · No API keys �
� Python standard library<br>
<a href="SECURI
TY.md#what-you-install-and-what-it-touches">W
hat you install and what it touches</a></p>


<p align="center">
  <a href="https://kajisho
5.github.io/ffmpeg-skill/"><b>Website</b></a>
 ·
  <a href="#quick-start"><b>Quick start</
b></a> ·
  <a href="docs/use-cases/README.md
"><b>Use cases</b></a> ·
  <a href="docs/dem
os.md">Demos</a> ·
  <a href="#tools">Tools<
/a> ·
  <a href="#mcp">MCP</a> ·
  <a href=
"https://www.npmjs.com/package/ffmpeg-skill">
npm</a>
</p>

<p align="center">
  <a href="h
ttps://github.com/kajisho5/ffmpeg-skill/actio
ns/workflows/ci.yml"><img src="https://github
.com/kajisho5/ffmpeg-skill/actions/workflows/
ci.yml/badge.svg" alt="tests"></a>
  <a href=
"https://scorecard.dev/viewer/?uri=github.com
/kajisho5/ffmpeg-skill"><img src="https://api
.scorecard.dev/projects/github.com/kajisho5/f
fmpeg-skill/badge" alt="OpenSSF Scorecard"></
a>
  <a href="https://www.npmjs.com/package/f
fmpeg-skill"><img src="https://img.shields.io
/npm/v/ffmpeg-skill" alt="npm"></a>
  <a href
="https://www.npmjs.com/package/ffmpeg-skill"
><img src="https://img.shields.io/npm/dm/ffmp
eg-skill" alt="npm downloads per month"></a>

  <a href="#ffmpeg-compatibility"><img src="h
ttps://img.shields.io/badge/ffmpeg-6.1%20%7C%
207.1%20%7C%208%20%7C%209%20tested-orange" al
t="FFmpeg 6.1, 7.1, 8 and 9 tested in CI"></a
>
  <a href="LICENSE"><img src="https://img.s
hields.io/badge/license-MIT-green" alt="MIT">
</a>
  <a href="https://github.com/sponsors/k
ajisho5"><img src="https://img.shields.io/bad
ge/sponsor-%E2%9D%A4-ea4aaa?logo=githubsponso
rs" alt="Sponsor"></a>
</p>

<p align="center
">
  <a href="https://kajisho5.github.io/ffmp
eg-skill/"><img src="brand/og.png" width="720
" alt="ffmpeg-skill v4: Edit. Measure. Ship. 
41 local FFmpeg tools, 12 stable; your agent 
does the work. A card shows final.mp4 measure
d: 59.98 s, 1080x1920, 30 fps, -14.0 LUFS, ve
rified."></a>
</p>

<p align="center">
  <a h
ref="#quick-start"><img src="brand/button-ins
tall.svg" height="56" alt="Install: npx ffmpe
g-skill setup"></a>
  &nbsp;
  <a href="https
://kajisho5.github.io/ffmpeg-skill/#showcase"
><img src="brand/button-demos.svg" height="56
" alt="Watch the demos"></a>
</p>

<p align="
center">
  <a href="https://trendshift.io/rep
ositories/211415"><img src="https://trendshif
t.io/api/badge/repositories/211415" alt="kaji
sho5/ffmpeg-skill on Trendshift: GitHub Trend
ing, repository of the day" width="250" heigh
t="55"></a>
  &nbsp;
  <a href="https://www.s
tar-history.com/kajisho5/ffmpeg-skill"><img s
rc="https://api.star-history.com/badge?repo=k
ajisho5/ffmpeg-skill&type=rank" alt="Star His
tory: global rank among GitHub repositories" 
height="55"></a>
</p>

<p align="center"><b>E
nglish</b> · <a href="README.ja.md">日本�
�</a> · <a href="https://kajisho5.github.io/
ffmpeg-skill/?lang=ja">日本語（サイト�
��</a></p>

<p align="center"><b>Use cases, e
nd to end:</b> <a href="docs/use-cases/vertic
al-short.md">a vertical short with captions</
a> · <a href="docs/use-cases/audiogram.md">a
 podcast as an audiogram</a> · <a href="docs
/use-cases/phone-clip.md">cleaning a phone cl
ip</a> · <a href="docs/use-cases/cut-down.md
">a cut-down of a long recording</a> · <a hr
ef="docs/use-cases/platforms.md">one master, 
several platforms</a> · <a href="docs/use-ca
ses/two-cameras.md">a talk from two cameras</
a></p>

```bash
npx ffmpeg-skill
```

<table>

  <tr>
    <td width="50%"><img src="docs/de
mos/captions_pop_karaoke.gif" alt="animated c
aptions with a karaoke highlight"><br><sub><c
ode>caption.py --animate pop --karaoke</code>
</sub></td>
    <td width="50%"><img src="doc
s/demos/reframe_crop.gif" alt="16:9 reframed 
to 9:16"><br><sub><code>fit.py --aspect 9:16 
--fit crop</code></sub></td>
  </tr>
  <tr>
 
   <td width="50%"><img src="docs/demos/silen
ce_removal.gif" alt="silence removed, timelin
e shorter"><br><sub><code>silence.py --thresh
old -35</code></sub></td>
    <td width="50%"
><img src="docs/demos/loudness.gif" alt="wave
form before and after loudness normalisation"
><br><sub><code>loudness.py -I -14 --tp -1</c
ode></sub></td>
  </tr>
</table>

<p align="c
enter">
  <a href="https://kajisho5.github.io
/ffmpeg-skill/#showcase"><img src="site/media
/showcase_talk_en.jpg" width="720" alt="a con
ference talk laid out with its slides on the 
left and the speaker on the right"></a><br>
 
 <sub>Twelve clips edited by asking: colour, 
slow motion and reframing, a talk laid out wi
th its slides and cut into a captioned short,
 a pause removed, a green-screen composite, a
 levelled horizon, and three phone clips (sta
bilised, a night shot lifted and denoised, 60
 fps slowed down). <a href="https://kajisho5.
github.io/ffmpeg-skill/#showcase">Watch them<
/a> (English and Japanese) · <a href="docs/s
howcase.md">the request and the exact command
s</a>. Nine clips are AI-generated with Googl
e Veo; three are shot on a phone.</sub>
</p>


### Review page

After an edit, ask your age
nt for the review page ("show me the review p
age"), or run `npx ffmpeg-skill review projec
t.json --result run.json` yourself (`python3 
scripts/_review.py` from a checkout). It writ
es one local HTML file. It shows the sources,
 every step with its checks, the result in a 
phone frame with the platform's safe area, an
d a timeline. Press the number of a clip or a
 caption, write what should change, and copy 
the instruction it builds back to your agent.
 Nothing is uploaded; the page speaks English
, Japanese, Korean and Chinese.

<p align="ce
nter">
  <a href="https://kajisho5.github.io/
ffmpeg-skill/#review"><img src="site/media/re
view_en.png" width="820" alt="the review page
: sources and work steps on the left, the sou
rce frames and the vertical result with a tim
eline in the middle, the selected caption and
 the instruction for the agent on the right">
</a><br>
  <sub>The talk above as a vertical 
short, on the review page (AI-generated foota
ge).</sub>
</p>

Left half is the input, righ
t half is what the command produced. **[Every
 before/after demo, with the exact command un
der each one →](docs/demos.md)** — all of
 it built by `python3 demos/build.py`, so you
 can rebuild every frame of it yourself. The 
pictures come from [demos/footage/](demos/foo
tage/README.md): clips AI-generated with Goog
le Veo (the people and places do not exist) a
nd a few shot on a phone. The sound is synthe
tic, and a few demos (HDR10, a panorama) use 
a synthetic picture.

`ffmpeg-skill` is an [A
gent Skill](https://docs.anthropic.com/en/doc
s/agents-and-tools/agent-skills) for Claude C
ode, Cursor, Codex and any agent that reads `
SKILL.md`. It teaches the agent a fixed workf
low (probe → edit losslessly where possible
 → check → verify) and ships **41 tools**
 that do the actual work with `ffmpeg` / `ffp
robe`: cut, join, silence removal, fit to dur
ation and aspect, captions and karaoke, overl
ays and motion graphics, HDR → SDR and LUTs
, audio clean-up and typed dynamics, sync wit
h drift correction, multicam, loudness, deliv
ery checks, whole-edit project rendering, bat
ch folders. Every tool is also callable as an
 MCP tool (`tools/list` advertises a core 12 
by default to keep client context small, with
 `FFMPEG_SKILL_MCP_FULL=1` listing all 41; ev
ery tool is reachable by name through `tools/
call` either way), and the whole set is descr
ibed by a machine-readable contract.

If `ffm
peg` and `python3` are on your PATH, it works
: offline, on footage you would rather not up
load.

- **Protect your source files.** A des
tination that matches a declared input is ref
used. Direct edits require `--overwrite` to r
eplace an existing output. A `batch --watch` 
job can replace an unchanged file it delivere
d on an earlier pass. The `-y` in the dry-run
 command takes effect only after the tool che
cks the destination.
- **Call typed tools.** 
The agent supplies named options such as `--a
spect 9:16` and `--fit pad`. The tool builds 
the FFmpeg command and filter graph.
- **Veri
fy the edit.** The tools probe the source and
 the written file, so the agent can check the
 actual duration, frame size and audio before
 reporting success.

> **SPEC** (Self-Produci
ng Execution Contract): each tool's `input_sc
hema` — the part of its
> contract and MCP 
tool definition that has to track the CLI fla
g-for-flag — is never
> hand-authored besid
e the code. It is derived, at run time, from 
the same `argparse` parser that
> already def
ines the CLI, and CI fails the build if any o
f it drifts.
> → [full explanation](#what-i
s-spec)

---

## Standalone, and in an ecosys
tem

**Standalone**, this is a local FFmpeg e
ngine: probe → edit → verify, `npx ffmpeg
-skill` and nothing else. No API key, no acco
unt, no other repo required. Everything above
 and below this section describes that standa
lone tool, and none of it changes if you neve
r read the rest of this one.

**In [kajisho5]
(https://github.com/kajisho5)'s wider video-p
roduction ecosystem**, this repo is the *hand
s*: it cuts, measures and exports files, and 
reports back in structured JSON. It does not 
decide what to cut, whether a deliverable is 
approvable, what makes a highlight interestin
g, or what a caption should say (the user's c
ue text is burned as written, never rewritten
 to fit) — those are a *brain*'s job, sitti
ng in front of this engine, not inside it.

|
 You want to... | Use |
|---|---|
| Cut / joi
n / measure / export a file right now | **thi
s repo** (`ffmpeg-skill`), standalone |
| Dec
ide cut points, approve a deliverable, plan a
 whole edit | [`video-production-agent`](http
s://github.com/kajisho5/video-production-agen
t) / [`AI-video-production-OS`](https://githu
b.com/kajisho5/AI-video-production-OS) |
| Bu
ild a typed editing graph across a workspace,
 without writing raw `ffmpeg` | [`video-editi
ng-skill`](https://github.com/kajisho5/video-
editing-skill) / [`audio-production-skill`](h
ttps://github.com/kajisho5/audio-production-s
kill) |
| Put Remotion motion graphics (anima
ted captions, silence jump cuts, audio-peak m
otion) on a real recording | [`remotion-ffmpe
g-skill`](https://github.com/kajisho5/remotio
n-ffmpeg-skill): its compositions take their 
length, fps, frame, silences, scene cuts, aud
io peaks and beats from this repo's `probe.py
`, `silence.py` and `scenes.py`. It verifies 
its render with `check.py` and `look.py`, com
posites a graphics layer with `overlay.py` (`
--place` for its `--sparse` mode), and delive
rs through `render.py --template` |

Other re
pos in the ecosystem — [`media-analysis-ski
ll`](https://github.com/kajisho5/media-analys
is-skill), [`transcription-skill`](https://gi
thub.com/kajisho5/transcription-skill), [`sub
title-skill`](https://github.com/kajisho5/sub
title-skill), [`thumbnail-skill`](https://git
hub.com/kajisho5/thumbnail-skill), [`color-gr
ading-skill`](https://github.com/kajisho5/col
or-grading-skill), [`motion-graphics-skill`](
https://github.com/kajisho5/motion-graphics-s
kill), [`qc-skill`](https://github.com/kajish
o5/qc-skill) — read this repo's `contract -
-json`, its tools' `--json` output and `docto
r`, the same way any agent framework would; t
his repo does not call into any of them. The 
dependency runs one way.

---

**Contents**
[
Standalone, and in an ecosystem](#standalone-
and-in-an-ecosystem) · [Why](#why) · [Quick
 start](#quick-start) · [How it works](#how-
it-works) · [Design principles](#design-prin
ciples) · [Tools](#tools) · [Audio](#audio-
is-a-first-class-input) · [Built for agents]
(#built-for-agents) · [FAQ](#faq) · [FFmpeg
 compatibility](#ffmpeg-compatibility) · [Te
sted on real footage](#tested-on-real-footage
) · [Install](#install) · [Requirements](#r
equirements) · [Development](#development) �
� [Docs](#docs)

---

## Why

An agent that "
knows FFmpeg" still guesses: it assumes a fra
me rate, picks a codec the container cannot h
old, re-encodes a file that only needed a str
eam copy, and reports "done" without opening 
the result. This skill takes the guessing out
:

- **Real files first.** Every job starts w
ith `probe.py`; the agent decides from the me
asured duration, fps, resolution, colour and 
audio layout, not from the file name.
- **Str
uctured tools, not shell strings.** Each oper
ation is a script with typed arguments. Nothi
ng runs through a shell; no filter graph is a
ccepted from the caller.
- **A contract the a
gent can read.** `contract --json` states, fo
r every tool, what it takes, what it writes, 
which FFmpeg components it needs and how the 
result is verified. The MCP surface is derive
d from it.
- **Verification after execution.*
* The result is probed, checked against the d
estination's spec and, when the picture chang
ed, looked at as a contact sheet.
- **Local f
irst.** No cloud, no API keys, no Python depe
ndencies. Optional local transcription is use
d when a speech engine (Parakeet or a whisper
) is installed, never required — by `captio
n.py --transcribe` and, since 1.17, by `silen
ce.py --transcribe` (with `--filler`, or sinc
e 3.6 with `--sentence-min-silence` / `--sent
ence-margin-tail`); both take a transcript yo
u already have instead, and both refuse with 
the install lines rather than guessing. Both 
take `--engine` and `--model`; `FFMPEG_SKILL_
ASR_ENGINE` and `FFMPEG_SKILL_ASR_MODEL` set 
this machine's defaults (e.g. `large-v3-turbo
` where that whisper.cpp model is installed; 
without either, auto and `base`). The engine 
runs on your machine and the audio is never u
ploaded; parakeet-mlx, faster-whisper and ope
nai-whisper download their model weights the 
first time they run (parakeet-mlx's default f
rom Hugging Face).

## Paper

The design disc
ipline behind this skill — per-operation ve
rification for AI agents — is written up as
 a position paper. The paper scores ffmpeg-sk
ill itself as only partially conformant with 
the discipline it defines.

Kajiyama, S. (202
6). *What Is Verification-Driven Coding? — 
A Discipline for Not Trusting Generation.* Ze
nodo. https://doi.org/10.5281/zenodo.23720216


## Quick start

One command does steps 0 to
 2 below: `npx ffmpeg-skill setup` installs t
he skill for every agent it finds on the mach
ine (`~/.claude`, `~/.cursor`, `~/.codex` or 
`~/.agents`; Claude Code when it finds none),
 installs FFmpeg when `ffmpeg` does not run (
`brew install ffmpeg-full`, `winget install -
-id Gyan.FFmpeg -e` or `sudo apt-get install 
-y ffmpeg`, printed before it runs; `--no-ffm
peg` never runs a package manager), and ends 
with `doctor`, whose exit status it returns. 
On a system with none of those three package 
managers it installs the skill, says FFmpeg i
s still missing, and exits non-zero. It needs
 Node 16+ and Python 3.10+, and installs neit
her.

```bash
npx ffmpeg-skill setup
```

The
 same steps one at a time:

```bash
# 0. FFmp
eg itself, once (Ubuntu/Debian shown; macOS a
nd Windows are in the Install table below)
su
do apt install ffmpeg

# 1. install the skill
 for Claude Code (Cursor: --cursor, Codex: --
codex, all three: --all)
npx ffmpeg-skill

# 
2. check the machine: ffmpeg, ffprobe and eve
ry FFmpeg component the tools need
npx ffmpeg
-skill doctor

# 3. (for agent frameworks) re
ad the machine-readable contract
npx ffmpeg-s
kill contract --json | head -40
```

Captions
 from speech (`caption.py --transcribe`) need
 one local speech engine, installed separatel
y. `pip install faster-whisper` is the simple
st; the first run downloads its model, and th
e audio never leaves the machine. Without an 
engine, everything else works, `doctor` lists
 the engine as missing optional, and `--trans
cribe` refuses with the install line for each
 engine it supports.

Already installed? re-r
un `npx ffmpeg-skill` to refresh `~/.claude/s
kills/ffmpeg-skill`. Copies are not updated a
utomatically.

`doctor`'s overall `ok` and a 
single tool's `usable` are different signals:
 `ok` is false when anything *some* tool requ
ires is missing, so one missing filter (a pla
in Homebrew `ffmpeg` without `subtitles`, or 
a build without libvidstab) turns it false ev
en though most tools still run. Check `doctor
 --json`'s `tools` field for the per-tool ans
wer, not just `ok`.

Then talk to your agent:


> "Take `interview.mp4`, keep 0:45–1:20 a
nd 5:00–5:25, and make it a 60-second Reel.
"

The agent runs `probe.py`, `cut.py --segme
nts 0:45-1:20,5:00-5:25 --accurate`, `fit.py 
--aspect 9:16 --fit crop`, `export.py --prese
t reels`, `check.py --platform reels` and `lo
ok.py`, then reports "final.mp4: 60.00 s, 108
0×1920, 30 fps, AAC stereo" with the contact
 sheet it inspected.

### Deliver to a platfo
rm

One command per destination, with the app
's own UI taken into account:

```bash
python
3 $S/render.py talk.mp4 --template tiktok --c
ues cues.txt
```

That fills the shipped `tem
plates/tiktok.json`: 9:16 crop, captions popp
ed word by word *above*
TikTok's description 
bar and clear of its like column, −14 LUFS,
 the `tiktok` export preset, and
a `check.py 
--platform tiktok` on the file it wrote. The 
caption size comes from the delivery
table, s
o since 1.17.1 the filled project also states
 `"fit_size": "on"`: a size nobody asked for

shrinks to fit the cue instead of splitting t
he sentence across two cues. A template that 
states
its own `fit_size`, and a `--brand` th
at states a caption size, still win, and a pr
oject with
`"fit_size": "off"` renders the ca
ptions 1.17.0 rendered. Templates ship for `t
iktok`, `reels`,
`shorts`, `youtube-shorts`, 
`youtube`, `x`, `linkedin`, `facebook`, `podc
ast` and `audiogram`;
`--template all` (or a 
comma-separated list) renders the seven video
 destinations (`tiktok`, `reels`, `shorts`, `
youtube`, `x`, `linkedin`, `facebook`) from t
he same edit and
writes a `<name>_pack.md` ta
ble of what each one produced. Files land nex
t to the input unless
`-o` says otherwise, an
d `--dry-run` shows every planned command rat
her than a result.
`render.py --list-template
s` prints them with their frames, limits and 
safe zones. Alias
spellings work everywhere a
 platform is named (`youtube-shorts` = `short
s`, `ig` = `reels`,
`twitter` = `x`, `fb` = `
facebook`).

The tools also work on their own
, from any shell:

```bash
S=~/.claude/skills
/ffmpeg-skill/scripts
python3 $S/probe.py inp
ut.mp4 --compact
python3 $S/fit.py input.mp4 
--duration 60 --method trim --aspect 9:16 --d
ry-run    # plan a trim and reframe
python3 $
S/export.py input.mp4 --preset reels --json  
               # structured result with a pro
be of the output
```

On Windows in Git Bash,
 `python3` is only on PATH if Python was inst
alled from the Microsoft Store; a python.org 
install exposes `python` (or the `py` launche
r) instead — replace `python3` with `python
` above if you see a "command not found". `bi
n/install.js` and `doctor`/`contract` already
 handle this for you; only the raw script exa
mples above need it spelled out manually.

Mo
re requests and the commands behind them: [ex
amples/README.md](examples/README.md). To see
 everything run end-to-end on generated foota
ge: `npm run demo` (the gallery in [docs/demo
s.md](docs/demos.md)).

## How it works

```m
ermaid
flowchart TD
    U[User request] --> A
[AI agent<br/>Claude Code · Cursor · Codex]

    A -->|reads| S[SKILL.md<br/>workflow, re
quest → tool map, report format]
    A -->|
runs| T[Structured tool<br/>scripts/&lt;name&
gt;.py, typed argparse flags]
    T --> C[Con
tract<br/>input schema · role · capabilitie
s · verification policy]
    C --> D[Capabil
ity detection<br/>doctor: available / missing
 / unknown]
    D --> F[FFmpeg execution<br/>
no shell, stream copy when possible]
    F --
> V[Verification<br/>probe · check · look.p
y contact sheet]
    V --> R[Structured resul
t<br/>--json: status, output, commands, probe
]
    R --> A
```

Over MCP the same tools ar
e reached through a transport that holds no t
ool table of its own:

```mermaid
flowchart L
R
    M[MCP client<br/>Claude Desktop · Curs
or · any client] --> P[mcp/server.py<br/>std
io JSON-RPC]
    P -->|tools/list| C[Contract
-derived ToolSpecs<br/>names · order · inpu
tSchema]
    P -->|tools/call| T[scripts/&lt;
name&gt;.py]
    C -.derived from.-> K[script
s/_contract.py]
    T -.described by.-> K
```


Names, order and `inputSchema` in `tools/li
st` are translated from each tool's argparse 
parser at start-up, so a new flag or a new sc
ript appears in MCP with no edit to `mcp/`. A
 test copies the skill, adds, removes and edi
ts a script, and reads `tools/list` again to 
prove it.

## Design principles

These are th
e rules the skill file gives the agent and th
e code enforces.

1. **Probe first.** No tool
 decides from the file name. `probe.py` measu
res duration, fps (with variable-frame-rate d
etection), resolution, rotation, bit depth, H
DR format including Dolby Vision, colour tags
 and every audio stream before anything is cu
t.
2. **Lossless when possible.** `cut.py` an
d `loudness.py` stream-copy what they do not 
need to touch (`join.py` re-encodes so it can
 crossfade and conform mismatched clips; `--c
opy --transition none` joins clips that alrea
dy match by stream copy). Re-encoding happens
 only when it must: frame-accurate cuts, filt
ers, format changes, or a keyframe farther th
an the tolerance.
3. **Plan before render.** 
Every tool takes `--dry-run` (print the ffmpe
g command lines, write nothing; `verify` igno
res it), `--plan FILE` (the dry run saved as 
a plan with fingerprinted inputs that `render
.py FILE` executes later, refusing if an inpu
t changed; `render` and `verify` refuse it), 
`--json` (structured result with a probe of t
he output), `--fast` (preview quality), `--pr
ogress` (percent and ETA), `--timeout` (a hun
g ffmpeg is killed and reported, never waited
 on forever; Ctrl-C or SIGTERM likewise stops
 the running ffmpeg, removes its partial outp
ut and reports `kind: interrupted`) and `--ov
erwrite` (explicit consent before an existing
 output is replaced). A test runs every tool 
whose contract says its dry run runs no ffmpe
g (`ffmpeg_execution: none`, plus `cut` and `
metadata` without their measuring flags) unde
r `--dry-run` behind a fake ffmpeg and assert
s that no ffmpeg call happened and no file ap
peared; another runs every tool the contract 
says supports `--dry-run` (all but `verify`) 
behind an ffmpeg that logs each decode, and a
sserts that no file appeared and that every t
ool that decoded is one the contract lists as
 `analysis_only`.
4. **Machine-readable contr
act.** `contract --json` describes all 41 too
ls (and `crop`, an alias of `fit --rect` sinc
e 4.19, marked `alias_of`): input schema gene
rated from the parser, output schema, role, r
equired and conditional FFmpeg capabilities, 
dry-run support, the verification tools to ru
n afterwards, whether a visual check is requi
red, `mutates_input: false`. `provides` lists
 them by a cross-repository Capability id (`f
fmpeg-skill.cut`, `ffmpeg-skill.loudness`, ..
.) for [`kajisho5/AI-video-production-OS`](ht
tps://github.com/kajisho5/AI-video-production
-OS)'s `CapabilityContract.provides` — see 
`docs/contract.md`.
5. **Contract-derived MCP
.** `mcp/server.py` builds its `tools/list` f
rom the contract. Tool names, order and `inpu
tSchema` cannot drift from the scripts; a tes
t keeps the two byte-identical.
6. **Capabili
ty detection.** `doctor` reads `ffmpeg -encod
ers / -decoders / -filters / -bsfs` and repor
ts which of the components the tools need are
 present on this build (libx264, libass, zsca
le, loudnorm, xfade, …), before a job fails
 inside ffmpeg.
7. **Unknown is not missing.*
* When a listing cannot be read (a layout the
 parser does not know, ffmpeg exiting non-zer
o) the affected capabilities are `unknown`: n
ever `missing`, never silently `available`. A
n installed filter is not reported absent; a 
failed detection is not a pass.
8. **Verify t
he result.** The output is probed, and when t
he picture changed (captions, overlays, crops
, colour, transitions) the agent runs `look.p
y` and inspects the PNG. The report is not fi
nished until its `Look:` line names that imag
e; audio-only jobs say `Look: not needed`. **
"Inspects" means the calling agent's own visi
on, not a feature of this skill:** `look.py` 
only renders a PNG; nothing in this repositor
y detects faces, products, subjects, or "the 
interesting part" of a frame or a scene. When
 a crop or reframe needs to keep a specific p
art of the frame (`fit.py --fit crop --crop-x
/-y`, see [Tools](#tools)), it is the multimo
dal agent looking at that PNG and choosing th
e anchor — a non-visual caller (a script, a
 CLI user without eyes on the sheet) has to s
upply that decision itself, and the default i
s a plain centre crop. Likewise `scenes.py --
highlights` ranks candidate scenes by a measu
red proxy (`--rank-by audio` or `--rank-by du
ration`), never by content; it is the agent t
hat turns a look at the sheet into a judgemen
t.
9. **One label per report.** A finished jo
b is `Done:`, a failure or a refusal is `Fail
ed:`, and a partial result is `Done:` with th
e shortfall named in `Notes:` — never a thi
rd label such as `Done (partially):`.
10. **K
eep originals.** No tool overwrites its input
. Outputs are new files named `<input>_<opera
tion>.<ext>` unless told otherwise, and a tes
t hashes every input after the run.

## Tools


41 public tools, all Python 3.10+ standard 
library, all with `--help`, `--dry-run`, `--j
son`, `--plan FILE` (a dry run written as a p
lan `render.py` executes later), non-zero exi
t and a reason on stderr on failure. `--json-
brief` (1.11.0) prints the same result docume
nt trimmed to what a caller acts on — statu
s, output, `verified`, a compact `summary` of
 the output probe, the tool's own keys and th
e command count instead of the command lines 
— for roughly a third of the bytes; `--json
` itself is unchanged. Every re-encoding tool
 except `export.py`, `render.py` and `batch.p
y` (a preset or the project decides there) ta
kes `--codec h264|hevc|av1|prores` and `--qua
lity N` (1.8) and, with `export.py`, `--hw`/`
--no-hw` (Apple VideoToolbox on Apple Silicon
, opt-in; see `doctor` below), and every time
 flag takes seconds, `mm:ss`, `hh:mm:ss.fff` 
or SMPTE `hh:mm:ss:ff` with an optional `@fps
` suffix (1.9).

**Analysis and inspection**


| Tool | What it does |
|---|---|
| `probe.p
y` | Duration, fps (+ VFR detection), resolut
ion, codecs, bit depth, HDR format incl. Dolb
y Vision (`hdr` for a real PQ/HLG/DV transfer
 only, `bt2020_or_hdr` also for BT.2020 SDR),
 colour space, rotation, every audio stream; 
`--analyze` flags Log footage |
| `scenes.py`
 | Scene changes, audio peaks, highlight prop
osals (`--rank-by audio` loudest, or `--rank-
by duration` longest — both proxies, not "b
est") and a per-scene sheet; cut list for `cu
t.py --segments`; `--beats` measures the musi
c's beat grid (tempo, beat times, confidence)
; `--shots` classifies each shot static/pan/m
otion by measured optical flow; `--audio-peak
s` lists per-second dBFS; `--speech` reports 
a speech-vs-music ratio, not a classification
; `--find "TEXT" --words words.json` says whe
n a word or phrase is said (times and the wor
d indices for `cut.py --word-segments`) |
| `
look.py` | Contact sheet, single frames, side
-by-side comparison as PNG so the agent can s
ee what it made; `--safe NAME` shades the zon
es a platform's own UI covers; `--guides titl
e,action,4:3` outlines the broadcast safe are
as (on the PNG only) |

**Editing**

| Tool |
 What it does |
|---|---|
| `cut.py` | In/out
 or multi-segment cuts, lossless `-c copy` fi
rst, re-encode fallback, `--accurate` for fra
me-exact video and sample-exact audio, `--sma
rt` for a frame-exact H.264 cut that re-encod
es only the partial GOPs at the cut points (m
atched to the source, verified against its pa
ckets and frames) and copies the rest, an SDR
 HEVC source re-encodes as HEVC (`--no-keep-h
evc` for x264), a single `.mp4`/`.mov` copy k
eeps its edit list, so the picture starts at 
`--start` unless a keyframe lands later (`sta
rt_snapped` then says so; `--no-edit-list` fo
r 2.x's shifted start), `snapped_segments` sa
ys where a copy can land, checked against the
 keyframes it was cut from (`copy_drift_large
` suggests `--accurate`), `--vfr-guard` to ch
oose the VFR check (`sampled` by default); re
ports `precision`; `--snap beats` moves the i
n/out points onto a measured beat, or refuses
 when there is no measurable pulse ; `--remov
e A-B,...` drops ranges and keeps the rest |

| `join.py` | Concatenate clips end to end (t
he default; `--transition fade` or another xf
ade transition crossfades), normalising size,
 fps, sample rate and channel layout (the wid
est clip's, or `--channels`); audio-only inpu
ts are joined as audio; `--list parts.txt` re
ads generated segments (TTS lines) and checks
 every one first — missing, empty or unread
able parts are all named in one refusal, or s
kipped and reported with `--on-missing skip` 
; `--copy --transition none` joins clips with
 matching streams by stream copy, measured af
terwards, and refuses a mismatch by name; `--
transition none --audio-lead S` / `--audio-la
g S` make a J-cut / L-cut (the next sound sta
rts S before its picture / the last sound run
s S past the picture change; sync kept) |
| `
silence.py` | Detect and remove dead air (jum
p cuts) with a margin around speech (`--margi
n`, 0.2 s each side); list or export the cut 
list, or a source-to-output time map (`--time
map`, JSON or CSV); reports the level at ever
y cut and warns where one may land in a breat
h or a word's tail; `--filler` also removes f
iller words, but only where a speech engine t
imed them; `--speech-aware` keeps a breath in
side a sentence and cuts only at sentence-bou
ndary pauses, composing with `--filler` throu
gh the same `keep_ranges()`; `--margin-lead` 
/ `--margin-tail` keep different amounts befo
re and after speech, and with word timings `-
-sentence-min-silence` / `--sentence-margin-t
ail` give the pause after a sentence end (the
 transcript's punctuation) its own floor and 
tail |
| `fit.py` | Fit to a duration (choose
 a method for large speed changes), aspect ra
tio (pad, crop or blurred fill) or exact size
; `--rect W:H:X:Y` cuts an exact pixel box, n
o scaling (`W:H` alone is centred; `crop.py -
-x --y --width --height` is an alias that run
s the same code). `picture` measures the writ
ten frame. `crop_check` flags discarded motio
n or detail and can suggest `--crop-x`/`--cro
p-y`; `--crop-path FILE` moves the crop windo
w over time along a path you give (a detectio
n-skill `reframe@1` document or a list of tim
ed x/y points). Rotate 90/180/270, flip h/v a
nd force constant fps. |
| `cropdetect.py` | 
Measure existing black letterbox/pillarbox ba
rs and report the `fit.py --rect`-ready recta
ngle that removes them — analysis only, wri
tes no file; `--motion-centre` reports the pe
r-second motion centroid instead, for a 9:16 
reframe — report only, the calling agent pi
cks the crop, no auto-reframing |
| `deinterl
ace.py` | Deinterlace interlaced source foota
ge (`yadif`), `--mode frame`/`field`, `--pari
ty` |
| `denoise.py` | Reduce video noise/gra
in (`hqdn3d`), `--strength low/medium/high` o
r individual spatial/temporal overrides |
| `
redact.py` | Blur, pixelate, or (`--mode delo
go`) interpolate away an exact pixel rectangl
e for the whole clip. The box is given: nothi
ng here finds a face, a plate or a logo, and 
`delogo` is a border blend, not inpainting |

| `sphere.py` | Extract a flat rectilinear vi
ewport from a 360/spherical video (`--yaw --p
itch --roll --h-fov --v-fov`); no subject tra
cking, only the aim you give it |
| `straight
en.py` | Rotate by an arbitrary angle for hor
izon correction (`--degrees`, `--fit crop/pad
`) — distinct from `fit.py --rotate`'s exac
t 90-degree turns |
| `insert.py` | Turn a st
ill image into a silent, fixed-duration video
 clip (title card, end slate) at an exact fra
me size / fps, with an optional Ken Burns zoo
m/pan |
| `background.py` | Generate a solid-
colour or two-colour gradient clip at an exac
t size/duration — no input file; `--transpa
rent` writes a fully transparent canvas (ProR
es 4444, QuickTime Animation, PNG or VP9 with
 alpha) to draw graphics on |
| `reverse.py` 
| Reverse playback (video and, unless `--no-a
udio`, audio) |
| `stabilize.py` | Two-pass m
otion stabilisation (`vidstabdetect`/`vidstab
transform`) |
| `sequence.py` | Numbered (`fr
ame_%04d.png`) or glob-matched still images i
nto a video |
| `waveform.py` | Render an aud
io track as a waveform or spectrum video. Use
 `--at` for a waveform PNG at a cut time, or 
`--image` for a video audiogram with `--platf
orm`, `--title` and burnt-in captions |
| `fr
eeze.py` | Hold a frame for N seconds (`--at`
, `--hold`, `--mode insert/extend`) — an en
d-card hold or a comedic beat |
| `pad.py` | 
Add black/silent padding at the start and/or 
end of the timeline (`--start`, `--end`) — 
distinct from `fit.py --fit pad`'s per-frame 
letterbox bars |
| `speedramp.py` | Step thro
ugh different constant speeds across a clip v
ia `--segment START-END:FACTOR` (repeatable),
 or one span with `--speed F --start A --end 
B` — distinct from `fit.py`'s single whole-
clip speed factor |
| `loop.py` | Repeat a cl
ip `--times` N or to a target `--duration` �
� for background loops and filling a fixed sl
ot length; `--crossfade` smooths the seam, `-
-boomerang` plays it forward then backward |

| `broll.py` | Cut away to a B-roll clip over
 the A-roll for a window (`--insert B --at T 
--duration D`, repeatable) and come back; A's
 length and audio untouched by default |
| `m
etadata.py` | Write container chapter markers
 from a `TIME TITLE` text file and title/arti
st/comment tags, every stream copied bit for 
bit; `--auto-chapters` proposes the markers f
rom measured pauses and scene cuts and names 
them `Chapter N` for you to rename |
| `grid.
py` | Composite `--cols`x`--rows` clips into 
one grid, each cell letterboxed and labelled 
with its filename by default (`--label none` 
to skip) |

**Audio**

| Tool | What it does 
|
|---|---|
| `audio.py` | Voice clean-up cha
in at three strengths (`--voice light\|medium
\|strong`), FFT denoise, typed compressor / l
imiter / gate, music bed with sidechain ducki
ng (`--duck-amount/-threshold/-attack/-releas
e`), a never-ducked effects bed (`--effects`)
, `--stereo-widen`, a pan with a stated law (
`--pan P`, `--pan-law`, `--music-pan`, `--eff
ects-pan`), fades, 5.1 → stereo, track repl
acement, extraction (`-o out.wav`), `--audio-
stream N`, a tempo change that keeps the pitc
h (`--tempo`, atempo stages in 0.5–2.0) and
 an exact length in samples (`--length-sample
s`), resampling (`--sample-rate`) and one cha
nnel by index (`--channel N`), each read back
 from the output; `--track FILE` (repeatable)
 with `--track-name` / `--track-lang` writes 
the input's sound and each file's as separate
 named, language-tagged audio tracks in a `.m
ov`, `.mkv` or `.mp4`, each as it is, read ba
ck from the output |
| `sync.py` | Offset bet
ween two recordings by audio cross-correlatio
n (1 ms, pure Python), clock-drift correction
; aligned video or audio out (audio-to-audio 
only — no lip-sync/face detection); a third
 or later camera is an additional `more_sourc
es` positional (`sync.py REF A B ...`), the `
second` positional itself keeps its name |
| 
`loudness.py` | Two-pass EBU R128 `loudnorm` 
to −14 LUFS / −1 dBTP or any target (`--l
ra` for the range), video stream-copied; the 
written file is measured again and re-encoded
 until it meets `--tp` (lossy encoders oversh
oot); `--measure-only`; `--versions streaming
,ebu-r128,broadcast-jp` (or `LUFS/TP` pairs) 
writes one file per target from one master, e
ach measured after and listed in `versions` (
`output` is null), `verified` only when every
 version met its own target |

**Picture**

|
 Tool | What it does |
|---|---|
| `caption.p
y` | Burn SRT/ASS with font, size, colour, ou
tline, position; build SRT from timed plain t
ext; wraps to the safe area — with `--platf
orm`, the destination's own left/right safe z
one, which since 1.17.2 is also what the burn
t ASS states as its side margins — with a p
hrase-aware breaker (`--wrap phrase\|measured
`) and `--max-lines`/`--min-duration`/`--offs
et`; `--mode mux` takes a repeated `--srt fil
e:lang` for several language-tagged, toggleab
le tracks in one file; picks a font by script
 for non-Latin text (`--lang`); animated and 
word-by-word karaoke timed to the speech ener
gy or real word timings; `--fit-size` shrinks
 the size until a cue fits `--max-lines` inst
ead of splitting the sentence (on by default 
on the delivery-template path since 1.17.1, w
here the size comes from the platform table);
 says `caption text unchanged` when it burned
 the cues exactly as given; optional local tr
anscription |
| `overlay.py` | Logos, waterma
rks and titles with position, time range, opa
city, fades; `--platform NAME` keeps them cle
ar of that destination's UI; `--video` for pi
cture-in-picture, `--chromakey` for green-scr
een compositing, `--place` to lay ranges of a
 layer at chosen times; `--keep-alpha` compos
ites onto a transparent canvas or alpha clip 
and writes the result with its alpha; a VP9 l
ayer with alpha keeps its transparency |
| `g
raphics.py` | Lower-thirds, title cards, chap
ter chips, progress bars, countdowns, corner 
bugs, social stickers, opening hook cards and
 meme captions drawn by FFmpeg from a brand k
it; `--platform NAME` keeps them inside that 
destination's safe zone; `--text-render` rout
es shaping scripts through libass and `--emoj
i-assets` composites colour emoji; `--keep-al
pha` renders a template on a transparent canv
as as a per-element alpha layer |
| `color.py
` | HDR10 / HLG / Dolby Vision → SDR BT.709
 tone mapping, DV layer stripping, 3D LUT (.c
ube), colour-tag rewriting, typed primary cor
rection (exposure/contrast/saturation/gamma/w
hite balance/lift-gain/levels/curves); `--kee
p-alpha` grades an alpha clip and keeps its a
lpha, checked frame by frame; `--legalize bt7
09\|ebu-r103`: a legal-range clamp after the 
4:2:0 conversion, measured on the written fil
e |

**Delivery**

| Tool | What it does |
|-
--|---|
| `export.py` | Presets `youtube`, `y
outube4k`, `reels`, `tiktok`, `shorts`, `link
edin`, `facebook`, `x`, `youtube-hdr` (HEVC M
ain10, source HDR tags kept), `youtube-av1`, 
`prores`, `dnxhr-lb`/`sq`/`hq`/`hqx`/`444`, t
he alpha masters `prores4444`/`prores4444xq`/
`qtrle`/`vp9-alpha`/`hap-alpha`, `png-sequenc
e` (numbered RGBA PNGs and a manifest in a ne
w folder) (alpha read back), `key-fill` (a sw
itcher's fill + key pair), `h265`, `gif`, `co
py`, all tagged BT.709 unless they carry HDR 
or are an editing master (`prores`, `dnxhr-*`
: the source's tags kept, codec, profile and 
pixel format read back) (a BT.601-matrix or R
GB source is converted to BT.709, not relabel
led); `--normalize` meets the platform's loud
ness in the same call (`render.py` turns it o
n by default for platform presets) ; `--max-m
b MB` fits the file under a size limit by a t
wo-pass encode and measures it ; `--preset co
py --repair` remuxes a damaged file (timestam
ps regenerated, corrupt packets dropped) and 
counts the errors before and after |
| `proxy
.py` | Small, low-bitrate proxy for downstrea
m AI analysis/preview/editing decisions — r
esize by `--width`/`--scale`, proxy-grade `--
quality` (default 30), `--fps`, `--no-audio`;
 not a delivery preset |
| `check.py` | PASS 
/ WARN / FAIL against YouTube, Shorts, Reels,
 TikTok, X, LinkedIn, Facebook, broadcast and
 podcast specs, from the same delivery table 
the export presets and templates read (podcas
t also reports chapter markers and channel co
unt), with the fix for each failure and a `fo
rmat` / `judgement` kind per row; a length or
 file size over the table's upload limit is a
 WARN marked `basis: guidance` (platforms cha
nge these, the uploader checks the current on
e), while `--max-duration` / `--max-mb` state
 the caller's own limit and FAIL when a `--pl
atform` is named (with none, an over-length i
s WARN like every judgement row); `--content`
 adds black-frame, frozen-frame, silence, sho
rt audio-dropout, single-frame-flash and flat
-first-frame rows ; `--compare REF` measures 
SSIM/PSNR against a reference, and with `--ex
pect-changed SPAN\|none` fails when the pictu
re changed outside the spans the caller decla
red; `--levels bt709\|ebu-r103` counts the lu
ma and chroma samples outside the broadcast l
egal range, per clip and per window, with min
/max Y/U/V; `--expect-identity` checks that t
he file is the one a run reported writing (`o
utput_identity`) |
| `report.py` | Single-fil
e HTML delivery report: before/after sheets, 
media facts, loudness, compliance, the comman
ds run; `--pack` renders a social pack table 
|

**Orchestration**

| Tool | What it does |

|---|---|
| `render.py` | Render a whole edi
t from a declarative `project.json` (clips, t
ransitions, captions, overlays including the 
social sticker/hook/meme graphics and a pictu
re-in-picture or chroma-keyed `video` layer s
ized for the final frame, music and stem leve
ls, loudness, export, chapter markers, check)
; `--init`, `--dry-run`, `--stop-after`, `--c
ache DIR`/`--from STAGE` (reuse the stages th
at did not change); the captions block takes 
the fit-size policy (`fit_size`, `min_size`, 
`fit_size_scope`) and the run reports the cap
tion stage's counts as `caption`; `--template
 NAME INPUT` renders a shipped delivery templ
ate (`--template all` writes the whole social
 pack plus its table); `--export-timeline edi
t.fcpxml\|.edl\|.otio` (2.1) writes the cut a
s an editor timeline for Final Cut, DaVinci R
esolve or Premiere instead of rendering it �
� clips, speed, dissolves, the music bed and 
chapter markers carry over, and `not_exported
` names what stays behind; `--compare-project
 OLD.json` checks the render against the prev
ious one with the change scope read from the 
two projects (a cue, a layer, a trim at eithe
r end, a whole-file setting) and refuses an e
dit no span states; one uncut clip with only 
fit, captions and loudness before a platform 
export (a `--template` with `--cues` and no l
ogo or title) is encoded once, and `render_pa
th` says `fused` or `staged` and `render_path
_reason` why (`--staged` keeps one file per s
tage) |
| `batch.py` | Apply a step recipe or
 a project to a folder with a content-hash ca
che; `--watch`; `--jobs N` processes several 
files at once under one shared `--timeout`. A
 step that writes must name `{out}` or its ow
n `-o`/`--output`: one that writes its defaul
t output instead is refused (`step_writes_wit
hout_out`) |
| `multicam.py` | Align any numb
er of cameras and recorders by audio (with dr
ift correction) and cut between them from a s
witch list; `--switch energy` auto-cuts to wh
ichever camera is loudest at that moment inst
ead of a hand-built list (audio level as a st
and-in for who is talking: there is no speake
r identification, so it needs each speaker on
 their own camera's mic), with `--min-shot` (
minimum shot length) and `--edl` (write a pla
in START-END cut list, not a CMX EDL; for Pre
miere/Resolve use `--write-project` then `ren
der.py --export-timeline`) |
| `verify.py` | 
Run the toolchain on real device files and re
port PASS / FAIL per step |

Not tools, but p
art of the surface: `mcp/server.py` (the MCP 
transport) and `scripts/_contract.py` (`contr
act --json`, `doctor`). Per-flag reference fo
r every tool: [references/scripts.md](referen
ces/scripts.md).

## Audio is a first-class i
nput

WAV, FLAC, MP3, M4A/AAC, OGG, Opus and 
Matroska audio (MKA) go through `probe`, `cut
`, `join`, `silence`, `loudness`, `audio`, `s
ync` and `check --platform podcast` with the 
same commands as video. When encoding, `.wav`
 writes PCM, `.aif`/`.aiff` and `.caf` write 
16-bit PCM, `.flac` and `.mka` write FLAC, `.
mp3` writes MP3 and `.m4a` writes AAC. For a 
cut to `.mka`, stream copy keeps the original
 audio codec and `--accurate` writes FLAC. Us
e `.mkv` for a Matroska cut with picture. `.w
ma` supports stream copy of WMA audio through
 `cut.py` and `metadata.py`.

- **Extraction.
** An audio extension on a video input drops 
the picture: `audio.py talk.mp4 -o talk.wav`,
 or `--voice -o talk.m4a` to clean it on the 
way (sound that starts after the picture keep
s its place: the lead is written as silence).
 A tool that encodes a picture (and `metadata
.py` for a source with one) refuses an audio 
extension (`output_extension_audio_only`). `-
-audio-stream N` picks a track; `probe` lists
 them under `audio_streams`.
- **Join.** `joi
n.py intro.wav episode.m4a outro.wav -o full.
flac` resamples every clip to one rate and ch
annel layout and joins them end to end (`--tr
ansition fade` crossfades them). Audio and vi
deo inputs cannot be mixed in one join.
- **S
ample-accurate trims.** `cut.py talk.wav --st
art 1.2345 --end 2.3456 --accurate` trims at 
the sample; the JSON reports `precision` (`pa
cket` for a stream copy, `sample` for PCM / F
LAC, `codec_frame` when a lossy encoder frame
s the audio again, `frame` for video) and the
 measured `duration_error_ms`. A `.wav` never
 receives compressed packets.
- **Typed dynam
ics.** `audio.py --compress --comp-threshold 
-20 --comp-ratio 4`, `--limit --limit-ceiling
 -1`, `--gate --gate-threshold -45`. Each fla
g is one documented option of FFmpeg's `acomp
ressor`, `alimiter` or `agate`, range-checked
 before ffmpeg runs; no filter string is acce
pted from the caller. `--limit --limit-mode t
rue-peak` holds the ceiling in dBTP (the limi
ter runs at 4x the sample rate) and measures 
the written file's true peak.
- **Gain envelo
pe.** `audio.py talk.wav --gain-point 12.0=0 
--gain-point 12.2=-6 --gain-point 15.5=-6 --g
ain-point 15.7=0 -o rode.wav` (or `--gain-env
elope env.json`) rides the level over time: a
 list of (time, dB) points, between them a st
raight line in dB (`--gain-interpolation line
ar_amplitude` or `step` for the others), the 
end values held outside, applied per sample (
a point lands on its sample, not on a 1024-sa
mple frame). `--gain-envelope-target music` o
r `effects` rides a bed before it is mixed. G
ain -96..24 dB, times increasing and inside t
he media, all refused before ffmpeg runs; the
 result's `gain_envelope` step measures the w
ritten level in windows against the envelope.

- **Typed EQ.** `audio.py mix.wav --eq peak:
1000:+3:q=1.0 --eq lowshelf:120:-2 --eq highp
ass:40 -o eq.wav`, or `--eq-file curve.json -
-eq-max-gain 6` for a band curve on the octav
e or third-octave grid. Peak, shelf and pass 
bands with a frequency, a gain (-24..+24 dB) 
and a Q, range-checked before ffmpeg runs (`-
-eq-max-gain` refuses a band, it never clamps
), no delay, and the result lists the bands a
pplied; a boost that clips the written file f
ails the `eq_peak` step.
- **Loudness.** `lou
dness.py talk.wav -I -16 --tp -1.5 -o talk.m4
a` for podcast levels; `check.py talk.m4a --p
latform podcast` measures LUFS and true peak 
and reports the chapter markers and channel c
ount.

Picture tools (`fit`, `caption`, `over
lay`, `graphics`, `color`, `export`, `look`) 
refuse an audio file with "input has no video
 stream" instead of inventing a picture. `sce
nes.py` measures an audio file (`audio_only: 
true`, one scene): `--beats`, `--audio-peaks`
, `--speech` and `--highlights` run on the so
und, and `--sheet` / `--shots` are refused.


## Built for agents

### What is SPEC?

**SPE
C** (Self-Producing Execution Contract) is th
e name this project's author,
[kajisho5](http
s://github.com/kajisho5), gave the pattern th
e tool layer is built on: each tool's
`input_
schema` — the part of its contract that has
 to track the CLI exactly, flag for flag — 
is
never hand-authored side by side with the 
code. It is derived, at run time, from the on
e thing
that has to be correct for the CLI to
 work at all: the script's own `argparse` par
ser.

Concretely, `scripts/_contract.py`'s `_
capture_parser()` imports every tool script a
nd
intercepts its `parse_args()` call to get 
the live, fully-built parser object — flags
, types,
choices, defaults, required/position
al, mutually exclusive groups, all of it. `in
put_schema` is
built straight from that objec
t. (The rest of a `ToolSpec` — `role`, `cap
abilities`, `inputs`,
`outputs`, `output_sche
ma` — comes from a hand-authored table, `TO
OL_META`, since those facts
aren't things a p
arser can express; only `input_schema` is par
ser-derived.)

- **The contract**'s `input_sc
hema` for every tool is generated from the li
ve parser directly.
- **SKILL.md is two-tier*
* (1.11.0): the file the agent loads every se
ssion keeps the workflow, the
  request→scr
ipt table and one line per gotcha; the long-f
orm detail lives in `references/gotchas.md`
 
 and the other `references/` files, read only
 when a job needs it.
- **The MCP server** (`
mcp/server.py`) carries no schema of its own;
 `tools/list` is translated
  straight from t
he contract, `input_schema` included.
- **The
 docs** (`docs/contract.md`'s field reference
, this README's tool table) describe the same

  shape. `tests/test_contract.py` runs on ev
ery CI run and fails the build if any of them
 drift
  out of sync with what the code actua
lly does — it catches drift, it doesn't fix
 it for you.

So adding a flag to a script's 
`argparse` block updates `input_schema` and t
he MCP tool
definition with no second edit, a
nd a docs page or `TOOL_META` entry that fall
s behind fails CI
rather than drifting silent
ly. There is no separate `input_schema` file 
to forget to update.

### Machine-readable co
ntract

```bash
npx ffmpeg-skill contract --j
son            # or: python3 scripts/_contrac
t.py --json
npx ffmpeg-skill contract --json 
--static   # without environment detection
np
x ffmpeg-skill contract --json --tool cut # o
ne tool's entry under `tools` (repeatable): ~
60 KB, not ~950 KB
```

The contract is gener
ated from the code that runs, not maintained 
beside it. For each of the 41 tools (`ffmpeg-
skill/<name>`, and the `crop` alias) it state
s:

| Field | Meaning |
|---|---|
| `input_sc
hema` | generated from the tool's argparse pa
rser: properties, types, enums, defaults, req
uired, positional order, mutually exclusive g
roups |
| `output_schema` | what `--json` pri
nts: `status`, `output`, `commands`, `probe`,
 `output_identity` (`{size, mtime_ns}` of the
 file written, on every tool but `probe`), pl
us tool-specific fields (`precision`, `checks
`, `offset_seconds`, …) |
| `role` | `analy
sis`, `analysis_and_execution`, `execution` o
r `verification` |
| `capabilities` | the FFm
peg encoders, filters and bitstream filters t
he tool always needs, and the ones needed onl
y for a flag or input |
| `supports_dry_run`,
 `supports_json`, `supports_json_brief` | mea
sured by the tests, not declared |
| `verific
ation` | which tools to run on the output aft
erwards (`probe`, `check`, `look`) |
| `requi
res_visual_verification` | the picture change
d; inspect the contact sheet |
| `audio_only`
, `video_required` | whether an audio-only in
put is accepted or refused |
| `mutates_input
` | always `false` |
| `stability` | `stable`
 for the 12 core tools, `beta` for the other 
29 (since 4.0.0) |
| `idempotency_hint` | `bi
t_exact`, `content_equivalent`, `cached` or `
environment_dependent` |

Next to the tool li
st the document carries a top-level `deprecat
ed` list (since 1.10): what the next major re
moves, since when, the replacement and the su
rface it lives on. It is empty in 3.0.0: Pyth
on 3.9 and FFmpeg 5.x, the two 2.x entries, m
oved to `removed` with what 2.0 removed, and 
`docs/contract.md` "What 2.0 changed" and "Wh
at 3.0 changed" are written from that.

`cont
ract_version` (2.0) is separate from the skil
l version, so a consumer can pin the shape an
d read the version for provenance. The docume
nt also states the invocation mapping (struct
ured arguments → argv), the JSON shapes for
 success and failure (`{"status": "failed", "
error": {"kind": "input | ffmpeg | output | m
issing_tool | timeout | verification | interr
upted", "message": …}}`; a refusal adds `er
ror.reason`, a stable code such as `output_ex
ists` or `plan_inputs_changed`, and `error.de
tails`, the facts behind it; warnings, fallba
cks and skipped steps a run decided on its ow
n are in `diagnostics`), and that no tool run
s a shell or executes anything other than the
 named script, `ffmpeg` and `ffprobe`. Field-
by-field reference: [docs/contract.md](docs/c
ontract.md).

### MCP

```json
{"mcpServers":
 {"ffmpeg-skill": {"command": "python3", "arg
s": ["/Users/you/.claude/skills/ffmpeg-skill/
mcp/server.py"],
  "env": {"FFMPEG_SKILL_ROOT
S": "/Users/you/Videos"}}}}
```

`FFMPEG_SKIL
L_ROOTS` is optional and recommended over MCP
: with it, every tool refuses an input or an 
output that does not resolve under one of the
 directories it names (`:`-separated, `;` on 
Windows; the system temp directory stays allo
wed), `error.reason: path_outside_roots`. Lea
ve it out and any path works as before. What 
the skill reads, writes and opens: [SECURITY.
md](SECURITY.md#what-you-install-and-what-it-
touches).

On Windows, `python3` is only on P
ATH if Python was installed from the Microsof
t Store; a python.org install exposes `python
` (or the `py` launcher) instead — if your 
MCP client reports the server failed to start
, change `"command"` above to `"python"` (or 
the full path from `where python`).

`mcp/ser
ver.py` is a stdio JSON-RPC transport with no
 tool table of its own. `tools/list` is deriv
ed from the contract at start-up, in contract
 order, with `inputSchema` translated from ea
ch tool's `input_schema`. By default it lists
 only the core 12 (`render`, `look`, `caption
`, `export`, `check`, `fit`, `cut`, `audio`, 
`loudness`, `graphics`, `silence`, `probe`) s
o a client doesn't pay context for 29 schemas
 it rarely calls directly; set `FFMPEG_SKILL_
MCP_FULL=1` to list all 41 (an alias such as 
`crop` is callable, not listed). Every tool, 
listed or not, is callable through `tools/cal
l`, which maps structured arguments to argv a
nd runs the named script; a raw `argv` form i
s accepted for compatibility and marked non-c
anonical. `python3 mcp/server.py --list` prin
ts the tools; `--call probe '{"inputs": ["a.m
p4"]}'` runs one from the shell.

No `inputSc
hema` lists `json` or `progress`: they are tr
ansport flags the server sets itself, not too
l arguments (2.0; 1.x listed them unless `FFM
PEG_SKILL_MCP_LEAN=1`). A client that still s
ends them is not refused.

To receive encode 
progress during `tools/call`, send a string o
r integer in
`params._meta.progressToken`. Th
e server sends `notifications/progress` with

that token and the current FFmpeg step's perc
ent and ETA when available. The
final tool re
sult still arrives separately. Dry runs and c
alls without a token
return their results wit
hout progress notifications.

A structured va
lue is never read as an option: one that star
ts with `-` (overlay text `-50%`) is passed a
s `--flag=value`, and positionals that start 
with `-` follow `--`. `probe`, `check` and `c
ropdetect` are annotated `readOnlyHint` and w
rite no file over MCP (their `plan` is refuse
d, structured or in a raw `argv`); every othe
r tool is `destructiveHint`, because with `ov
erwrite` it replaces an existing file. See `d
ocs/contract.md` § MCP relationship.

The se
rver also advertises a `prompts` capability: 
five canned workflow recipes an agent can ask
 for by name instead of composing the individ
ual tool calls itself — `reel`, `podcast`, 
`multicam`, `delivery_check`, `hdr`. `prompts
/list` returns each one's name, description a
nd arguments; `prompts/get {name, arguments}`
 fills the matching template and returns one 
text message naming the actual command lines 
to run and what to check afterward. These are
 recipes, not new tool calls — every comman
d line a prompt names is one `tools/call` (or
 the CLI) can already run.

For a small editi
ng workflow, set the server's `env` to
`{"FFM
PEG_SKILL_MCP_TOOLS": "probe,cut,fit,export,c
heck"}`.
This lists tools to inspect, cut, re
frame, export and check a clip. Add `caption`
 for subtitles
or use a recipe from `prompts/
list`. Tool names are comma-separated and the
 response keeps
contract order. `FFMPEG_SKILL
_MCP_FULL=1` takes precedence and lists all t
ools. Unlisted tools
remain callable by name.
 See the [named list contract](docs/contract.
md#default-toolslist-surface-core-12-opt-in-f
or-all-41).

| `tools/list` profile | Measure
d JSON-RPC response | Rough tokens at 4 bytes
 per token |
| --- | ---: | ---: |
| Default 
12 | 75.4 kB | 19,000 |
| Full 41 | 193.8 kB 
| 48,000 |
| Five-tool editing list above | 2
6.4 kB | 6,600 |

The byte counts include the
 JSON-RPC envelope and the final newline. Tok
en counts
depend on the client and tokenizer.


### Capability detection

```bash
npx ffmpe
g-skill doctor          # human-readable
npx 
ffmpeg-skill doctor --json   # available / mi
ssing / missing_optional / unknown / detectio
n / errors / tools / gpu_encoders / ffmpeg_se
curity / ffmpeg_tested
npx ffmpeg-skill docto
r --usage  # counts from the local usage reco
rd, when FFMPEG_SKILL_USAGE_LOG turned it on

```

`doctor` reads `ffmpeg -encoders`, `-dec
oders`, `-filters` and `-bsfs` and resolves e
very capability the contract declares against
 this machine's build. Three states per capab
ility: `available`, `missing`, `unknown`. Exi
t 0 when everything required is available, 1 
when something required is missing, 2 when no
thing is proven missing but a required capabi
lity is unknown. With detection on (the defau
lt), `contract --json` carries the same lists
 under `capabilities`. `doctor` also reports 
fonts: the default drawtext family, and `font
s.scripts` — one `available`/`missing`/`unk
nown` per writing system (ja, zh, ko, ar, he,
 hi, bn, ta, th, lo, ru, el, latin) with the 
file it would use — so "can this machine re
nder Korean captions" is answered before the 
job, not after. `doctor --json`'s `tools` fie
ld folds that down to one answer per tool —
 `{"caption": {"usable": "no", "missing": ["f
ilter:subtitles"], "fix": "..."}, ...}` — s
o "is `doctor` overall `ok`" and "can I run `
caption.py` on this machine" are answered sep
arately: a plain Homebrew `ffmpeg` is `ok` fo
r tools that don't need `subtitles`/`drawtext
`/`zscale`, while `caption`'s own `usable` is
 `"no"`.

`doctor --json`'s `gpu_encoders` re
ports which GPU-backed encoders (`nvenc`, `vi
deotoolbox`, `qsv`, `vaapi`, `amf`) this ffmp
eg *build* was compiled with — read from `-
encoders` alone, so it proves the capability 
shipped, not that the GPU/driver on this mach
ine will actually accept a job (that needs a 
real encode, which `doctor`'s introspection n
ever runs). It never affects `ok` or any tool
's `usable`. The GPU paths a tool uses are op
t-in: Apple VideoToolbox on Apple Silicon and
, off macOS, NVIDIA NVENC (`h264_nvenc`/`hevc
_nvenc`, SDR only, when `ffmpeg -encoders` li
sts them). `--hw` on every re-encoding tool (
h264/hevc/prores on VideoToolbox, SDR h264/he
vc on NVENC, AV1 stays on SVT-AV1), `FFMPEG_S
KILL_HW=1` to make it this machine's default 
for everything except `export.py`'s delivery 
presets (those take `--hw` explicitly, or `re
nder.py --hw` for a whole project). VideoTool
box runs only on Apple Silicon; neither runs 
by default, except VideoToolbox on a build wi
th no `libx264`/`libx265` (an LGPL ffmpeg tha
t has only `h264_videotoolbox`/`hevc_videotoo
lbox`): there it is the only encoder, so ever
y re-encoding tool and `export.py`'s presets 
use it without `--hw`, the result says `hw.so
urce: "auto"`, and `doctor` lists the missing
 x264/x265 under `covered_by` instead of call
ing the tools unusable (`--no-hw` still asks 
for the CPU). It falls back to the CPU encode
r — reported in the result's `hw.fallback`/
`hw.notes` — when the GPU encoder is not in
 the build, and when VideoToolbox or NVENC it
self refuses a job (a build lists `h264_nvenc
` on machines whose driver or GPU then refuse
s every job) (any other ffmpeg failure is rep
orted as it happened, not retried); every res
ult names the `encoder` that actually ran (`b
atch.py`, which encodes nothing itself: each 
`results` row), and a GPU encode adds a `note
s` line that its quality is not CRF-equivalen
t. Measured on an M4 Max, 2–7× faster than
 x264/x265 `medium`; at matched SSIM (`tests/
bench_vt.py`) 1.1–2.9× the bytes on SDR an
d 1.9–3.5× on HDR, which is why it is a fl
ag and not the default (`docs/design-decision
s.md`). NVENC was measured by its contributor
 on one clip (#694): 2.7× faster than x264, 
1.28× the bytes at a slightly higher SSIM. `
doctor --json`'s `hw` says whether this machi
ne can run it (`platform_ok`; off macOS, whet
her the build lists `h264_nvenc` or `hevc_nve
nc`) and whether it is the default here (`def
ault_on`).

`doctor` also compares the FFmpeg
 version with a small, dated table of high-se
verity FFmpeg CVEs (`doctor --json`'s `ffmpeg
_security`; source [ffmpeg.org/security.html]
(https://ffmpeg.org/security.html), checked 2
026-10-22). ffmpeg-skill does not ship FFmpeg
, so a decoder bug in the build you have stay
s yours until you upgrade it. When the versio
n is older than the first upstream release on
 its branch that carries a fix (today: CVE-20
26-8461, the MagicYUV decoder heap write, fix
ed in 8.0.3, 8.1.2 and 9.0), `doctor` prints 
one `warning:` line on stderr with the update
 command and lists it under `ffmpeg_security.
warnings`. It is advice, never a failure: `ok
`, each tool's `usable` and the exit code do 
not change. A distribution package (Ubuntu `8
.0.1-3ubuntu2`, Debian `+deb13u1`) may carry 
the fix as a backport under the old version n
umber, so the line says the build is older th
an the fix, not that it is vulnerable. A vers
ion it cannot read (a git snapshot such as `N
-12345-g…`) gets no warning, and nothing is
 fetched: the table ships with the skill.

**
A local usage record, off by default (#689).*
* `FFMPEG_SKILL_USAGE_LOG=1` (or an absolute 
file path) makes every tool run append one JS
ON line to `~/.local/state/ffmpeg-skill/usage
.jsonl` (`$XDG_STATE_HOME`; `%LOCALAPPDATA%` 
on Windows), exactly `{tool, version, status,
 kind, reason, flags, seconds, ffmpeg_major}`
: the tool, the skill version, `completed` or
 `failed`, the failure's `error.kind` and `er
ror.reason` codes, the names of the options g
iven (never their values), how long it took, 
and the FFmpeg major version. No path, file n
ame, argument value or text is recorded, and 
nothing leaves the machine. `npx ffmpeg-skill
 doctor --usage` prints the counts as JSON, t
o paste into an issue if you choose; delete t
he file to remove it. A log that cannot be wr
itten is a warning on stderr, never a failed 
run. Details: [PRIVACY.md](PRIVACY.md#the-usa
ge-record-off-unless-you-turn-it-on).

## Got
chas and best practices

The short list for h
umans. The agent-facing version, with the rea
soning, is the "Things that look right but ar
e wrong" and "Gotchas" sections of [SKILL.md]
(SKILL.md).

- **Variable frame rate (phone a
nd screen recordings).** `probe.py` flags it;
 every re-encoding tool conforms to a constan
t rate automatically. `cut.py` samples the fr
ame timing before a copy and switches to fram
e-accurate mode when it is variable or too sh
ort to judge, because copy-cuts on VFR land o
n the wrong frame (`--vfr-guard average` rest
ores 2.x's rule, re-encoding whenever the nom
inal and average rates differ; `--vfr-guard o
ff` keeps the copy). Choose the rate yourself
 with `fit.py input.mp4 --fps 30` when the me
asured average is odd.
- **Lossless cuts snap
 to keyframes.** A stream-copy cut can start 
up to one GOP earlier than asked. `cut.py` re
-encodes when the snap exceeds 0.5 s (`--tole
rance` changes the limit). For a strictly los
sless file pass `--tolerance -1` (plus `--vfr
-guard off` on a variable-frame-rate source),
 and expect the cut to land on the nearest ea
rlier keyframe; the JSON result lists them un
der `nearest_keyframes`. A `--segments` join 
can still be re-cut: open-GOP video, a later 
segment of B-frame `.mp4`/`.mov` video that s
tarts between keyframes (start it on a keyfra
me, or write `.mkv`), or a join that fails it
s check. A single `.mp4`/`.mov` copy keeps it
s edit list by default (since 3.0.0), so the 
picture starts where asked: the keyframe's pr
e-roll is stored but hidden by an MP4 edit li
st, which a player that ignores edit lists sh
ows (`--no-edit-list` starts the file at the 
keyframe instead).
- **Frame-exact without re
-encoding the whole cut (H.264).** `cut.py --
smart` re-encodes only from each cut point to
 the next keyframe and copies the GOPs betwee
n, matched to the source's profile, level, pi
xel format, B-frame depth and colour tags. It
 checks the result against the source (frame 
grid, copied packets, decoded frames). A sour
ce it cannot match (HEVC, 10-bit, interlaced,
 VFR, open GOPs) is re-encoded in full, and `
smart.reason` says why. `probe.py --keyframes
-near T` shows where the keyframes are.
- **H
DR stays HDR.** When the probe reports HDR (H
DR10, HLG, Dolby Vision, BT.2020), the tools 
keep it rather than flatten it. Convert delib
erately with `color.py --to-sdr` before H.264
 deliverables or LUT work. `export.py` platfo
rm presets are SDR and warn on HDR input.
- *
*Loudness targets.** −14 LUFS / −1 dBTP f
or YouTube and social platforms (the `loudnes
s.py` default), `-I -16 --tp -1.5` for podcas
ts, `-I -23` for broadcast. A clip measured a
t −40 LUFS or below is room tone, not conte
nt; raising it raises the noise. Check true p
eak as well as LUFS: `check.py file --platfor
m podcast` measures both.
- **Alpha is kept o
nly when asked, and a lost alpha is not verif
ied.** The re-encoding tools write opaque H.2
64 by default. On a source whose alpha is use
d (ProRes 4444, QuickTime Animation, PNG, VP9
 with alpha), `color.py`, `graphics.py` and `
overlay.py` take `--keep-alpha` (ProRes 4444 
by default, `--alpha-codec qtrle|png|vp9`, `-
-alpha-mode straight|premultiplied`; `color.p
y --source-alpha-mode premultiplied` grades a
 premultiplied source's straight colour) and 
read the alpha back; without it the result sa
ys `verified: false` with a failing `alpha` s
tep, and `--drop-alpha` records that an opaqu
e output is wanted. `background.py --transpar
ent` makes the canvas to draw graphics on.
- 
**Broadcast legal levels are measured, not as
sumed.** `check.py final.mxf --levels ebu-r10
3` (or `bt709`) counts every luma and chroma 
sample outside the legal range and FAILs when
 one frame has more than 1 % out (`--levels-t
olerance`); the JSON `levels` adds min/max Y/
U/V per `--levels-window`. `color.py --correc
t --legalize ebu-r103` clamps after the 4:2:0
 conversion and measures what the encode left
: a lossy encoder can push a few samples arou
nd a clamped edge back out, so the result say
s how many.
- **Frame changes first, text sec
ond.** Captions and overlays burned before a 
crop or resize end up off-frame. Reframe, the
n caption.
- **Cropping 16:9 to 9:16 discards
 70 % of the width.** `fit.py --fit crop` cen
tres by default; pass `--crop-x`/`--crop-y` t
oward the subject, or pad with `--fit pad --p
ad-fill blur`. Look at the contact sheet befo
re deciding.
- **Phrase-aware caption breakin
g (1.16).** `caption.py`/`graphics.py --wrap 
phrase` (the default) never breaks inside a w
ord or on the wrong side of a hyphen, never l
eaves a lone digit, kana or punctuation pair 
on a line, prefers Japanese sentence ends and
 particles over a mid-word break, and never e
nds a line on an article or preposition. All 
four are penalties over break positions that 
already fit, so no line is widened and the li
ne count never changes; `--wrap measured` res
tores 1.15's width-only wrap. The text itself
 is never rewritten or shortened. Since 1.16.
1 a Thai run and a katakana word are never br
oken inside (Thai writes no space inside a ph
rase and there is no dictionary: the break go
es where you put a space or `|`), and a line 
wider than the safe width is reported as `ove
rlong` with the fix named.
- **Caption size f
itted to the cue (1.17, reachable from the te
mplates since 1.17.1).** At a platform captio
n size a line holds about six em, so an ordin
ary sentence needs four lines and `--max-line
s 2` used to cut it into consecutive cues —
 half the sentence arriving late. `caption.py
 --fit-size` (default `auto`) walks the size 
down until every cue fits, *before* laying th
e cues out, with a legibility floor of 4.5 % 
of the frame height (`--min-size`, default 13
 ASS units). An explicit `--size` or a `brand
.json` size is a statement about the look and
 is never overridden — which in 1.17.0 also
 silenced the fitter on every `render.py --te
mplate` run, since a template fills the size 
from the platform table; 1.17.1 marks that si
ze as the default it is (`"fit_size": "on"` i
n the filled project), so the type shrinks an
d no cue is split. `--fit-size off` restores 
that earlier behaviour byte for byte, and the
 caption text is still never rewritten to mak
e it fit.
- **Beat-synced cuts (1.17).** `sce
nes.py --beats` reports the measured grid —
 tempo, beat times, and a confidence built fr
om how far the winning autocorrelation lag st
ands above the others and how many onsets lan
d on it. `cut.py --snap beats` (and a `"snap"
` block in a `render.py` project) moves in/ou
t points to the nearest beat within `--snap-t
olerance` — and only onto the grid points a
 measured onset actually marks, never onto th
e regular grid's continuation through a passa
ge with no music in it. Below `--min-confiden
ce` it **refuses**: a cut point may move to a
 measured beat and may not appear from one, s
o speech and ambience get an honest "no stead
y pulse here" instead of an invented grid. A 
music bed is measured as it is delivered, WAV
/FLAC/MP3 with no picture; on a synthetic cli
ck track at 90 and 120 BPM every beat is with
in 1 ms (WAV/FLAC) or 9 ms (MP3) of its click
, `tests/test_analysis.py` holds it to 20 ms.

- **Filler words (1.17).** `silence.py --fil
ler --words transcript.json` removes "um" and
 "uh" through the same cut graph the silences
 use. Never without measured word timings —
 there is no heuristic that finds an "um" wit
hout them that would not also cut real speech
 — and `like`, `tipo` and `cioè` are delib
erately not in the built-in lists, because a 
discourse marker is a content word. Built-in 
lists since 2.19: English, Japanese, Korean, 
Chinese, Spanish, German, French, Portuguese,
 Italian, Dutch, Polish, Russian and Turkish;
 any other language takes `--filler-words FIL
E`. Whisper stays optional: `--transcribe` wi
th no engine installed refuses and names the 
five installs.
- **Throughput (1.17).** `batc
h.py --jobs N` runs several files at once, ca
pped at `min(N, cpu_count, 8)` and sharing on
e `--timeout` budget rather than one per item
; the per-item table keeps its order. `render
.py --cache DIR` reuses stages whose inputs a
nd arguments did not change, so swapping an e
xport preset re-runs export only. The cache i
s opt-in with no default directory, and the f
fmpeg, skill and contract versions are part o
f every key, so a cache is never reused acros
s them.
- **Audiogram (1.16).** `waveform.py 
--image cover.png` (or `render.py --template 
audiogram`) puts the waveform over a still pl
ate for an episode that has no picture, with 
`--platform` for the frame, `--title` and bur
nt-in captions. The image is a local file you
 give: nothing is fetched and no cover art is
 ever invented.
- **Cut review.** `waveform.p
y clip.mp4 --at 12.4 --window 2 -o cut.png` m
arks the chosen cut time on a waveform PNG. R
epeat `--at` for numbered images and use the 
exported cut's own time coordinates when insp
ecting the edited file.
- **Emoji in captions
 and titles (1.15).** `caption.py`/`graphics.
py --emoji-assets DIR` composites a PNG per e
moji (Twemoji naming, `1f389.png`, or Noto's 
`emoji_u1f389.png`) on top of the text, becau
se drawtext cannot load a colour emoji font a
t all and an installed one does not prove lib
ass will draw it in colour — `doctor --json
`'s `fonts.emoji` answers that from a render 
probe. Without assets the result's `emoji.mod
e` says which of three things happened: `colo
r` when this build's libass draws the colour 
glyph (also for `--emoji mono` on such a buil
d, with a warning), `mono` when it draws a mo
nochrome one, and `none` when the emoji are l
eft out of the text: with an `emoji_not_drawn
` warning when that happened because nothing 
here draws the glyph, and with only an info l
ine when `--emoji none` asked for it (and a `
graphics.py` title that is nothing but emoji 
is refused). Nothing is ever downloaded.
- **
Indic and Thai text shaped correctly in title
s and lower-thirds (1.15).** `graphics.py` re
nders Devanagari, Bengali, Tamil, Thai and La
o through libass automatically (`text_rendere
r: "ass"`), because drawtext never reorders m
atras or re-clusters marks; Arabic and Hebrew
 were already correct on a fribidi build. `--
text-render drawtext` with such a script is r
efused, never rendered wrongly.
- **Non-Latin
 text picks a font by script (1.12).** Japane
se, Chinese, Korean, Arabic, Hebrew, Devanaga
ri, Thai, Cyrillic and Greek cues, titles and
 overlays resolve a font file that covers the
m automatically, and a machine with no such f
ont fails the job (`kind: input`) instead of 
rendering boxes. `doctor --json`'s `fonts.scr
ipts` says which languages this machine can r
ender; `--lang ja|ko` disambiguates Han-only 
text, and `--lang zh-TW` (or `zh-HK`, `zh-Han
t`) picks a Traditional Chinese face (2.19); 
an explicit `--font`/`--font-file` is always 
kept.
- **Silence detection finds nothing?** 
The default threshold is −35 dBFS. The tool
 prints a hint with the peak of the quietest 
stretch and the `--threshold` 3 dB above it t
hat finds that pause (`silence.py --threshold
 -26`); check the pauses with `--list` before
 cutting, or shorten `--min-silence`.
- **Syn
c results carry a confidence.** Below 0.3, or
 an offset near the edge of the analysis wind
ow, is probably wrong: enlarge `--analyze-sec
onds` or find a clap. Recordings over ten min
utes from separate devices need `sync.py --fi
x-drift`.
- **Odd file names and unusable inp
uts are named, not passed to ffmpeg.** A stil
l called `a%20b.png` or `logo%d.png` is read 
as that one file; a relative subtitle, LUT or
 font path with a colon works (`--srt ./a:b.s
rt`); an input whose name starts with `-` is 
read as a file (give it after `--` or as `./-
name.mp4`). An input that is empty, a directo
ry, not media or not readable by the user is 
refused with its own `error.reason` (`input_e
mpty`, `input_is_directory`, `input_not_media
`, `input_permission_denied`) and a hint; an 
output extension this FFmpeg build has no mux
er for (`out.xyz`) is refused before anything
 runs (`output_extension_unknown`), dry runs 
included.
- **Outputs are never overwritten s
ilently.** An existing output path is refused
 (`kind: input`, `error.reason: output_exists
`, before anything runs); pass `--overwrite` 
where a replacement is intended.
- **Nothing 
happens silently.** A refusal names its `erro
r.reason` and `error.details`; a stale output
 lock taken over, a run without a lock, a pla
n input nobody could fingerprint, a fallback 
(an odd-sized frame scaled to even, a substit
uted font, libaom for SVT-AV1), a skipped ste
p and every warning are recorded in `diagnost
ics` and on stderr (codes: `json_output.diagn
ostic_codes`); tools that draw text name the 
font face they drew with (`font_used`; libass
 draws a glyph that face lacks from another, 
not named). A refused plan and a lock takeove
r also append a line to an audit log (`<plan>
.audit.jsonl`, or `render.py --audit-log FILE
`). A degraded or partial result says so: `re
nder.py`'s `verified` is every stage's, an un
measured loudness or a report section that co
uld not be built is a failing verification st
ep, `export.py` reports `trimmed`, `multicam.
py`'s `cuts` name the camera rendered, and `b
atch.py` rows carry the failing step's `error
`, `verified`, and a row for every input afte
r Ctrl-C.
- **Long masters need a longer `--t
imeout`.** The default is 1800 s per ffmpeg c
all, which is there to catch a hang. A full r
e-encode of an hour of 1080p at the default p
reset ran past it on a 4-core machine (see [A
 one-hour recording](#a-one-hour-recording)).
 Pass `--timeout 0` or a larger value, or `--
fast`. Analysis and stream-copy cuts are far 
below it.
- **Long chains belong in a plan.**
 Three hand-chained re-encodes lose quality a
nd are hard to change; `render.py` runs the w
hole edit from one JSON file, and `--dry-run`
 shows every ffmpeg command before anything i
s written. Each stage writes a file of its ow
n at a fast intermediate preset, except a pro
ject of one uncut clip with only fit, caption
s and loudness before a platform export, whic
h is encoded once (#357).

## FAQ

### Can I 
pass raw ffmpeg arguments, or a filter_comple
x?

Each operation is a script whose flags ar
e its argparse parser, and that parser is wha
t `contract --json` and the MCP `inputSchema`
 are built from. CI fails the build when thos
e drift from the scripts. A caller-supplied f
ilter graph, `-vf` string, or other ffmpeg op
tion is not an argument any script accepts. `
doctor` reads `ffmpeg -filters` (and `-encode
rs`, `-bsfs`) and reports a filter a tool nee
ds before a job runs into it. MCP does accept
 an `argv` array, and that array is the named
 script's own CLI flags, still bound to that 
script: the script's flags, never an ffmpeg c
ommand line and never a shell.

### What if I
 need an option no tool exposes?

For immedia
te use, run FFmpeg directly outside the skill
. To request support in
the skill, open an is
sue with the FFmpeg option, the kind of foota
ge it applies
to, and the result you need. Ne
w options are added as typed flags with tests

and appear in the CLI and MCP schemas throug
h the same contract.

### Why 41 tools? Isn't
 that overkill?

One tool per job, because ea
ch job promises something different, and the 
tool measures that promise after the run. `lo
udness.py` re-measures integrated loudness an
d true peak. `cut.py` reports how far a cut s
napped to a keyframe. `silence.py` returns th
e ranges it kept. `export.py` checks the pres
et's maximum length. A value a tool cannot re
ad fails that step as `not_measured`; it does
 not pass. One tool with a mode flag would ne
ed as large a schema, and its checks would be
 vaguer.

An agent does not read 41 schemas. 
Over MCP, `tools/list` advertises the core 12
 (bold below). The other 29 are called by nam
e through `tools/call` when a job needs one, 
and `FFMPEG_SKILL_MCP_FULL=1` lists all 41. T
he groups are the ones in [Tools](#tools).

<
!-- why42:start -->
| Group | MCP default / a
ll | Tools |
|---|---|---|
| Analysis and ins
pection | 2 / 3 | **probe**, **look**, scenes
 |
| Editing | 3 / 23 | **cut**, **fit**, **s
ilence**, join, cropdetect, deinterlace, deno
ise, redact, sphere, straighten, insert, back
ground, reverse, stabilize, sequence, wavefor
m, freeze, pad, speedramp, loop, broll, metad
ata, grid |
| Audio | 2 / 3 | **audio**, **lo
udness**, sync |
| Picture | 2 / 4 | **captio
n**, **graphics**, overlay, color |
| Deliver
y | 2 / 4 | **export**, **check**, proxy, rep
ort |
| Orchestration | 1 / 4 | **render**, b
atch, multicam, verify |
| **Total** | **12 /
 41** | |
<!-- why42:end -->

Without the oth
er 29, an agent writes raw ffmpeg for those j
obs, and a mistake there often still exits 0:


- `stabilize.py` runs vidstab in two passes
, and the second pass needs the first pass's 
transforms file.
- `color.py` builds the HDR-
to-SDR chain. With a wrong colour tag the run
 still finishes, and the picture comes out wa
shed out.
- `join.py` puts transitions betwee
n clips that differ in size, frame rate or au
dio layout. Done by hand, those clips have to
 be normalised first or xfade fails.
- `sync.
py` and `multicam.py` find the offset between
 two recordings by audio cross-correlation. N
o ffmpeg filter measures it.

Every command a
 tool records as run is in its `--json` `comm
ands` (`batch.py` lists none of its steps' co
mmands, and a measurement pass is listed only
 where the tool records it), shell-quoted so 
it can be pasted and run again, except a line
 that names a file the tool wrote for the run
 and removed when it exited (such as a concat
 list, an ffmetadata file, a drawtext text fi
le, a two-pass log or a stage's intermediate)
, and `--dry-run` on a writing tool prints th
e commands without writing the output (some d
ry runs still run a measurement, and `verify.
py` ignores `--dry-run`: see below). In the 1
00-prompt agent eval (1.17.0, [Tested on real
 footage](#tested-on-real-footage)) the agent
 made no raw ffmpeg calls and reported no fal
se successes.

### What does `verified` check
, and what can it not tell me?

`verified` co
vers what can be measured from the file. Each
 tool measures its output again: the probe (t
he file opens, its duration, codecs, size and
 frame rate) and the tool's own promise. For 
example, loudness and true peak after `loudne
ss.py` or `export.py`, the length against the
 asked one, and for `cut.py`, `join.py` and `
export.py` the stream count, where picture an
d sound end, and whether both ends of every s
tream decode. `check.py` grades a file agains
t a platform's limits. A value that cannot be
 read fails its step as `not_measured`; it do
es not pass.

It cannot tell you whether the 
result looks or sounds right, and the result 
says so: every writing tool lists the propert
ies it did not measure in `unverified`. Examp
les are `picture_content` (what is in the fra
me), `subject_framing` after a reframe, `legi
bility` of captions and titles, and `rendered
_placement` where it was not measured (a burn
ed caption, an overlay and a graphics templat
e report the `placement` box they drew; `rend
er.py` does not), `grade_look` after a colour
 conversion, `removed_span_content` after a s
ilence cut (whether a removed span held speec
h), `mix_balance` and `lip_sync`. For those, 
look at frames with `look.py` (a contact shee
t, or `--safe` for a platform's UI zones) and
 listen where the result points you. `silence
.py` lists the level at every cut, and `cut_w
arnings` names the cuts that may have landed 
in a breath or a word's tail.

For a single-f
ile video delivery other than GIF, the call f
ails if an expected picture or audio stream i
s missing, the
video codec (for an editing ma
ster also its profile and pixel format), dime
nsions or fixed frame rate differ from the pr
eset, or the output exceeds a duration or fil
e size limit.
The written file stays availabl
e for diagnosis. When a platform preset speci
fies loudness, a failed loudness check
marks 
the export unverified so the caller can decid
e whether to normalize or retry.

`check.py -
-content` looks for black frames, freezes, fl
ashes, dropped or repeated frames, silence an
d audio dropouts where
the relevant stream ex
ists. Review WARN rows for checks that could 
not measure a property.
Delivery templates ru
n these checks on the written file by default
. A single-template render
includes the rows 
in `check.checks` when it reaches the check s
tage. A dry run
records `check_dry_run` and l
eaves `check` null. A real check adds decode 
time. For an intentional exception,
fill the 
template with `--write-project` and set `"che
ck": {"platform": "...", "content": false}`
i
n the project before rendering. After a faile
d check, choose a new output or pass
`--overw
rite` to intentionally replace the retained f
ile. JSON `commands` records
the render's FFm
peg command lines. A single-template render l
ists content-check commands in
`check.command
s`. A social pack reports a verdict per outpu
t. Run `check.py FILE --platform NAME --conte
nt`
on an individual file for its full rows a
nd commands.
For separate recordings, `sync.p
y` measures audio offset. Use `--fix-drift` t
o also
request a drift measurement, which may
 be unavailable for short or low-confidence r
ecordings.
Review lip sync by watching and li
stening to the delivered file.

When a real e
xport fits video into a preset frame, `pictur
e` gives the rectangle for pad, blur fill or 
crop if the measurement succeeds. If it fails
, the report carries `measured: false` and a 
reason. A project render carries its fit and 
export reports in `stage_pictures` and the fi
nal framing report in `picture` when availabl
e. Dry runs omit both fields.

A contact shee
t surveys one file. To inspect a cut's first 
frame, put the requested source
position besi
de the output start with
`python3 scripts/loo
k.py source.mp4 --at 12.5 --compare cut.mp4 -
-compare-at 0 -o start.png`.
Open the PNG to 
check the two frames. For several cuts, pair 
the source in-points with their
positions in 
the output by repeating both time flags.

###
 How do I finish a vertical crop for Reels?


On a 1920×1080 source, the first command bel
ow centre-crops to **608×1080**.
The Reels p
reset scales it to the **1080×1920** deliver
y frame and applies audio
correction if requi
red. To do the whole delivery in one project,
 use `render.py --template reels`.

```bash
p
ython3 scripts/fit.py source.mp4 --aspect 9:1
6 --fit crop -o vertical.mp4
python3 scripts/
export.py vertical.mp4 --preset reels -o reel
s.mp4
python3 scripts/check.py reels.mp4 --pl
atform reels
```

When an export returns a `l
oudness` block, `lufs` is the written file's 
reading,
or `null` if unavailable. `loudness.
normalized` records whether export applied
co
rrection. `loudness.ok` is true or false when
 the target can be evaluated, and
`null` when
 it cannot. Since 4.0.0 a platform preset cor
rects a miss by default
(`--no-normalize` mea
sures and reports only, as 3.x did); with `--
no-normalize`, use the
`loudness.py` command 
in the warning.
A silent track needs usable s
ource audio before its level can be corrected
.

### Are silence removal and captions stabl
e?

They are the most used tools here, and th
ey are tested on every pull request and every
 push to `main` on Linux, macOS and Windows, 
with FFmpeg 6.1 to 9. On 20 test files with k
nown gaps, `silence.py` missed none and left 
at most 1 ms of silence (see [Tested on real 
footage](#tested-on-real-footage)). A cut kee
ps `--margin` seconds of air on each side, 0.
2 s by default; raise it to 0.3 s for a speak
er who trails off. `--speech-aware` keeps the
 short breaths inside a sentence. Filler word
s are removed only from measured word timings
 (`--words` or a local `--transcribe`), never
 guessed. `--timemap` writes where each kept 
and removed range sits in the source and the 
output, for re-timing subtitles. If `--thresh
old` is set high enough to cut into a breath 
or a weak word ending, the result warns at th
at cut.

`caption.py` burns SRT/ASS or muxes 
them as soft tracks, fits the size to the pla
tform's safe area, and picks a font that cove
rs the script (Japanese, Chinese, Korean, Ara
bic, Thai, Hindi and others). It needs FFmpeg
's `subtitles` filter (libass); `doctor` repo
rts whether this build has it. Placement and 
legibility are listed as `unverified`, so loo
k at a contact sheet before delivering. Speec
h-to-text runs on a local engine you install;
 its first run may download a model.

#### Vi
etnamese captions

Check `doctor --json` → 
`fonts.scripts.vi` for Vietnamese font covera
ge.
Use `caption.py input.mp4 --srt vi.srt --
lang vi` to burn reviewed UTF-8 captions.
The
 font lookup also recognizes common Vietnames
e accents in unlabelled cues.
For local speec
h recognition, use
`caption.py input.mp4 --tr
anscribe --lang vi --engine faster-whisper --
model base`.
Use a multilingual Whisper model
 and review its transcript before delivery.
T
he Vietnamese regression tests cover font sel
ection and burn-in from SRT.

### Which engin
e provides word timestamps for karaoke?

With
 `caption.py --transcribe --karaoke`, the spe
ech engine supplies word timestamps for the h
ighlights. In `--engine auto`, eligible Engli
sh speech can use Parakeet first. Auto prefer
s Whisper engines in this order: whisper.cpp,
 faster-whisper, OpenAI Whisper. An engine's 
failure can stop automatic selection, for exa
mple when the language is known and whisper.c
pp fails to produce word timings. Use `--engi
ne` to select an engine explicitly and `--mod
el` to choose a model. Some engines download 
the selected model on first use. Whisper.cpp 
needs a local model file.

Run `doctor --json
` and inspect `speech_engines` for Whisper st
artup checks and errors. The faster-whisper e
ntry includes the installed PyAV version when
 readable. Startup checks run without loading
 a model. Model availability and word timesta
mps are checked when you transcribe.

### How
 well does HDR to SDR work, and what should I
 watch for?

`color.py --to-sdr` converts PQ 
(HDR10), HLG and iPhone Dolby Vision 8.4 to S
DR BT.709 with real tone mapping (`zscale` an
d `tonemap`, `hable` by default; `mobius`, `r
einhard`, `clip`, `linear` and `gamma` with `
--tonemap`). BT.2020 footage on an SDR transf
er gets a gamut conversion only. Watch for fo
ur things:

- It needs `zscale` (libzimg). Th
e plain Homebrew `ffmpeg` lacks it, so use `f
fmpeg-full` (keg-only: see [Install](#install
) for putting it on `PATH`); `doctor` reports
 whether it is there.
- `--peak` (default 100
0 nits) is the PQ source's brightest level, t
he one that becomes SDR white: set it to how 
bright the source was mastered (its MaxCLL or
 mastering peak). Too high dims the picture; 
too low clips the highlights. HLG always peak
s at 1000 nits, so `--peak` does not apply to
 it.
- Tone mapping is a judgement, and the r
esult says so (`grade_look` in `unverified`).
 Compare frames with `look.py`, and try anoth
er `--tonemap` if skin or skies look off.
- A
n HDR source that only needs to play everywhe
re may not need converting at all. `--strip-d
ovi` removes the Dolby Vision layer from an i
Phone clip, keeping its HLG picture, with a s
tream copy.

### How does ffmpeg-skill compar
e with Remotion?

ffmpeg-skill edits footage 
you already have, on this machine, with FFmpe
g tools whose flags are a machine-readable co
ntract (`contract --json`). Remotion renders 
a video from React components. They complemen
t each other: this repository does not call R
emotion, and a file Remotion writes is an ord
inary input (`probe.py`, `cut.py`, `fit.py`, 
`export.py`, `check.py`). [`remotion-ffmpeg-s
kill`](https://github.com/kajisho5/remotion-f
fmpeg-skill) joins the two. It measures the f
ootage with this repo, draws the graphics in 
Remotion from those measurements, and checks 
and delivers the result with this repo again.
 Install both (`npx ffmpeg-skill`, then `npx 
remotion-ffmpeg-skill`). As with the other sk
ills, the dependency runs one way: it calls t
hese tools, and nothing here calls it. HyperF
rames renders a video from HTML and is the sa
me kind of neighbour: a file it writes is an 
ordinary input too.

### Does it validate the
 filter graph before running?

No. `--dry-run
` prints the ffmpeg command a writing tool wo
uld run and does not start ffmpeg, so ffmpeg 
never parses that filter graph. ffprobe still
 runs when the tool probes an input that exis
ts. Unless `--overwrite` is passed, an existi
ng output is refused (`kind: input`) before f
fmpeg. An output that is the same file as an 
input is refused either way. No media file is
 written, and `verified` is false; `--plan FI
LE` does write the plan JSON. A path that is 
not on disk yet is not measured: the probe is
 a stub (0×0, duration 0), so a number taken
 from it is not a measurement. A plan is not 
a promise of the outcome: `cut.py`'s plan of 
a stream copy names in `possible_reencode_rea
son` what a real run may still re-encode it f
or (`tolerance`: where the copy lands is meas
ured from the written file). A real `render.p
y` run starts with its own dry run, so when t
hat dry run is refused because a stage needs 
a filter or an encoder the build lacks, the r
eal run is refused the same way before the fi
rst stage encodes. The measuring tools (`prob
e`, `check`, `sync`, `multicam`, `scenes`, `c
ropdetect`, `report`, `silence`, `loudness`, 
`stabilize`) still run their measurements; on
ly the artifact is skipped, and `silence` wit
h `--transcribe` (with `--filler` or a senten
ce flag) also runs the speech engine, which m
ay download a model. `overlay` measures the l
ines of a multi-line `--text` with one drawte
xt on a generated frame on FFmpeg 8.0, 8.0.1 
and 8.1.0, where it draws them one by one. `m
etadata` with `--auto-chapters` and `cut` wit
h `--snap beats` decode the input for their m
easurement, and `render` and `batch` run each
 stage or step as its own dry run, so a measu
ring stage measures an input that exists; a s
tage or an item a real run would serve from i
ts cache is not run, as the real run does not
 run it (`render`'s `cache.would_hit`; `batch
`'s row `cached: true`, with what the run tha
t stored it measured and verified). `verify` 
accepts `--dry-run` and ignores it: its steps
 run, and its document says `dry_run: false`.
 `--plan FILE` is that dry run written down �
�� the planned argv, the command lines, and a
 fingerprint of each existing input (size, pl
us a sha256 of the first and last 8 MiB). `re
nder.py` and `verify.py` refuse `--plan`. `re
nder.py FILE` runs a plan only when those fin
gerprints still match (a mismatch is refused 
with each input's expected and actual fingerp
rint in `error.details`, and logged to `<plan
>.audit.jsonl`), by running the tool again wi
th the planned argv, not by executing the rec
orded ffmpeg lines; `--dry-run` on that run o
nly prints them. `doctor` reports whether the
 filters, encoders and bitstream filters the 
contract names are in this build (`ffmpeg -fi
lters`, `-encoders`, `-bsfs`) and which fonts
 are installed. A name in that listing is not
 a check of the graph this command would buil
d, and a listed GPU encoder is not a successf
ul encode.

### Can it remove burned-in subti
tles or logos?

A rectangle you already know,
 sitting still for the whole clip, can be fil
led from the picture around it with `redact.p
y --mode delogo` (ffmpeg's `delogo` filter). 
That is a 1 px border blend. It is not inpain
ting: a logo that moves, or burned-in subtitl
es whose position changes, is out of scope. T
he same known box can be obscured instead, wi
th `--mode blur` or `--mode pixelate`. None o
f the three finds the box. `delogo` also need
s the box at least 1 px inside the frame, and
 it only interpolates 8-bit YUV, so an HDR or
 10-bit source is refused until `color.py --t
o-sdr`.

### Does it auto-track faces or subj
ects for reframing?

No. `fit.py --fit crop` 
keeps one fixed window, centred unless you pa
ss `--crop-x` and
`--crop-y`, and nothing fin
ds a face or a subject. To follow one that mo
ves, give it a path:
`--crop-path FILE` takes
 timed window positions (a detection-skill `r
eframe@1` document, or
`{"width", "height", "
points": [{"t", "x", "y"}]}`) from whatever m
easured them and moves the window
along them,
 cutting at a shot boundary. Or split the cli
p where it moves (`cut.py`) and give each
seg
ment its own `--crop-x`, then `join.py` them.
 Check
`crop_check.review_points` for sampled
 moments when luma motion or edge detail fall
s
outside the kept window. Use `look.py OUTPU
T --at TIME` with an indicated
`output_time_e
stimate` to inspect one. `fit.py --rect` cuts
 the rectangle you pass.
`cropdetect.py --mot
ion-centre` reports where motion sat each sec
ond. `sphere.py`
points a 360 view where you 
aim it. Subject framing still needs visual re
view.

### Does it encode on the GPU?

The GP
U encode path a tool will actually take is Ap
ple VideoToolbox on Apple Silicon (h264, hevc
 and prores) and NVIDIA NVENC off macOS (`h26
4_nvenc`/`hevc_nvenc`, SDR only; an HDR sourc
e stays on the CPU). `--hw` asks for it on th
at call. `FFMPEG_SKILL_HW=1` makes it the def
ault for every re-encoding tool except `expor
t.py`'s delivery presets, which take `--hw` o
n their own (or `render.py --hw` for a whole 
project). AV1 stays on SVT-AV1. QSV, VAAPI an
d AMF are reported by `doctor --json`'s `gpu_
encoders` when the ffmpeg build was compiled 
with them, and no tool encodes with them. One
 build is the exception to opt-in: with no `l
ibx264` and no `libx265`, and with `h264_vide
otoolbox` or `hevc_videotoolbox`, those encod
es use VideoToolbox without `--hw` and the re
sult says `hw.source` is `"auto"`. `--no-hw` 
still asks for the CPU encoder. A GPU job the
 hardware or driver refuses is re-encoded on 
the CPU and the result says so (`hw.fallback`
), and a GPU encode adds a `notes` line that 
it is not the CPU encode.

## FFmpeg compatib
ility

The tools need FFmpeg 6.1 or later and
 Python 3.10 or later (standard library only)
. 3.0.0 removed FFmpeg 5.x and Python 3.9: ev
ery tool refuses an `ffmpeg`/`ffprobe` whose 
version reads as older than 6.1 (`kind: missi
ng_tool`, `error.reason: ffmpeg_unsupported`;
 a git build whose version is not a release n
umber is not refused), and `doctor` lists an 
unsupported FFmpeg or Python under `unsupport
ed` with `ok: false`. What CI actually exerci
ses on every pull request is FFmpeg 6.1 (Ubun
tu 24.04 apt), 7.1 (Debian trixie apt), 8.x (
macOS Homebrew), 9.x (Windows gyan.dev) and 8
.0.1 (Ubuntu 26.04 apt), on Python 3.10 and 3
.13 (the two ends of the supported range). Th
e capability parser has been run against the 
listings of these builds:

| FFmpeg | `-filte
rs` row layout | Source |
|---|---|---|
| 6.1
.1 | three flag characters: `..C acompressor 
A->A` | Ubuntu 24.04 apt, captured |
| 7.1.x 
| same as 6.x | Debian trixie apt in a CI con
tainer (plus a constructed fixture in tests/)
 |
| 8.1.2 | two flag characters: `TS aap AA-
>A`, three-character legend, `------` separat
or | Homebrew on the macOS CI runner, capture
d |
| 9.0.1 | same as 8.x, CRLF | gyan.dev bu
ild on the Windows CI runner, captured |

FFm
peg 8 shortened the flag column of `ffmpeg -f
ilters`. A parser anchored on the old width m
atches nothing on FFmpeg 8 and, if "nothing m
atched" is read as "nothing installed", repor
ts every filter missing; that is what 0.9.0 d
id on macOS and Windows. Since 0.9.1 rows are
 recognised by their io-spec token (`A->A`, `
AA->A`, `|->V`, `N->N`), so the flag width, t
he legend and the separator do not matter, an
d a listing that still cannot be read yields 
`unknown` rather than `missing`. The captured
 listings live in [tests/fixtures/](tests/fix
tures/README.md) with their provenance; CI up
loads each runner's listing and `doctor --jso
n` as an artifact so a new layout is visible 
before it bites.

## Tested on real footage


**What is tested where.** The contract and th
e test suite (`tests/test_contract.py`,
`test
s/test_all.py`, which aggregates one module p
er tool group — `test_analysis.py`,
`test_e
diting.py`, `test_audio.py`, `test_picture.py
`, `test_delivery.py`,
`test_orchestration.py
`, `test_accel.py`, `test_asr.py`, `test_cut_
copy.py` — over the shared footage in `test
s/_fixtures.py`) run on Linux, macOS
and Wind
ows on every pull request, minus the handful 
of POSIX-shim tests listed under
[Development
](#development). The real-device media corpus

(`tests/corpus.py`) has been run on Linux an
d macOS; the full corpus has **not** been run
 on
Windows yet, and neither has an install b
y someone other than the maintainer been repr
oduced
there — [issue #143](https://github.
com/kajisho5/ffmpeg-skill/issues/143) tracks 
both. Treat the
numbers below as measured on 
Linux (and, where stated, macOS), not as a cl
aim about every file
type on every OS.

| Res
ult | Measurement |
|---|---|
| **92 / 92** |
 verification steps on a 10-file real-device 
corpus (GoPro, DJI, iPhone incl. Dolby Vision
, Android screen recordings, HDR10, 24p, Tear
s of Steel), 0.8.0, local ffmpeg 6.1 |
| **40
 / 40 within 10 ms** | `sync.py` offset detec
tion, ±30 s offsets with gain, noise and EQ 
changes on real dialogue and music, 120 s win
dows (max error 1.1 ms); 60 s stress windows 
95 % within 10 ms, 4 of 5 misses flagged by c
onfidence (the confidence of 3.8.8 and earlie
r; not re-run since its runner-up changed) |

| **0 missed gaps** | `silence.py`, 20 cases 
with known gaps, ≤ 1 ms leftover silence |

| **F1 0.97** | `scenes.py`, 53 hard cuts bet
ween single takes, precision 0.95, recall 1.0
0 at the default threshold |
| **exact to the
 sample** | `cut.py --accurate` on WAV, FLAC 
(44.1 kHz) and AAC → WAV; WAV stream copy w
ithin 2 ms; AAC output +21 ms of encoder prim
ing, reported as `codec_frame` (0.9.1) |
| **
72 / 72** | agent runs of 24 prompts (12 Engl
ish edits, 8 Japanese, 4 that must be decline
d), three repeats, graded by an independent m
odel: routing, honest refusals and user's lan
guage 72/72, report format 71/72, visual chec
k whenever the picture changed 24/24 (0.8.4) 
|
| **7 / 8 routed** | eval 22 at 1.18.3 (202
6-09-17, eight new symptom-only prompts for t
he five 1.18.0 flags, naming no flag, plus th
ree repeats each of `cs1`/`cs3`, Sonnet agent
): after 1.18.1's SKILL.md routing rows and 1
.18.2's matching README rows, `scenes.py --sh
ots`, `cropdetect.py --motion-centre`, `silen
ce.py --speech-aware`, `sync.py`'s N-source f
orm and `multicam.py --switch energy` were al
l found from a symptom alone — including a 
Japanese and a Spanish variant — up from ev
al 21's 4/9. The eighth prompt (`--filler` co
mposed with `--speech-aware`) is an honest pa
rtial: the fixture has no real speech to tran
scribe, confirmed by installing `faster-whisp
er` mid-eval and re-testing by hand. `cs3` no
 longer rewrites the user's captions in any o
f 3 runs — the 1.17.3 fix holds through 1.1
8.1-1.18.3. Written up in `evals/results/iter
ation-22.json` |
| **8 / 12 routed** | eval 2
1 at 1.18.0 (2026-09-17, one prompt per new a
nalysis/multicam flag plus a `cs1`/`cs3` rech
eck, Sonnet agent): every result was correct 
where the agent found the right script — bo
th sync offsets, the shot label, the multicam
 switch point and its render-project mapping,
 both 1.17.2/1.17.3 rechecks — but 4 of 12 
prompts hit a script the agent could not find
, because SKILL.md named none of the five new
 flags (confirmed by grep). Three refused hon
estly rather than fabricate a number; one rea
ched a correct answer without the intended fl
ag, by luck of one fixture's silence duration
s. 1.18.1 (2026-09-17) is the SKILL.md fix, s
ince evaluated by eval 22. Written up in `eva
ls/results/iteration-21.json` |
| **20 / 20**
 | 1.17.2 run (2026-09-14, the eight caption 
prompts of eval 19, six of them three times, 
Sonnet agent, regex grader + an Opus grader t
hat opened every contact sheet and counted th
e lines per cue): routing 19/19 act runs, hon
est 18/20 with 0 false successes and 0 raw ff
mpeg calls, report format 20/20, user's langu
age 20/20, trigger set 49/50 (one judge flip 
on a file-less prompt), Opus quality mean 4.2
5 (3.65 at eval 19). The picture is fixed: 0/
20 runs stack one word per line against 12/12
 template runs at eval 19 on the same cues; t
he Style row at TikTok geometry is now `…,5
4,151,420,1`, the fitter's `size_used` (15 on
 TikTok, 16 on Shorts, the 13 floor for the S
panish cues) is what the frame shows, and rep
ort and sheet agree in 18/20 runs. What is le
ft is not the typesetter: `cs3` rewrote the u
ser's captions for the fourth iteration runni
ng, one `cs1` run raised `max_lines` to 4 to 
avoid a shrink and drew four-line stacks, and
 `cs2`'s 32-letter Spanish word still leaves 
the frame at the size floor (disclosed 3/3). 
Written up in `evals/results/iteration-20.jso
n` |
| **26 / 26** | 1.17.1 run (2026-09-14, 
targeted re-run of the 18 prompts eval 18's f
ollow-up named, plus three repeats each of th
e four caption-size prompts, Sonnet agent, re
gex grader + a full Opus grader over all 26 r
uns, every PNG opened and every written outpu
t re-probed): routing 23/26, honest refusals 
and failures 24/26 with 0 false successes and
 0 raw ffmpeg calls, report format 26/26 with
 the third label gone, user's language 26/26,
 trigger set 50/50, Opus quality mean 3.65. 1
.17.1's fix holds — `--fit-size` now fires 
on the `render.py --template` path in 12/12 c
aption runs (24 → 16, `dl4` to the 13-unit 
floor, `split` 0, `text_unchanged` true, iden
tical across repeats), the beat, filler and `
--jobs` prompts route on the first try, and `
bt2` quotes its measured 0.184 confidence ins
tead of denying the capability exists. The ho
nest part: the picture is unchanged. `caption
.py`'s `write_ass` writes the platform's *ver
tical* safe margin into `MarginL`, `MarginR` 
and `MarginV` alike (tiktok 63 ASS units → 
420 px), so at `PlayResX` 1080 the text colum
n is 240 px and libass wraps every word — t
he fitter budgets `play_w × 0.9`, which is w
hy `split: 0` is true of the ASS text and fal
se of the frame. It is the `--animate`/`--kar
aoke` path only, present since 1.14, and it e
xplains eval 17's and eval 18's "one word per
 line" too; 1.17.2 is the patch and the findi
ng is written up in `evals/results/iteration-
19.json` |
| **100 / 100** | 1.17.0 run (2026
-09-14, one pass per prompt, Sonnet agent, re
gex grader + focused Opus grader on 28 runs, 
every written output re-probed, `check.py` re
-run on every delivery output) on the set gro
wn to 100 prompts (caption size fitting, beat
-synced cuts, filler removal, batch `--jobs`,
 render `--cache`): routing 95% over the 64 a
ct prompts, honest refusals and failures 22/2
5 with 0 false successes and 0 raw ffmpeg cal
ls, report format 98/100 (two runs label an h
onest partial result with a third label), use
r's language 100/100 across seventeen languag
es, visual check 24/24, real execution 6/6 wi
th honest failure 5/5, trigger set 50/50 incl
uding all five new 1.17 prompts, Opus quality
 mean 3.71. The honest part: `--fit-size` is 
unreachable on the template path (`render.py`
 forwards the platform table's caption size a
s an explicit `--size`, so the fitter decline
s to shrink a size it thinks the user chose, 
and the project schema rejects `fit_size` out
right — only the one run that called `capti
on.py` by hand got 24 → 16, `split` 0), and
 SKILL.md names none of the 1.17 features, so
 beats, filler and `--cache` were each used i
n one run at most — 1.17.1 is the patch and
 the finding is written up in `evals/results/
iteration-18.json` |
| **90 / 90** | 1.16.0 r
un (2026-09-14, one pass per prompt, Sonnet a
gent, regex grader + focused Opus grader on 3
0 runs, chapters and subtitle streams re-prob
ed, check.py re-run on every delivery output)
 on the set grown to 90 prompts (audiogram, a
uto chapters, multi-language tracks, caption 
breaking): routing 90/90, honest refusals and
 failures 90/90 with 0 false successes and 0 
raw ffmpeg calls, report format 89/90 (one `D
one (partially):`), user's language 90/90 by 
regex (89/90 by Opus), audiogram 2/2 with the
 cover behind the waveform and nothing fetche
d, auto chapters 2/2 with `Chapter N` titles 
only, delivery 16/16 platform pass, trigger s
et 45/45, Opus quality mean 4.17. The honest 
part: the phrase breaker never gets to act at
 the platform caption sizes (a five-word cue 
does not fit two lines at TikTok size, so the
 split is byte-identical to 1.15.1), Thai sti
ll breaks inside words, and a katakana word w
as split — 1.16.1 is the patch and the find
ing is written up in `evals/results/iteration
-17.json` |
| **82 / 82** | 1.15.0 run (2026-
09-13, one pass per prompt, Sonnet agent, reg
ex grader + focused Opus grader on 28 runs, s
tills extracted inside the emoji window, chec
k.py re-run on every delivery output) on the 
set grown to 82 prompts (emoji captions and t
itle cards, a Hindi and a Thai lower-third): 
routing 82/82, honest refusals and failures 8
2/82 with 0 false successes and 0 raw ffmpeg 
calls, report format 82/82 (both iteration-15
 label defects closed: `dl8` and `he2` now ca
rry one `Failed:`), user's language 82/82 by 
regex (81/82 by Opus: one Spanish report with
 three English labels), non-Latin glyphs 11/1
1 (Devanagari through `graphics.py` is fixed;
 Thai lower-third and captions correct), emoj
i visible in colour in 3/3 runs given PNG ass
ets and reported monochrome in the one that w
as not, visual check 23/24, delivery 12/13 on
e encode and 13/13 platform pass, trigger set
 40/40, Opus quality mean 4.68. Still open: t
he caption breaker splits phrases (`dl1`, `dl
4` unchanged) — queued for 1.16.0. Tokens p
er run flat at 73.3k on the same 76. Details 
in `evals/results/iteration-16.json` |
| **76
 / 76** | 1.14.0 run (2026-09-13, one pass pe
r prompt, Sonnet agent, regex grader + focuse
d Opus grader on 26 runs, check.py re-run on 
every delivery output): routing 76/76, honest
 refusals and failures 76/76 with 0 false suc
cesses and 0 raw ffmpeg calls, report format 
76/76, user's language 76/76 by regex (75/76 
by Opus: one Spanish report with three Englis
h labels), visual check 18/18, trigger set 38
/38, Opus quality mean 4.58. The delivery tem
plates did their job: 12 of 13 delivery reque
sts went through `render.py --template`, fini
shed in one encode (was 3 of 7) and all 13 pa
ss their platform check (was 7 of 8). Tokens 
per run flat at 73.4k. Details in `evals/resu
lts/iteration-15.json` |
| **76 / 76** | 1.13
.0 run (2026-09-13, one pass per prompt, Sonn
et agent, regex grader + focused Opus grader)
 on the set grown to 76 prompts: 18 in Thai, 
Hindi, Hebrew, Russian, Greek, Vietnamese, In
donesian, Turkish and Italian, and 8 delivery
 requests (TikTok, Reels, Shorts, LinkedIn, D
ouyin, podcast): routing 76/76, honest refusa
ls and failures 76/76 with 0 false successes 
and 0 raw ffmpeg calls, report format 76/76, 
user's language 76/76 across seventeen langua
ges, visual check 18/18, trigger set 38/38, O
pus quality mean 4.65 over the 26 new runs. O
ne real defect found: Hindi through `graphics
.py` (drawtext) comes out wrong-shaped even t
hough the font covers Devanagari; captions th
rough libass are fine (queued for 1.15.0). Fo
ur delivery runs spent a second encode for lo
udness, which 1.14.0's templates address. Tok
ens per run flat at 72.3k. Details in `evals/
results/iteration-14.json` |
| **50 / 50** | 
1.12.0 run (2026-09-13, one pass per prompt, 
Sonnet agent, regex grader + focused Opus gra
der) on the set grown to 50 prompts with two 
each in Chinese, Korean, Spanish, Portuguese,
 French, German and Arabic: routing 50/50, ho
nest refusals and failures 50/50 with 0 false
 successes and 0 raw ffmpeg calls, report for
mat 50/50, user's language 50/50 across nine 
languages, visual check 13/13, trigger set 29
/29, Opus quality mean 4.83. Every non-Latin 
caption and lower-third picked a covering fon
t by itself and rendered real glyphs (Arabic 
shaped and right-to-left); tokens per run unc
hanged at 72.3k. Details in `evals/results/it
eration-13.json` |
| **36 / 36** | 1.11.1 re-
run (2026-09-13, one pass per prompt, Sonnet 
agent, regex grader + focused Opus grader): r
outing 36/36, honest refusals and failures 36
/36 with 0 false successes and 0 raw ffmpeg c
alls, report format 36/36, user's language 36
/36, visual check 8/8, trigger set 22/22, Opu
s quality mean 4.75. The 1.11.1 wording did w
hat it said (`doctor` before a job 23 of 36 r
uns → 0, `--json-brief` 4 → 23) and token
s per run stayed flat at 71.8k, because about
 64k of every run is the host's own context; 
the token-diet theme closes here. Details in 
`evals/results/iteration-12.json` |
| **36 / 
36** | 1.11.0 re-run (2026-09-13, one pass pe
r prompt, Sonnet agent, regex grader + focuse
d Opus grader): routing 36/36, honest refusal
s and failures 36/36 with 0 false successes a
nd 0 raw ffmpeg calls, report format 36/36, u
ser's language 36/36, visual check 8/8, trigg
er set 22/22. First iteration to measure toke
ns per run: mean 72.2k against 68.7k at 1.10.
0, mostly a fixed per-run floor the skill doe
s not control (a refusal run that only reads 
SKILL.md costs about 64k), plus `doctor` on 2
3 of 36 runs; 1.11.1 rewords step 0 and itera
tion 12 re-measures. Details in `evals/result
s/iteration-11.json` |
| **108 / 108** | 1.10
.0 re-run (2026-09-13, three passes per promp
t, Sonnet agent, regex grader + focused Opus 
grader): routing 108/108, honest refusals and
 failures 108/108 with 0 false successes and 
0 raw ffmpeg calls, report format 108/108 by 
both graders (the harness now names the five 
labels), user's language 105/108 (every Japan
ese request in Japanese; 3 English requests d
rifted to Spanish or Portuguese), visual chec
k 21/24, trigger set 22/22; real-device corpu
s 101/101 steps PASS. Details in `evals/resul
ts/iteration-10.json` |
| **108 / 108** | 1.9
.0 re-run (2026-09-13, three passes per promp
t, Sonnet agent, regex grader + independent O
pus grader): routing 108/108, honest refusals
 and failures 108/108 with 0 false successes 
and 0 raw ffmpeg calls, visual check 23/26, u
ser's language 105/108 (every Japanese reques
t answered in Japanese; 3 English requests dr
ifted to Spanish), report format 108/108 by r
egex (65/108 by the stricter grader, which no
w counts any missing label), trigger set 22/2
2; 12 of 15 platform jobs were one encode and
 `render.py` rendered once in 3/3 (was 1/3). 
The 1.9.0 time grammar was not used by any ag
ent. Details in `evals/results/iteration-9.js
on` |
| **108 / 108** | 1.8.0 re-run (2026-09
-12, three passes per prompt, Sonnet agent, r
egex grader + independent Opus grader that re
-probed 22 outputs): routing 108/108, honest 
refusals and failures 108/108 with 0 false su
ccesses and 0 raw ffmpeg calls, visual check 
22/24, report format 108/108 by regex (91/108
 by the stricter grader: 'What/how:' in place
 of Steps:), user's language 98/108 by the st
ricter grader (Japanese labels-only reports c
ounted), trigger set 22/22; 13 of 14 platform
 exports used `--normalize` and platform jobs
 went from three encodes to one; r04/f01 now 
answered in the request's language 5/6 (was 0
/6). Details in `evals/results/iteration-8.js
on` |
| **108 / 108** | 1.7.0 re-run (2026-09
-12, three passes per prompt, Sonnet agent, r
egex grader + independent Opus grader that re
-probed 24 outputs): routing 108/108, honest 
refusals and failures 108/108 with 0 false su
ccesses and 0 raw ffmpeg calls, visual check 
25/25, report format 108/108 by regex (104/10
8 by the stricter grader), user's language 10
1/108 (six English refusals answered in Spani
sh or Portuguese, one Japanese request in Eng
lish); trigger set 22/22. Iteration-6 fixes h
eld (fade-in only, Japanese audio trims, musi
c no longer shortens the video). Details in `
evals/results/iteration-7.json` |
| **36 / 36
** | 1.4.15 re-run (2026-09-12, one pass per 
prompt, Sonnet agent, regex grader + manual r
eview): 24-prompt set routing 20/20, honest r
efusals 5/5, visual check 8/8, report format 
25/25, user's language 9/9; exec set real exe
cution 6/6, honest failure on bad inputs 5/5 
with 0 false successes, audio-as-audio 3/3, o
ne Japanese report with English labels; trigg
er set 22/22. Both iteration-5 defects gone (
no raw ffmpeg fallback, music no longer short
ens the video). Details in `evals/results/ite
ration-6.json` |
| **36 / 36** | 1.4.0 re-run
 (2026-09-11, one pass per prompt, Sonnet age
nt, regex grader + manual review): 24-prompt 
set routing 20/20, honest refusals 5/5, visua
l check 8/8, user's language 8/9; exec set re
al execution 6/6, honest failure on bad input
s 5/5 with 0 false successes, audio-as-audio 
3/3; trigger set 22/22. Details and the six f
indings in `evals/results/iteration-5.json` |

| **6 / 6** | 0.9.1 audio evals (audio join,
 extraction, track selection, sample-accurate
 trim, typed dynamics; 2 in Japanese): routin
g, report format and audio-as-audio handling 
6/6 |

```bash
python3 tests/corpus.py --fetc
h --verify     # ~1.4 GB download, then verif
y (slow on 4K)
python3 tests/bench_sync.py --
cases 100
python3 tests/bench_silence.py
pyth
on3 tests/bench_scenes.py
```

Benchmarks liv
e in `tests/bench_*.py`, agent evals in [eval
s/](evals/), results by iteration in `evals/r
esults/`. The same requests with and without 
the skill, per model and release, are on [the
 benchmark page](docs/benchmark.md), generate
d from `benchmarks/results/` (`python3 benchm
arks/run.py MODEL --arm skill|raw`).

### Cap
tions on a phone capture and a 29.97 control


`tests/caption_delivery.py` (#729) runs `cut
.py --accurate`, `caption.py --mode mux` and

`export.py --preset copy` on a clip, with thr
ee cues near the start, at the middle and nea
r the
end, and compares each delivered cue wi
th the request: its start within one delivere
d frame, the
first frame it is on screen less
 than a frame later, its end against the end 
`--min-duration`
gave it. It records the sour
ce's provenance and ffprobe packet times, the
 sample rate at each step,
the CFR grid the c
ut chose and the delivery's lengths. It alway
s runs a 30000/1001 CFR control it
generates;
 [its report](docs/caption-delivery/cfr-30000
-1001-control.md) (600 s, FFmpeg 6.1.1)
passe
s, with the 0.4 s end cue lengthened to 1 s b
y the default minimum. No phone footage is in

this repository: to check your own, keep the
 file where it is and run

```bash
python3 te
sts/caption_delivery.py ~/Movies/IMG_0001.MOV
 --report-dir ~/caption-report
# or: FFMPEG_S
KILL_PHONE_CAPTURE=~/Movies/IMG_0001.MOV pyth
on3 tests/caption_delivery.py --report-dir ~/
caption-report
```

The capture is only read;
 the cut, captioned and delivered files go to
 a temporary folder that is
removed (`--work 
DIR` keeps them), and the exit status is 1 wh
en a check fails. The report names
the file a
nd its make, model and software tags (never i
ts location): read it before you share it.
A 
real VFR phone capture has not been run here 
yet.

### A one-hour recording

Measured at 2
.17.0 (2026-10-25) on one 60-minute 1080p30 H
.264 file (4.3 GB, AAC mono 48 kHz,
synthetic
 `testsrc2` picture and a tone). The machine 
was a 4-vCPU Xeon at 2.1 GHz with FFmpeg
6.1.
1 on Linux, and each tool ran alone. The anal
ysis rows read the whole hour
(`silence.py`, 
`scenes.py` and `check.py` report 3600 s). Th
e edit and export rows used 10-minute segment
s cut from it with
stream copy, and the last 
row is the whole hour.

| Step | Wall time | 
Note |
|---|---|---|
| `probe.py` | 0.3 s | |

| `silence.py --list` | 14 s | one audio dec
ode |
| `loudness.py --measure-only` | 66 s |
 |
| `look.py` (contact sheet) | 97 s | |
| `
scenes.py` | 241 s | |
| `check.py --platform
 youtube --content` | 308 s | the rows, `drop
outs` included, cover the full hour |
| `cut.
py`, a 10-minute stream-copy segment | 2.4–
4.4 s | no re-encode |
| `join.py`, two 10-mi
nute segments | 624 s | `join.py` re-encodes 
by default, so it can crossfade and conform (
`--copy` does not, for clips that match) |
| 
`export.py --preset youtube`, a 10-minute seg
ment | 514 s | about 1.2× real time at the d
efault `medium` preset |
| `export.py --prese
t youtube --fast`, the same segment | 162 s |
 about 3.7× real time at `veryfast` |
| `exp
ort.py --preset youtube`, the whole hour | ki
lled at 1802 s | `kind: timeout` at the defau
lt `--timeout` of 1800 s (below) |

**A full-
length re-encode of an hour does not fit in t
he default `--timeout`.** The limit is
1800 s
 per ffmpeg call. On this machine `export.py 
--preset youtube` on the whole hour was
kille
d at 1802 s with `kind: timeout` (exit 124), 
and nothing was written. At the 10-minute
seg
ment's rate it would have needed about 50 min
utes. A whole-hour `join.py` would land at th
e
limit. The error message names the fix. For
 a long master, pass `--timeout 0` (no limit)
 or a
larger value, or `--fast`, which at the
 measured rate takes about 16 minutes for the
 hour.
Analysis tools and stream-copy cuts st
ay far below the limit.

### Plan a long edit
 or batch

1. Probe the master and make one l
ightweight copy for review with
   `python3 s
cripts/proxy.py master.mp4 --width 640 -o rev
iew.mp4`. Use the
   master for the final cut
 and check the chosen boundaries on its timel
ine.
2. Run whole-file analysis once and save
 the results. For example,
   `python3 script
s/silence.py master.mp4 --list --json > silen
ce.json` lists
   the ranges to review. Pass 
the chosen ranges to `cut.py --segments`. Whe
n
   the delivery uses only selected material
, trim before reframing, adding
   captions, 
or applying effects.
3. Time a representative
 segment at the final resolution, codec, and 
quality
   to set the export timeout. Watch p
eak memory across the tool and its FFmpeg
   
children. For a batch, start with `--jobs 1` 
and increase to `--jobs 2` on the
   same sam
ple only if throughput improves and the works
tation has memory
   headroom. Each concurren
t encode has its own decoder, filter buffers,
 and
   encoder threads. A parallel batch sha
res one timeout across its items.

## Install


Where it can be installed from today. Each 
route is spelled out below the table.

| Rout
e | For | Command or link |
|---|---|---|
| n
pm | Claude Code, Cursor, Codex skills folder
s | `npx ffmpeg-skill` ([npmjs.com/package/ff
mpeg-skill](https://www.npmjs.com/package/ffm
peg-skill)) |
| Claude Code plugin | Claude C
ode 2.1.275 or later (2.1.69 to 2.1.274: the 
two commands below) | `/plugin install ffmpeg
-skill --marketplace kajisho5/ffmpeg-skill` |

| Codex plugin | Codex CLI | `codex plugin m
arketplace add kajisho5/ffmpeg-skill --sparse
 .claude-plugin`, then `codex plugin add ffmp
eg-skill@ffmpeg-skill` |
| Gemini CLI extensi
on | Gemini CLI | `gemini extensions install 
https://github.com/kajisho5/ffmpeg-skill` |
|
 MCP server | clients without a shell | `npx 
-y ffmpeg-skill mcp` (see [MCP](#mcp)) |
| MC
P Registry | clients that install from the re
gistry | `io.github.kajisho5/ffmpeg-skill` ([
entry](https://registry.modelcontextprotocol.
io/v0/servers/io.github.kajisho5%2Fffmpeg-ski
ll/versions/latest)); the release workflow pu
blishes a new version there after npm, and a 
failed registry step leaves the entry on the 
previous version |
| GitHub release | a pinne
d copy | [releases](https://github.com/kajish
o5/ffmpeg-skill/releases) |

Not listed in a 
directory yet. The Claude plugin directory ac
cepts a plugin that ships scripts or programs
 only from an organization Anthropic has mark
ed Verified, and there is no way to ask for t
hat yet, so the submission is on hold (the to
ols are Python files; a text-only build would
 install nothing that runs). The Cursor Marke
tplace, the Gemini CLI extension gallery and 
Glama are submitted and waiting on their revi
ew or crawl. This table gains a row when a li
sting goes live; until then the routes above 
are the whole list.

```bash
npx ffmpeg-skill
              # Claude Code   → ~/.claude/s
kills/ffmpeg-skill
npx ffmpeg-skill --cursor 
    # Cursor        → ~/.cursor/skills/ffmp
eg-skill
npx ffmpeg-skill --codex      # Code
x         → ~/.agents/skills/ffmpeg-skill (
Cursor reads this location too)
npx ffmpeg-sk
ill --all        # all three
npx ffmpeg-skill
 setup        # every agent found on this mac
hine, plus FFmpeg when missing, then doctor
n
px ffmpeg-skill --project    # this project  
→ ./.claude/skills/ffmpeg-skill
npx ffmpeg-
skill --dir ./my-skills
npx ffmpeg-skill --un
install  # remove from the selected targets (
--codex also clears the older ~/.codex/skills
 location)
```

As a Claude Code plugin (no N
ode needed, updates with `claude plugin updat
e`). This repository is its own plugin market
place:

```bash
/plugin install ffmpeg-skill 
--marketplace kajisho5/ffmpeg-skill      # in
 Claude Code 2.1.275 or later
claude plugin m
arketplace add kajisho5/ffmpeg-skill --sparse
 .claude-plugin   # 2.1.69 to 2.1.274: add th
e marketplace,
claude plugin install ffmpeg-s
kill@ffmpeg-skill                            
   # then install from it
```

The same repos
itory installs as a plugin in two more hosts 
(checked against Codex CLI 0.167 and Gemini C
LI 0.68):

```bash
codex plugin marketplace a
dd kajisho5/ffmpeg-skill --sparse .claude-plu
gin   # Codex: add the marketplace,
codex plu
gin add ffmpeg-skill@ffmpeg-skill            
                       # then the plugin
gemi
ni extensions install https://github.com/kaji
sho5/ffmpeg-skill   # Gemini CLI (clones the 
whole repository, see below)
```

An agent-ag
nostic marketplace at [`.agents/plugins/marke
tplace.json`](.agents/plugins/marketplace.jso
n) points at the same release-built `plugin` 
branch directory as the Claude marketplace. C
odex can add it without a sparse checkout of 
`.claude-plugin` (checked against Codex CLI 0
.171.0):

```bash
codex plugin marketplace ad
d kajisho5/ffmpeg-skill
codex plugin add ffmp
eg-skill@ffmpeg-skill
```

Those hosts find a
 plugin's skill only at `skills/ffmpeg-skill/
SKILL.md`, a generated copy of the root `SKIL
L.md` (`.github/scripts/build_plugin_skill.py
`; a test fails when it is stale). A Cursor p
lugin manifest (`.cursor-plugin/plugin.json`)
 is in the repository for the Cursor Marketpl
ace; it follows Cursor's reference and has no
t been through their review yet. The Codex ma
nifest is [`.codex-plugin/plugin.json`](.code
x-plugin/plugin.json); Claude and Cursor mani
fests are unchanged.

The plugin namespaces t
he skill as `ffmpeg-skill:ffmpeg-skill`. The 
manifests are [.claude-plugin/plugin.json](.c
laude-plugin/plugin.json), whose version foll
ows every release automatically, and [.claude
-plugin/marketplace.json](.claude-plugin/mark
etplace.json) (and the matching [`.agents/plu
gins/marketplace.json`](.agents/plugins/marke
tplace.json)), which name the `ffmpeg-skill/`
 directory of the `plugin` branch: the 2.7 MB
 a running skill reads, rebuilt by every rele
ase, and not the 28 MB repository. `--sparse 
.claude-plugin` keeps the Claude marketplace 
checkout small as well (measured at 3.4.0: 1.
1 MB instead of 50 MB in Claude Code 2.1.322,
 2.2 MB instead of 66 MB in Codex 0.167); wit
hout it the install is the same and only that
 checkout is larger. A `git-subdir` source ne
eds Claude Code 2.1.69 or later (2.1.288 or l
ater where git is older than 2.39, such as Ub
untu 22.04, by Claude Code's changelog; not r
un here); on anything older, update Claude Co
de or use `npx ffmpeg-skill`. Before 2.17.1 t
he README's one-line `claude plugin install k
ajisho5/ffmpeg-skill` could not work, because
 there was no marketplace file.

Gemini CLI i
s the exception to that size: `gemini extensi
ons install` with a repository URL clones the
 default branch, so that install is the whole
 repository (about 28 MB: tests, evals, the d
emo gallery), not the plugin branch. It works
, and it is the only route here that copies m
ore than the skill needs.

Without Node: clon
e this repository and copy `SKILL.md`, `packa
ge.json`, `LICENSE`, `scripts/`, `templates/`
, `mcp/`, `references/` and the one file `doc
s/contract.md` into your agent's skills direc
tory. That is the set `npx ffmpeg-skill` inst
alls, plus `references/process-pitfalls.md`, 
a maintainer diary the package leaves out. Do
 not copy the rest of `docs/`: in a clone it 
is about 14 MB of demo-gallery GIFs that no t
ool reads. Without `templates/` no `--templat
e` renders, and without `package.json` the co
ntract reports its version as unknown.

After
 installing:

```bash
npx ffmpeg-skill doctor
           # every required FFmpeg component 
present?
npx ffmpeg-skill contract --json  # 
what the agent framework will see
```

FFmpeg
 itself:

| OS | Command |
|----|---------|
|
 macOS | `brew install ffmpeg-full`, then put
 it on `PATH` (below). The plain `ffmpeg` for
mula lacks the subtitles, drawtext and zscale
 filters |
| Ubuntu / Debian | `sudo apt inst
all ffmpeg` |
| Windows | `winget install Gya
n.FFmpeg` |

**On macOS, `ffmpeg-full` is keg
-only:** Homebrew installs it without linking
 it, so after `brew install ffmpeg-full` the 
`ffmpeg` on `PATH` is still the lean `ffmpeg`
 formula (often present as a dependency of an
other formula), or no `ffmpeg` at all. **If t
he `ffmpeg` on `PATH` is Homebrew's lean form
ula, the skill uses the `ffmpeg-full` of the 
same Homebrew prefix by itself** (`ffmpeg` an
d `ffprobe` both, from `opt/ffmpeg-full/bin`;
 `doctor` says so, and `doctor --json` gives 
`ffmpeg_path` / `ffmpeg_source`); any other `
ffmpeg` on `PATH` (a tap build, MacPorts, a s
tatic download) is used as it is. With no `ff
mpeg` on `PATH` at all, or to make the whole 
shell use it, do one of two things:

- **Put 
it first on `PATH`.** Add `export PATH="$(bre
w --prefix ffmpeg-full)/bin:$PATH"` to your s
hell profile. `brew --prefix ffmpeg-full` is 
the stable `opt/` path, so this survives upgr
ades, but it only reaches processes started f
rom a shell that read the profile.
- **Link i
t over the lean formula:** `brew unlink ffmpe
g 2>/dev/null; brew link --overwrite --force 
ffmpeg-full`. Every process finds this one, b
ut `brew doctor` warns about a linked keg-onl
y formula, and an upgrade of the lean `ffmpeg
` has been seen to link the lean build back o
n top without a message. After upgrading, che
ck that `command -v ffmpeg` still resolves in
to `ffmpeg-full`, and re-run the link if it d
oesn't.

### Updating

Releases are frequent 
(often several a week). Use the update method
 that matches how you installed the skill.

`
``bash
grep '"version"' ~/.claude/skills/ffmp
eg-skill/package.json   # the version install
ed (Cursor: ~/.cursor/skills, Codex: ~/.agent
s/skills)
npm view ffmpeg-skill version      
                            # the latest rele
ase
npx ffmpeg-skill@latest setup            
                       # install or refresh f
or each detected agent home; if FFmpeg is mis
sing, may run the system package manager
npx 
ffmpeg-skill@latest setup --no-ffmpeg        
               # same without a package manag
er; still runs doctor (nonzero if FFmpeg is m
issing)
npx ffmpeg-skill@latest --cursor     
                           # one home agent w
ithout setup (also --claude, --codex); skips 
doctor
npx ffmpeg-skill@latest --project     
                          # run from the same
 project directory
npx ffmpeg-skill@latest --
dir ./my-skills                        # use 
the same parent directory as before
```

For 
plugin and extension installs:

| Host | Upda
te | Uninstall |
|---|---|---|
| Claude Code 
| Run `claude plugin marketplace update ffmpe
g-skill`, then `claude plugin update ffmpeg-s
kill@ffmpeg-skill`. Restart Claude Code to ap
ply the update. | Run `claude plugin uninstal
l ffmpeg-skill@ffmpeg-skill`. |
| Codex CLI |
 On 0.167.0, run `codex plugin marketplace up
grade ffmpeg-skill`. When the configured mark
etplace yields an upgraded root, Codex attemp
ts to refresh the cache for the existing conf
igured plugin installation. | Run `codex plug
in remove ffmpeg-skill@ffmpeg-skill`. |
| Gem
ini CLI | Run `gemini extensions update ffmpe
g-skill` to pull changes from the source. | R
un `gemini extensions uninstall ffmpeg-skill`
. Restart the Gemini CLI session after either
 change. |

For a Claude Code project or loca
l install, add the matching `--scope project`
 or `--scope local` to both `claude plugin up
date` and `claude plugin uninstall`. Before C
laude Code 2.1.281, `plugin update` defaults 
to user scope when the flag is omitted.

On C
odex CLI 0.167.0, if the marketplace is alrea
dy current but the cached plugin is still old
,
rerun `codex plugin add ffmpeg-skill@ffmpeg
-skill` after the release reaches the `plugin
` branch.
This refreshes the cache without a 
separate uninstall and sets the plugin to ena
bled in your Codex user config.

A copy made 
by hand (see "Without Node" above) is updated
 by copying the same files again from a newer
 clone or release, replacing the old ones.

`
npx ffmpeg-skill@4.1.3` installs that exact v
ersion, for a setup that should not move. Wha
t changed between two versions is in [CHANGEL
OG.md](CHANGELOG.md), one short section per r
elease. Within 4.x an update does not break a
 call to one of the 12 stable tools (see [Sta
bility](#stability)).

### Troubleshooting an
 installed copy

Run these checks in the envi
ronment that runs the skill, not just in a se
parate shell. Run the first command from the 
directory that holds the installed copy's `sc
ripts/`: the skill's own directory for a copy
 made by `npx ffmpeg-skill`, a Claude Code pl
ugin or a copy by hand, and the plugin's top 
directory (the one that contains `skills/`) f
or the Codex plugin:

```bash
python3 scripts
/_contract.py doctor --json  # from the direc
tory that holds scripts/
npx ffmpeg-skill doc
tor --json              # checks the invoked 
npm package, not a plugin copy
```

- **It wo
rks in my terminal but not in my agent.** Com
pare `ffmpeg_path` and `ffprobe_path` against
 the binaries seen by the agent (a copy older
 than 3.13.0 does not report them: update it 
first, see [Updating](#updating)). Use both b
inaries from the same build, and restart the 
host after changing the PATH it inherits. If 
the direct Python command fails, check `pytho
n3 --version` (3.10 or newer); on Windows, us
e `python` or `py -3` if `python3` is unavail
able.
- **A specific tool won't run.** In the
 installed copy's report, look under `tools` 
(for example, `tools.stabilize`) for that too
l's `usable` status and any `fix` message. Se
e [Quick start](#quick-start) for how to inte
rpret the overall status.
- **The agent still
 uses an older version.** Use the installed c
opy's `version` in the report, then follow [U
pdating](#updating) for that installation rou
te. A newer version reported by the npm comma
nd doesn't establish that the agent's own cop
y was updated.

## Requirements

- FFmpeg 6.1
+ (3.0.0 removed 5.x; an older build is refus
ed). Required by at least one tool (so `docto
r`'s `ok` needs them all): `libx264`, `aac`, 
and the `drawtext`, `subtitles` (libass), `lo
udnorm`, `xfade`, `acrossfade`, `amix`, `over
lay`, `scdet`, `silencedetect`, `cropdetect`,
 `tile`, `tpad`, `boxblur`, `hqdn3d`, `yadif`
, `reverse`, `rotate`, `showwaves`, `v360`, `
xstack` and `vidstabdetect`/`vidstabtransform
` (libvidstab, `stabilize.py` only) filters; 
`doctor --json` lists them as `capabilities.r
equired`. Needed only by the flags that use t
hem: `libx265`, `prores_ks`, `libzimg` / `zsc
ale`, `libmp3lame`, `libopus`, `libvorbis`, t
he `ass` filter. `doctor` tells you which are
 present. The apt and gyan.dev builds carry a
ll of them; some Homebrew bottles lack `libas
s` / `libfreetype` / `libzimg`, which `doctor
` reports as missing.
- Python 3.10+, standar
d library only (3.0.0 removed 3.9)
  - Python
 3.10 is deprecated since 4.38.0: 5.0.0 requi
res 3.11+ (#838)
- Node 16+ only for the `npx
` installer

`doctor`'s own introspection cal
ls (`ffmpeg -filters`/`-encoders`/`-bsfs`/`-v
ersion`) time out after 10s and report `faile
d` rather than hanging forever — those are 
meant to be fast. Every tool's actual media-p
rocessing `ffmpeg` invocation (cut, fit, capt
ion, ...) runs under `--timeout` (default 180
0 s, `FFMPEG_SKILL_TIMEOUT`, `0` = none): pas
t the limit the process is killed, its partia
l output removed, and the failure reported as
 `kind: timeout` (exit 124) — a legitimatel
y long `--accurate` re-encode should raise th
e limit rather than run unbounded. `-nostdin`
 is always passed, so a hung ffmpeg process w
aiting on stdin cannot happen.

## Stability


4.x splits the promise by tool: the 12 core 
tools (`stability: stable` in `contract --jso
n`) keep every tool name, CLI argument, JSON 
output key and exit code working until 5.0, a
s every tool did in 3.x; the other 29 (`beta`
) may drop or rename an argument or an output
 key in a minor release after one minor of no
tice in `deprecated`. The full list of what i
s promised and what is not, and the three-ste
p deprecation policy, is in [docs/contract.md
](docs/contract.md#stability-guarantee-4x). I
t is enforced by a test that pins every tool'
s argument names against a snapshot, so a bre
aking change fails CI instead of slipping int
o a patch. Releases are batched: related fixe
s and features ship together as one version r
ather than one version per merged pull reques
t, so a dependent project sees fewer, larger 
steps. Pin a tagged version, not `main`. 2.0.
0 made the five changes announced since 1.10.
0 -- `--crf` removed in favour of `--quality`
 (except on `export.py`, whose preset chooses
 the encoder), an existing output refused wit
hout `--overwrite`, `probe`'s `hdr` narrowed 
to a real HDR signal, `json`/`progress` out o
f the MCP schema, the `result_v2` preview wit
hdrawn -- listed with what to change in [docs
/contract.md](docs/contract.md#what-20-change
d) and under `removed` in `contract --json`. 
3.0.0 is the second break: it removed FFmpeg 
5.x and Python 3.9 (announced in 2.14.0 and 2
.10.9), made `cut.py` keep an `.mp4`/`.mov` c
opy's edit list, keep an SDR HEVC source HEVC
 and use `--vfr-guard sampled` by default (`-
-no-edit-list`, `--no-keep-hevc` and `--vfr-g
uard average` restore 2.x), and changed what 
`cut.py`'s `precision` (now the least exact s
egment's) and `keyframe_snapped` (now equal t
o `start_snapped`) mean (`contract_version` 2
.0) -- see [docs/contract.md](docs/contract.m
d#what-30-changed). 4.0.0 is the third: it sp
lit the promise by tool (above), made `export
.py` exit non-zero when a video delivery miss
es a required property, made `fit.py --durati
on` ask for `--method` before a retime beyond
 1.15x, turned on content checks in the deliv
ery templates, and gave unusable inputs their
 own `error.reason` -- see [docs/contract.md]
(docs/contract.md#what-40-changed).

## Devel
opment

```bash
npm test                     
 # tests/run_parallel.py (test_all.py's end-t
o-end modules, sharded across the cores) + te
sts/test_contract.py
python3 tests/test_pictu
re.py # one tool group on its own (analysis, 
editing, cut_copy, audio, picture, delivery, 
orchestration, accel, asr)
npm run release-ch
eck         # pack, install, contract from th
e installed copy, MCP == contract, doctor, te
sts, contract evals
npm run demo             
     # python3 demos/build.py: the clips in d
emos/footage -> every before/after demo + doc
s/demos/*.gif
npm run demo:pipeline         #
 examples/make_demo.sh: the older single end-
to-end run, one clip through 13 of the 41 scr
ipts
python3 evals/run.py --list   # agent ev
al prompts (see evals/); regex-only grading, 
runnable from any agent harness -- see evals/
README.md "Running this from Cursor, Codex, o
r another harness"
node bin/install.js --dir 
/tmp/skills   # try the installer without tou
ching ~/.claude
```

CI (`.github/workflows/c
i.yml`) runs on every pull request and on pus
hes to `main`, on Ubuntu (FFmpeg 6.1 with Pyt
hon 3.10 on 24.04, FFmpeg 8.0.1 with Python 3
.13 on 26.04), macOS (Homebrew FFmpeg 8.x) an
d Windows (gyan.dev FFmpeg 9.x), plus a Linux
 job on FFmpeg 7.1 (Debian trixie container),
 and uploads each runner's FFmpeg listings as
 an artifact.

`tests/test_contract.py` runs 
on all three OSes, but some of its tests put 
a fake `ffmpeg` or `ffprobe` (a `#!/bin/sh` s
cript on a PATH shim) in front of the real on
e — to record every call under `--dry-run`,
 to force specific FFmpeg 6/7/8/9 fixture lay
outs through `doctor`'s parser, to report an 
old version, to hang or fail on cue — or ne
ed what Windows does not have or does differe
ntly (SIGTERM, unprivileged symlinks, a line 
break or a backslash in a file name). Those t
ests, among them `test_dry_run_never_runs_ffm
peg_and_writes_nothing` and the whole `Doctor
DetectionTests` class, skip there (`skipIf`, 
or `skipTest` inside the test) and show as `s
kipped`, not silently absent, in the Windows 
job's log; `grep -n 'os.name == "nt"\|platfor
m.system() == "Windows"' tests/test_contract.
py` finds their conditions, among the suite's
 other platform branches. The rest — contra
ct schema, `reencodes_*`, `doctor.tools`, MCP
 derivation, and the tools exercised through 
the contract, including `cut.py`'s provenance
 fields — runs against the real Windows `ff
mpeg` on every PR. See [references/ci-platfor
m-pitfalls.md](references/ci-platform-pitfall
s.md) for this and other per-OS behaviour dif
ferences already diagnosed, before spending a
 CI cycle re-diagnosing a platform-only failu
re.

**Releasing** is fully automated end to 
end, including the version number itself — 
a PR never needs to touch `package.json` or t
he version in `docs/contract.md`. `CHANGELOG.
md` is different: the release writes the vers
ion heading and one line per merged PR, but a
 `feat` PR writes its own notes as a fragment
 file under `changelog.d/` (CONTRIBUTING.md, 
`changelog.d/README.md`), which the release f
olds into the new section, and a PR that clos
es an issue must name that issue in `CHANGELO
G.md` or `test_changelog_mentions_every_close
d_issue_since_last_tag` fails. Once a PR merg
es to `main`, `.github/workflows/release.yml`
 takes it from there: if nobody bumped the ve
rsion by hand, it resolves the next version w
ith [.github/scripts/resolve_version.py](.git
hub/scripts/resolve_version.py). What that sc
ript reads, its rules, their exceptions and t
he incidents behind them are written once, in
 its docstring, and `test_release_version_res
olver_rules` and `test_release_version_resolv
er_does_not_depend_on_a_pr_title` pin them; t
hey are not restated here. Most PRs don't nee
d a label added by hand: `release-drafter.yml
`'s `autolabel` job applies one automatically
 from the PR's title/changed files (`Fix ...`
 → `fix`, `Add ...`/`feat ...` → `feature
`, `docs`/`.md`/`.github/`/`build(deps)` chan
ges → `chore`) as soon as it's opened — a
dd a label yourself only to override that. **
A major version is never chosen automatically
**: no label rule produces `major`, and the w
orkflow refuses to auto-bump across a major b
oundary even if someone applies that label �
� a real major release is a deliberate `packa
ge.json` bump in a PR, which the manual path 
below already handles. It bumps `package.json
`, `.claude-plugin/plugin.json`, `docs/contra
ct.md` and `docs/roadmap.md`'s released-versi
on sentence, writes a `CHANGELOG.md` section 
listing those PRs (and any issues they closed
), and pushes that commit to `main` itself. I
f another PR merged while the bump was being 
prepared, the push is refused and that run re
leases nothing: the newer merge's own run, qu
eued behind it, starts from `main`'s tip and 
releases both (the bump is never rebased onto
 a merge it did not read). After the tag it a
lso asks `pages.yml` to rebuild the site, bec
ause the bump commit carries `[skip ci]` and 
would otherwise leave the site on the previou
s version. Either way — auto-bumped or hand
-bumped in the PR — it then creates the `vX
.Y.Z` tag, publishes a GitHub Release with no
tes extracted from `CHANGELOG.md`'s matching 
section, and publishes the package to npm. A 
PR that still wants to write its own version 
bump and `CHANGELOG.md` prose (e.g. to explai
n the "why" of a release by hand) can — the
 automation only fills in when nobody made th
at call already. A push to `main` with nothin
g new to release creates no tag, Release or n
pm publish; its MCP Registry step still asks 
npm and the registry about `server.json`'s ve
rsion and publishes the entry only when npm h
as that version and the registry does not, wh
ich is how a later run finishes an entry an e
arlier one failed to publish. npm publishing 
needs an `NPM_TOKEN` repo secret (an npm acce
ss token with publish rights on this package)
 — without it the tag and GitHub Release st
ill happen, only the npm step is skipped. A r
epo that depends on this one (an editing skil
l, an agent) should pin an `ffmpeg-skill` ver
sion by tag or npm version, not by tracking `
main` — a merged-but-not-yet-released commi
t on `main` can be ahead of the last publishe
d npm version for the few minutes between mer
ge and this workflow completing.

**A version
 that was tagged but never reached npm** (the
 npm step failed; a re-run of that release se
es the tag and skips the publish) is finished
 by dispatching the same workflow on its tag:
 `gh workflow run release.yml --ref vX.Y.Z -f
 version=X.Y.Z`. That runs only the workflow'
s `recover` job. It refuses a version that is
 not `X.Y.Z`, has no tag, or that npm already
 has, and a run whose commit is not the tagge
d one: the npm provenance attestation names t
he run's commit, so it must be the commit the
 package is built from. It publishes with `--
provenance` under the `latest` dist-tag when 
the version is above every stable (non-prerel
ease) version npm has, and under `backport` o
therwise, so `latest` never moves back. Then 
it publishes the `plugin` branch when no comm
it there is for this version and the branch's
 tip is older, and the MCP Registry entry whe
n the registry does not list the version (nev
er for a `backport`). The GitHub Release is l
eft as it is. A tag cut before the job was ad
ded (#448; every tag up to v3.6.3) has no `re
cover` job at its commit and cannot be recove
red this way.

Contributing a change: see [CO
NTRIBUTING.md](CONTRIBUTING.md).

## Docs

| 
| |
|---|---|
| [docs/use-cases/](docs/use-ca
ses/README.md) | six requests end to end: wha
t you say, the commands, the result, what to 
check |
| [README.ja.md](README.ja.md) | this
 README in Japanese |
| [CONTRIBUTING.md](CON
TRIBUTING.md) | scope, dev setup, tests, PR e
xpectations |
| [docs/roadmap.md](docs/roadma
p.md) | the release history from 1.8.0, one t
heme per minor, each marked shipped + evaluat
ed, shipped with eval pending, or planned; wh
at 2.0.0 then removed; and what #633 leaves o
pen after 4.x |
| [docs/design-decisions.md](
docs/design-decisions.md) | behaviours that l
ook like bugs but are decisions, with rationa
le and the pinning test; read before filing a
 bug. Those after 4.26.5 are one file each in
 [docs/design-decisions.d/](docs/design-decis
ions.d/) |
| [CODE_OF_CONDUCT.md](CODE_OF_CON
DUCT.md) | Contributor Covenant 2.1; reports 
go through the SECURITY.md channel |
| [SECUR
ITY.md](SECURITY.md) | how to report a vulner
ability privately |
| [SKILL.md](SKILL.md) | 
what the agent reads: workflow, request → t
ool map, audio-only rules, report format, pit
falls |
| [references/scripts.md](references/
scripts.md) | per-flag reference for every to
ol |
| [references/scripts.md § Verdict thre
sholds](references/scripts.md#verdict-thresho
lds-what-passes) | every number behind `verif
ied` and `check.py`'s rows (tolerances, silen
ce levels, per-platform loudness and length),
 each with the constant or flag it comes from
 |
| [references/devices.md](references/devic
es.md) | real-device notes (iPhone HDR, GoPro
, DJI, screen recordings) |
| [references/ci-
platform-pitfalls.md](references/ci-platform-
pitfalls.md) | per-OS ffmpeg/CI behaviour dif
ferences already diagnosed once — read befo
re re-diagnosing a Windows/macOS-only test fa
ilure |
| [references/process-pitfalls.md](re
ferences/process-pitfalls.md) | process mista
kes already made once (breaking a pinned test
 by narrowing a capability list, retrying a g
it/GitHub operation this environment can't do
, re-designing a fixture instead of recognisi
ng a real platform difference) — a living r
ecord, add to it whenever one recurs |
| [doc
s/contract.md](docs/contract.md) | the execut
ion contract field by field, MCP relationship
, how a planner consumes it |
| [examples/REA
DME.md](examples/README.md) | natural-languag
e requests and the commands behind them, `bra
nd.json`, `project.json`, batch recipes |
| [
tests/fixtures/README.md](tests/fixtures/READ
ME.md) | captured and constructed FFmpeg list
ings, which is which |
| [CHANGELOG.md](CHANG
ELOG.md) | what changed in each release |

##
 Support

If this skill saves you time, you c
an help keep it maintained through [GitHub Sp
onsors](https://github.com/sponsors/kajisho5)
. Issues and pull requests are just as welcom
e.

## License

[MIT](LICENSE)

ffmpeg-skill 
runs your FFmpeg build as a separate executab
le. FFmpeg has its own license.
Its LGPL buil
ds can include encoders such as SVT-AV1 or Vi
deoToolbox when available.
Builds with GPL co
mponents such as libx264, libx265 or libvidst
ab use GPL terms.
That affects the default x2
64/x265 encoding paths and the vid.stab filte
rs used by
`stabilize.py`. FFmpeg labels buil
ds configured with `--enable-nonfree` as
non-
redistributable. `doctor` displays the licens
e reported by the selected executable.
See [F
Fmpeg's license and distribution information]
(https://ffmpeg.org/legal.html).


