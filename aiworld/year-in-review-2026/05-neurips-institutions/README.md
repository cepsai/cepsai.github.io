# Day 5: which institutions lead NeurIPS 2026

Frozen copy of the "NeurIPS papers by institution" treemap by Emil Rugenstein and Malte, for tile
5 of the Open Source AI Year in Review 2026. It shows the 100 institutions with the most accepted
NeurIPS 2026 papers, counted fractionally and placed in the country of their headquarters. Tiles
are coloured by region. The legend gives each region's share of all 9,003 papers.

Chart by Emil Rugenstein and Malte. Frozen and trimmed for the calendar by Rotom.

Snapshot: **2026-12-04**. That is the date of the source file `viz_neurips.html` (Emil's build,
received in `~/Downloads` on 2026-12-04 18:10 Brussels). The original stays untouched there.

Embed: https://viz.aiworld.eu/aiworld/year-in-review-2026/05-neurips-institutions/viz.html?controls=0

**Do not refresh this folder.** The tile text quotes these exact numbers.

## Method, from Emil

- The treemap covers all accepted papers at NeurIPS 2025 (5,823) and 2026 (9,003) listed on
  OpenReview, across the main, datasets and position paper tracks. This copy keeps 2026 only.
- Institutions come from the affiliations printed on the papers. For under 1% of authors with
  none printed, their current OpenReview profile affiliation is used.
- Counting is fractional. Each paper counts as one, split equally among its authors. Each
  author's share is split equally among their institutions.
- "Headquarters" assigns an institution's papers to its home country. Corporate research labs
  count under the parent company, so Google DeepMind counts under Google, United States.
  Overseas campuses count in their host country, so NYU Shanghai counts in China.
- Europe is the EU, EFTA and the UK. China includes Hong Kong and Macao.
- About 2% of papers have no country. They show as "Unknown". In the data it is 166.9 of 9,003
  fractional papers, 1.9%.
- d3plus merges tiles too small to draw. At 1280 by 720 no tile in the top 100 is merged.
- Tile labels show d3plus's own share of the drawn tiles, so Tsinghua shows 3.31% of the top
  100. The tooltip shows the share of all 9,003 papers, 1.8%. The tile text quotes neither.

## How it was made

1. `~/Downloads/viz_neurips.html` copied in as the base of `viz.html`. Its whole page logic is
   kept. The data line is replaced by `data.js`.
2. `scripts/trim_data.py` reads the original's inline `DATA` and writes `data.js`. Run it as
   `python3 -I scripts/trim_data.py ~/Downloads/viz_neurips.html data.js`. Its printout is in
   `scripts/trim_report.txt`.
3. `d3.v5.min.js` downloaded from https://d3js.org/d3.v5.min.js, v5.16.0, 248,314 bytes.
4. `d3plus-hierarchy.full.min.js` downloaded from https://cdn.jsdelivr.net/npm/d3plus-hierarchy@1.
   jsDelivr resolves `@1` to 1.0.3 and serves the full build, 1,254,731 bytes. It is the exact file
   the original loads.
5. `logo-transparent.svg` and `theme.css` copied from `04-model-geography/`. Same files as Days 3
   and 4.
6. `scripts/measure.js` and `scripts/tooltips.js` are the Playwright snippets used for the before
   and after check below.

## The data cut

The original holds 2025 and 2026, both geographies and every venue. That is 1.08 MB inline. The
fixed view needs one year, one geography and the sum over all venues.

- `author` dropped. 2025 dropped.
- Each tile's per-venue list `v` is summed into one entry `[[0, fractional, with an author]]`.
  The sums run in the same order as the page's own loop, so the doubles are bit-identical.
- 2026 headquarters has 3,245 tiles and no bundle tile (`o: 1`) of its own. The top-100 view never
  draws a bundle, because only ranked tiles pass the top filter.
- Kept: the top 100 tiles of each region, 500 rows. The top 100 of any set of regions the legend
  leaves on is inside that union. So clicking regions off in the legend still draws exactly what
  the original draws.
- Plus one bundle row per region, `o: 1` with `k` the number of institutions it stands for, 5 rows.
  They hold the rest of each region's papers, so the legend shares, which sum every row, stay the
  same. They are never drawn.
  China 466 institutions, 291.1 papers. US 528, 403.6. Europe 706, 458.9. Rest of the world 495,
  297.0. Unknown 550, 65.3.
- Each row keeps `i`, its index in the original 2026 list, so tile ids stay `t` plus that index,
  the same as the original.

`data.js` is 46,261 bytes. It loads as a plain script tag, so there is no fetch and no wait.

## Edits to viz.html

1. d3 v5 and d3plus-hierarchy load from local files. The data loads from `./data.js` as
   `window.NEURIPS_DATA`. Nothing loads from outside the folder. Checked in Playwright, zero
   outside requests.
2. The AI World logo loads from `./logo-transparent.svg` instead of https://aiworld.eu/logo-transparent.svg.
   The link around it still goes to aiworld.eu.
3. Fixed view. Year 2026, country by headquarters, all venues, top 100. These are the only options
   left. The `?year=`, `?geo=`, `?top=` and `?type=` params are gone.
4. The Headquarters / Author declared switch is removed. Emil said it was only a cross-check.
5. The year and top switches keep one button each, 2026 and 100. The venue dropdown is replaced by
   a fixed label, "All (9,003)". The venue dropdown code, the year switch handler and the 2025
   entries in `VENUE_PAPERS` are removed. They had no data left to show.
6. `?controls=0` sets `data-controls="0"` on `<html>` and hides that control row, the same param
   as the other days.
7. Layout like Days 3 and 4. Treemap on top, legend under it, "Source: NeurIPS 2026" bottom left,
   logo bottom right. The footer row is one twentieth of the grid, the same as Day 4. At 1280 by
   720 the source sits at x 20, y 676, 20 px, weight 600, and the logo at x 1152, y 670, 109 by
   35 px. Day 4 has the same numbers.
8. `theme.css` loads after the page's own style block, like Day 3. The legend uses the house
   legend styles. The page font is now the theme font. The tile labels keep d3plus's own font,
   so they wrap exactly as before.
9. The legend still switches regions on and off on click.
10. Unchanged: colours, region order, the treemap config, ranking, the tooltip text and the
    legend share text. The tooltip keeps its original middot between count and share.

## Before and after

Before is the original file served by `python3 -m http.server` with
`?year=2026&geo=hq&top=100`. Its libraries came from the CDNs. After is this folder with
`?controls=0`. Chromium through Playwright, 1280 by 720, cache off, 5 loads each, 2026-12-04.

| | Before | After |
|---|---|---|
| Page plus data, bytes | 1,103,693 | 61,637 (viz.html 15,376, data.js 46,261) |
| Page plus data, gzip -9 | 191,158 | 15,445 |
| All files, uncompressed | 2,612,777 | 1,581,317 |
| Bytes on the wire in the test | 1,346,735 | 1,582,468 |
| First draw, median of 5 | 166 ms | 116 ms |

First draw is `performance.now()` when the 100 treemap rects appear, from an init script. The
runs were 157 to 190 ms before and 112 to 132 ms after.

Wire bytes need a note. The test server sends files uncompressed. The CDNs send d3 and d3plus
compressed, 82,687 and 157,523 bytes. GitHub Pages compresses with gzip. With gzip -9 the after
folder is about 418,000 bytes in total, and d3plus alone is 317,016 of that. The d3plus full
build is now the largest file by far.

## Proof the view did not change

The original's treemap is 1280 by 635 px at a 1280 by 810 window. The copy's is the same at
1280 by 720. Both were compared at those sizes.

- All 100 tiles match on id, name, label, rank, region, country, fractional papers and papers
  with an author. Every visible tile label and share text matches. 4 tiles differ by 1 px in
  height, from the 0.08 px left over in matching the two treemap heights.
- All 5 legend entries match, text and hover title.
- 8 tooltips match word for word. Ranks 1 Tsinghua University, 2 KAIST, 10 University of Oxford,
  22 HKUST, 33 Independent researcher, 50 Korea University, 99 POSTECH and 100 Tel Aviv
  University.
- There is no bundle tile to compare. The original draws none in this view, and d3plus merges
  none at this size.
- Legend clicks match. With US off, US and China off, and US, China and Rest of the world off, the
  drawn tiles match exactly. With China off they match on every value, with 1 px height
  differences from the same leftover.

## Files

- `viz.html` is the chart. `data.js` is the cut data.
- `d3.v5.min.js` and `d3plus-hierarchy.full.min.js` are the libraries.
- `theme.css` and `logo-transparent.svg` are the house theme and logo.
- `scripts/` holds the cut script, its printout and the two Playwright snippets.
