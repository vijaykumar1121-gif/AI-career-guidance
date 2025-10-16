from flask import Blueprint, request, jsonify
from models.user import get_assessments_collection
from services.gemini_service import gemini_ask

assessment_bp = Blueprint('assessment', __name__)

PLATFORM_LINKS = {
    "leetcode": {"title": "LeetCode", "url": "https://leetcode.com/"},
    "hackerrank": {"title": "HackerRank", "url": "https://www.hackerrank.com/"},
    "codeforces": {"title": "Codeforces", "url": "https://codeforces.com/"},
    "geeksforgeeks": {"title": "GeeksforGeeks", "url": "https://www.geeksforgeeks.org/"},
    "kaggle": {"title": "Kaggle", "url": "https://www.kaggle.com/"},
    "coursera": {"title": "Coursera", "url": "https://www.coursera.org/"},
    "freecodecamp": {"title": "freeCodeCamp", "url": "https://www.freecodecamp.org/"},
    "edx": {"title": "edX", "url": "https://www.edx.org/"},
    "udemy": {"title": "Udemy", "url": "https://www.udemy.com/"},
    "khan academy": {"title": "Khan Academy", "url": "https://www.khanacademy.org/"},
}

DEFAULT_RESOURCES = [
    {"title": "GeeksforGeeks", "url": "https://www.geeksforgeeks.org/"},
    {"title": "Coursera Free Courses", "url": "https://www.coursera.org/courses?query=free"},
    {"title": "Khan Academy", "url": "https://www.khanacademy.org/"},
    {"title": "freeCodeCamp", "url": "https://www.freecodecamp.org/"},
]

@assessment_bp.route("", methods=["POST", "OPTIONS"])
@assessment_bp.route("/", methods=["POST", "OPTIONS"])
def assess():
    # Handle CORS preflight
    if request.method == "OPTIONS":
        return "", 200

    assessments = get_assessments_collection()
    profile = request.get_json()
    skills = profile.get("skills", "")
    prompt = f"""
    User Profile: {profile}
    Suggest top 5 best-fit tech careers with a 2-line explanation each.
    """
    suggestion = gemini_ask(prompt)
    if isinstance(suggestion, list):
        suggestion = "\n\n".join(suggestion)

    # --- Generate MCQs based on skills ---
    mcq_prompt = (
        f"Create 10 advanced multiple-choice questions (MCQs) to test knowledge in the following skills: {skills}. "
        "For each question, provide 4 options (A, B, C, D), and indicate the correct answer as 'Answer: <option letter>'. "
        "Format:\nQ1: ...\nA) ...\nB) ...\nC) ...\nD) ...\nAnswer: ...\n"
    )
    mcq_text, _ = gemini_ask(mcq_prompt)

    assessments.insert_one({'profile': profile, 'result': suggestion, 'mcqs': mcq_text})
    return jsonify({'suggestions': suggestion, 'mcqs': mcq_text}), 200

@assessment_bp.route("/learning-path", methods=["POST"])
def learning_path():
    data = request.get_json()
    goal = data.get("goal", "")
    skills = data.get("skills", "")
    interests = data.get("interests", "")
    score = data.get("score", "")
    prompt = (
        f"Create a step-by-step learning path (5-8 steps) for someone who wants to become a {goal}. "
        f"Consider their skills: {skills}, interests: {interests}, and their assessment score: {score}%. "
        "If the score is low, include more foundational steps. "
        "List each step as a short actionable title, no explanations, one per line."
    )
    analysis, _ = gemini_ask(prompt)
    steps = [line.strip("-•. \n") for line in analysis.splitlines() if line.strip()]

    resources = []
    for idx, step in enumerate(steps):
        step_lower = step.lower()
        found_platform = None
        for key in PLATFORM_LINKS:
            if key in step_lower:
                found_platform = PLATFORM_LINKS[key]
                break

        if found_platform:
            resources.append({"step": step, "resource": found_platform})
            continue

        resource_prompt = (
            f"Suggest one best free online material (article, tutorial, or course) for learning '{step}'. "
            "Give the title and URL only. Prefer sites like GeeksforGeeks, Coursera, freeCodeCamp, Khan Academy, etc."
        )
        resource, _ = gemini_ask(resource_prompt)
        if "http" in resource:
            parts = resource.split("http")
            title = (
                parts[0].replace("Title:", "")
                .replace("URL:", "")
                .replace("*", "")
                .replace("-", "")
                .strip(" \n:")
            )
            title = " ".join(title.split())
            title = (title[:60] + "...") if len(title) > 60 else title
            url = "http" + parts[1].split()[0]
        else:
            # Fallback: use a default resource based on step index (rotating)
            fallback = DEFAULT_RESOURCES[idx % len(DEFAULT_RESOURCES)]
            title = fallback["title"]
            url = fallback["url"]
        resources.append({"step": step, "resource": {"title": title, "url": url}})

    return jsonify({"steps": resources})
