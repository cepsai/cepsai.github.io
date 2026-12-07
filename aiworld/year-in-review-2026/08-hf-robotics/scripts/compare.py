import csv
import sys
from collections import defaultdict

OLD = "/Users/franri/Documents/GitHub/cepsai.github.io/aiworld/Story/pending/{kind}_stats_filtered.csv"
NEW = "/Users/franri/Desktop/Workbench/hf-robotics-2026/series/{kind}_all_authors.csv"
OLD_TO_AUTHOR = {
    "Hugging Face": ["lerobot", "HuggingFaceVLA"],
    "NVIDIA": ["nvidia"],
    "Ai2": ["allenai"],
}


def load(path):
    with open(path) as f:
        return list(csv.DictReader(f))


def main(kind):
    new = defaultdict(lambda: [0, 0, 0])
    for r in load(NEW.format(kind=kind)):
        v = new[(r["author"], r["date"])]
        v[0] += int(r["likes"])
        v[1] += int(float(r["downloads"] or 0))
        v[2] += int(r["repo_count"])
    stats = defaultdict(lambda: {"rows": 0, "exact": 0, "within1pct": 0, "missing": 0, "worst": (0, None)})
    for r in load(OLD.format(kind=kind)):
        name, date = r["author"], r["date"]
        authors = OLD_TO_AUTHOR.get(name, [name])
        got = [0, 0, 0]
        found = False
        for a in authors:
            if (a, date) in new:
                found = True
                got = [x + y for x, y in zip(got, new[(a, date)])]
        s = stats[name]
        s["rows"] += 1
        old_d = int(r["downloads"])
        if not found:
            s["missing"] += 1
            continue
        if got[1] == old_d and got[0] == int(r["likes"]) and got[2] == int(r["repo_count"]):
            s["exact"] += 1
        rel = abs(got[1] - old_d) / max(old_d, 1)
        if rel <= 0.01:
            s["within1pct"] += 1
        if rel > s["worst"][0]:
            s["worst"] = (round(rel, 4), (date, old_d, got[1], r["repo_count"], got[2]))
    tot = defaultdict(int)
    for name, s in stats.items():
        print(name, s)
        for k in ("rows", "exact", "within1pct", "missing"):
            tot[k] += s[k]
    print("TOTAL", dict(tot))


if __name__ == "__main__":
    main(sys.argv[1])
