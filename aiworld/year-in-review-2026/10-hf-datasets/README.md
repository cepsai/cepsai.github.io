# Day 10: AI datasets on Hugging Face, running total

Frozen copy of the live AI World chart https://aiworld.eu/hf/totals/viz.html for tile 10 of
the Open Source AI Year in Review 2026. It shows the Datasets view.

Snapshot date: **2026-12-02** (Hugging Face weekly snapshot, from `meta.json`).
Data generated on aiworld.eu at 2026-12-06T06:21:54Z. Copied on 2026-12-08.
Series runs 2022-03-02 to 2026-12-02, one cumulative value per day, 1,737 days per type.
Datasets at the snapshot: 1,160,495. The data file also holds models and Spaces, unchanged.

## How it was made

1. Downloaded from https://aiworld.eu/hf/totals/ on 2026-12-08: `viz.html`, `data.json` and
   `meta.json`, unchanged. The downloaded `viz.html` was diffed against `02-hf-models/viz.html`.
   The only differences were the Day 2 edits below. So the live template has not changed
   since 2026-11-30.
2. Copied `d3.v7.min.js` (v7.9.2) from `02-hf-models/`.
3. Copied `logo-transparent.svg` and `logo-aiworld-white.svg` from `02-hf-models/`.
   The white one is only used with `?dark=1`.
4. Copied the Libre Baskerville latin font files from `02-hf-models/fonts/` into `fonts/`.
   `libre-baskerville-latin.woff2` is the upright face. It is a variable font, so it covers
   400 and 700. `libre-baskerville-italic-latin.woff2` is the italic.

## Edits to viz.html

Everything else is byte for byte the live page.
After these edits the file is byte for byte the same as `02-hf-models/viz.html`.

1. The three Google Fonts tags in `<head>` (two preconnects and the stylesheet) are replaced by
   two local `@font-face` rules that point at `./fonts/`.
2. The d3 script tag points at `./d3.v7.min.js` instead of the CDN.
3. The AI World logo `src` points at `./logo-transparent.svg` instead of aiworld.eu.
4. The dark-mode logo swap points at `./logo-aiworld-white.svg` instead of aiworld.eu.
5. New param `?controls=0`. It hides the Models / Datasets / Spaces switch row. The same
   convention as the orgs chart. Two small additions do it. The param script at the top sets
   `data-controls="0"` on `<html>`. One CSS rule then sets `#container-switch` to
   `display: none`. The switch sits on the same grid row as the source and logo, so the
   layout does not move.

The live chart has no param to hide the switch. Only a max-height 500px media query hides it.

## Embed URL

https://viz.aiworld.eu/aiworld/year-in-review-2026/10-hf-datasets/viz.html?view=datasets&controls=0&color=aiw

`view=datasets` picks the Datasets series. Without it the chart opens on Models.
`color=aiw` is the AI World blue. It matches the AI World logo and the blue source link.
It also matches Day 2.
Light mode is the default, so there is no `dark` param.
Other params as in the live chart: `?dark=1`, `?title=1`, `?color=hf|nvidia|aiw`.

The chart always shows the full series from 2022-03-02. It has no start or end param.

## Checked

Rendered on 2026-12-08 with python http.server and Playwright at 1440x810 and 390x700.
No console errors. No request leaves the folder. The tooltip works on hover.
The switch row is hidden. The curve and fill are AI World blue.
At 1440 wide all nine dataset release labels show, plus the 1M milestone.
At 390 wide the chart drops three release labels (Nemotron 3 pretraining data, FineWeb, Dolma)
and logs an "unplaced datasets" warning. FineWeb and Dolma keep their dots with no label.
The live page does the same.
Only the 1M milestone is drawn. The 100K, 250K and 500K milestones in `data.json` are not.
The method note text is in the page but its container is hidden, as on the live page.

## Refreshing

Do not refresh this folder. It is the Day 10 record. For newer data use the live chart.
