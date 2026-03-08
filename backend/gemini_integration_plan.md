# Gemini AI Integration Plan

## Goal
Integrate Google Gemini AI (via `google-generativeai` library) for sophisticated news analysis.

## Changes

### 1. Configuration
- **File:** `backend/newschecker/utils.py` (CREATE)
    - Add helper functions to initialize Gemini client.
    - Add helper to fetch content from URL (scrape text).
    - Add helper to decode base64 images (if sent directly) or handle file uploads.

### 2. Backend Logic (`backend/newschecker/views.py`)
- **Action:** Update `predict_text`.
- **New Logic:**
    - If `mode` == 'text': Use existing local model (fast) OR escalate to Gemini if requested.
    - If `mode` == 'url':
        1. Fetch URL content using `requests` + `BeautifulSoup`.
        2. Send content to Gemini textual model.
        3. Determine Real/Fake based on Gemini's analysis.
    - If `mode` == 'image':
        1. Decode uploaded image.
        2. Send image to Gemini Vision model.
        3. Analyze for manipulation or context.
- **Note:** Since the user didn't provide a key, I will add a placeholder variable `GEMINI_API_KEY = "YOUR_API_KEY_HERE"` and instruct the user to replace it.

### 3. Frontend (`frontend/src/pages/CheckNews.jsx`)
- **Action:** Update `checkNews` function.
- **Logic:**
    - Send `mode` param ('text', 'url', 'image').
    - Send `content` (text/url) or `image` (file).
    - Display the detailed analysis from Gemini.

## Verification
- Test all 3 modes: Text, URL, Image.
