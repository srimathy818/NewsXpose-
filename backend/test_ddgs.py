
from duckduckgo_search import DDGS

with DDGS() as ddgs:
    results = ddgs.text("Sensex surges 500 points", max_results=3)
    for r in results:
        print(r)
