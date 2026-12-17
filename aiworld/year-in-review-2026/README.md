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
- Params: since edit 21 the chart is locked to Overall, Date, Frontier and Licensing. The tabs, switches and model picker never show, with or without `controls=0`. `animation=0` opens on the final state.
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
  10. Play animation, added 2026-12-09. A time cursor runs from the first release date (2025-04-07) to the snapshot date 2026-12-09. Models appear in release order and both frontier staircases grow left to right. The staircases are clipped at the cursor, so the final state is the same drawing as before. Run is about 15 s. Hover is off while it plays.
  11. Play / Skip button and date display at the top left, copied from Day 8 (`#playButton`, `.play-button`, `#dateDisplay`, `.date-display`, `bindPlayButton`, `updatePlayButtonText`). It autoplays on load. `?animation=0` opens on the final state. `?controls=0` still hides the same switches but keeps Play / Skip. Changing a tab, axis, trend line, colour or model filter stops the animation and shows the final state. Play / Skip and the gap chart show only with the Date axis and Licensing colours.
  12. Gap chart under the main plot, 1/5 of the chart height, same x scale and side margins. It draws best proprietary score minus best open-weight score, where best is the highest score of that licence released on or before the date. That is the height difference of the two staircases. It is computed in the page from the plotted data (`computeGapSeries`). Step line with a light fill, y axis from 0, title "Gap to best proprietary". The last step runs to 2026-12-09. It draws in sync with the cursor.
  13. Three key points on the gap chart, computed as min, max and last gap. Closest 0.017 on 6 Nov 2025 (Kimi K2 Thinking vs Claude Opus 4.1). Widest 0.129 on 22 Sep 2026 (GLM 5.3 vs Claude Opus 5.5). Now 0.115 on 3 Dec 2026 (MiniMax M4 vs Claude Fable 5.2). Each label tries the full text, then the value alone, then no text, so labels never collide or clip.
  14. Slowdowns. Playback eases to 15% speed within 40 days of each key point and holds 1 s on it. During the hold the two models that set the gap get a ring in the main chart, the other models dim, and the key dot grows in the gap chart.
  15. The main svg now measures `.chart-wrapper-inner` instead of `#container1`. Before, it measured the 20 px side padding too and was scaled down by about 3%. Now it draws at its real size, which lets the gap chart line up with it.
  16. Gap shade in the main chart, added 2026-12-09 after Franri's review. A light fill between the open-weight and proprietary staircases, from the first date both exist (2025-04-16) to 2026-12-09. Same grey as the gap chart fill (`#4b5563`, 10% opacity). It sits under the step lines, dots and labels, grows with the cursor, and shows only with the Date axis and Licensing colours. It uses the same points as the gap chart.
  17. Gap chart is shorter. It now takes 1/8 of the chart height instead of 1/5, with a 64 px minimum. The main chart gets the space back. Under 90 px of plot height it shows two ticks, 0.00 and 0.10.
  18. Play / Skip and the date moved 16 px right and 16 px down (`top: 24px`, `left: 116px`), so they sit inside the plot area. At 390 px they clear the y axis ticks and the first dots.
  19. Date display removed. Only the Play / Skip button stays, in the same place.
  20. Date x axis drawn like Day 2 and Day 8 (`drawTimeAxis`, copied from Day 8). It has dashed quarter lines, a solid line at each January, a month row and a bolder year row. Months step every 3 months, or every 6 when they get tight. A year too narrow for its label is skipped. The "Released" title is dropped since the year row says it. The gap chart gets the same quarter and January lines without the label rows. At 390 px the rows read "Jul Jan Jul Jan" over "2025 2026".
  21. Locked to Overall, Date, Frontier and Licensing. The score tabs and the X axis, Trend lines and Color by switches (`#container2`) never show, with or without `controls=0`. The `view`, `palette` and `source` URL params are ignored. Hover still works.
  22. The model filter button and its panel (`.mfc-bubble`, `.mfc-panel` from `components/model-filter.js`) never show either.
  23. Pop-in. When the cursor reaches a model its dot grows from 0 to full size in 300 ms with a slight overshoot (`d3.easeBackOut`). Its name fades in and slides 6 px into place 120 ms later, over 250 ms. The staircase draws up to it through the cursor clip. This runs through CSS `transform` and `fill-opacity`, so the chart's own transitions are untouched. With `animation=0` or after Skip everything shows at once.
  24. The gap chart reads in %, as score points times 100. This is the absolute gap, not a relative one. Ticks are 0%, 5% and 10%, with 5% only when the plot is at least 60 px tall. Labels show one decimal, computed in the page as gap times 100: "Closest 1.7%" (1.664), "Widest 12.9%" (12.927), "Now 11.5%" (11.452). The main chart's score axis is unchanged. The gap chart has no tooltip.
  25. Cursor line. While the animation plays, a 1 px vertical line in the AIW blue `#1D3F9E` at 50% opacity marks the cursor date. It spans the main plot and the gap chart at the same x. It hides when the run ends, on Skip and with `animation=0`.
  26. Play / Skip button about 1.3x larger: bigger padding, font and a 13 px icon. It is filled with the AIW blue `#1D3F9E`, with white text and icon. That blue is `--c-curve`, the dark blue line of Day 2's `?color=aiw` palette. Hover darkens it with `brightness(0.85)`, and the focus ring is a 2 px AIW blue outline with a 2 px offset. It moved another 20 px right and 20 px down (`top: 44px`, `left: 136px`). At 390 px it covers no dot or label.
  27. Gap marks in the main chart. At each key date a dotted dark line (`#0f172a`, 1.5 px) runs from the open staircase up to the proprietary one, with 8 px end ticks. Beside it is the gap chart's label ("Closest 1.7%", "Widest 12.9%", "Now 11.5%"). A mark fades in over 250 ms at its hold. Closest and Widest fade out over 400 ms after their hold, and Now stays. The end state, after Skip or with `animation=0`, shows only Now. The label tries spots right and left of the line, then up to 56 px higher or lower. It skips any spot that hits a model name or dot visible at that date, and drops the text if none fits. None dropped at 1280 or 390 px.
  28. "Months behind" KPI under Play / Skip, in the AIW blue, `clamp(24px, 3vw, 38px)` with a small "months behind" caption. At cursor date t, O(t) is the best open score released by t. d is the first release date of a proprietary model, released by t, scoring at least O(t). The KPI is (t - d) / 30.44 days, one decimal, or 0 if there is no such model. It is computed in the page from the frontier records (`monthsBehindAt`) and updates every frame. Values: 3.1 on 6 Nov 2025 (Kimi K2 Thinking vs Claude Opus 4.1, 2025-08-05), 5.2 on 22 Sep 2026 (GLM 5.3 vs Claude Opus 4.7 Thinking, 2026-04-16), 4.3 on 3 Dec 2026 and 4.5 on 9 Dec 2026 (MiniMax M4 vs Claude Opus 5, 2026-07-24). A checker recomputed all four from the data with the folder's scripts and got the same, with all models or frontier only.
  29. KPI on one line: "4.5 months behind", number and words at the same size and weight (700), AIW blue, one baseline, 6 px under the button. `fitKpi` starts at 1.4x the old number size (`1.4 * clamp(24px, 3vw, 38px)`, so 53 px at 1280) and shrinks 1 px at a time until the line clears every dot, model name and quadrant label of the final state and stays inside the chart. It is 44 px at 1280x760, where the "Proprietary Models" label stops it, and 10 px at 390x844, where the Claude Fable 5.2 dot and names stop it.
  30. Cursor line is now one HTML line (`#cursorLine`) from the main plot's top through the gap chart's bottom, crossing the space between them, at the same x in both. It hides when the run ends, on Skip and with `animation=0`.
  31. Gap mark labels are 1.5x larger (16.5 px, bold). Placement steps are now 1.2x the font size, up to 4 steps up or down, and the quadrant labels count as obstacles. If no spot fits, the label tries 13.5 px and then 11 px before the text is dropped. At 390 px Widest uses 13.5 px. All others are 16.5 px. The end ticks are 6 px wide and are left out where they would cross a model name. That drops the bottom tick on Widest (GLM 5.3) and the top tick on Now (Claude Fable 5.2).
  32. The gap chart under the main plot is removed, with its container (`#gap-wrapper`, `#gap-chart`), styles and code. This supersedes items 12, 13 (its labels and dots), 17, 24 (its % axis) and the gap chart parts of 14, 20, 25 and 30. The main chart takes the full height again. The gap series and the three key points are still computed in the page (`computeGapSeries`, `gapKeyPoints`), because they drive the gap shade, the slowdowns and holds, and the gap marks. The gap marks and their labels in the main chart stay.
  33. The cursor line now spans only the main plot, from its top to the x axis. It still hides when the run ends, on Skip and with `animation=0`.
  34. KPI is two lines next to Play / Skip, all AIW blue `#1D3F9E`, bold. Line 1 says "Open Source is". Line 2 is the number then "months behind", on one baseline. The words are 0.85x the number. The number starts at 44 px, its size at 1280 in the last round. `fitKpi` tries the KPI right of the button, then under it, shrinking each until it clears every dot, model name and quadrant label. The larger result wins. Number size: 44 px right of the button at 1280x760, 44 px under the button at 700x420, 20 px right of the button at 390x844.
  35. "Proprietary Models" moves next to the proprietary staircase (`placeProprietaryLabel`). It scans positions and keeps the one whose bottom sits closest above the staircase. It must be at least 14 px clear, so it stays off the line and the gap shade. It may not touch a dot, a model name or the Play / KPI block with 16 px around it. The same rule runs at every size. At 1280 it lands over Oct 2025 to Jan 2026, near a score of 0.55. At 390 it sits above the staircase near 0.66.
  36. Final tweaks.
      - "Proprietary Models" moved up and left. The code first finds the tightest spot from item 35. It then takes the spot nearest the point halfway between that and the original spot, at least 40 px above the staircase. At 1280 it is centred on 16 Sep 2025 at a score of 0.627, about 45 px from the nearest staircase corner (Claude Opus 4.5).
      - The months number is 1.2x the base size. "Open Source is" and "months behind" stay at 0.85x.
      - `fitKpi` still shrinks the base when the block would cover something. Sizes, number / words: 52.8 / 37.4 px at 1280x760, 37.2 / 26.4 px at 700x420, 21.6 / 15.3 px at 390x844. The KPI is right of the button at all three sizes.
  37. Months number 15% bigger, 1.38x the base. "Open Source is" and "months behind" 5% smaller, 0.8075x the base.
  38. Live gap mark while playing.
      - It is drawn exactly like the hover mark in item 40, by the same function (`drawGapLine`): a dotted line from the open staircase up to the proprietary one, with the current gap in % (gap x 100, one decimal) breaking it in the middle.
      - It sits 5 px right of the shade's leading edge, at the cursor date, and updates every frame.
      - The label is bold dark ink with a white halo, `clamp(12px, 1.29vw, 16.5px)`: 16.5 px at 1280, 12 px at 390. The hold marks keep their own inline size.
      - Hidden while any gap mark shows, so the same number never shows twice: during each hold and its fade-out, and from "Now" to the end.
      - Hidden at the end, on Skip and with `animation=0`.
  39. Responsive sizing.
      - The KPI base `--kpi-num` is `clamp(15px, 3.44vw, 44px)`: 44 px at 1280 and up, scaling down with the viewport.
      - The Play / Skip button scales with it: font `clamp(11px, 1.32vw, 16.9px)`, padding and gap `clamp(4px, 0.625vw, 8px)` by `clamp(9px, 1.4vw, 18px)`, icon `clamp(9px, 1.02vw, 13px)`.
      - `fitKpi` now starts from the CSS base and only overrides it if the block would cover a dot, a name or a quadrant label. It did not need to at 1280, 1000, 700 or 390.
      - Number / words / button text: 60.7 / 35.5 / 16.9 px at 1280, 47.5 / 27.8 / 13.2 px at 1000, 33.2 / 19.4 / 11 px at 700, 20.7 / 12.1 / 11 px at 390.
  40. Hover gap mark after the run (also with `animation=0`; ignored while playing).
      - Hovering the grey shade draws a dotted line at the pointer's date, from the open staircase up to the proprietary one, with 6 px end ticks.
      - The gap % sits in the middle of the line with a white halo. The line stops 3 px above it and resumes 3 px below it.
      - The fixed "Now 11.5%" mark dims to 25% while it shows, and comes back on mouse leave.
      - Touch: tap the shade to show it, tap anywhere else to hide it.
      - Dots and names sit above the shade, so their tooltips still win.
  41. Gap labels in score points, added 2026-12-09. The old "11.5%" was the absolute gap times 100. Readers took it as a relative gap, which clashed with "open models are at 85% of the top score".
      - Every gap value now shows the score difference with three decimals and the word "points" (`ptsFmt`). This replaces `pctFmt` and supersedes the % wording in items 27, 38 and 40.
      - Hold marks: "Closest 0.017 points" (6 Nov 2025), "Widest 0.129 points" (22 Sep 2026), "Now 0.115 points" (MiniMax M4 0.6417 vs Claude Fable 5.2 0.7562).
      - "Now" always says "points". Closest and Widest try "points" first at each font size, then "pts". At 390 px Widest reads "Widest 0.129 pts" at 13.5 px. All other hold labels say "points" at 16.5 px, at 1280 and 390.
      - Hover and live marks say "points". They switch to "pts" only if the label would run past the chart's left or right edge.
      - Data, score computation, months behind KPI and timing are unchanged. The gap chart is gone since item 32, so it has no axis to change.
  42. Banner mode for the landing-page card, added 2026-12-09. Turned on by `?banner=1`.
      - The card's iframe is always 1200 px wide and shrunk with a CSS scale (observatory-site `VizPreview`). The chart sees about 1200x650 inside a 480x260 card, so no width or height breakpoint can tell the card from the full page.
      - observatory-site `VizPreview` now adds `banner=1` to the card iframe's URL only. The click-open dialog keeps the plain URL. No other day reads the param.
      - With `banner=1`, these go: the Play / Skip button and the months-behind KPI, the source and logo footer row, and the labels of the Closest, Widest and Now gap marks. Their dotted lines stay.
      - About half the names show, 15 of 30, and every dot stays. Always kept are the first and last step of each staircase and the closest-gap pair. That is Nemotron Ultra v1, MiniMax M4, o3, Claude Fable 5.2, Kimi-K2 and Claude Opus 4.1. The rest are thinned evenly in release order (`bannerNameFilter`).
      - The right margin goes from 110 to 20 px. The x axis ends 15 days after the snapshot date. Names that would run past the right edge sit left of their dot (`flipNamesAtRightEdge`).
      - The animation still autoplays. The moving gap number at the cursor still shows during play.
      - Checked at 1200x650 inside a scaled 480x260 iframe. Also checked that the plain URL is unchanged at 1280x800, 1088x600 (dialog size) and 390x844.
- Known issue: `qwen3-8-max` has `release_date` 2026-05-19 in `config/tracking.json`. The real release is early August 2026. Left as live, for Franri to decide. With August, the May 2026 gap would go from 0.056 to 0.076.

## Day 10: AI datasets on Hugging Face, running total

- Source: live AI World chart `https://aiworld.eu/hf/totals/viz.html`, Datasets view, copied 2026-12-08. The live template had not changed since Day 2.
- Snapshot: Hugging Face weekly snapshot 2026-12-02. Data generated 2026-12-06T06:21:54Z. Series 2022-03-02 to 2026-12-02, 1,737 days per type. Datasets at the snapshot: 1,160,495.
- Embed: `10-hf-datasets/viz.html?view=datasets&controls=0&color=aiw`.
- Params: same as Day 2.
- Edits: the same five edits as Day 2. `viz.html` is byte for byte the same file as `02-hf-models/viz.html`. Only `data.json` differs.
- Known: at 390 px wide three release labels drop (Nemotron 3 pretraining data, FineWeb, Dolma), with an "unplaced datasets" warning. The live page does the same. Only the 1M milestone is drawn.

## Day 11: Open-weight share of tokens on OpenRouter, weekly

- Source: OpenRouter rankings-daily dataset (CC BY 4.0), `period=week`, weeks of 6 Jan 2025 to 30 Nov 2026. Each week is the top 50 models of that week plus one "other" row. Open or closed comes from OpenRouter's model catalog `is_open_weight` flag, then lab defaults and a few per-model calls. All rules and the origin map are in `data.json` `meta`.
- Snapshot: pulled 2026-12-09 16:28 UTC (`meta.pulled`). Last full week starts 30 Nov 2026.
- Embed: `11-openrouter-open/viz.html`. The Share / Tokens switch shows in the tile, Franri's call 2026-12-10.
- Params: `controls=0` hides the Share / Tokens switch. `view=tokens` opens on weekly token totals. The default is Share.
- Edits: none. This is a new chart built for the calendar, with no live page behind it. There is no spend view, because the dataset has no spend. The folder holds `viz.html`, `data.json` and `logos/`. d3, `theme.css` and the AI World logo load from `../shared/`.
- Bands, bottom to top: open weights from China `#4F73B3`, the US `#ED7677` and Europe `#F6AD69`, then closed in dark grey. Colours are Franri's, 2026-12-09.
- Share is band over `c+u+e+x`. The `data.json` fields `o` (open weights from other regions) and `g` (OpenRouter's "other" row, outside the week's top 50) stay in the file but are not drawn or counted. Still-anonymous stealth models (`ex`) are left out too. There is no footnote.
- Nine release markers, three in 2025 and six in 2026. Each has a coloured dot on the top of the open stack, a lab logo in a disc, the lab name and the model name, in Day 2's type and colours. The dashed leader runs up from the dot and turns left first, with the label right aligned so its text ends at the corner. When there is no room on the left, the leader turns right and the label is left aligned. The placer tries many heights and side offsets and keeps the shortest leader that fits. It needs free space above the open line, no overlap with another label, a dot or the Share / Tokens switch, and no crossing leaders. If none fits, it tries 43 placement orders. Next it lets a leader cross another leader or pass behind another label, still above the line. A label goes below the line only if nothing above fits. DeepSeek V4.1 Flash and Tencent Hy3 are the exception, set in `FORCE_BELOW`. Their leaders run a short way down from the dot to labels just under the curve, left first and then right, with a white halo on the text. If there is no room under the curve, they fall back to the normal rules. That happens to V4.1 Flash at 390 px in both views. The placer also keeps every label clear of the Share / Tokens switch. Under 600 px wide the logos are left out, so nine labels fit on a phone.
- End labels put the value first in a large font, about 2.1 times the axis font on desktop and 1.6 times on phones, with "Closed" or "Open" below it at 1.2 times the axis font. On desktop a rule then sits under "Open", followed by the China and US lines. On phones, under 600 px, the China and US lines and the rule are left out, and the right margin is 76 px. Release labels on phones use 8 px lab names and 9 px model names.
- Switching Share and Tokens morphs the areas over 1 second, each band stretching or squeezing into its new shape. Release dots ride the curve and each label glides from its old spot to its new one. Leaders fade in at the end.
- `banner=1`, set by the landing card (observatory-site `VizPreview`), hides the switch and the source and logo footer. The legend stays. Release labels show only the lab logo, with no lab or model name, and leaders shorter than 14 px are dropped.
- Labels sit at least 64 px from their dot before scaling (`MIN_LIFT`, about 50 px on desktop), above the curve or below it for the two forced-below labels. The click-open dialog keeps the plain URL. The y axis, grid, labels and end values fade in near the end. The x axis stays put. A window resize redraws without animation, and so does reduced motion.
- Logos are PNG files in `logos/`, 96 px. DeepSeek is Day 2's embedded logo, written out as a file. MiniMax, Z.ai, Qwen and Xiaomi come from the `ai-model-leaderboard` repo. Tencent is the Hugging Face `tencent` org avatar.
- The legend opens with a bold "Open weights" label, then China, US and Europe, a separator and Closed.
- The Share / Tokens switch sits inside the plot, centred at 12.5% across and 15% down, clear of the y axis. `controls=0` hides it.
- The x axis ends on a "Nov" tick for the last month. Month ticks count back from there in steps of 3, or 6 on a phone.
- End labels sit behind a "}" brace for each band. A thin rule separates "Open" from its China and US lines.
- The tooltip shows the four bands and the week's total for the counted models.

## Day 12: Hugging Face tasks by year, bump chart

- Source: Hugging Face weekly snapshots, `hfmlsoc/hub_weekly_snapshots`, `models` table. Rebuild of last year's `Story/TasksBumpChart/viz.html`.
- Snapshot: 2026-12-02, the newest in the dataset on 2026-12-10. Its newest `createdAt` is 2026-12-05 13:13, so 2026 runs to 5 December. The chart does not label this, on Franri's call. The tile text says it.
- Min. likes slider, added 2026-12-10. Stops 0, 1, 5, 10, 25, 50, 100, default 0. `likes=N` opens on a stop. The page ranks each year on its own for the chosen stop. The CSV now holds one count column per stop, `likes_0` to `likes_100`, built by `build_likes.py` in the Workbench folder.
- Transitions, added 2026-12-10. Each task keeps one fixed set of marks, so the switch and the slider move lines, dots and labels to their new ranks over 650 ms. Tasks that leave the view slide to the bottom and fade, new ones rise from it. Reduced motion turns it off. Resize redraws at once.
- Embed: `12-hf-tasks/viz.html?controls=0`.
- Params: `controls=0` hides the Top 10 / Top 30 / All tasks switch. `tasks=10` or `tasks=all` opens on that view. The default is the top 30. `banner=1`, set by the landing card, hides the switch and the source and logo footer. The legend stays.
- Method: model repos with `likes` above 0, counted by `createdAt` year and `pipeline_tag`. Each year is ranked on its own, by count, then by label for ties. 2026 runs to the snapshot date. Repos with no `pipeline_tag` are left out of the ranks. Their share of each year's liked repos is in the Process note, not on the chart.
- Last year's `data.csv` used the same years-by-tag count with no like filter. Rebuilt from the 2025-12-10 snapshot, 142 of its 200 rows match exactly, and 2022 to 2024 match within 0.05% per year. Last year's pull fell between the 2025-12-03 and 2025-12-10 snapshots.
- Data: `data/tasks_by_year.csv`, one row per year and task with `count` (liked repos), `count_all` (every repo, last year's measure, not drawn) and `rank`. One row per year with an empty `pipeline_tag` holds the repos with no tag.
- Labels and task groups are last year's. Two tags are new since then, `image-text-to-image` and `image-text-to-video`. Both go in Multimodal. Tabular folds into Other. The groups are Hugging Face's own task modalities from `huggingface.js` `packages/tasks/src/pipelines.ts`, which files robotics under `rl`. Robotics gets its own group here.
- Colours, set 2026-12-10 on Franri's review, from the calendar palette of Days 05 and 06 plus the house blue, with a muted green in place of Day 05's bright one. NLP `#2756d3`, Computer Vision `#3f9e5a`, Multimodal `#D81159`, Audio `#FFBC42`, Robotics violet `#7b3fe4`, Reinforcement Learning brown `#a0522d`, Other grey `#9ca3af`. Set in `build_likes.py`.
- Marks, same review. Each year is one block of rank cells, each cell in its task's colour, with a 1 to 2 px gap. Lines start and end at the block edges, are thicker, and sit on a white casing, so crossings show a thin white gap. Each cell shows its rank in white, in every year, and the block is as wide as the widest rank number. The tooltip shows the group name above the task name, then one row per year. Each cell has a small arrow head on its right, in the same colour. Robotics is highlighted by default. With nothing hovered or pinned, its line is thicker and drawn on top, its label is bold, and every other task drops to 35% opacity. Hover still works as before. `highlight=<task label>` picks another task, `highlight=0` turns it off. A thin rule runs under the year labels. Lines leaving the view fade out below the blocks, through an SVG mask on the tasks layer. The mask's own x, y, width and height must be set, or its default box clips the left labels.
- Edits: none. This is a new chart built for the calendar in the house style of Days 07 to 11. d3, `theme.css` and the AI World logo load from `../shared/`.
- Top 10 and Top 30 show every task that is in that top in at least one year. A year outside it is drawn as a faded dashed quarter-ellipse curve. It leaves the block level and reaches the bottom upright, halfway between the two years. A line coming back into view rises the same way. No label. All tasks shows every rank.
- Changes on Franri's review 2026-12-10: caption above the chart removed, footnote removed, "Outside the top 30" label and rule removed, Top 10 view added. Tooltip fix: a mouse click no longer pins it, and any mouse move off a line clears it, because moving the hovered line to the front drops Chrome's pointerleave.
- Hover a line, dot or label to light up that task and show its rank and count for each year. On a phone, tap to pin it and tap the background to clear. Hover or tap a legend group to light up the group.
- Under 600 px wide the left labels drop to rank numbers, and the legend uses NLP and RL.

## Day 14: Models built on each base-model family

- Opened 14 Dec. It took tile 14 because the papers sunburst was not ready. That chart moved to tile 15.

- Source: Malte's chart "One family at a time", `index.html`, received 2026-12-14. Rebuilt in the house style of Days 12 and 13. His idea, measures and animation are kept.
- Snapshot: `hfmlsoc/hub_weekly_snapshots`, models table, 2026-12-02. It holds repos created up to 2026-12-05 13:13 UTC. 2026 values are per-model deltas against the 2025-12-31 snapshot, which runs to 2026-01-03.
- Embed: `14-hf-base-models/viz.html`.
- Params: `controls=0` hides the switch. `banner=1` hides the switch and the footer. `animation=0` draws the final state. `measure=` opens on one of `n_2026`, `n_all`, `downloads_2026`, `downloads_all`, `likes_2026`, `likes`.
- Method: walk each model's `baseModels` up to its root. The family is the root's org. Gemma is `google/*gemma*`, Phi is `microsoft/*phi*`, gpt-oss is `openai/gpt-oss*`, GLM is `zai-org` plus `THUDM`, FLUX is `black-forest-labs`, Kimi is `moonshotai`, SmolLM is `HuggingFaceTB`. A merge with k parents gives 1/k to each, carried down to its descendants. `rel` is the model's own relation. Negative 2026 deltas count as 0.
- Data: `data/families.csv`, 44 rows, family by relation. Built by `~/Desktop/Workbench/hf-base-models-2026/scripts/build.py`. Malte's numbers reproduce on 34 of 40 bars. Ours fix repos renamed in 2026, which his name match gave 0 growth. SmolLM is added as an 11th family. About 71% of its 2026 count is robot policies built on `lerobot/smolvla_base`.
- Edits against his file: Arial and his colours replaced by `../shared/theme.css` and the AIW palette. Embedded d3 and HF logo removed. Org badges per family in `icons/`, from Day 01 plus Moonshot AI's HF avatar. The footnote and subtitle are removed. The headline is data-driven, in the house sans font, left-aligned, with the leader's logo and name in `#2756d3`. It fades into the bottom-right quarter of the plot when the animation ends. Every row grows the way his Qwen bar did, colour by colour, while the x axis starts at the smallest row and widens live. The six-button switch is split into Models / Downloads / Likes and 2026 / All time, with Day 09's Play / Skip button at the end of that row. Family names are 1.2 times the value labels.

## Day 15: Top 50 Hugging Face Daily Papers of 2026, by region

- Source: Hugging Face Daily Papers API, every day from 2025-12-20 to 2026-12-11, pulled 2026-12-11. 9,811 unique papers. An update of last year's sunburst `Story/HFDailyPapers/viz.html`.
- Embed: `15-hf-papers/viz.html`.
- Params: `banner=1` hides the footer. No animation, no controls, no legend.
- Selection: the 50 papers with the most upvotes among those first seen on 2026-01-01 or later. Ranks 49 to 51 tie at 160 upvotes, and the earliest first seen wins.
- Counting: each paper counts once, split equally among its authors and then among each author's affiliations. Companies count in their headquarters country. Rules in `~/Desktop/Workbench/hf-papers-2026/scripts/tagging_brief.md`. Affiliations tagged from the PDFs, 22 rows on 11 papers still guessed and marked as such in `out/affiliations.csv`.
- Data: `data.js`, `window.DATA = {tree, meta}`, tree region > organisation > paper, leaf value is the author share. Built by `scripts/build_sunburst.py` in the Workbench folder.
- Chart: drawn final on first paint, centred, "Top 50 / Papers" in the hole. Region colours from Day 13. Europe is written along its thin slice. Org logos sit in arcs wide enough to hold one. 95 of 110 named organisations have a logo in `icons/`, sources in `icons/SOURCES.md`. Hover or click a region to show its flag and share in the centre, an organisation to show its logo, name and count. Click pins it, click again or the background to clear. The tooltip lists the papers with their shares and links. Clicking a paper slice opens its Hugging Face page. Shares under 1 show two decimals.

## Day 16: The most-liked Hugging Face Spaces created in 2026

- Source: `hfmlsoc/hub_weekly_snapshots`, spaces table, snapshot 2026-12-09. Spaces created 2026-01-01 to 2026-12-09, none private. Likes as of the snapshot. New chart, built 2026-12-14.
- Embed: `16-hf-top-spaces/viz.html`.
- Params: `banner=1` hides the footer. `animation=0` draws the bars at full length. `controls=0` is accepted and changes nothing, since there is no switch.
- Selection: top by likes after leaving out face-swap apps, clearly adult apps and near-copies of another app on the list. Each left-out Space and its reason is in `~/Desktop/Workbench/hf-top-spaces-2026/out/exclusions.csv`.
- Kinds of app: tagged by hand from each card and README, 7 kinds. Tags and a one-line reason per app in `out/tags.csv` in the same Workbench folder.
- Data: `data/data.json`, the top 15 with name, author, likes, kind and a short "what it does", plus the kind split of the top 50. Built by `scripts/build.py` in the Workbench folder.
- Chart: ranked bars of the top 15, coloured by kind. Each app name links to its Space. Org logos sit by the name where the author is an organisation with its own logo, saved in `icons/`. Three come from Day 14's icons, five are the orgs' Hugging Face avatars. A strip under the bars shows the kinds of app in the top 50, by count. Clicking a legend item or strip segment fades the other kinds. At under 600 px the name and author sit above a thin bar.
- Edits 2026-12-15, Franri's review. Title removed. Source line cut to "Source: Hugging Face Hub". Every author now has its Hugging Face avatar in `icons/`, six added. The strip became a pie, "What the top 50 do", in the lower right on desktop, moved 15% of the width left and 15% of the height up. On phones it sits centred under the bars. The tooltip shows what the app does in large type. Clicking a bar opens the Space.
- Later edits 2026-12-15. Likes switched to the live HF API, pulled 15:24Z. Tooltip laid out from Franri's mock-up, with an organisation or person icon by the author. House style brought in line with Days 14 and 15: a Likes axis with dotted grid lines, bold value labels, no rank column, thicker bars. A white disc keeps the grid lines out of the pie.

## Day 17: Growth in new model repos per language on Hugging Face

- Tile number not fixed yet. The folder may be renamed.
- Source: `hfmlsoc/hub_weekly_snapshots`, models table, snapshot 2026-12-09. Built 2026-12-15, rebuilt the same day on the method of the 2025 chart "Growing Number Of Non-English Models".
- Embed: `17-hf-languages/viz.html`.
- Embed: the 2026 / 2025 switch shows in the tile, as on Day 11.
- Params: `controls=0` hides the 2026 / 2025 switch. `year=2025` opens on 2025. The default is 2026. `banner=1` hides the switch and the footer. `animation=0` draws the bars in place.
- Languages: a repo counts for a language if it carries that ISO 639-1 code as a tag, lowercase match. Every repo counts, however many languages it tags.
- Growth 2026: new model repos created 1 Jan to 9 Dec 2026 against those created 1 Jan to 9 Dec 2025.
- Growth 2025: the 2025 window against 1 Jan to 9 Dec 2024. All years come from the 2026 snapshot, so repos deleted since are missing. That hits older years harder.
- Selection: the 21 languages of the 2025 chart, fixed, ordered by 2026 growth.
- Data: `data/data.json`, one row per language with `code`, `language`, `flag`, `new_2024`, `new_2025`, `new_2026`, `growth_2025` and `growth_2026`. Built by `scripts/build.py` in `~/Desktop/Workbench/hf-languages-2026/`.
- Flags: small SVGs in `flags/`, one per language for its home country. 17 from flag-icons 7.5.0 (MIT). Spain, Portugal, Saudi Arabia and Iran are simplified by hand. Ukraine and Romania are drawn in the same plain style. Arabic uses Saudi Arabia and English the United Kingdom. `np.svg` and `ir.svg` are left over from the first version.
- Chart: one bar per language, coloured by language group, with the name and flag to its left and the growth label at its end. A negative bar would go left of the zero line with its label on its left, and the axis would start below zero.
- Switch: sits at the bottom right of the plot, where the bars are short in both years. On a switch the bars grow or shrink to the new value and the rows slide to their new order in 750 ms. Names, flags and colours move with the bar. The labels count to the new number. The axis rescales and its ticks slide. Resize redraws with no animation. Reduced motion switches at once.
- Tooltip: language and flag, the growth for the chosen year in the group colour, then new repos in the year before and the year, then the note "Jan to early Dec each year".

## Day 18: Family trees of the top base-model families

- Source: Malte's chart "Qwen is king", `viz01g_qwen_king.html`, received 2026-12-15. A copy is in `~/Desktop/Workbench/hf-base-models-2026/raw/`. His idea, tree and click-to-open are kept. Rebuilt in the house style of Days 14 and 15.
- Snapshot: `hfmlsoc/hub_weekly_snapshots`, models table, 2026-12-02, against 2025-12-31. The same data and method as Day 14, so family totals match Day 14's `downloads_2026` to the unit.
- Embed: `18-hf-family-trees/viz.html`.
- Params: `controls=0` hides the Back / hint row. Clicking the centre or Esc still goes back. `banner=1` hides that row and the footer. `animation=0` draws the final state and opens families with no zoom.
- Data: `data/tree.json`, Malte's schema with measure `dl` only. Family > base model > derivative > its children. Built by `scripts/build_tree.py` and checked by `scripts/verify_tree.py` in `~/Desktop/Workbench/hf-base-models-2026/`. Notes in `out/day18_tree_notes.md` there.
- Method against his file: a base model is the root repo at the top of the chain, as on Day 14. His was the nearest official family repo. Family totals are the same either way, but the order of base models changes. SmolLM is in, as on Day 14. Likes are dropped. His limits are kept: top 20 base models per family, top 20 derivatives per base model, then 5 and 3 children. Children under 1% of the parent arc are not drawn. Detail for the top 5 families only.
- Edits against his file:
  1. d3, `theme.css` and fonts load from `../shared/`. His inlined d3, HF logo and data are gone. Data loads from `data/tree.json`.
  2. Full-screen grid of Days 14 to 16. Source bottom left, AI World logo bottom right. No h1, intro, full-screen button, HF logo, data link or note.
  3. Removed the overview half-circle, the gallery and half-sunburst modes, the family buttons and the colour-by-type switch.
  4. Removed the likes shading.
  5. Rings coloured by family in his brand colours, lighter further out, neighbours alternate between two tints. Grouped slices are grey. SmolLM gets HF orange, other unknown families a fallback colour.
  6. Legend of three items. Base models, models built on them, other derivatives grouped.
  7. Family badge from `icons/` and name in the centre of each circle, as in the open view. A centre too small for a readable name shows only the badge, as on phones. One label under each circle, share of all 11 families in bold then the total in millions, like "68% (3,756 M)". A hairline marks the circle's edge. His grey disc behind each circle is gone. The centre never drops below about 21 to 30 px, so small circles give their rings less room.
  8. The opened family shows badge, name and total in the centre. Back button in Day 14's blue style.
  9. House tooltip with slashes as separators. Taps show it on a phone.
  10. The top view picks one row or a wrapped grid to make circles as big as possible. On a phone Qwen sits alone on top.
  11. Circles fade in one by one on load.
  12. Both views share one ring layout, `RING` in the code. The centre takes 15% of the radius and there are four rings. His small circles had an 18% centre and three rings, so the rings jumped on a click.
  13. Opening a family grows the clicked circle to the centre in 800 ms by redrawing its rings at each step. His version scaled the circle as a picture, so the white lines thickened, then it swapped in a new chart with a fade. Now the slices stay the same and only the labels and the centre text fade in. Back runs the same move in reverse.
  14. Legend reads the rings from the centre out, in the tints of the family on screen. The tooltip follows Days 14 and 15, with a bold name, then label and number rows with full numbers.
  15. Above 600 px wide, Qwen sits on the left and the next four families form a 2-by-2 grid on the right, Gemma and Llama on top, Mistral and DeepSeek below (`columnLayout`). Phones keep the rows.
  16. The legend shows only in the open view. Its row keeps its height when hidden, so the plot does not change size and the grow move lands exactly. The hint has a mouse pointer icon and is 1.2 times the house control size.
- Known: on a phone the opened sunburst is limited by the screen width, so there is empty space above and below it.

## Day 19: AI apps (Spaces) on Hugging Face, running total

- Source: live AI World chart `https://aiworld.eu/hf/totals/viz.html`, Spaces view, copied 2026-12-14. The live template had not changed since Day 10.
- Snapshot: Hugging Face weekly snapshot 2026-12-09. Data generated 2026-12-13T06:21:56Z. Series 2022-03-02 to 2026-12-09, 1,744 days per type. Spaces at the snapshot: 1,554,005.
- Embed: `19-hf-spaces/viz.html?view=spaces&controls=0&color=aiw`.
- Params: same as Day 2.
- Edits: the same five edits as Day 2. `viz.html` is byte for byte the same file as `02-hf-models/viz.html` and `10-hf-datasets/viz.html`. Only `data.json` differs.
- Known: at 390 px wide two release labels drop (ZeroGPU, HuggingChat), with an "unplaced spaces" warning. The live page does the same.

## Day 20: How AI agents got into Hugging Face, step by step

- Source: Malte's animation `huggingface-incident-step-by-step.html`, received 2026-12-16. A copy is in `~/Desktop/Workbench/hf-incident-2026/raw/`. His zones, machines, steps, hops, timeline, play / pause / prev / next / speed and animation are kept. Rebuilt in the house style of Days 14 to 18.
- Sources of the facts: Hugging Face technical timeline `https://huggingface.co/blog/agent-intrusion-technical-timeline` and METR's investigation `https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/`. Data as of 2026-12-09. All times UTC.
- Embed: `20-hf-incident/viz.html`.
- Params: `controls=0` hides the Play, step and speed buttons and the step dots. The step line with its time and title stays. `banner=1` hides the whole control area, step line included, and the footer. `animation=0` shows the final step at once with no autoplay. Reduced motion does the same. Otherwise it starts playing once the drawing is in view, or after 2.5 s.
- Data: `data/incident.json`, Malte's `DATA` object (zones, nodes, steps, ctx, info) plus a `meta` block. `data/hops.csv` is his hops file, one row per hop, regenerated from the json by `scripts/hops_csv.py` in `~/Desktop/Workbench/hf-incident-2026/`. `scripts/extract.py` there pulled both out of his file. The fact check is `fact-check.md` in the same folder.
- Edits against his file:
  1. d3 and `theme.css` load from `../shared/`. His inlined d3, base64 HF and AI World logos and base64 CSV are gone. Data loads from `data/incident.json`. The source line links `data/hops.csv`.
  2. Full-screen grid of Days 14 to 18. Source bottom left, AI World logo bottom right. No h1, intro, full-screen button, HF logo or lockup, note paragraph or footer.
  3. House font from `theme.css` in place of Arial. Neutral colours moved to the AIW palette: zone fills in AIW blue and slate tints, outside clouds in `#DDE7F9` / `#2756d3`, ink `#0f172a`. His red `#d1495b` / `#8e0f27` for "agent gets in" and amber `#b45309` for "data sent out" are kept, as is the grey of blocked attempts.
  4. The 🤗 emoji is dropped from the Hugging Face box label. The OpenAI mark in the OpenAI box stays, as an inline SVG path.
  5. Controls: one Play / Pause button in Day 14's blue style. It reads Replay at the end. Prev, next and speed are small grey buttons, speed turns blue above 1×. His Play button did nothing if pressed before autoplay began. Now it starts the animation.
  6. A row of 14 step dots above the buttons, from his unused `#dots` style. Done steps red, the current one dark red and larger. Clicking a dot jumps to that step.
  7. The step line sits between the drawing and the timeline, on a light grey band up to 860 px wide that fades out at both ends. It shows the "i" button, the step time and the title. The "i" opens the step text inside the box. With the text open, the box keeps the height of the longest step, so the plot does not change size from step to step. Order under the drawing is step line, timeline, dots, buttons. Step titles were made more descriptive on Franri's review 2026-12-17, using only facts in the checked step texts.
  8. No legend and no caveat line, removed on Franri's review 2026-12-17. The source line reads "Source: Hugging Face, METR and hops", each linked, with no date.
  9. House tooltip: bold name, text, then label / value rows like "First reached / 11 Jul 22:43 UTC". Hop tooltips read "time UTC / title", with a slash in place of his middot. Taps show the tooltip on a phone, a tap elsewhere hides it.
  10. The drawing keeps its 1000 x 540 shape and the camera moves. The timeline is drawn in real pixels at the drawing's width, at least 380 px, so its labels stay readable on a phone. It is rebuilt on resize.
  11. Label placement gets two more spots, below and shifted 14 units left or right. That moves "Cloud control plane" off the cluster secrets icon.
- Fact fixes, from the fact check of 2026-12-16 against both sources. Applied to `incident.json` and `hops.csv`.
  1. Step 10 (22:43): the hop now runs Worker pod to Service connector, curved below the Mesh VPN. Hugging Face says this was not through the mesh. It was Mesh VPN to Service connector.
  2. Step 12 (06:50): the hop now runs Worker pod to Hub database, still drawn as tried and blocked. It was Service connector to Hub database.
  3. Step 13 (23:08): the hop to the GitHub App now starts at the Mesh VPN, since Hugging Face reached it through a separate source-control connector on the mesh. It started at the Service connector. No node was added. The GitHub App tooltip now says it was reached through that connector.
  4. Step 1: the 95% HPIM / 5% GPT-5.6 Sol split now applies to the about 700 attackers. The about 1,200 are the agents on the message board. "Most want to learn how the scorer of their test works" became "They mainly wanted to learn how their test's scorer worked". "an internal model" before HPIM is dropped.
  5. Step 5: the hop to the cloud control plane now starts at the Public internet, since Hugging Face says the role was replayed from two hosting providers. It started at the Modal sandbox. "every call that would change something is denied" became "write calls with that role are denied". The cloud control plane tooltip says the same.
  6. Step 6: the text already put root on one node and the fleet across eleven. The cluster node tooltip "the agent then spread to eleven nodes" became "the agent then built a self-respawning fleet across eleven nodes". His note "the eleven rooted nodes are one icon" is gone with the note.
  7. Step 3: "First send of the sandbox's environment and secrets" became "First logged send". The step makes no claim about what was sent at 14:11.
  8. Step 4: "its first foothold inside" is dropped. 10:10 stays as Hugging Face's first logged activity, next to METR's later estimate as before. The worker pod tooltip "Code running here was the first foothold inside" became "The agent got its code running here".
  9. Step 11: "most agents stop at the same moment; METR does not know why" became "a large fraction of agents stop at the same moment; METR thinks they were likely killed by an outside process".
  10. Step 14: now reads "14:14 UTC is the last logged event. Hugging Face's security team then locks the remaining agents out of its systems. It gives no time for the cut." The step keeps its 13 Jul 14:14 stamp.
  11. The page no longer says that the machines and hops follow Hugging Face's timeline. Step 7's Cluster node to MongoDB hop rests on one Hugging Face line, a static password used "from a rooted node".
  12. Step 11 and its badge, 2026-12-17. 181 is Hugging Face's count of enrolments over the whole campaign, not only those from the sandbox. The badge reads "181 enrolments", not "181 devices".
- Known: on a phone the 1000-unit drawing is about 375 px wide, so its labels are about 4 px. The timeline, step text and tooltips stay readable. Timeline steps 4 to 9 fall within about 11 hours on 11 July, so their dots crowd.

## Day 21: Open-weight models by size, OpenRouter tokens per Hugging Face download

- Source: "Open-weight models on OpenRouter and Hugging Face by model size, October 2026" by Emil Rugenstein, file `model_or_size_combined.html`, received 2026-12-17, 40,873 bytes, sha1 `9b5f30377524d7ea0f774f2a27017dc2fa18d3dc`. His views, glide, label logic, trend maths and numbers are kept. Restyled in the house look of Days 14 to 20.
- Snapshot: OpenRouter tokens for October 2026, from OpenRouter State of AI 2026, Fig. VI.3. Hugging Face downloads in the 30 days to 4 November 2026, derivatives included, from `hfmlsoc/hub_weekly_snapshots`. Hugging Face creation dates from the Hub.
- Embed: `21-openrouter-size/viz.html?controls=0`.
- Params: `controls=0` hides the view switch row. `banner=1` hides the switch and the footer, as on Days 11, 16 and 18, leaving chart and legend. The chart opens on the ratio view either way.
- Data: `data/data.json`. `models` holds his 126 rows unchanged, with `model`, `params`, `tokens`, `downloads` and `hf_created`. `meta` holds the constants the page and the tile text need: period, download window, scope, source links, size classes and limits, and his Hub yardstick `hub_top`, which only his standalone scatter drew.
- Method, his: a model's size class comes from total parameters, cut at 30B, 100B and 300B. Four models have no published count and sit in "Not published". The ratio view plots tokens over downloads against parameters for the 122 models with a count. The dashed trend is a least-squares line in log-log space over the shown models, fitted at render time. With all classes on its slope is 0.7415, so the label reads about 6 times per tenfold size. The scatter view plots tokens against downloads for all 126.
- Edits against his file:
  1. d3, `theme.css` and the AI World logo load from `../shared/`. Nothing loads from a CDN or aiworld.eu. His d3 missing warning is gone.
  2. Rows and constants move to `data/data.json`, loaded with `d3.json`.
  3. Full-screen grid of Days 14 to 16, with the chart, legend, switch and footer rows. His `applyContainerVisibility` and `SHOW_CONTAINER_*` flags are gone. Source bottom left, logo bottom right.
  4. House fonts and neutrals from `theme.css`. Ticks, grid, axis titles, point labels and the trend note read the house tokens.
  5. Size classes recoloured in the AI World palette, small to large. Under 30B orange `#f97316`, 30B to 100B emerald `#10b981`, 100B to 300B violet `#8b5cf6`, 300B and more blue `#2756d3`. Not published takes the house faint grey `#9ca3af`. His were five blues and a grey.
  6. Legend in the house style with square swatches and the title "Model size". Click, Enter or Space still hides and shows a class.
  7. View switch in Day 14's style, with the blue pill that slides. Button labels are his.
  8. House tooltip. A bold name with its class swatch, then size and Hugging Face date on one line split by slashes, then rows for tokens, downloads and tokens per download as full numbers. His tooltip used short numbers and named the periods. The periods are in the axis titles.
  9. Taps show the tooltip on a phone. A tap elsewhere hides it.
  10. New param `controls=0`.
  11. The standalone-scatter yardstick code is removed. The combined chart never drew it.
  12. Franri's review 2026-12-17. Buttons read "By size" and "Tokens and downloads". Axis titles shortened to "Parameters", "Tokens per download, Oct 2026", "Hugging Face downloads, 30 days to 4 Nov" and "OpenRouter tokens, Oct 2026". The trend note text is removed. The dashed fitted line stays.
  13. In the ratio view, R1, Kimi K2 Thinking, DeepSeek V3, GLM 4.5 and Qwen3.5 397B A17B are labelled early (`PREFER_LABEL`). Each is dropped when it would overlap, so at 1280 wide R1, Kimi K2 Thinking and GLM 4.5 show.
- Checked 2026-12-17 at 1280x720 and 390x700, both views, no console errors, no outside requests. 126 dots in the scatter view. Tooltip numbers match `data.json`. Rechecked after edit 12 and 13 with no label overlaps.
