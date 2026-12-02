"""Second try: pull the "Hugging Face" topic entity instead of the search term, News search, worldwide.

Run: uv run --with pytrends --with pandas python scripts/pull_topic.py raw/
"""
import sys
import time
from pathlib import Path

from pytrends.request import TrendReq

out = Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)

for attempt in range(6):
    try:
        client = TrendReq(hl="en-US", tz=0)
        suggestions = client.suggestions("Hugging Face")
        print(suggestions, flush=True)
        topic = next(s for s in suggestions if s["title"].lower() == "hugging face")
        client.build_payload([topic["mid"]], timeframe="today 12-m", geo="", gprop="news")
        frame = client.interest_over_time()
        frame.to_csv(out / "news_today_12-m_topic.csv")
        print("topic", topic, frame.shape, flush=True)
        break
    except Exception as error:
        print("retry", attempt, repr(error)[:200], flush=True)
        time.sleep(45)
print("done", flush=True)
