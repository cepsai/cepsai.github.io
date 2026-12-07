# Day 8: robotics datasets on Hugging Face, all-time downloads by organisation

Update of last year's robotics race chart, `aiworld/Story/pending/viz.html` at commit `076a288`
(January 2026), for tile 8 of the Open Source AI Year in Review 2026. This copy shows dataset
repos only. The old folder is untouched.

Snapshot: **2026-12-02**, the newest weekly snapshot of
[`hfmlsoc/hub_weekly_snapshots`](https://huggingface.co/datasets/hfmlsoc/hub_weekly_snapshots)
on 2026-12-07. The series runs weekly from 2025-02-26 to 2026-12-02, 92 snapshots.
`downloadsAllTime` first appears in the 2025-02-26 snapshot, so the series cannot start earlier.

## Method

For each weekly snapshot of the `datasets` table:

1. Keep dataset repos whose `tags` contain `task_categories:robotics`.
2. Keep only repos with `likes` above 0.
3. Per `author`, sum `downloadsAllTime`, sum `likes` and count repos.
4. Group authors into organisations with `orgs.json`. Hugging Face is `lerobot` plus
   `HuggingFaceVLA`. Every other organisation is one author.

This is last year's method. Rebuilt from the snapshots, it reproduces all 295 rows of last year's
`datasets_stats_filtered.csv` exactly, on downloads, likes and repo count, for every week from
2025-02-26 to 2025-12-24. Last year's unfiltered `datasets_stats.csv` is the same without step 2.
The `LeRobot` tag was also tested. It misses NVIDIA, which had 0 repos with that tag on 2025-12-24
against 12 with `task_categories:robotics`.

The y value is all-time downloads as Hugging Face reports them in each snapshot. A repo enters an
organisation's sum the week it gets its first like, with all its past downloads. So a jump can be a
newly liked or newly published repo, not only new downloads. Some upstream snapshots repeat the
week before, for example 2025-07-02 and 2025-11-12, which shows as a flat step.

Likes fell across Hugging Face in the 2026-12-02 snapshot. On robotics dataset repos, 967 went
from one or more likes to zero, and repos with a like fell from 3,579 to 2,670. None of the ten
organisations lost a repo from its sum, so every downloads line still rises in the last week. The
Likes view dips in the last week, for example IPEC-Community 200 to 89.

The ten organisations are the ten largest organisation accounts by this sum in the 2026-12-02
snapshot. Personal accounts are left out, as last year. The user `cadene` would rank third with
9,924,039, and `jesbu1`, `fleaven` and `willi19` also rank above some organisations shown.

| Organisation | Authors | Downloads 2026-12-02 | Likes | Repos | First week in series |
|---|---|---|---|---|---|
| IPEC-Community | IPEC-COMMUNITY | 28,855,782 | 89 | 12 | 2025-02-26 |
| NVIDIA | nvidia | 21,441,711 | 1,470 | 26 | 2025-03-12 |
| Hugging Face | lerobot, HuggingFaceVLA | 7,723,976 | 748 | 113 | 2025-02-26 |
| AgiBot | agibot-world | 4,873,278 | 443 | 3 | 2025-10-01 |
| InternRobotics | InternRobotics | 3,042,650 | 555 | 16 | 2025-09-17 |
| Ropedia | ropedia-ai | 3,010,232 | 284 | 3 | 2026-03-18 |
| XDOF | XDOF | 2,883,807 | 136 | 1 | 2026-06-17 |
| Stanford VL | behavior-1k | 2,110,307 | 38 | 1 | 2025-09-03 |
| DAGroup-PKU | DAGroup-PKU | 1,895,356 | 53 | 3 | 2026-01-21 |
| Unitree Robotics | unitreerobotics | 1,640,647 | 363 | 247 | 2025-02-26 |

Last year's Physical Intelligence, Yaak AI, Ai2 and RoboCOIN drop out of the top ten. The
`InternRobotics` account now shows the display name "Sage Physical AI" on Hugging Face. The chart
keeps last year's name.

## Files

- `viz.html` is the chart. It loads only files in this folder.
- `data/datasets_robotics.csv` is what the chart draws. Columns `author,likes,downloads,repo_count,date`,
  the same shape as last year's file. `author` is the organisation id in `orgs.json`.
- `data/datasets_all_authors.csv` is the same sums for every author, every week, before grouping.
- `data/datasets_robotics_totals.csv` has one row per week for the whole tag. `repos_tagged` counts
  every repo tagged `task_categories:robotics`. `repos_tagged_liked`, `downloads_liked` and
  `authors_liked` apply the like filter. `downloads_all` sums `downloadsAllTime` with no filter.
- `orgs.json` maps authors to name, logo and colour.
- `icons/` holds the logos. Seven are last year's files. `ropedia.webp`, `xdof.webp` and
  `dagroup-pku.webp` are the Hugging Face avatars of those organisations, downloaded 2026-12-07.
- `theme.css`, `logo-transparent.svg` and `d3.v7.min.js` (v7.9.2) are copied from `04-model-geography/`.
- `scripts/` rebuilds the data. `extract.py` projects the robotics-related rows of every snapshot
  since 2025-01-01 with duckdb into one small parquet per snapshot. `build.py` makes the per-author
  sums. `compare.py` checks them against last year's file. `make_series.py` groups them into the
  chart file. `totals.py` writes the totals file. The raw parquet cache is not kept in this folder.

## Edits to viz.html, against last year's chart

1. d3 loads from `./d3.v7.min.js` instead of https://d3js.org/d3.v7.min.js.
2. The AI World logo loads from `./logo-transparent.svg` instead of https://aiworld.eu/logo-transparent.svg.
   The link around it still goes to aiworld.eu.
3. The page reads `./data/datasets_robotics.csv` and `./orgs.json`. The models file and the
   All / Datasets / Models switch are gone. This tile shows datasets only.
4. Light mode only. The Dark / Light switch, the `?mode=` param and the dark colours are gone.
5. Layout and footer like Day 4. Rows 18fr 1fr 1fr, chart on top, then the controls row, then
   "Source:" bottom left and the logo bottom right. At 1280 by 720 the source sits at x 20, y 676,
   20 px, weight 600, and the logo at x 1152, y 670, 109 by 35 px, the same as Day 4.
   `theme.css` loads after the page's own styles.
6. Source line reads "Source: Hugging Face", per Franri on 2026-12-07. It still links to the
   hub_weekly_snapshots dataset page.
7. `?controls=0` sets `data-controls="0"` on `<html>` and hides the Downloads / Likes switch.
   The Play / Skip button and the date stay.
8. `?animation=0` opens on the last week with no race. By default the race plays once on load,
   as last year.
9. The race steps 0.08 weeks per frame in place of 0.04, because the series is 92 weeks against
   44 last year. It takes about 18 seconds.
10. The y label reads "All-time downloads of robotics dataset repos", or "Likes on robotics
    dataset repos" with Likes on.
11. The tooltip shows the organisation's display name from `orgs.json` in place of its id, the
    snapshot date, the value with full digits and the change from the week before.
12. Dates read "2 December 2026". X ticks read "Apr 2025". Axis numbers drop trailing zeros, so
    "5M" in place of "5.0M".
13. Axis, grid and tooltip use the house theme. Dots are a little smaller, as there are twice as
    many weeks. The play button is a house button with an SVG icon.
14. Unused code is gone. `INCLUDED_PERCENT` was 100 and kept every series. The dark-mode theme
    toggle and the `H` key that hid the controls are removed.

## Embed URL

https://viz.aiworld.eu/aiworld/year-in-review-2026/08-hf-robotics/viz.html?controls=0

## Refreshing

Do not refresh this folder. It is the Day 8 record.
