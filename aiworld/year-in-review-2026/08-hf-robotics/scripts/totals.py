import shutil
import sys
from pathlib import Path

import duckdb

from build import DEFS, FIRST, OUT, RAW


def main(kind, folder):
    data = Path(folder) / "data"
    cond = DEFS[kind]
    duckdb.sql(
        f"COPY (SELECT snapshot AS date, count(*) AS repos_tagged, "
        f"count(*) FILTER (WHERE likes > 0) AS repos_tagged_liked, "
        f"sum(downloadsAllTime) FILTER (WHERE likes > 0) AS downloads_liked, "
        f"sum(downloadsAllTime) AS downloads_all, "
        f"count(DISTINCT author) FILTER (WHERE likes > 0) AS authors_liked "
        f"FROM read_parquet('{RAW}/{kind}_*.parquet') WHERE {cond} AND snapshot >= '{FIRST}' "
        f"GROUP BY 1 ORDER BY 1) TO '{data}/{kind}_robotics_totals.csv' (HEADER)"
    )
    shutil.copy(OUT / f"{kind}_all_authors.csv", data / f"{kind}_all_authors.csv")
    print(open(data / f"{kind}_robotics_totals.csv").read().splitlines()[-1])


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
