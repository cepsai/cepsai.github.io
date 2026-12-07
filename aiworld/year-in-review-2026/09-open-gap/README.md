# Day 9: open-weight models and the gap to the best proprietary models

Frozen copy of the AI model leaderboard's scatter view, "AI Capability over Time", for tile 9 of
the Open Source AI Year in Review 2026. The live chart is `scatter.html` in the
`ai-model-leaderboard` repo at commit `fbf2dbf` (Qwen 4 35B A3B tracking). Each dot is a model,
placed at its release date with its Overall capability score. Dots are coloured open-weight or
proprietary, and each group has its own frontier staircase. This is the live page's default view.
Overall score, x axis Date, trend lines Frontier, colour by Licensing.

Snapshot: **2026-12-07 10:23 UTC, 11:23 Brussels**. That is when `data/*.json` was downloaded
from the leaderboard's Firebase RTDB.

## How it was made

1. `git pull` in `ai-model-leaderboard`, at `fbf2dbf`.
2. `scatter.html` copied to `viz.html`. Scripts copied unchanged into `scripts/` (`lb-config.js`,
   `util.js`, `tooltip.js`, `viz-controls.js`, `data-loader.js`, `aggregation.js`) and
   `components/model-filter.js`. `styles/common.css`, `config/models.json` and
   `config/tracking.json` copied. The scatter draws no logos, so `logos/` is not copied.
3. Data downloaded with curl from
   `https://ai-model-leaderboard-default-rtdb.europe-west1.firebasedatabase.app/` as
   `processed.json`, `history.json` and `sources.json` into `data/`. `processed.json` has 103 rows.
   The repo's own `data/history.csv` stops on 2026-07-24, so it is not used.
4. `d3.v7.min.js` (v7.9.2), `logo-transparent.svg` and `theme.css` copied from `04-model-geography/`.
5. Font Awesome 6.5.1 `all.min.css` and the solid font (`fa-solid-900.woff2`, `.ttf`) downloaded
   from cdnjs into `fa/`. Only the solid font is there, because the page uses one solid icon,
   the model picker button. The other font files in the CSS are never requested.
6. One `os` flag in `config/tracking.json` was wrong and was fixed on 2026-12-07, here and in the
   leaderboard repo. `qwen3-max` 1 to 0. Qwen3-Max is API-only, with no Qwen3-Max repo on Hugging
   Face. It sat on the open frontier staircase from 24 to 30 September 2025. As proprietary it is
   below Claude Opus 4.1, so it drops off the chart's default view. No monthly number moved.

## Files

- `viz.html` is the chart. It loads only files in this folder.
- `data/` is the frozen data. `config/` is the leaderboard's config.
- `scripts/`, `components/` and `styles/common.css` are unchanged copies from the leaderboard repo.
- `theme.css` is the AI World house theme, the same file as Days 3 and 4. `viz.html` loads it
  after its own style block.

## Edits to viz.html

1. d3 loads from `./d3.v7.min.js` instead of https://d3js.org/d3.v7.min.js.
2. Font Awesome loads from `./fa/css/all.min.css` instead of cdnjs.
3. A `window.LB_CONFIG` line before `lb-config.js` sets `dataBase` to `./data`, `configBase` to
   `.` and `dataMode` to `rtdb`. Nothing loads from Firebase.
4. The AI World logo loads from `./logo-transparent.svg`. The link around it still goes to
   aiworld.eu. The logo now always shows. It used to need `?logo=1`.
5. Footer like Day 4. "Source:" with links to LMArena (https://lmarena.ai/leaderboard),
   Artificial Analysis (https://artificialanalysis.ai/) and LiveBench (https://livebench.ai/)
   bottom left, logo bottom right. Before, it said "Source: AI World" and was hidden. At 1280 by
   720 the source sits at x 20, y 676, 20 px, and the logo at x 1152, y 670, 109 by 35 px, the
   same as Day 4.
6. A two-item key under the controls, "Open-weight" in `#188ab2` and "Proprietary" in
   `#ef476f`. These are the chart's own colours (`OS_COLORS` in `scripts/viz-controls.js`). The
   key hides when the palette is not Licensing. The live page's filter legend, which says "Open
   Source" and adds a country group, is hidden. It is still built, so nothing else changes.
7. `?controls=0` sets `data-controls="0"` on `<html>`. That hides the score tabs, the X axis,
   trend line and colour switches, and the model picker button. Without it the copy keeps all
   controls and works like the live page.
8. Grid rows are now controls, key, chart, footer. The footer row is one twentieth of the page
   height, as Day 4. The chart has 20 px padding left and right. The narrow screen rules no longer
   move the chart to row 1.
9. A load error shows in a small box at the bottom left as well as the console.
10. Added 2026-12-07 at Franri's request. The key from edit 6 is hidden with CSS. In its place
    `drawQuadrantLabels` writes "Proprietary / Models" in `#ef476f` at the centre of the top-left
    quadrant and "Open Source / Models" in `#188ab2` at the centre of the bottom-right one, each
    on two lines. On a plot taller than it is wide, as on phones, the open label drops to 86% of
    the height so it clears the steps. Font size follows the plot, 11 to 28 px. The labels sit
    under the dots and show only in the Licensing palette.
11. Phone fix, 2026-12-07. The live page's rules at 640 px and 540 px moved the chart into row 1
    and hid the footer, so on a phone the chart was about 120 px tall. Three rules in the Day 9
    block override them. The X axis now allows as few as 2 date ticks instead of 4, so the dates
    no longer overlap on narrow screens. Checked at 390 by 844, 700 by 420 and 1200 by 750.

## Known issue left in the data

`qwen3-8-max` (Qwen 3.8 Max) has `release_date` 2026-05-19 in `config/tracking.json`, the same
date as Qwen 3.7 Max. It first shows in `history.json` on 2026-08-03. Its Hugging Face weights
(`Qwen/Qwen3.8-2.4T-A95B`) were uploaded on 2026-08-09. Its model card compares it to Claude Fable
5, released 2026-06-09. So the real release is early August 2026 and the chart puts it in May.
It was left as the live page has it, for Franri to decide. With an August date it would not
be on the open frontier at all, and only the May 2026 gap would change, from 0.056 to 0.076.

## Embed URL

https://viz.aiworld.eu/aiworld/year-in-review-2026/09-open-gap/viz.html?controls=0

## Refreshing

Do not refresh this folder. It is the Day 9 record. The leaderboard changes every day, so a new
download will not give the same scores.
