import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.environ.get('MONGO_URI')
SECRET_KEY = os.environ.get('SECRET_KEY', 'supersecret')
GEMINI_API_KEY = os.environ.get('GEMINI_API_KEY')
