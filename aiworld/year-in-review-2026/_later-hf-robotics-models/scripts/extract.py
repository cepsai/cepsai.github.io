import json
import sys
import time
import urllib.request
from pathlib import Path

import duckdb

from hub import BASE, connect

REPO_TREE = "https://huggingface.co/api/datasets/hfmlsoc/hub_weekly_snapshots/tree/main/{kind}"
START = "2025-01-01"
AUTHORS = [
    "lerobot", "IPEC-COMMUNITY", "nvidia", "physical-intelligence", "yaak-ai", "InternRobotics",
    "agibot-world", "behavior-1k", "allenai", "RoboCOIN", "HuggingFaceM4", "HuggingFaceVLA",
    "HuggingFaceTB", "huggingface", "unitreerobotics", "openvla", "google", "google-deepmind",
]
ROBOT_TAGS = [
    "task_categories:robotics", "LeRobot", "lerobot", "library:lerobot", "robotics",
    "pipeline_tag:robotics",
]


def dates(kind):
    for attempt in range(6):
        try:
            with urllib.request.urlopen(REPO_TREE.format(kind=kind), timeout=60) as r:
                items = json.load(r)
            break
        except OSError:
            if attempt == 5:
                raise
            time.sleep(5)
    return sorted(i["path"].split("/")[-1] for i in items if i["path"].split("/")[-1] >= START)


def main():
    out = Path(sys.argv[1])
    kinds = sys.argv[2:] or ["datasets", "models"]
    out.mkdir(parents=True, exist_ok=True)
    todo = {kind: dates(kind) for kind in kinds}
    con = connect()
    authors = ", ".join(f"'{a}'" for a in AUTHORS)
    tags = ", ".join(f"'{t}'" for t in ROBOT_TAGS)
    for kind in kinds:
        extra = ", pipeline_tag, library_name" if kind == "models" else ""
        cond = f"list_has_any(tags, [{tags}]) OR author IN ({authors})"
        if kind == "models":
            cond += " OR pipeline_tag = 'robotics' OR library_name = 'lerobot'"
        for d in todo[kind]:
            dest = out / f"{kind}_{d}.parquet"
            if dest.exists():
                continue
            url = BASE.format(kind=kind, date=d)
            t = time.time()
            tmp = dest.with_suffix(".tmp")
            for attempt in range(7):
                try:
                    cols = {r[0] for r in con.execute(f"DESCRIBE SELECT * FROM read_parquet('{url}')").fetchall()}
                    dat = "downloadsAllTime" if "downloadsAllTime" in cols else "NULL::BIGINT AS downloadsAllTime"
                    if kind == "models":
                        lib = "library_name" if "library_name" in cols else "NULL::VARCHAR AS library_name"
                        extra = f", pipeline_tag, {lib}"
                        cond = f"list_has_any(tags, [{tags}]) OR author IN ({authors}) OR pipeline_tag = 'robotics'"
                        if "library_name" in cols:
                            cond += " OR library_name = 'lerobot'"
                    con.execute(
                        f"COPY (SELECT id, author, likes, downloads, {dat}, createdAt{extra}, "
                        f"list_filter(tags, x -> lower(x) LIKE '%robot%') AS rtags, '{d}' AS snapshot "
                        f"FROM read_parquet('{url}') WHERE {cond}) TO '{tmp}' (FORMAT parquet)"
                    )
                    break
                except duckdb.Error as e:
                    print(kind, d, "retry", attempt, str(e)[:120], flush=True)
                    if attempt == 6:
                        raise
                    time.sleep(30 * (attempt + 1))
            tmp.rename(dest)
            print(kind, d, round(time.time() - t, 1), flush=True)


if __name__ == "__main__":
    main()
