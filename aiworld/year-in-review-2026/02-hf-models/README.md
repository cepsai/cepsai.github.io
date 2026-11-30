# Day 2: AI models on Hugging Face, running total

Frozen copy of the live AI World chart https://aiworld.eu/hf/totals/viz.html for tile 2 of
the Open Source AI Year in Review 2026.

Snapshot date: **2026-11-25** (Hugging Face weekly snapshot, from `meta.json`).
Data generated on aiworld.eu at 2026-11-30T06:22:20Z. Copied on 2026-11-30.
Series runs 2022-03-02 to 2026-11-25, one cumulative value per day, 1,730 days per type.
Models at the snapshot: 3,265,773. The data file also holds datasets and Spaces, unchanged.

## How it was made

1. Downloaded from https://aiworld.eu/hf/totals/ on 2026-11-30: `viz.html`, `data.json` and
   `meta.json`, unchanged. The downloaded `viz.html` was byte for byte the template in
   `observatory-site/scripts/hf-hub-orgs/viz_src/totals/viz.html`.
2. Downloaded `d3.v7.min.js` (v7.9.2) from d3js.org. It is identical to the copy in `01-hf-orgs/`.
3. Downloaded `logo-transparent.svg` and `logo-aiworld-white.svg` from aiworld.eu.
   The white one is only used with `?dark=1`.
4. Downloaded the Libre Baskerville latin font files from Google Fonts into `fonts/`.
   `libre-baskerville-latin.woff2` is the upright face. It is a variable font, so it covers
   400 and 700. `libre-baskerville-italic-latin.woff2` is the italic.

## Edits to viz.html

Everything else is byte for byte the live page.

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

The live chart had no param to hide the switch. Only a max-height 500px media query hid it.

## Embed URL

https://viz.aiworld.eu/aiworld/year-in-review-2026/02-hf-models/viz.html?view=models&controls=0&color=aiw

`view=models` is the default anyway. It is set so the URL says what it shows.
`color=aiw` is the AI World blue. It matches the AI World logo and the blue source link.
The default HF yellow was also tested. Its pale fill reads weaker on a white page.
Light mode is the default, so there is no `dark` param.
Other params as in the live chart: `?dark=1`, `?title=1`, `?color=hf|nvidia|aiw`.

The chart always shows the full series from 2022-03-02. It has no start or end param.

## Checked

Rendered on 2026-11-30 with python http.server and Playwright at 1440x810 and 390x700.
No console errors. No request leaves the folder. The tooltip works on hover.
At 390 wide the chart drops four release labels (DeepSeek-V4, gpt-oss, Llama 2, BLOOM) and
logs an "unplaced models" warning. The live page does the same.

## Refreshing

Do not refresh this folder. It is the Day 2 record. For newer data use the live chart.
