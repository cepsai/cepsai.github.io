# Day 1: Hugging Face organisations, repos per company

Frozen copy of the live AI World chart https://aiworld.eu/hf/orgs/viz.html for tile 1 of
the Open Source AI Year in Review 2026.

Snapshot date: **2026-11-25** (Hugging Face weekly snapshot, from `meta.json`).
Data generated on aiworld.eu at 2026-11-30T06:22:06Z. Copied on 2026-11-30.
Series runs 2022-03-02 to 2026-11-25, 1,747 rows, 24 organisations.

## How it was made

1. Downloaded from https://aiworld.eu/hf/orgs/ on 2026-11-30: `viz.html`, `live_data.json`,
   `uniform_data.json`, `meta.json`, `orgs.json`, `logo.svg` and the 25 badge files under
   `icons/`, unchanged. `icons/ibm.png` is a WebP file with a .png name, the same as live.
2. Downloaded `d3.v7.min.js` (v7.9.2) from d3js.org so the page needs nothing outside this folder.
3. One edit to `viz.html`: the d3 script tag points at `./d3.v7.min.js` instead of the CDN.
   Everything else is byte for byte the live page.

## Embed URL

https://viz.aiworld.eu/aiworld/year-in-review-2026/01-hf-orgs/viz.html?mode=dark&start=2026-01

`start=2026-01` opens the window on 1 Jan 2026. It ends at the last week in the data.
With no `start` the page would open one year back from the reader's clock, so keep the param.
By default the chart reads `uniform_data.json`, every week recounted on the 2026-11-25
snapshot. `?uniform=0` switches to the as-published `live_data.json`.
Other params as in the live chart: `?controls=0`, `?logo=0`, `?source=0`, `?footnote=0`,
`?animation=1`, `?companies=0`.

Dark mode uses the chart's own background `#0b0f14`. It does not match the calendar's
pine `#0F2A1D`.

## Refreshing

Do not refresh this folder. It is the Day 1 record. For newer data use the live chart.
