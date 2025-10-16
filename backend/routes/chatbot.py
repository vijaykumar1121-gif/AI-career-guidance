from flask import Blueprint, request, jsonify
from services.gemini_service import gemini_ask

chatbot_bp = Blueprint('chatbot', __name__)

# Add a route without the trailing slash to handle both cases
@chatbot_bp.route("", methods=["POST", "OPTIONS"])
@chatbot_bp.route("/", methods=["POST", "OPTIONS"])
def chat():
    # For preflight OPTIONS requests
    if request.method == "OPTIONS":
        return "", 200
        
    data = request.get_json()
    prompt = data.get('query', 'Give me career advice!')
    analysis, _ = gemini_ask(prompt)
    return jsonify({'answer': analysis}), 200
