"""Re-pull Google Trends for "Hugging Face", worldwide, to find which pull the chart's data matches.

Run: uv run --with pytrends --with pandas python scripts/pull_trends.py raw/
Each pull is saved as raw/<gprop>_<timeframe>.csv. Google often answers 429, so each pull
waits 45 s and retries, up to 6 times. Do not pass retries or backoff_factor to TrendReq.
"""
import sys
import time
from pathlib import Path

from pytrends.request import TrendReq

TERM = "Hugging Face"
PULLS = [
    ("news", "today 12-m"),
    ("news", "2025-11-30 2026-12-02"),
    ("news", "2025-12-28 2026-12-02"),
    ("", "today 12-m"),
]

out = Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)

for gprop, timeframe in PULLS:
    name = f"{gprop or 'web'}_{timeframe.replace(' ', '_')}.csv"
    for attempt in range(6):
        try:
            client = TrendReq(hl="en-US", tz=0)
            client.build_payload([TERM], timeframe=timeframe, geo="", gprop=gprop)
            frame = client.interest_over_time()
            frame.to_csv(out / name)
            print(name, frame.shape, flush=True)
            break
        except Exception as error:
            print(name, "retry", attempt, repr(error)[:200], flush=True)
            time.sleep(45)
    time.sleep(10)
print("done", flush=True)
