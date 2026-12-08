import os
import sys
from urllib.parse import urlparse

import duckdb

BASE = "https://huggingface.co/datasets/hfmlsoc/hub_weekly_snapshots/resolve/main/{kind}/{date}/{kind}.parquet"


def connect():
    proxy = os.environ.pop("http_proxy", None) or os.environ.pop("HTTP_PROXY", None)
    for k in ("https_proxy", "HTTPS_PROXY", "http_proxy", "HTTP_PROXY"):
        os.environ.pop(k, None)
    con = duckdb.connect()
    if proxy:
        p = urlparse(proxy)
        con.execute(f"SET http_proxy='{p.hostname}:{p.port}'")
        if p.username:
            con.execute(f"SET http_proxy_username='{p.username}'")
            con.execute(f"SET http_proxy_password='{p.password}'")
    return con


if __name__ == "__main__":
    con = connect()
    kind, date = sys.argv[1], sys.argv[2]
    url = BASE.format(kind=kind, date=date)
    for row in con.execute(f"DESCRIBE SELECT * FROM read_parquet('{url}')").fetchall():
        print(row[0], row[1])
