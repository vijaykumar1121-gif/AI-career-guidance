from flask import Flask
from flask_cors import CORS

from routes.auth import auth_bp
from routes.assessment import assessment_bp
from routes.resume import resume_bp
from routes.chatbot import chatbot_bp
from routes.roadmap import roadmap_bp

app = Flask(__name__)

# More explicit CORS configuration
CORS(app, resources={r"/api/*": {"origins": "*"}}, supports_credentials=True)

app.config.from_pyfile('config.py')

app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(assessment_bp, url_prefix='/api/assessment')
app.register_blueprint(resume_bp, url_prefix='/api/resume')
app.register_blueprint(chatbot_bp, url_prefix='/api/chatbot')
app.register_blueprint(roadmap_bp, url_prefix='/api/roadmap')

if __name__ == "__main__":
    app.run(debug=True)
