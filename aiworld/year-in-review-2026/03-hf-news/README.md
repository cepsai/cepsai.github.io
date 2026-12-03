# Day 3: Hugging Face in Google News search, 2026

Frozen copy of the chart "A year of Hugging Face in the news: breach, buyout, backlash" by Emil
and Malte, for tile 3 of the Open Source AI Year in Review 2026. Their data, events, wording and
animation are kept. The look was restyled to the AI World house of the dataviz skill 2.2.0.
The edits are listed below.

Snapshot date: **2026-12-02**. Their file came as `viz hf trends.html` and was copied on
2026-12-02. The original stays untouched in Franri's Downloads.

Data: Google Trends, the topic "Hugging Face" (AI company, `/g/11s0fn67cr`), worldwide,
Google News search, past 12 months, weekly, inlined in `viz.html` as `DATA`. A re-pull of that
topic on 2026-12-02 (`raw/news_today_12-m_topic.csv`) matches their data within 2 points on
every week. Examples are 6 against 7 on 15 Feb, 91 against 90 on 30 Aug and 61 against 59 on
18 Oct. That is Google's sampling noise. The search term "Hugging Face" gives a different
series (`raw/news_*.csv` without `_topic`), with October near 30 instead of 60. Web search
(`raw/web_today_12-m.csv`) differs again. The chart shows the 52 weeks from 2025-11-30 to 2026-11-22. Weeks start on Sunday and
carry their start date. 100 is the busiest week. A 0 means volume was too low for Google to
measure. These are relative interest values, not article counts.

## Files

- `viz.html` is the chart. It loads only files in this folder.
- `theme.css` is an unchanged copy of the AI World house `houses/aiw/theme.css` from the
  dataviz skill 2.2.0. `viz.html` loads it after its own layout block.
- `d3.v7.min.js` (v7.9.2) and `logo-transparent.svg`, copied from the Day 6 draft folder,
  which had them from `02-hf-models/`.
- `raw/` holds the Google Trends re-pulls made on 2026-12-02 to find which pull their data matches.
- `scripts/pull_topic.py` makes the topic pull that matches. `scripts/pull_trends.py` makes the
  search-term and web pulls. Run either with
  `uv run --with pytrends --with pandas python scripts/<name>.py raw/`.
- `raw/news_2025-01-01_2026-11-30_earlier-draft.csv` is the search-term pull from the dropped
  Day 6 draft of this topic.

## Edits to viz.html

Content edits:

1. The d3 script tag points at `./d3.v7.min.js` instead of https://d3js.org/d3.v7.min.js.
2. The AI World logo `src` points at `./logo-transparent.svg` instead of
   https://aiworld.eu/logo-transparent.svg. The link around it still goes to aiworld.eu.
3. The partial week of 2026-11-29 (value 4) is dropped from `DATA`. Google marks it partial.
4. Event 2 short label "Nvidia buys Hugging Face for $12.93bn" is now "Nvidia agrees to buy
   Hugging Face". Its long note was "Bids value Hugging Face at $13bn+; Nvidia confirms a
   $12.93bn deal on Sep 3". It is now "Reports say Hugging Face is exploring a sale at $13bn+;
   Nvidia agrees a $12.93bn deal on Sep 3, pending regulatory approval". The deal has not
   closed. The 24 Aug reports said HF was approached to sell at $13bn or more and that no
   bidder was named (TechCrunch and TNW, 24 Aug 2026), so "bids" was changed.
5. New param `?controls=0`, the same name as the other days. It sets `data-controls="0"` on
   `<html>` and hides the Replay button, the chart's only control. The animation still runs once
   when the chart scrolls into view.
6. The marker tooltip joined date and category with a middot. It is now a slash.

Restyle to the AI World house. The data, the four events and their wording, the event colours,
the animation and `?animation=0` are unchanged.

7. Their own CSS is gone. The page now has the house layout sections of `viz-styles.css`
   (tokens, base, layout grid, canvas, play button, tooltip, legend, source and logo, text
   halo, responsive), then `theme.css`, then a short block for the event list and Replay.
   Every colour, weight, corner and size in it reads a house token.
8. The containers carry the house classes (`viz-container`, `legend-container`,
   `source-container`, `logo-container`). The empty footnote container is removed.
   `applyContainerVisibility()` is the house version, with the legend row above the footer.
9. The script has the house `HOUSE` block. Marker outlines, pill text and badge text read
   `HOUSE.paper` and `HOUSE.ink`. Weights read `HOUSE.fw`. The date pill corners read
   `HOUSE.radiusUi`.
10. The legend is the house legend. It is a white box, centred, labels at weight 600 in
    `--ink-2`. The series shows a short line stroke in the line colour. Each event category
    shows a coloured dot. A divider sits between the two groups. When the legend wraps on a
    narrow screen, its row grows to fit and the divider is hidden.
11. Replay is the house `.play-button`. It is a 28 px square on `--control-bg` with a
    `--control-border`, 6 px corners and a `--muted` replay icon. The word "Replay" is now the
    button's tooltip and its label for screen readers. `?controls=0` still hides it.
12. The axes take the house look. Axis lines are `--rule`, ticks are `--muted` at 600, grid
    lines are the class `grid-lines`, and the y-axis title takes `--fs-title`. The tick size
    uses the house `axisFont` clamp of 9 to 13 px.
13. The tooltip is the house `#tooltip` card with `.t-name`, `.t-count` and `.t-meta`. It
    fades in and out by opacity.
14. The live value next to the moving dot uses the house `.text-halo` in place of its own
    white stroke, at weight 700 in place of 800.
15. The source line is the house `.source-text`. The logo carries the house `.logo` class.
16. Code comments are removed.
17. Franri's edits, 2026-12-02 evening. The series line is gone from the legend. Event
    categories use the house square swatches. Event 2's long note is now "Sale reports, then
    Nvidia agrees to buy Hugging Face on Sep 3". The event list is centred in the empty area
    before July when it fits, and stays top-left on narrow screens. Event colours are the house
    emerald `#10b981` and amber `#f59e0b`, replacing `#16a34a` and `#facc15`.
18. Franri's edits, 2026-12-02 late. Each event row now puts a small underlined date with the full
    month name above the text, with the badge centred beside both. Charts under 600 px wide or
    420 px tall show short labels. Above 1400 px wide, the event text, axis ticks, markers, legend
    and source grow.
19. Franri's edits, 2026-12-02 evening. A bug made event markers vanish when the window was
    resized after the animation. `finish()` now redraws every marker after a resize. The date
    sits tight on a thinner 0.75 px rule. The play button moved into the legend as a house
    `.selector-group` button. It reads "Skip" while the animation runs and "Replay" once it ends.
    `?controls=0` and short cards hide it.
20. Event texts never wrap. The list shrinks its font until it fits left of 9 Aug, and falls back
    to the short labels if it still does not fit.

21. Franri's edits, 2026-12-03. Event 4, the DOJ probe, is removed. Events 1, 2 and 3 each
    have their own colour: red, emerald and amber. Event 3 is now its own category, "Netflix
    Film". The category legend is gone. The legend row keeps only the Skip and Replay button.
22. Franri's edits, 2026-12-03. The event list starts larger, up to W/45 or H/22 px, capped at
    22 px. It first tries the full text on one line. If that does not fit, the full text wraps
    to the width left of 9 Aug. Short labels are now the last fallback, and always used under
    600 px wide or 420 px tall. The source size `--fs-meta` now uses the house 1.6vw slope in
    place of 1.1vw, with the 20 px cap kept.

## Embed URL

https://viz.aiworld.eu/aiworld/year-in-review-2026/03-hf-news/viz.html?controls=0

Other params from their file: `?animation=0` draws the final state at once.

## Refreshing

Do not refresh this folder. It is the Day 3 record. Google Trends rescales on every pull, so a
new pull will not give the same numbers.
