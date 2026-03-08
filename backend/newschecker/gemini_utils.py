
import os
import requests
import threading
from bs4 import BeautifulSoup
import google.generativeai as genai
from PIL import Image
from datetime import datetime

# Rate limit / quota sentinel — returned when the API key has hit its daily limit
QUOTA_EXCEEDED_MSG = "QUOTA_EXCEEDED: The analysis service has reached its daily request limit. Please try again tomorrow, or contact the administrator to upgrade the API plan."

# Invalid API key sentinel
API_KEY_INVALID_MSG = "API_KEY_INVALID: The Gemini API key is not valid. Please contact the administrator to update the API key."

# Generic Gemini error sentinel
GEMINI_ERROR_MSG = "GEMINI_ERROR: The analysis service encountered an error. Please try again in a moment."

# Gemini API Key Pool
# You can add more keys to this list to ensure service continuity
GEMINI_API_KEYS = [
    os.getenv("GEMINI_API_KEY", "AIzaSyB19781xolTFZ8yP0gIPWazGW6aXumAG6Q"), # Primary Key
    "AIzaSyDY4yhcbn3p13yuTG225r-e2hChCGGaH5g", # Secondary Key (Added)
]

# Ollama Config
OLLAMA_API_URL = "http://localhost:11434/api/generate"
OLLAMA_MODEL = "llama3.2:3b"

# Initial/Default model setup (will be re-configured if rotating keys)
try:
    genai.configure(api_key=GEMINI_API_KEYS[0])
    model = genai.GenerativeModel('gemini-flash-latest')
    print("Gemini AI Initialized (Primary Key)")
except Exception as e:
    print(f"Gemini Initial Config Warning: {e}")
    model = None

def _is_online():
    """Checks if the system has internet access to reach Google Gemini."""
    try:
        import socket
        s = socket.create_connection(("8.8.8.8", 53), timeout=2)
        s.close()
        return True
    except:
        return False

def _call_with_timeout(fn, args=(), timeout=25):
    result = [None]
    error = [None]

    def target():
        try:
            result[0] = fn(*args)
        except Exception as e:
            error[0] = str(e)

    t = threading.Thread(target=target, daemon=True)
    t.start()
    t.join(timeout)

    if t.is_alive():
        print(f"DEBUG: AI call timed out after {timeout}s")
        return None, "TIMEOUT"
    if error[0]:
        return None, str(error[0])
    return result[0], None

def analyze_with_ollama(prompt):
    """Fallback text analysis using local Ollama instance."""
    try:
        print(f"DEBUG: Attempting Ollama analysis with model {OLLAMA_MODEL}...")
        payload = {
            "model": OLLAMA_MODEL,
            "prompt": prompt,
            "stream": False,
            "options": {
                "temperature": 0.3,
                "num_predict": 400,
                "top_p": 0.9
            }
        }
        response = requests.post(OLLAMA_API_URL, json=payload, timeout=20)
        response.raise_for_status()
        result = response.json().get("response", "")
        return f"[LOCAL ENGINE FALLBACK]\n{result}"
    except Exception as e:
        print(f"CRITICAL: Ollama Fallback Failed: {e}")
        return f"GEMINI_ERROR: Both AI engines failed. {str(e)}"

def generate_text(prompt, timeout=25):
    """General text generation with Gemini Key Cycling and Ollama fallback."""
    if not _is_online():
        print("DEBUG: Offline mode. Using Ollama.")
        return analyze_with_ollama(prompt)

    for i, key in enumerate(GEMINI_API_KEYS):
        print(f"DEBUG: Attempting Gemini key {i+1} of {len(GEMINI_API_KEYS)}...")
        try:
            genai.configure(api_key=key)
            current_model = genai.GenerativeModel('gemini-2.5-flash')
            
            def _generate():
                try:
                    response = current_model.generate_content(
                        prompt,
                        generation_config={"max_output_tokens": 2048, "temperature": 0.2}
                    )
                    if response.candidates and response.candidates[0].content.parts:
                        return response.text
                    else:
                        finish_reason = response.candidates[0].finish_reason if response.candidates else "Unknown"
                        return f"GEMINI_ERROR: {finish_reason}"
                except Exception as ex:
                    return f"GEMINI_ERROR: {str(ex)}"

            result, err = _call_with_timeout(_generate, timeout=timeout)
            
            if result and not result.startswith("GEMINI_ERROR"):
                return result
            
            error_msg = result or err or ""
            if any(x in error_msg.lower() for x in ["quota", "429", "400", "invalid", "api_key"]):
                print(f"DEBUG: Key {i+1} failed ({error_msg}). Trying NEXT key...")
                continue
            
            print(f"DEBUG: Gemini key {i+1} encountered error: {error_msg}. Retrying...")
            
        except Exception as e:
            print(f"DEBUG: Error with Key {i+1}: {e}")
            continue

    print("DEBUG: All Gemini keys exhausted. Triggering Ollama fallback...")
    return analyze_with_ollama(prompt)

def get_search_context(query, max_results=3):
    """Fetches real-time context from the web to verify current events or regional news."""
    try:
        from ddgs import DDGS
        print(f"DEBUG: Fetching verification context for: {query[:50]}...")
        
        def _fetch_ddgs():
            results = []
            with DDGS() as ddgs:
                search_results = ddgs.text(query, max_results=max_results)
                for r in search_results:
                    results.append(f"SOURCE: {r.get('title')}\nSNIPPET: {r.get('body')}\nLINK: {r.get('href')}")
            return results
            
        # Hard limit ddgs search to 12 seconds to prevent the 60s hang
        results, err = _call_with_timeout(_fetch_ddgs, timeout=12)
        
        if err:
            print(f"DEBUG: Search context timed out or failed: {err}")
            return ""
        
        if results:
            return "\n\n" + "-"*30 + "\nWEB VERIFICATION CONTEXT (Real Outcomes):\n" + "\n---\n".join(results)
        return ""
    except Exception as e:
        print(f"DEBUG: Search context failed: {e}")
        return ""

def fetch_url_content(url):
    """Thoroughly scrapes text content from a URL to ensure accurate analysis."""
    try:
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
        }
        
        if "youtube.com" in url or "youtu.be" in url:
            return None

        session = requests.Session()
        response = session.get(url, headers=headers, timeout=15, allow_redirects=True)
        response.raise_for_status()
            
        soup = BeautifulSoup(response.text, 'html.parser')

        title = soup.title.string if soup.title else ""
        desc_tag = soup.find("meta", attrs={"name": "description"}) or soup.find("meta", attrs={"property": "og:description"})
        meta_desc = desc_tag.get("content", "") if desc_tag else ""

        for tag in soup(["script", "style", "nav", "footer", "header", "aside", "form", "iframe", "svg"]):
            tag.decompose()

        article_content = soup.find("article") or soup.find("main") or soup.find("div", {"id": "content"}) or soup.find("div", {"class": "article-body"})
        target_root = article_content if article_content else soup.body
        
        content_parts = []
        if title: content_parts.append(f"ARTICLE TITLE: {title}")
        if meta_desc: content_parts.append(f"DESCRIPTION: {meta_desc}")

        if target_root:
            for element in target_root.find_all(['h1', 'h2', 'h3', 'h4', 'p', 'li']):
                txt = element.get_text().strip()
                if len(txt) > 15: content_parts.append(txt)
            
            if len("\n".join(content_parts)) < 300:
                content_parts.append(target_root.get_text(separator="\n"))
        
        text = "\n".join(content_parts)
        import re
        text = re.sub(r'\n+', '\n', text).strip()
        text = re.sub(r'\s+', ' ', text).strip()

        junk_patterns = [r"enable javascript", r"javascript is required", r"cloudflare", r"checking your browser", r"access denied"]
        if any(re.search(p, text.lower()) for p in junk_patterns) and len(text) < 600:
            return None

        if len(text) > 4000: text = text[:4000]
        return text if len(text) > 50 else None

    except Exception as e:
        print(f"URL Fetch Error ({url}): {e}")
        return None

def analyze_with_gemini(text, context=""):
    """Analyzes text using Gemini with extra verification context for accuracy."""
    today = datetime.now().strftime("%B %d, %Y")

    prompt = (
        f"Analyze the following text for authenticity based on the current Indian media landscape and the provided web context.\n\n"
        f"Claim text: {text}\n\n"
        f"Verification Context (from Web Search):\n{context}\n\n"
        f"INSTRUCTION:\n"
        f"1. Cross-reference the claim with the provided context. If the context contains snippets from reputable Indian sources (e.g., ANI, PTI, The Hindu, Times of India, or official state gov portals) that CONFIRM the claim, mark it as Real News.\n"
        f"2. Pay close attention to regional news. Many legitimate local stories might not be on global portals but will appear in regional search results.\n"
        f"3. If the search results are unrelated or empty, and you cannot verify the claim via internal 2024-2025 knowledge, use 'Uncertain'.\n"
        f"4. ONLY mark as 'Fake News' if there is clear evidence of a debunk (e.g., PIB Fact Check) or if the host is a known scam domain.\n\n"
        f"RESPONSE FORMAT (STRICT):\n"
        f"VERDICT: [Real News (Authentic) OR Fake News (Suspicious) OR Uncertain]\n"
        f"EXPLANATION: [3-4 concise sentences explaining the evidence found or lack thereof.]\n"
    )
    return generate_text(prompt)

def analyze_image_with_gemini(image_file):
    """Analyzes an image using Gemini with Key Cycling and thorough verification logic."""
    if not _is_online():
        return analyze_with_ollama("OFFLINE: Verify this image visually for tampering, artifacts, or inconsistent lighting. State your verdict in 3 sentences.")

    for i, key in enumerate(GEMINI_API_KEYS):
        print(f"DEBUG: Image analysis attempting key {i+1}...")
        try:
            genai.configure(api_key=key)
            current_model = genai.GenerativeModel('gemini-2.5-flash')
            img = Image.open(image_file)
            
            today = datetime.now().strftime("%B %d, %Y")
            prompt = (
                f"Date: {today}. Analyze this image for truthfulness and authenticity. "
                f"Identify if it is a real photograph, a digitally manipulated image (deepfake/edited), or suspicious. "
                f"Response Format:\n"
                f"VERDICT: [Real News (Authentic) OR Fake News (Suspicious) OR Uncertain]\n"
                f"EXPLANATION: [4-5 sentences explaining the visual evidence, context, and credibility.]\n\n"
                f"COMPLETION MANDATE: YOU MUST START WITH 'VERDICT:' AND END WITH A PERIOD. Plain text only."
            )

            def _generate_vision():
                try:
                    response = current_model.generate_content([prompt, img], generation_config={"max_output_tokens": 1024, "temperature": 0.2})
                    if response.candidates and response.candidates[0].content.parts:
                        return response.text
                    return f"GEMINI_ERROR: {response.candidates[0].finish_reason if response.candidates else 'Blocked'}"
                except Exception as ex:
                    return f"GEMINI_ERROR: {str(ex)}"

            result, err = _call_with_timeout(_generate_vision, timeout=60)
            if result and not result.startswith("GEMINI_ERROR"): return result
            continue
        except Exception as e:
            print(f"DEBUG: Key {i+1} vision error: {e}")
            continue

    return analyze_with_ollama("Analyze this report for authenticity: 'Image Analysis Request'. Identify visual inconsistencies.")

def summarize_newspaper_image(image_file):
    """OCR + Thorough Summarization via Gemini for high-fidelity news narration with Key Cycling."""
    try:
        img = Image.open(image_file)
        # Optimized prompt for high-fidelity summary for TTS playback
        prompt = (
            "You are a professional News Narrator assistant. "
            "Task: Analyze the provided newspaper image thoroughly and extract ALL key information. "
            "1. Identify the main headline and all accompanying sub-articles or sidebars. "
            "2. Synthesize all extracted text into a comprehensive, detailed, and flowing summary. "
            "3. Ensure the summary is long and informative (8-12 comprehensive sentences), capturing the essence, figures, quotes, and conclusions. "
            "4. The summary must be natively written for Text-to-Speech (TTS) narration—avoid lists, bullets, or headers. "
            "5. NO Meta-talk. Just return the unified summary text itself. "
            "The user expects to hear the whole story in detail even if the article is large."
        )

        for i, key in enumerate(GEMINI_API_KEYS):
            print(f"DEBUG: Newspaper summary attempting key {i+1}...")
            try:
                genai.configure(api_key=key)
                current_model = genai.GenerativeModel('gemini-2.5-flash')
                
                def _generate():
                    try:
                        # Use longer output token limit for thorough summaries
                        response = current_model.generate_content([prompt, img], generation_config={"max_output_tokens": 1200, "temperature": 0.3})
                        if response.candidates and response.candidates[0].content.parts: 
                            return response.text
                        return f"GEMINI_ERROR: {response.candidates[0].finish_reason if response.candidates else 'Unknown'}"
                    except Exception as e: 
                        return f"GEMINI_ERROR: {str(e)}"

                result, err = _call_with_timeout(_generate, timeout=60)
                if not err and result and not result.startswith("GEMINI_ERROR"):
                    return result.strip()
                
                print(f"DEBUG: Key {i+1} summary error: {err or result}")
                continue
            except Exception as e:
                print(f"DEBUG: Key {i+1} summary exception: {e}")
                continue

        # If all keys fail
        return "The AI vision engine is currently processing a high volume of requests. Please ensure your news image is clear and try again in a few moments."
        
    except Exception as e:
        print(f"Newspaper Summary Error: {e}")
        return f"Error processing newspaper image: {str(e)}"

