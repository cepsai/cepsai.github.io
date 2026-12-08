# Later day, maybe: robotics models on Hugging Face, all-time downloads by organisation

The models half of last year's robotics race chart, `aiworld/Story/pending/viz.html` at commit
`076a288`, rebuilt the same way as Day 8 (`../08-hf-robotics/`). Kept for a later day if it looks
good. It is not in the calendar runbook.

Snapshot: **2026-12-02**, the newest weekly snapshot of
[`hfmlsoc/hub_weekly_snapshots`](https://huggingface.co/datasets/hfmlsoc/hub_weekly_snapshots)
on 2026-12-07. Weekly from 2025-02-26 to 2026-12-02, 92 snapshots.

## Method

For each weekly snapshot of the `models` table:

1. Keep model repos with `pipeline_tag` equal to `robotics`.
2. Keep only repos with `likes` above 0.
3. Per `author`, sum `downloadsAllTime`, sum `likes` and count repos.
4. Group authors into organisations with `orgs.json`. Hugging Face is `lerobot` plus
   `HuggingFaceVLA`.

This reproduces all 201 rows of last year's `models_stats_filtered.csv` exactly, on downloads,
likes and repo count.

The ten organisations are the ten largest organisation accounts by this sum in the 2026-12-02
snapshot. Personal accounts are left out. `moojink` 389,047, `2toINF` 186,587 and `mradermacher`
142,896 would otherwise be in it. `robotics-diffusion-transformer` 98,833 and `CogACT` 94,219 did
not answer as organisations on the Hugging Face API and are left out too.

| Organisation | Authors | Downloads 2026-12-02 | Likes | Repos | First week in series |
|---|---|---|---|---|---|
| OpenVLA | openvla | 18,213,152 | 271 | 1 | 2026-02-18 |
| Hugging Face | lerobot, HuggingFaceVLA | 2,849,067 | 1,492 | 61 | 2025-02-26 |
| NVIDIA | nvidia | 1,869,257 | 2,061 | 40 | 2025-03-12 |
| Bagel Labs | bageldotcom | 364,483 | 32 | 2 | 2026-07-29 |
| Ai2 | allenai | 353,439 | 220 | 25 | 2025-07-09 |
| Pollen Robotics | pollen-robotics | 275,709 | 58 | 1 | 2026-09-30 |
| StarVLA | StarVLA | 124,957 | 25 | 13 | 2026-04-29 |
| DeCLaRe Lab | declare-lab | 108,672 | 28 | 3 | 2025-08-27 |
| Microsoft | microsoft | 73,618 | 448 | 4 | 2025-07-30 |
| Embodied-CoT | Embodied-CoT | 66,446 | 9 | 2 | 2025-02-26 |

## Read this before using it

- One repo carries the chart. `openvla/openvla-7b` changed its `pipeline_tag` from
  `image-text-to-text` to `robotics` between the 2026-02-11 and 2026-02-18 snapshots. It entered
  with 9,549,793 all-time downloads, most of them from before 2026. The red line jumps from 0 to
  9.5 million in one week and flattens the other nine.
- Pollen Robotics belongs to Hugging Face. It is shown on its own, by account.
- Likes fell across Hugging Face in the 2026-12-02 snapshot. Liked robotics model repos fell
  from the week before, and the Likes view dips in the last week. Check
  `data/models_robotics_totals.csv` before quoting a likes number.

## Files

Same layout as Day 8. `viz.html`, `orgs.json`, `icons/`, `theme.css`, `logo-transparent.svg`,
`d3.v7.min.js` and `scripts/` as there. `data/models_robotics.csv` is what the chart draws.
`data/models_all_authors.csv` is every author before grouping. `data/models_robotics_totals.csv`
is the whole tag per week. Hugging Face, NVIDIA, Ai2 and Microsoft logos are last year's files.
The other six are Hugging Face avatars downloaded 2026-12-07.

## Edits to viz.html

The same 14 edits as Day 8, listed in `../08-hf-robotics/README.md`. The only differences are the
data file, `./data/models_robotics.csv`, the title, and the y label "All-time downloads of
robotics model repos".

## Embed URL

https://viz.aiworld.eu/aiworld/year-in-review-2026/_later-hf-robotics-models/viz.html?controls=0
