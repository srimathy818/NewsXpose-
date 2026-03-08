
from ddgs import DDGS

try:
    with DDGS() as ddgs:
        results = ddgs.text("Sensex surges 500 points", max_results=3)
        for r in results:
            print(r)
except Exception as e:
    print(f"Error: {e}")
