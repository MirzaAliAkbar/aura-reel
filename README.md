# aura-reel

Vertical "aura" VFX reels (1080×1920, 24 fps) with toy-like block characters — rendered **only with code** (Three.js + headless Chrome). No Blender, no 3D software, no AI video generator.

A hero does almost nothing and the whole world reacts.

## What is here

| Path | What |
|---|---|
| `SKILL.md` | The full recipe: story, picture, light, camera, slow motion, captions, sound, 45-point checklist |
| `engine/` | The render engine (setup, render, bake, sound, captions, physics) |
| `references/` | Story form, sound rules, build notes, effect index |
| `music/` | Where the song file goes (`node song.mjs` finds the drops) |
| `reel/` | A working reel: engine copy, baked shapes, rendered output, sound |

## Requirements

- Node 20 or newer

## Setup

```bash
cp -r engine reel/engine          # never work inside the skill folder
cd reel/engine
node setup.mjs                    # installs packages + headless Chrome, 1–3 min
```

`chrome/` is not committed (216 MB binary, over GitHub's file limit) — `setup.mjs` downloads it for you.

## Render

```bash
S=.4 Q=.8 node render.mjs still out/test 1.2 6.9     # test stills
S=.5 Q=.8 M=./film_x.js node render.mjs still out/s 0.6 2.4 7.1
S=1  Q=1.5 M=./film_x.js node render.mjs still out/big 7.1
S=.25 Q=.3 M=./film_x.js LEN=12 node render.mjs video out/draft.mp4 3
S=1  Q=1  M=./film_x.js LEN=12 node render.mjs video out/film.mp4 3
```

`S` = size, `Q` = quality, `M` = film file, `LEN` = seconds, last number = parallel browsers.

## Audio and finishing

```bash
node song.mjs                                        # which song file, where its drops are
node sound.mjs sound.json out/sound.wav               # voices + effects + song (+ _no-song.wav)
node finish.mjs out/film.mp4 out/sound.wav ../my-reel_v1.mp4
```

## Note on the song

The audio file in `music/` belongs to its makers. Publishing a reel that uses it requires the right to use it — a licence, or the app's own music library.

See `SKILL.md` for the full workflow and the checklist.
