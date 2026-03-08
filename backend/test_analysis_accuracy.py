
import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
django.setup()

from newschecker.gemini_utils import analyze_with_gemini, get_search_context

def test_accurate_news():
    news_text = "Sensex surges 500 points on positive global cues"
    print(f"Testing text: {news_text}")
    
    # Simulate the view logic
    print("Fetching context...")
    context = get_search_context(news_text)
    print(f"Context found: {len(context)} chars")
    
    print("Analyzing with Gemini...")
    analysis = analyze_with_gemini(news_text, context=context)
    print("\n--- GEMINI ANALYSIS ---")
    print(analysis)
    print("------------------------")

if __name__ == "__main__":
    test_accurate_news()
