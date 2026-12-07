import sys
from pathlib import Path

import duckdb

RAW = Path("/Users/franri/Desktop/Workbench/hf-robotics-2026/raw")
OUT = Path("/Users/franri/Desktop/Workbench/hf-robotics-2026/series")
FIRST = "2025-02-26"
DEFS = {
    "datasets": "list_contains(rtags, 'task_categories:robotics')",
    "models": "pipeline_tag = 'robotics'",
}


def build(kind):
    con = duckdb.connect()
    cond = DEFS[kind]
    OUT.mkdir(exist_ok=True)
    con.execute(
        f"CREATE TABLE s AS SELECT author, sum(likes) AS likes, sum(downloadsAllTime) AS downloads, "
        f"count(*) AS repo_count, snapshot AS date FROM read_parquet('{RAW}/{kind}_*.parquet') "
        f"WHERE {cond} AND likes > 0 AND snapshot >= '{FIRST}' GROUP BY author, snapshot"
    )
    con.execute(f"COPY (SELECT * FROM s ORDER BY date, downloads DESC) TO '{OUT}/{kind}_all_authors.csv' (HEADER)")
    last = con.execute("SELECT max(date) FROM s").fetchone()[0]
    top = con.execute(
        "SELECT author, downloads, likes, repo_count FROM s WHERE date = ? ORDER BY downloads DESC LIMIT 25", [last]
    ).fetchall()
    print(kind, "newest", last)
    for row in top:
        print("  ", *row)


if __name__ == "__main__":
    for k in sys.argv[1:]:
        build(k)
