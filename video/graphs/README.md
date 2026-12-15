# Graph reels

Turns the site's vocabulary graphs into 9:16 videos for Instagram Reels (1080 × 1920, 30 fps, H.264 + AAC), each with a cover image.

```sh
cd video/graphs
npm install                      # once: playwright-core (uses your Google Chrome)
node render.mjs 学 上 好          # some graphs → social/graphs/hsk2/
node render.mjs --all            # all 109
node render.mjs --list           # every graph id with its word count and video length
```

Each graph gives two files, named `<pinyin>-<id>`:

| File | What |
| --- | --- |
| `xue-学.mp4` | The reel. A title says what it is ("12 HSK 2 words that share 学"). The hub is inked stroke by stroke, large, then settles into the graph. The words branch out one at a time, and a band across the width of the frame shows each one big, with its pinyin, meaning and a "new in HSK 2" tag where it applies. Once every word is in, the band fades and the finished graph holds on its own for a few seconds, with room for a watermark. Length grows with the family: about 10 s for 2 words, 20 s for 12. |
| `xue-学-cover.jpg` | The cover: the whole graph under a big title, kept inside the 3:4 area that the profile grid shows. Pick it as the cover when you post. |

The caption band appears once and then only changes its height; the words on it cross-fade without moving, so the text stays sharp.

## Safe zone

Instagram draws its username, caption and buttons over a reel. The title, the graph and the text on the caption band all stay inside the Reels safe zone from [Rob Pinney Studio's template](https://studio.robpinney.com/resources/instagram-reels-safe-zone-template), measured from its 1080 × 1920 EDIT overlay: **x 31–1048, y 216–1473** (216 px clear at the top, 447 px at the bottom). The cover also stays inside the 3:4 crop the profile grid shows (y 240–1680).

`--guides` draws both on the frames (safe zone in red, grid crop in blue) so you can check a render. Don't post those. If a caption is ever taller than its space, `render.mjs` prints a warning.

## Options

| Flag | Default (preset `hsk2`) | |
| --- | --- | --- |
| `--preset` | `hsk2` | A set of the defaults below (`PRESETS` in `render.mjs`). |
| `--data` | `site/assets/js/data/vocab.js` | The word list and graphs. Anything in the `window.HSK_VOCAB` shape works. |
| `--level` | `HSK 2` | Used in the title ("12 HSK 2 words") and the "new in HSK 2" tag. |
| `--out` | `social/graphs/hsk2` | Output folder (relative to the repo). |
| `--palette` | `paper` | `paper` (the site's rice paper and cinnabar) or `night` (ink black, vermilion and sky blue). A list such as `paper,night` makes one video per palette; with `--palette` the palette is added to the file names (`xue-学-night.mp4`). The colours are at the top of `stage/reel.css`. |
| `--audio` | silent track | A music file; it's cut to the video's length and faded out. |
| `--fps` `--crf` `--jobs` | `30` `18` `2` | Frame rate, x264 quality (lower = bigger and sharper), graphs rendered at once. |
| `--cover-only` / `--video-only` | | Make one of the two files. |
| `--guides` | | Draw the safe zone and the grid crop on the frames, for checking. |

Needs `ffmpeg` on the PATH. Chrome is found at its usual macOS path; set `CHROME_PATH` to use another.

## How it works

- `stage/reel.html` is a 540 × 960 page, captured at 2×. It loads the site's own CSS and scripts (`styles.css`, `vocab.css`, `fonts.css`, `ink.js`, `vocab.js`), so the graph has the site's layout, arrows and colours. `stage/shim.js` stands in for the parts of `app.js` that `vocab.js` uses, without the router.
- `stage/reel.js` builds the frame around one graph and holds the timeline (timings are in `T` at the top). `Reel.seek(t)` sets every element for second `t` and nothing runs on the clock, so every frame comes out the same on every run.
- `render.mjs` opens that page in headless Chrome, steps through the frames, and pipes screenshots into ffmpeg.

## Other graphs

- **Another word list:** build it in the same shape as `site/assets/js/data/vocab.js` (`words`, `hubs` with `h`, `py`, `en`, `leaves`), then pass `--data` and `--level`, or add a preset (for example `hsk3` with `out: "social/graphs/hsk3"`). A hub character missing from `site/assets/js/data/hanzi-data.js` fades in as text instead of being inked.
- **Another kind of graph:** the frame (title, caption band, cover) and `render.mjs` don't depend on the graph. Write a stage page with the same `Reel.boot / setup / seek / cover` functions and pass it with `--stage path/to/page.html`.

## Fifth illustrated trial

Run `bash press/render.sh` from `video/graphs` to recreate both paper reels and their JPEG covers in `social/graphs/hsk2-tests/5th`. The stage is specific to 包 and 学. It uses the site's word list, stroke data and WenKai font, with custom drawings and a synthesized instrumental score. The original renderer's default stage is unchanged.

- `press/illustrations.js` draws each object and animates its details.
- `press/reel.js` controls the opening, stroke animation, word order, short English glosses and final maps.
- `press/score.mjs` generates stereo audio for each cut. Keep its bar length and first downbeat in sync with the stage when adjusting timings.

To check the layout with guides, use `bash press/render.sh --out /tmp/graph-guides --guides`. Keep that output separate from the posting files.

## Sixth illustrated trial

From `video/graphs`, run the following command to render the silent illustrated maps and covers for 包 and 学.

```sh
node render.mjs 包 学 --stage press/map.html --palette paper --no-audio --crf 16 --out social/graphs/hsk2-tests/6th
```

The character is visible from the first frame. Each illustration gets its own branch and a larger reading below the map. The 学 lesson uses two groups of six before showing the complete word family. The `--no-audio` flag omits the audio stream.

## Seventh trial · New HSK 2

Run this from `video/graphs` to recreate both silent watercolor reels and their covers.

```sh
node render.mjs 包 学 --stage press/watercolor.html --palette paper --no-audio --crf 16 --out social/graphs/hsk2-tests/7th
```

This edition shares the sixth trial's timeline and graph layout. `press/watercolor.js` maps all 15 words to the two generated illustration sheets in `press/watercolor/`. The stage loads both sheets before rendering and blends the paintings into the paper background. Use `press/map.html` to render the previous line art.

## Eighth trial · One branch at a time

```sh
node render.mjs 包 学 --stage press/watercolor.html --palette paper --no-audio --crf 16 --out social/graphs/hsk2-tests/8th --progressive
```

With `--progressive`, the video opens without example illustrations or arrows. Each branch appears with its word and remains until the group ends. The separate JPEG covers and final recaps keep the seventh trial's layout.
