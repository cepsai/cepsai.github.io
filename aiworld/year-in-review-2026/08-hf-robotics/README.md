# Day 8: robotics dataset repos on Hugging Face

The default view counts dataset repos tagged `task_categories:robotics` each week. The second
view, Downloads, is the all-time downloads race by organisation described below.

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
- `data/datasets_robotics_repos_from_2024.csv` is what the Repos view draws. Columns
  `date,repos_tagged`, from 2024-07-24. See "Repos series from July 2024".
- `orgs.json` maps authors to name, logo and colour.
- `icons/` holds the logos. Seven are last year's files. `ropedia.webp`, `xdof.webp` and
  `dagroup-pku.webp` are the Hugging Face avatars of those organisations, downloaded 2026-12-07.
- `theme.css`, `logo-transparent.svg` and `d3.v7.min.js` (v7.9.2) are copied from `04-model-geography/`.
- `scripts/` rebuilds the data. `extract.py` projects the robotics-related rows of every snapshot
  since 2025-01-01 with duckdb into one small parquet per snapshot. `build.py` makes the per-author
  sums. `compare.py` checks them against last year's file. `make_series.py` groups them into the
  chart file. `totals.py` writes the totals file. `repos_from_2024.py` counts the
  tagged repos in the snapshots before 2025-02-26. The raw parquet cache is not kept in this folder.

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
10. The y label read "All-time downloads of robotics dataset repos", or "Likes on robotics
    dataset repos" with Likes on. See edit 24 for the new downloads label.
11. The tooltip shows the organisation's display name from `orgs.json` in place of its id, the
    snapshot date, the value with full digits and the change from the week before.
12. Dates read "2 December 2026". X ticks read "Apr 2025". Axis numbers drop trailing zeros, so
    "5M" in place of "5.0M".
13. Axis, grid and tooltip use the house theme. Dots are a little smaller, as there are twice as
    many weeks. The play button is a house button with an SVG icon.
14. Unused code is gone. `INCLUDED_PERCENT` was 100 and kept every series. The dark-mode theme
    toggle and the `H` key that hid the controls are removed.

## Edits on 2026-12-07, Repos view

The tile story changed to the growth of the robotics tag. The downloads race is kept as a second view.

15. New "Repos" view. One line with a light area of `repos_tagged` per week from
    `data/datasets_robotics_totals.csv`. The y label reads "Dataset repos tagged robotics".
    It is drawn in its own `<svg id="reposChart">` with the house accent colour, axes and grid.
16. Two marked points with labels. 30,453 on 31 Dec 2025, the 2025-12-31 row. 97,145 on
    2 Dec 2026, the 2026-12-02 row. Labels sit above and left of each point with a white halo.
17. Hovering the Repos view shows a tooltip with the snapshot date, the repo count and the
    change from the week before.
18. New Repos / Downloads switch, first item in the controls row. It stays visible with
    `?controls=0`. The Downloads / Likes switch is still hidden with `?controls=0`.
19. Repos is the default view. `?view=downloads` opens on the downloads race.
20. The Downloads view is the old chart, unchanged. The race plays the first time the view is
    opened, unless `?animation=0`. Leaving the view mid-race pauses it. Play resumes it.
    In the Repos view the Play button, the date and the Downloads / Likes switch are hidden.
21. Below 500 px of height the controls row now stays, holding only the Repos / Downloads switch.
    Source and logo are still hidden there, as before.
22. On narrow screens the Repos view uses tighter margins, four y ticks and an x tick every six
    months. The view switch has a 11 px font floor so it reads on a phone.
23. The page title is now "Robotics dataset repos on Hugging Face".
24. The Downloads y label now reads "All-time downloads, repos with at least one like". The old
    label left out the like filter. Asked for by the checker on 2026-12-07.

Checked in Playwright at 1200 by 750, 700 by 420 and 390 by 844, and switching both ways.

## Edits on 2026-12-07, design round after Day 2

The look now follows Day 2, `02-hf-models/viz.html?view=models&color=aiw`.

25. The Repos view reads `data/datasets_robotics_repos_from_2024.csv` and starts on 2024-07-24.
    See "Repos series from July 2024" below.
26. The Repos y label reads "Robotics Datasets". The tooltip title still reads "Dataset repos
    tagged robotics".
27. The Repos area uses Day 2's fill. The line is `#1D3F9E` at 2.2 px times the scale, with a
    monotone curve. A gradient of `#2756D3` runs from 62% opacity at the top of the plot to 0
    at the bottom.
28. The newest value is Day 2's end callout. A big bold "97,145" with the caption
    "dataset repos, 2 Dec 2026" sits inside the fill, left of the end point. A dotted leader runs
    from the end point down and then left to the number. It starts halfway down, as on Day 2,
    and moves lower until the label sits fully under the curve.
29. The 31 Dec 2025 mark uses Day 2's milestone style. A big bold "30,453" with the caption
    "dataset repos, 31 Dec 2025" sits above and left of the point, on a dotted leader.
    Font sizes scale as on Day 2, with floors of 17 to 20 px for the numbers and 10 px for the
    captions.
30. Both views use Day 2's time axis. Dotted lines mark each quarter. A solid line marks each
    January. Month names form one row, with the year in a bolder row underneath. Month names go
    every three months, or every six when there is no room.
31. Y ticks follow Day 2, eight ticks or four when the plot is small. Numbers read "20K" in
    place of "20k".
32. Play, the date and the Downloads / Likes switch moved into the top left of the downloads
    plot. The controls row under the chart now holds only the Repos / Downloads switch.
    It stays in the same place in both views.
33. The downloads chart now fills the full height on a phone. Before, it kept a fixed shape and
    left blank space above.
34. The Repos tooltip adds Day 2's dashed vertical line at the hovered week.
35. Repos callouts grow on big screens, per Franri 2026-12-07. Their own scale `cs` runs from
    0.6 to 1.6 against a 1150 by 650 plot, where the rest of the chart stops at 1. End value
    40 px times `cs`, its caption 0.42 of that. The 31 Dec mark is 34 px, caption 16 px, both
    times `cs`. Checked at 1920 by 1080 and 390 by 844.

## Repos series from July 2024

`data/datasets_robotics_repos_from_2024.csv` has one row per weekly snapshot from 2024-07-24 to
2026-12-02, 123 rows. `repos_tagged` is the same count as in `datasets_robotics_totals.csv`:
dataset repos whose `tags` contain `task_categories:robotics`, with no like filter.

- The series starts on 24 Jul 2024 because that is the first snapshot. 2024-07-24 is the first
  snapshot in `hfmlsoc/hub_weekly_snapshots`. There is nothing from
  January to July 2024. Filling that gap would mean counting repos by `createdAt`, which restates
  history. That is not done.
- The 31 rows from 2024-07-24 to 2025-02-19 were counted from the remote parquet by
  `scripts/repos_from_2024.py`, on 2026-12-07.
- The rows from 2025-02-26 on are copied from `datasets_robotics_totals.csv`.
- Checks. The same script recounted 2025-02-26, 2025-03-05, 2025-12-31 and 2026-12-02 from the
  remote parquet and got 2,894, 3,178, 30,453 and 97,145, the same as the old file. The local
  cache also gives the same counts for every week from 2025-01-01 to 2025-02-26.
- `datasets_robotics_totals.csv` is kept as it was.
- Checker 2026-12-07, PASS. All 92 old dates are identical. It recounted 2024-07-24, 2024-11-27
  and 2025-02-12 from the source and got 34, 859 and 2,411, the same as this file. The source
  skips one week at 2026-07-08, so there is a 14-day step there.

The Downloads view still starts on 2025-02-26. `downloadsAllTime` first appears in that snapshot,
so there are no all-time downloads before it.

## Embed URL

https://viz.aiworld.eu/aiworld/year-in-review-2026/08-hf-robotics/viz.html?controls=0

This opens on the Repos view with the Repos / Downloads switch showing. Add `&view=downloads`
to open on the downloads race.

## Refreshing

Do not refresh this folder. It is the Day 8 record.
