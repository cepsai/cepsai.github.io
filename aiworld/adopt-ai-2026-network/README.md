# Adopt AI 2026 vendor network

An interactive network of the 296 vendors at Adopt AI 2026 in Paris, December 2026.
Each dot is a company. A line joins two companies that sell similar things.
Companies that sell similar things end up close together.
There are no drawn cluster shapes. Groups show only by colour and closeness.

The colour shows the kind of AI a company sells by default.
A menu switches the colour to field, network cluster or Adopt AI zone.
37 of the 296 vendors sell no AI product. They are kept and drawn in grey.
A filled dot is a startup. A ring is any other firm.
Dot size shows how many similar companies a firm has in the full network.
The legend sits in the bottom-left corner of the plot. On a narrow screen it moves below the plot.

Click a legend entry to show only that group. Click it again to show all.
Type a company name in the search box to light up that company and its direct neighbours.
Press Esc to clear it. Scroll or pinch to zoom. More names appear as you zoom in.
Hover a dot for details. Click a dot to open the company website.

## Files

- `viz.html` is the chart. It holds the data and D3, so it opens from disk with no network.
- `data.json` is the same data as a separate file. It has `meta`, `nodes` and `edges`.
  Each edge is `{source, target, weight}`, with the company ids as source and target.

## Source

The Adopt AI 2026 exhibitor list at https://adoptai.artefact.com/partners, pulled on 2026-12-03.
Only vendors are in the network. Institutions, large firms that are not tech vendors and duplicate rows are left out.
One more vendor had no links at all and is left out too.

## Method

Claude Haiku 5.5 read each company description.
When a description was thin it read the company homepage instead.
It tagged each company with a kind of AI, a field and about three capability tags from a fixed list of 40.
It also judged whether the company is a startup.

Two companies are linked in one of two ways.
The first is shared capability tags. They must share at least 2 tags, with a Jaccard overlap of at least 0.4.
The second is similar text. Each company is linked to its 3 nearest neighbours by TF-IDF cosine, if the cosine is at least 0.18.
A link's weight is 0.6 times the tag overlap plus 0.4 times the text cosine.
This gives 2,674 links between the 296 vendors.

The network clusters come from Louvain community detection, with seed 42 and resolution 1.0.
Each cluster is named after its most common capability tags.
They are one of the colour options. They do not steer the layout.

The chart does not draw all 2,674 links, since that would hide the structure.
For each company it keeps its 3 strongest links. The union of these is 663 links.
It then drops the weakest of these until 85% are left, which is 564 links.
A link is never dropped if that would leave a company with no link.
No company is left without a link.

The layout is a free force simulation on the 564 drawn links, run in the browser before the first paint.
Stronger links pull harder and sit shorter. Every company pushes the others away a little.
The simulation is seeded, so the layout is the same on every load at the same window size.
The view is then fitted to the plot, clear of the legend.

## Rebuild

The chart is built from the network chart template of the dataviz skill.

1. Run `python3 export_viz.py <companies.json> <this folder> --template viz_template.html`.
   It prunes the links with the skill's `network-prune.py`, writes `data.json`,
   and writes `viz.html` from the template with the data inlined.
   `--top-k` and `--link-share` change the pruning.
2. Run the skill's `inline-html.py viz.html viz.html` to inline D3 and the logo.
