import csv
import json
import sys
from collections import defaultdict
from pathlib import Path

SERIES = Path("/Users/franri/Desktop/Workbench/hf-robotics-2026/series")


def main(kind, folder):
    folder = Path(folder)
    orgs = json.loads((folder / "orgs.json").read_text())
    owner = {a: o["id"] for o in orgs for a in o["authors"]}
    agg = defaultdict(lambda: [0, 0, 0])
    with open(SERIES / f"{kind}_all_authors.csv") as f:
        for r in csv.DictReader(f):
            gid = owner.get(r["author"])
            if gid is None:
                continue
            v = agg[(gid, r["date"])]
            v[0] += int(r["likes"])
            v[1] += int(float(r["downloads"]))
            v[2] += int(r["repo_count"])
    out = folder / "data" / f"{kind}_robotics.csv"
    order = [o["id"] for o in orgs]
    with open(out, "w", newline="") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow(["author", "likes", "downloads", "repo_count", "date"])
        for gid, date in sorted(agg, key=lambda k: (k[1], order.index(k[0]))):
            w.writerow([gid, *agg[(gid, date)], date])
    last = max(d for _, d in agg)
    print(out, len(agg), "rows, newest", last)
    for gid in sorted(order, key=lambda g: -agg[(g, last)][1]):
        first = min(d for g, d in agg if g == gid)
        print("  ", gid, agg[(gid, last)], "first", first)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
