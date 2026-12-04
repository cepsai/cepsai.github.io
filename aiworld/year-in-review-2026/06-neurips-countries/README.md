# Day 6: NeurIPS papers by country, 2021 to 2026

Frozen copy of "NeurIPS papers by country, 2021–2026" for tile 6 of the Open Source AI Year in
Review 2026. The tile opens on 6 December 2026, the day NeurIPS 2026 opens. The chart shows the
share of NeurIPS papers from the United States, China and Europe for each year, as lines on the
left axis. Grey bars on the right axis show all accepted papers for each year.

Chart and data by **Emil Rugenstein and Malte**. This folder only freezes it and trims the data.

Snapshot: **2026-12-04 18:10 Brussels**. That is the file `viz_country_trend_europe.html` as Emil
and Malte handed it over, 39,070 bytes, sha1 `28988452ab290b90b78fe00e6187c62b163c6d61`. An exact
copy is kept in `source/`.

## How the shares are computed

Each paper is counted fractionally across countries, so a paper can add 0.5 to one country and
0.5 to another. The original holds this as `DATA`, 355 rows of year, country code and fractional
papers, for 93 countries.

A series share for a year is the series' fractional papers divided by the sum of fractional papers
over all 93 countries that year. That sum covers papers with a known country only. It is a bit
below the accepted total in the bars. 2,222.135 of 2,334 in 2021 and 8,836.067 of 9,003 in 2026.

- United States is `US`.
- China is `CN`, `HK` and `MO`, so it includes Hong Kong and Macao.
- Europe is the EU27 plus Iceland, Liechtenstein, Norway, Switzerland and the UK. That is the 32
  codes `AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO
  CH GB`. `LV` and `LT` have no rows in any year, so 30 of them appear in the data.

`PAPERS` holds the accepted papers per year, 2,334 for 2021 up to 9,003 for 2026. The 2026 figure
is the accepted papers for the conference that opens on 6 December 2026.

## How it was made

1. `viz_country_trend_europe.html` copied into `source/`. The file in Downloads is untouched.
2. `d3.v7.min.js` (v7.9.2) and `logo-transparent.svg` copied from `04-model-geography/`.
   `theme.css` copied from `03-hf-news/`. It is the same file as Day 4.
3. `node scripts/trim_data.js` writes `data.js` from the copy in `source/`. See "The data cut".
4. `viz.html` written from the original with the edits below.
5. `node scripts/verify.js` checks that the trimmed data gives the same chart. It prints PASS.

## The data cut

The chart only reads rows for the 36 codes above, and the per-year sum over all countries. So
`data.js` keeps two things.

- `KNOWN`, the per-year sum of fractional papers over all 355 rows. `trim_data.js` computes it with
  `d3.sum` in the original row order, which is exactly what the original page does in the browser.
  The share denominator is therefore the same number to the last bit.
- `DATA`, the 168 rows whose code is US, CN, HK, MO or one of the Europe codes, in the original
  order. Each row keeps `year`, `code` and `papers`. The `country` name is dropped, since the
  chart never shows it.

The 187 dropped rows are the other 59 countries. Their papers stay in the denominator through
`KNOWN`. The largest in 2026 are South Korea 532.157, Singapore 224.397 and Canada 219.276.

## Edits to viz.html

1. d3 loads from `./d3.v7.min.js` instead of https://d3js.org/d3.v7.min.js.
2. The AI World logo loads from `./logo-transparent.svg` instead of
   https://aiworld.eu/logo-transparent.svg. The link around it still goes to aiworld.eu.
3. The inline `DATA` block is gone. `./data.js` supplies `KNOWN` and the trimmed `DATA`.
4. The share denominator reads `KNOWN` in place of summing `DATA` in the page.
   `knownByYear = new Map(YEARS.map(year => [year, KNOWN[year]]))`.
5. The unused `eu27` variant is gone, with its label and its colours `#4254d3`, `#c9334f` and
   `#d5652c`. `VARIANT` and `VARIANTS` are gone. Europe and the colours `#FFBC42`, `#126782` and
   `#43DF58` are now set directly. These are the colours the `europe` variant already used.
6. `theme.css` loads after the first style block, the way Day 3 does. The page base styles, grid,
   footer and media query are Day 3's. The grid keeps the bottom padding Day 3 and the original
   both use. The chart's own axis colours and tooltip rows stay as in the original.
7. Footer like Days 3 and 4. "Source:" with a link to NeurIPS (https://neurips.cc/) bottom left at
   the Day 3 size `--fs-meta`, 20 px at 1280 wide, where the original used 16 px. Logo bottom
   right. At 1280 by 720 the source sits at x 20, y 676 and the logo at x 1151, y 670, 109 by
   35 px. Day 4's README gives x 20, y 676 and x 1152, y 670, 109 by 35 px.
8. `?controls=0` sets `data-controls="0"` on `<html>`, the same param as the other days. The chart
   has no controls, so nothing else changes.

The chart code itself, scales, lines, labels, tooltip and animation, is unchanged.

## Before and after

| | Original | Frozen copy |
|---|---|---|
| HTML and data | 39,070 bytes in one file | 24,985 bytes. `viz.html` 17,524 plus `data.js` 7,461 |
| Gzipped | 9,589 bytes | 7,702 bytes. 6,128 plus 1,574 |
| Data block | 22,049 bytes, 355 rows | 7,461 bytes, 168 rows plus `KNOWN` |
| Outside requests | d3 from d3js.org, logo from aiworld.eu | none |
| One redraw at 1280 by 720 | 0.36 ms | 0.30 ms |
| Load in an iframe, local server | 27 ms | 9 ms |

d3 is 280,622 bytes in both cases. The original fetched it from the CDN. Draw times are medians
of 6 loads in Chromium through Playwright on 2026-12-04. One redraw is 50 calls of `render()`
divided by 50. The load time of the original includes the logo fetch from aiworld.eu. Both pages
are fast, and the trim changes little in practice.

## Proof the view is unchanged

`scripts/verify.js` runs both pipelines in Node. All 18 shares are bit-identical. Every end label,
axis tick, bar label and all six tooltips are identical strings.

In the browser, at 1280 by 720, the original with local d3 and the frozen copy were loaded side by
side on 2026-12-04. All 38 SVG text strings, all six tooltips as HTML, all 18 shares as JSON and
the `d` attribute of all three lines were identical. The lines match to the pixel. Only the footer
moved, per edit 7.

The values the chart shows:

| Year | Accepted papers | United States | China | Europe |
|---|---|---|---|---|
| 2021 | 2,334 | 51.3% | 13.1% | 19.5% |
| 2022 | 2,838 | 46.1% | 20.3% | 17.0% |
| 2023 | 3,540 | 45.4% | 21.5% | 16.7% |
| 2024 | 4,494 | 38.6% | 29.9% | 16.0% |
| 2025 | 5,823 | 32.7% | 35.8% | 15.1% |
| 2026 | 9,003 | 33.1% | 29.6% | 17.9% |

## Files

- `viz.html` is the chart. It loads only files in this folder.
- `data.js` is the trimmed data, made by `scripts/trim_data.js`.
- `scripts/trim_data.js` makes `data.js`. `scripts/verify.js` proves the shares and strings match.
- `source/viz_country_trend_europe.html` is the original, unchanged.
- `theme.css`, `d3.v7.min.js` and `logo-transparent.svg` are the house files from Days 3 and 4.

## Embed URL

https://viz.aiworld.eu/aiworld/year-in-review-2026/06-neurips-countries/viz.html?controls=0

## Refreshing

Do not refresh this folder. It is the Day 6 record. If Emil and Malte update the data, that is a
new chart, and the Day 6 text would no longer match.
