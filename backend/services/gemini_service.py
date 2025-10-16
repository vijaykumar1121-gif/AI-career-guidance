import re
import google.generativeai as genai
from flask import current_app

def gemini_ask(prompt):
    api_key = current_app.config['GEMINI_API_KEY']
    genai.configure(api_key=api_key)
    try:
        model = genai.GenerativeModel('models/gemini-flash-latest')  # <-- Use full model name!
        response = model.generate_content(prompt)
        analysis = response.text if hasattr(response, "text") else str(response)

        # Extract score from the analysis using regex
        score_match = re.search(r"Score\s*[:\-]?\s*(\d{1,3})", analysis)
        if score_match:
            score = int(score_match.group(1))
            # Remove the score line and any trailing /100 from the analysis
            analysis = re.sub(r"Score\s*[:\-]?\s*\d{1,3}\s*/\s*100", "", analysis, flags=re.IGNORECASE)
            analysis = re.sub(r"Score\s*[:\-]?\s*\d{1,3}", "", analysis, flags=re.IGNORECASE)
            analysis = re.sub(r"/\s*100", "", analysis, flags=re.IGNORECASE)
            analysis = analysis.strip()
        else:
            score = 0  # fallback if not found

        return analysis, score
    except Exception as e:
        print(f"Gemini API error: {str(e)}")
        return f"Error generating content: {str(e)}", 0
