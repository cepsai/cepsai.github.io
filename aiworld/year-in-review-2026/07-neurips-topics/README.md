# Day 7: NeurIPS topics by region, 2025 and 2026

Frozen copy of "NeurIPS topics by region" for tile 7 of the Open Source AI Year in Review 2026.
The tile opens on 7 December 2026. The chart is a Sankey with three columns.

- Left column. The 10 topics of NeurIPS 2025 papers, named with '25.
- Middle column. Four regions, China, Europe, US and Rest of the world. A region node is a junction.
  Flows into it are its 2025 papers by topic. Flows out of it are its 2026 papers by topic.
- Right column. The same 10 topics for NeurIPS 2026, named with '26.

A link's value is fractional papers. "Applications '25" to "China" is 442.8, the papers on
Applications in 2025 credited to China. "China" to "Applications '26" is 588.1, the same for 2026.

Chart and data by **Emil Rugenstein and Malte**. This folder only freezes it.

Snapshot: **2026-12-04 22:49 Brussels**. That is the file `viz_topic_sankey.html` as Emil and
Malte handed it over, 39,139 bytes, sha1 `114be56dc262baf73fd4e8573375d35a2dc9e8dd`. An exact copy is
kept in `source/`. The file says it was built by `code/build_topic_sankey.py`, which is not in this
folder.

## What "growth" means

Growth is the change from 2025 to 2026, as a share of 2025.

- On a link, it is the region's change in one topic. Both links of a pair carry the same number.
  China in Applications is 588.1 over 442.8, so 32.8%. The data holds it as `growth` 0.3281. It was
  computed before the values were rounded to two decimals, so recomputing from the shown values can
  differ in the fourth decimal. 12 of 40 pairs do. For 4 of them the recomputed number differs at
  one decimal too, all at a rounding edge. China in Deep Learning is -8.24% recomputed and -8.25% in
  the data. The tooltip always shows the stored `growth`, so quote that.
- On a region node, the page computes it. It is the region's 2026 total over its 2025 total, minus
  one. China is 2,359.9 over 1,886.8, so 25.1%.
- On a 2026 topic node, the page computes it too. It is the topic's 2026 total over its 2025 total,
  minus one. Applications is 1,743.7 over 1,071.7, so 62.7%.
- A 2025 topic node shows no growth.

"Share" in a link tooltip is the link over its target node. The percentage labels drawn on hover
are the link over its source node at the start and over its target node at the end.

## Method

Emil's method for the NeurIPS data, from Slack, is the same as Days 5 and 6.

- All accepted papers at NeurIPS 2025, 5,823, and NeurIPS 2026, 9,003, listed on OpenReview, across
  the main, datasets and position paper tracks.
- Institutions come from the affiliations printed on the papers. For under 1% with none printed,
  from the author's current OpenReview profile.
- Fractional counting. Each paper counts as one, split equally among its authors. Each author's share
  is split equally among their institutions.
- Headquarters assigns an institution's papers to its home country. Corporate labs count with the
  parent company.
- Europe is the EU, EFTA and the UK. China includes Hong Kong and Macao. About 2% is Unknown.

Topics. The file does not say how a paper gets its topic. Its only note is the footer, "Not shown:
papers without a listed topic (6.6% in 2025, 8.0% in 2026) and affiliations of unknown country
(1.1%, 1.7%)". "Listed" suggests a topic that comes with the paper on OpenReview, such as the
primary area authors pick at submission. The 10 names look grouped, since NeurIPS has more primary
areas than that. The grouping is not documented. Each paper seems to sit in one topic only. The 2025
links sum to 5,381.78, and 5,823 times 0.934 times 0.989 is 5,378.9. The 2026 links sum to 8,146.63,
and 9,003 times 0.920 times 0.983 is 8,142.0. Ask Emil before the text says more about topics.

## How it was made

1. `viz_topic_sankey.html` copied into `source/`. The file in Downloads is untouched.
2. `d3.v5.min.js` (v5.16.0) copied from `05-neurips-institutions/`. `d3-sankey.min.js` (v0.12.3)
   downloaded from https://cdn.jsdelivr.net/npm/d3-sankey@0.12.3/dist/d3-sankey.min.js on
   2026-12-04, the exact URL the original loads. `logo-transparent.svg` and `theme.css` copied from
   `06-neurips-countries/`.
3. `node scripts/extract_data.js` writes `data.js`. It copies the inline `const DATA = [...]` line of
   the original byte for byte. All 80 rows and all five fields stay, because the chart reads every
   one of them.
4. `viz.html` written from the original with the edits below.
5. `sh scripts/make_before.sh <dir>` builds the original with local scripts in a scratch folder.
   `scripts/verify.js` and `scripts/measure.js` are the Playwright snippets for the proof and the
   timing.

## Edits to viz.html

1. d3 loads from `./d3.v5.min.js` instead of https://d3js.org/d3.v5.min.js.
2. d3-sankey loads from `./d3-sankey.min.js` instead of jsdelivr.
3. The AI World logo loads from `./logo-transparent.svg` instead of
   https://aiworld.eu/logo-transparent.svg. The link around it still goes to aiworld.eu.
4. The inline `DATA` block moved to `./data.js`, unchanged.
5. `theme.css` loads after the page styles, as on Day 6. The font becomes the house system sans in
   place of Inter.
6. Footer like Days 3 to 6. "Source:" with a link to NeurIPS bottom left at `--fs-meta`, 20 px at
   1280 wide, where the original used 16 px. Logo bottom right. The footer row is one twentieth of
   the height less the bottom padding, the same as Day 6. At 1280 by 720 the source sits at x 20,
   y 676 and the logo at x 1151, y 670, 109 by 35 px. Day 6 gives the same.
7. The footer's left column takes all the width the logo leaves, so the exclusion note fits on one
   line at 1280 wide. Its text is unchanged except the middot before it, which is now " / ".
8. The page padding moved from the grid onto the chart and the 2025 / 2026 year row, so the footer
   can sit at the Day 6 position. The year row keeps its size and lines.
9. `?controls=0` sets `data-controls="0"` on `<html>`, the same param as the other days. The chart
   has no controls, so nothing else changes.
10. Unused code is gone. The `.particle` CSS rule, the `.container` card style, the unused
    `maxLevel` in `buildGraph` and the unused column text in the link tooltip code.
11. Particles. The original ships with `PARTICLES = false`, so it shows no flowing dots. The frozen
    copy keeps that. `?particles=1` turns them on. The particle code is rewritten to be cheap.
    - Each link's length, a point every 2 px along it, and a 32-step colour ramp are computed once.
      The original asked the browser for the path length on every new dot and for a point on the
      path for every dot on every frame. It also built a new colour for every dot on every frame.
    - The loop stops when the tab is hidden (`visibilitychange`), when the chart is off screen
      (`IntersectionObserver`) and when the reader asks for reduced motion
      (`prefers-reduced-motion`). It picks up where it stopped. Reduced motion also turns off the
      CSS hover transitions.
12. Window resizes redraw at most once a frame.

Everything else, layout, scales, colours, labels, tooltips and hover behaviour, is the original code.

## Before and after

Chromium through Playwright at 1280 by 720 on 2026-12-04. Each page ran 3 s, then 6 s were measured.
CPU is the main thread's busy time over wall time. A particle frame is the time inside one call of
`tickParticles`.

| | Original | Frozen copy |
|---|---|---|
| HTML and data | 39,139 bytes in one file | 41,834 bytes. `viz.html` 34,012 plus `data.js` 7,822 |
| Gzipped | 9,102 bytes | 10,175 bytes. 8,769 plus 1,406 |
| Outside requests | d3, d3-sankey, logo | none |
| Default view, CPU | 0.6% | 0.8% |
| Particles on, CPU | 26.7% | 5.3% |
| Particles on, one particle frame | 4.32 ms mean, 5.3 ms p95 | 0.49 ms mean, 0.7 ms p95 |
| Particles on, frame gap | 16.6 ms, p95 16.7 | 16.6 ms, p95 16.8 |
| Particles on, tab hidden | keeps running | loop stopped, 0.9% CPU |
| Particles on, chart off screen | keeps running | loop stopped, 0.7% CPU |
| Particles on, reduced motion | keeps running | loop stopped, 0.6% CPU |

The page is a bit bigger, because the particle code now has its pause logic and comments. d3 is
248,314 bytes and d3-sankey 5,652 bytes in both cases. The original fetched them from CDNs. Both
pages hold 60 frames a second on this machine. With particles on, the original spent a quarter of a
core to do it and the copy spends a twentieth. A hidden tab was also tested coming back. The loop
restarted and the dots carried on from where they stopped.

## Proof the view is unchanged

`scripts/verify.js` loads the original with local scripts and the frozen copy at 1280 by 720. It
gives both the same chart box, 1,200 by 600, and draws again, so any difference must come from the
code. Then it compares, as JSON strings.

- All 24 nodes. Name, the four box edges, value, fill, label text, label x and anchor. Same.
- All 80 links. Id, the `d` path, stroke width, colour, value and growth. Same.
- The tooltip HTML of all 24 nodes and all 80 links, hovered one by one. Same.
- The percentage labels each of those 104 hovers draws, with their x and y. Same.
- The year row, "2025" and "2026". Same.

The node values the tooltips show:

| Topic | 2025 | 2026 | Growth |
|---|---|---|---|
| Applications | 1,071.7 | 1,743.7 | 62.7% |
| Computer Vision | 1,093.4 | 1,615.7 | 47.8% |
| Deep Learning | 954.2 | 1,197.3 | 25.5% |
| Social Aspects | 496.4 | 827.1 | 66.6% |
| General Machine Learning | 395.8 | 651.5 | 64.6% |
| Reinforcement Learning | 329.4 | 604 | 83.4% |
| Theory | 432.4 | 549.1 | 27.0% |
| Optimization | 332.2 | 486.9 | 46.5% |
| Data-centric AI | 140.6 | 259.7 | 84.6% |
| Probabilistic Methods | 135.6 | 211.7 | 56.1% |

| Region | 2025 | 2026 | Growth |
|---|---|---|---|
| China | 1,886.8 | 2,359.9 | 25.1% |
| Europe | 840.7 | 1,509.8 | 79.6% |
| US | 1,758.3 | 2,659.2 | 51.2% |
| Rest of the world | 896 | 1,617.8 | 80.6% |

## Files

- `viz.html` is the chart. It loads only files in this folder.
- `data.js` is the original's 80 links, made by `scripts/extract_data.js`.
- `scripts/extract_data.js` makes `data.js`. `scripts/make_before.sh` builds the comparison pages.
  `scripts/verify.js` proves the view matches. `scripts/measure.js` times the particles.
- `source/viz_topic_sankey.html` is the original, unchanged.
- `d3.v5.min.js`, `d3-sankey.min.js`, `theme.css` and `logo-transparent.svg` are the libraries and
  house files.

## Embed URL

https://viz.aiworld.eu/aiworld/year-in-review-2026/07-neurips-topics/viz.html?controls=0

## Refreshing

Do not refresh this folder. It is the Day 7 record. If Emil and Malte update the data, that is a
new chart, and the Day 7 text would no longer match.
