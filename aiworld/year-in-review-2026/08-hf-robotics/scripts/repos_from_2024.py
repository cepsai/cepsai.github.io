"""Count dataset repos tagged task_categories:robotics in every weekly snapshot.

Same method as `repos_tagged` in totals.py, no like filter, read straight from the remote parquet.
Usage: python3 repos_from_2024.py OUT.csv [FIRST] [LAST] [EXTRA_DATE ...]
Appends one row per snapshot, so a killed run can resume.
"""
import sys
import time
from pathlib import Path

import extract
from hub import BASE, connect

extract.START = "2000-01-01"
dates = extract.dates


def main():
    out = Path(sys.argv[1])
    first = sys.argv[2] if len(sys.argv) > 2 else "2024-01-01"
    last = sys.argv[3] if len(sys.argv) > 3 else "2025-02-19"
    extra = sys.argv[4:]
    todo = [d for d in dates("datasets") if first <= d <= last] + extra
    done = set()
    if out.exists():
        done = {line.split(",")[0] for line in out.read_text().splitlines()[1:]}
    else:
        out.write_text("date,repos_tagged\n")
    con = connect()
    for d in todo:
        if d in done:
            continue
        url = BASE.format(kind="datasets", date=d)
        for attempt in range(5):
            try:
                n = con.execute(
                    f"SELECT count(*) FROM read_parquet('{url}') "
                    f"WHERE list_contains(tags, 'task_categories:robotics')"
                ).fetchone()[0]
                break
            except Exception as e:
                print(d, "retry", attempt, str(e)[:120], flush=True)
                if attempt == 4:
                    raise
                time.sleep(20 * (attempt + 1))
        with out.open("a") as f:
            f.write(f"{d},{n}\n")
        print(d, n, flush=True)


if __name__ == "__main__":
    main()
