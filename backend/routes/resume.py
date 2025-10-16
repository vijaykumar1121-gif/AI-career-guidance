from flask import Blueprint, request, jsonify
from services.pdf_parser import extract_text_from_pdf
from services.gemini_service import gemini_ask

resume_bp = Blueprint('resume', __name__)

@resume_bp.route("/", methods=["POST"])
def analyze_resume():
    try:
        if 'resume' not in request.files:
            return jsonify({"error": "No file part"}), 400
            
        file = request.files['resume']
        
        if file.filename == '':
            return jsonify({"error": "No file selected"}), 400
        
        text = extract_text_from_pdf(file)
        prompt = (
            "Analyze this resume for ATS compatibility, missing skills, and career advice. "
            "Give a detailed analysis and also provide an overall resume score out of 100 as 'Score: <number>'.\n"
            f"{text}"
        )
        analysis, resume_score = gemini_ask(prompt)
                
        return jsonify({
            "analysis": analysis,
            "score": resume_score
        }), 200
        
    except Exception as e:
        print(f"Error in resume analysis: {str(e)}")
        return jsonify({"error": f"Failed to analyze resume: {str(e)}"}), 500
