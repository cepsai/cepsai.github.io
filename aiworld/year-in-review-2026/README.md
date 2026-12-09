# Open Source AI Year in Review 2026

Frozen interactive charts for the advent calendar. Each day folder holds its `viz.html` and only the files that page loads. Pages are served at `https://viz.aiworld.eu/aiworld/year-in-review-2026/NN-slug/viz.html`. Do not refresh a frozen day. Use the live chart for newer data.

## Layout

- `shared/` holds one copy of each file several days use. That is `d3.v7.min.js` (v7.9.2), `d3.v5.min.js` (v5.16.0), `logo-transparent.svg` (the AI World logo), `logo-aiworld-white.svg`, `theme.css` (AI World house theme from the dataviz skill 2.2.0) and `fonts/` (Libre Baskerville latin woff2, upright and italic). Pages load it with `../shared/...`.
- Folder names must not start with `_`. GitHub Pages runs Jekyll, which does not serve them.
- Build scripts, raw pulls, source copies, `meta.json` files and the old per-day READMEs are in git history at commit `d6abca0`.
- `08-hf-robotics/` and `_later-hf-robotics-models/` still keep their own copies of d3, logos and other files.
- Days 04 and 09 each keep their own `scripts/`, `styles/common.css` and `config/models.json`, copied unchanged from the `ai-model-leaderboard` repo.

## Day 01: Hugging Face organisations, repos per company

- Source: live AI World chart `https://aiworld.eu/hf/orgs/viz.html`, copied 2026-11-30.
- Snapshot: Hugging Face weekly snapshot 2026-11-25. Data generated 2026-11-30T06:22:06Z. Series 2022-03-02 to 2026-11-25, 1,747 rows, 24 organisations.
- Embed: `01-hf-orgs/viz.html?start=2025-11&controls=0`.
- Params: `start=YYYY-MM` sets the window start. Without it the window starts one year back from the reader's clock. `uniform=0` switches from `uniform_data.json` (every week recounted on the 2026-11-25 snapshot) to the as-published `live_data.json`. Also `controls=0`, `logo=0`, `source=0`, `footnote=0`, `animation=1`, `companies=0`, `mode=dark`.
- Files: `orgs.json` and the 25 badges in `icons/` are unchanged from live. `icons/ibm.png` is a WebP file with a .png name, as on live.
- Edits: d3 loads locally in place of the CDN. Everything else is the live page byte for byte.

## Day 02: AI models on Hugging Face, running total

- Source: live AI World chart `https://aiworld.eu/hf/totals/viz.html`, copied 2026-11-30. It matched the template `observatory-site/scripts/hf-hub-orgs/viz_src/totals/viz.html`.
- Snapshot: Hugging Face weekly snapshot 2026-11-25. Data generated 2026-11-30T06:22:20Z. Series 2022-03-02 to 2026-11-25, 1,730 days per type. Models at the snapshot: 3,265,773. `data.json` also holds datasets and Spaces.
- Embed: `02-hf-models/viz.html?view=models&controls=0&color=aiw`.
- Params: `view=models|datasets|spaces`, `color=hf|nvidia|aiw`, `dark=1`, `title=1`, `controls=0`. No start or end param.
- Edits:
  1. The Google Fonts tags are replaced by two local `@font-face` rules.
  2. d3, the logo and the dark-mode white logo load locally in place of the CDN and aiworld.eu.
  3. New param `controls=0` hides the Models / Datasets / Spaces switch row. The layout does not move.
- Known: at 390 px wide the chart drops four release labels (DeepSeek-V4, gpt-oss, Llama 2, BLOOM) and logs an "unplaced models" warning. The live page does the same.

## Day 03: Hugging Face in Google News search, 2026

- Source: "A year of Hugging Face in the news: breach, buyout, backlash" by Emil and Malte, file `viz hf trends.html`, copied 2026-12-02. Data, events and animation kept. Restyled to the AI World house.
- Snapshot: 2026-12-02. Google Trends topic "Hugging Face" (`/g/11s0fn67cr`), worldwide, Google News search, past 12 months, weekly, inlined as `DATA`. 52 weeks from 2025-11-30 to 2026-11-22. A re-pull on 2026-12-02 matched within 2 points every week.
- Embed: `03-hf-news/viz.html?controls=0`.
- Params: `controls=0` hides the Skip / Replay button. `animation=0` draws the final state at once.
- Edits:
  1. d3 and the logo load locally.
  2. The partial week of 2026-11-29 is dropped.
  3. Event 2 reads "Nvidia agrees to buy Hugging Face". Its note reads "Sale reports, then Nvidia agrees to buy Hugging Face on Sep 3". The deal had not closed.
  4. Event 4, the DOJ probe, is removed. Events 1, 2 and 3 are red, emerald `#10b981` and amber `#f59e0b`. Event 3 is its own category, "Netflix Film".
  5. Restyled to the AI World house with its layout, `theme.css`, tooltip, axes, source line, logo and text halo. The legend row keeps only the Skip / Replay button.
  6. Each event row shows a small underlined date above the text, with the badge beside both. The list tries one line, then wraps left of 9 Aug, then falls back to short labels. Short labels are always used under 600 px wide or 420 px tall.
  7. Above 1400 px wide the text, ticks, markers and source grow. `--fs-meta` uses a 1.6vw slope, capped at 20 px.
  8. Bug fix: markers redraw after a resize.
  9. The tooltip separator is a slash. Code comments are removed.

## Day 04: Where the top models come from, the US and China

- Source: AI model leaderboard geography view, `https://aiworld.eu/?mode=geography`, file `geography.html` in the `ai-model-leaderboard` repo at commit `9790701`.
- Snapshot: 2026-12-03 16:45 UTC. `data/processed.json`, `history.json` and `sources.json` came from the leaderboard's Firebase RTDB. Scores matched the live page at 17:40 Brussels.
- Embed: `04-model-geography/viz.html?controls=0`.
- Params: `controls=0`. `source=` works as on live, default ALL. `top=` and `snapshot=` are removed.
- Edits:
  1. d3 and the logo load locally. The logo always shows.
  2. `window.LB_CONFIG` points the loader at `./data` and `.`, so nothing loads from Firebase.
  3. All 16 mapped labs show. Live stops at 15 and leaves out NVIDIA.
  4. Labs are coloured by open weights from `os` in `config/tracking.json`. Open is `#188ab2` and closed is `#9ca3af`. Lab nodes and score bars are solid.
  5. City nodes and labels are one grey, `#4b5563`.
  6. A two-item key, "Open weights" and "Closed".
  7. Footer like Days 2 and 3, with source links to LMArena, Artificial Analysis and LiveBench.
  8. The chart area has 20 px side padding.
  9. The tooltip adds a "Weights" line. A load error shows in a box at the bottom left.
  10. Bug fix: the hovered labels no longer fade.
  11. `os` flags fixed on 2026-12-03 after a checker read the model cards, also in the leaderboard repo. `qwen4-max` 1 to 0. `mistral-large-4` 0 to 1. `inkling-2-small` 0 to 1.
- Top rows at the snapshot: Claude Fable 5.2 0.756, Gemini 4 Neon 0.744, GPT 6.2 Astra 0.738. Row 16 is NVIDIA Nemotron 3 Ultra at 0.449.

## Day 05: Which institutions lead NeurIPS 2026

- Source: "NeurIPS papers by institution" treemap by Emil Rugenstein and Malte, file `viz_neurips.html`, received 2026-12-04 18:10 Brussels.
- Snapshot: 2026-12-04. Accepted NeurIPS 2026 papers on OpenReview, 9,003, across the main, datasets and position paper tracks.
- Embed: `05-neurips-institutions/viz.html?controls=0`.
- Params: `controls=0` hides the control row. `year`, `geo`, `top` and `type` are removed.
- Method: counting is fractional, split by author and then by institution. Institutions count in their headquarters country, and corporate labs count under the parent. Europe is EU, EFTA and the UK. China includes Hong Kong and Macao. 166.9 papers (1.9%) have no country and show as "Unknown".
- Data cut: `data.js` keeps 2026 headquarters only, with venues summed. It holds the top 100 tiles of each region (500 rows) plus one hidden bundle row per region, so legend shares are unchanged. Tile ids keep their original index.
- Edits:
  1. d3 v5 (5.16.0), d3plus-hierarchy (1.0.3 full build), data and logo load locally.
  2. Fixed view: 2026, headquarters, all venues, top 100. The Headquarters / Author declared switch is removed. The venue dropdown is replaced by the label "All (9,003)".
  3. Layout like Days 3 and 4, with the treemap, the legend, "Source: NeurIPS 2026" and the logo. `theme.css` loads after the page's own styles. Tile labels keep d3plus's font.
  4. Unchanged: colours, region order, treemap config, ranking, tooltip and legend text. The legend still toggles regions.
- Checked 2026-12-04: all 100 tiles, 5 legend entries, 8 tooltips and legend toggles match the original.

## Day 06: NeurIPS papers by country, 2021 to 2026

- Source: "NeurIPS papers by country, 2021–2026" by Emil Rugenstein and Malte, file `viz_country_trend_europe.html`, 39,070 bytes, sha1 `28988452ab290b90b78fe00e6187c62b163c6d61`.
- Snapshot: 2026-12-04 18:10 Brussels.
- Embed: `06-neurips-countries/viz.html?controls=0`.
- Params: `controls=0`. The chart has no controls.
- Method: fractional papers by country. A share is the series' papers over all papers with a known country that year. United States is `US`. China is `CN`, `HK` and `MO`. Europe is EU27 plus IS, LI, NO, CH and GB. Grey bars show accepted papers, 2,334 in 2021 up to 9,003 in 2026.
- Data cut: `data.js` keeps `KNOWN`, the per-year sum over all 355 rows in the original order. It also keeps the 168 rows for the shown codes. The 187 rows for 59 other countries are dropped.
- Edits:
  1. d3 and the logo load locally. Data comes from `data.js`.
  2. The denominator reads `KNOWN`.
  3. The unused `eu27` variant is removed. The Europe colours `#FFBC42`, `#126782` and `#43DF58` are set directly.
  4. `theme.css` and Day 3's base styles, grid and footer are used. The source links to NeurIPS at the `--fs-meta` size.
  5. Chart code, scales, lines, labels, tooltip and animation are unchanged.
- Checked 2026-12-04: all 18 shares are bit-identical. SVG text, tooltips and line paths are identical.
- Shown values (US / China / Europe): 2021 51.3% / 13.1% / 19.5%. 2026 33.1% / 29.6% / 17.9%.

## Day 07: NeurIPS topics by region, 2025 and 2026

- Source: "NeurIPS topics by region" Sankey by Emil Rugenstein and Malte, file `viz_topic_sankey.html`, 39,139 bytes, sha1 `114be56dc262baf73fd4e8573375d35a2dc9e8dd`. It was built by their `code/build_topic_sankey.py`, which is not in this repo.
- Snapshot: 2026-12-04 22:49 Brussels.
- Embed: `07-neurips-topics/viz.html?controls=0`.
- Params: `controls=0`. The chart has no controls. `particles=1` turns on the flowing dots, which are off by default as in the original.
- Method: same NeurIPS method as Days 5 and 6. Columns are 10 topics in 2025, four regions, and 10 topics in 2026. Link values are fractional papers. Link growth is stored in the data, so quote the tooltip value. Node growth is computed in the page. How a paper gets its topic is not documented. Ask Emil before the text says more.
- Data: `data.js` is the original's inline `DATA` line byte for byte, 80 links.
- Edits:
  1. d3 v5 (5.16.0), d3-sankey (0.12.3) and the logo load locally. Data comes from `data.js`.
  2. `theme.css` loads after the page styles. The font becomes the house system sans in place of Inter.
  3. Footer like Days 3 to 6, with "Source:" linking to NeurIPS and the logo. The exclusion note fits on one line at 1280 wide. Its leading middot is now " / ".
  4. Page padding moved onto the chart and the year row.
  5. Unused code removed: the `.particle` rule, the `.container` card style, `maxLevel` and the unused tooltip column text.
  6. Particle code rewritten to precompute paths and colours. It pauses when the tab is hidden, the chart is off screen, or reduced motion is set.
  7. Resizes redraw at most once a frame.
- Checked 2026-12-04: all 24 nodes, 80 links, 104 tooltips and hover labels match the original.

## Day 09: Open-weight models and the gap to the best proprietary models

- Source: AI model leaderboard scatter view "AI Capability over Time", `scatter.html` in the `ai-model-leaderboard` repo at commit `fbf2dbf`. Default view is Overall score, x axis Date, Frontier trend lines, colour by Licensing.
- Snapshot: 2026-12-09 08:50 UTC, refreshed from the first freeze of 2026-12-07 10:23 UTC. `data/*.json` came from the leaderboard's Firebase RTDB. `processed.json` has 104 rows. Story by Cristina.
- Embed: `09-open-gap/viz.html?controls=0`.
- Params: `controls=0` hides the score tabs, the axis, trend and colour switches, and the model picker. Without it every control works like the live page.
- Edits:
  1. d3, Font Awesome 6.5.1 (`fa/`, solid woff2 only) and the logo load locally. The logo always shows.
  2. `window.LB_CONFIG` points the loader at `./data` and `.`, so nothing loads from Firebase.
  3. Footer like Day 4, with source links to LMArena, Artificial Analysis and LiveBench.
  4. Quadrant labels replace the legend. "Proprietary / Models" in `#ef476f` sits top left and "Open Source / Models" in `#188ab2` sits bottom right. They show only in the Licensing palette. The live filter legend is hidden.
  5. Grid rows are controls, key, chart and footer. The chart has 20 px side padding.
  6. Phone fix: the chart stays full height under 640 px. The x axis allows as few as 2 date ticks.
  7. A load error shows in a box at the bottom left.
  8. `os` flag fixed on 2026-12-07, also in the leaderboard repo. `qwen3-max` 1 to 0, since it is API-only.
  9. Refreshed on 2026-12-09 08:50 UTC, the one exception to "never refresh", approved by Franri because MiniMax M4 joined the leaderboard. New `data/processed.json` (104 rows), `history.json` and `sources.json` from the RTDB. `config/tracking.json` copied from the leaderboard repo at `c331593`, which adds `minimax-m4` (`os` 1, released 2026-12-03). Every score is now the 9 December score.
- Known issue: `qwen3-8-max` has `release_date` 2026-05-19 in `config/tracking.json`. The real release is early August 2026. Left as live, for Franri to decide. With August, the May 2026 gap would go from 0.056 to 0.076.

## Day 10: AI datasets on Hugging Face, running total

- Source: live AI World chart `https://aiworld.eu/hf/totals/viz.html`, Datasets view, copied 2026-12-08. The live template had not changed since Day 2.
- Snapshot: Hugging Face weekly snapshot 2026-12-02. Data generated 2026-12-06T06:21:54Z. Series 2022-03-02 to 2026-12-02, 1,737 days per type. Datasets at the snapshot: 1,160,495.
- Embed: `10-hf-datasets/viz.html?view=datasets&controls=0&color=aiw`.
- Params: same as Day 2.
- Edits: the same five edits as Day 2. `viz.html` is byte for byte the same file as `02-hf-models/viz.html`. Only `data.json` differs.
- Known: at 390 px wide three release labels drop (Nemotron 3 pretraining data, FineWeb, Dolma), with an "unplaced datasets" warning. The live page does the same. Only the 1M milestone is drawn.
