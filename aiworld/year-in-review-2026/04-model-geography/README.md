# Day 4: where the top models come from, the US and China

Frozen copy of the AI model leaderboard's geography view, "Where frontier models come from",
for tile 4 of the Open Source AI Year in Review 2026. The live chart is
https://aiworld.eu/?mode=geography, source file `geography.html` in the `ai-model-leaderboard`
repo at commit `9790701` (Thinking Machines logo and San Francisco entry). The chart links each
lab's best model to the lab and to its urban area, with its capability score. This copy shows all
16 mapped labs and colours each lab by whether its model has open weights.

Snapshot: **2026-12-03 16:45 UTC, 17:45 Brussels**. That is when `data/*.json` was downloaded
from the leaderboard's Firebase RTDB. Its rows and scores match the values read off
https://aiworld.eu/?mode=geography at 17:40 the same day. Claude Fable 5.2 0.756, Gemini 4 Neon 0.744, GPT 6.2 Astra
0.738, Thinking Machines Inkling 2 Small 0.534, Baidu ERNIE 5.0 0.450. The live page stops at 15
labs and so leaves out NVIDIA, which this copy adds as row 16 at 0.449.

## How it was made

1. `git pull` in `ai-model-leaderboard`, at `9790701`.
2. `geography.html` copied to `viz.html`. Its scripts copied unchanged into `scripts/`
   (`lb-config.js`, `util.js`, `data-loader.js`, `aggregation.js`, `viz-controls.js`,
   `geography.js`), `styles/common.css` unchanged, `config/models.json` and
   `config/lab-geography.json` unchanged, `config/tracking.json`, and every logo in `logos/`.
5. Three `os` flags in `config/tracking.json` were wrong and were fixed on 2026-12-03 after a
   checker read the model cards. The same fix went into the leaderboard repo.
   `qwen4-max` 1 to 0, API-only with no Qwen4 repo on Hugging Face.
   `mistral-large-4` 0 to 1, weights at `mistralai/Mistral-Large-4-1T-A52B`.
   `inkling-2-small` 0 to 1, weights at `thinkingmachines/Inkling-2-Small` under Apache-2.0.
3. Data downloaded with curl from
   `https://ai-model-leaderboard-default-rtdb.europe-west1.firebasedatabase.app/` as
   `processed.json`, `history.json` and `sources.json` into `data/`. The page needs all three.
   `processed.json` holds today's rows. `history.json` feeds the last tracked scores the
   aggregation uses. `sources.json` adds logos and geography for source rows. The repo's own
   `data/processed.csv` is stale and lacks Inkling, so it is not used.
4. `d3.v7.min.js` (v7.9.2), `logo-transparent.svg` and `theme.css` copied from `03-hf-news/`.

## Files

- `viz.html` is the chart. It loads only files in this folder.
- `data/` is the frozen data. `config/` and `logos/` are the leaderboard's config and logos.
- `scripts/` and `styles/common.css` are unchanged copies from the leaderboard repo.
- `theme.css` is the AI World house theme, the same file as Day 3. `viz.html` loads it after its
  own style block, the way Day 3 does.

## Edits to viz.html

1. d3 loads from `./d3.v7.min.js` instead of https://d3js.org/d3.v7.min.js.
2. A `window.LB_CONFIG` line before `lb-config.js` sets `dataBase` to `./data`, `configBase` to
   `.` and `dataMode` to `rtdb`. The loader then reads `./data/processed.json`,
   `./data/history.json` and `./data/sources.json`. Nothing loads from Firebase.
3. The AI World logo loads from `./logo-transparent.svg` instead of
   https://aiworld.eu/logo-transparent.svg. The link around it still goes to aiworld.eu. The logo
   now always shows. It used to need `?logo=1`.
4. All 16 mapped labs show. The page passes the number of labs in `config/lab-geography.json` as
   the limit, in place of `LB.geography.labLimit(query.top)`, which caps at 15. The `?top=`
   param is gone. `scripts/geography.js` is unchanged.
5. The `?snapshot=` param is gone. The copy always shows the frozen `processed.json`.
6. Colour by open weights. Each lab row shows one model. Its `os` flag in
   `config/tracking.json` decides the colour. 1 is open weights in `#188ab2`, the same open colour as the
   leaderboard bar chart (`OS_COLORS.open` in `scripts/viz-controls.js`). 0 is closed in grey `#9ca3af`, the theme's `--faint`. The lab node, both of its
   ribbons and its score bar take that colour. Lab nodes and score bars are solid, opacity 1
   in place of 0.9 and 0.88, so the open colour matches the bar chart exactly. Ribbon
   opacities are unchanged. The score inside a grey
   bar is dark `#0f172a`, since white does not read on grey. If a shown model has no `os` value
   the page stops and shows an error in place of guessing.
7. City nodes and city labels are one neutral dark grey `#4b5563`, the theme's `--muted`. Before,
   each city had its own colour from `lab-geography.json`.
8. A two-item key at the top, "Open weights" and "Closed", with house legend squares.
9. Footer like Days 2 and 3. "Source:" with links to LMArena (https://lmarena.ai/leaderboard),
   Artificial Analysis (https://artificialanalysis.ai/) and LiveBench (https://livebench.ai/)
   bottom left, logo bottom right. The grid, padding and the `--fs-meta` size are Day 3's. At
   1280 by 720 both pages put the source at x 20, y 676, 20 px, weight 600, and the logo at
   x 1152, y 670, 109 by 35 px.
10. The chart area has 20 px padding left and right, so "San Francisco–Oakland" lines up with
    "Source:" and does not touch the edge.
11. `?controls=0` sets `data-controls="0"` on `<html>`, the same param as the other days. The
    geography view has no view switches, so nothing else changes.
12. The tooltip for one model adds a "Weights" line, Open or Closed.
13. A hover bug is fixed. The hovered lab, model and city labels used to fade with everything
    else, because they carry the `rib` class. One CSS line keeps them at full opacity. The live
    page has the same bug.
14. A load error now shows in a small box at the bottom left as well as the console.

## The 16 rows at the snapshot

| # | Lab | Urban area | Country | Model | os | Score |
|---|---|---|---|---|---|---|
| 1 | Anthropic | San Francisco–Oakland | US | Claude Fable 5.2 | 0 | 0.756 |
| 2 | Google | San Jose | US | Gemini 4 Neon | 0 | 0.744 |
| 3 | OpenAI | San Francisco–Oakland | US | GPT 6.2 Astra | 0 | 0.738 |
| 4 | Moonshot AI | Beijing | China | Kimi K3.1 Pro | 1 | 0.630 |
| 5 | Meta | San Francisco–Oakland | US | Muse Wonder | 0 | 0.628 |
| 6 | Alibaba | Hangzhou | China | Qwen 4 Max | 0 | 0.625 |
| 7 | Zhipu AI | Beijing | China | GLM 5.3 | 1 | 0.601 |
| 8 | xAI | San Jose | US | Grok 4.5 | 0 | 0.578 |
| 9 | StepFun | Shanghai | China | Step 5 Preview | 1 | 0.556 |
| 10 | Thinking Machines | San Francisco–Oakland | US | Inkling 2 Small | 1 | 0.534 |
| 11 | DeepSeek | Hangzhou | China | DeepSeek v4 Pro | 1 | 0.534 |
| 12 | Xiaomi | Beijing | China | MiMo v2 Pro (Thinking) | 0 | 0.518 |
| 13 | Mistral AI | Paris | France | Mistral Large 4 | 1 | 0.508 |
| 14 | MiniMax | Shanghai | China | MiniMax M3 | 1 | 0.490 |
| 15 | Baidu | Beijing | China | ERNIE 5.0 | 0 | 0.450 |
| 16 | NVIDIA | San Jose | US | Nemotron 3 Ultra | 1 | 0.449 |

Score is the chart's capability score, computed in the browser by `scripts/aggregation.js` from
the `lma`, `aa` and `lb` fields of `data/processed.json`. Rows 10 and 11 are 0.53441 and 0.53371
before rounding. Rows 15 and 16 are 0.45022 and 0.44946.

## Embed URL

https://viz.aiworld.eu/aiworld/year-in-review-2026/04-model-geography/viz.html?controls=0

`?source=` still works, as on the live page. The default is ALL.

## Refreshing

Do not refresh this folder. It is the Day 4 record. The leaderboard changes every day, so a new
download will not give the same rows or scores.
