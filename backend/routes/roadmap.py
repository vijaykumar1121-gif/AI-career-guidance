from flask import Blueprint, request, jsonify
from services.gemini_service import gemini_ask

roadmap_bp = Blueprint('roadmap', __name__)

# Comprehensive roadmap data for different education levels
EDUCATION_ROADMAPS = {
    "after_10th": {
        "title": "Path After 10th Grade",
        "description": "Explore your options after completing 10th grade",
        "paths": [
            {
                "name": "Science Stream (11th-12th)",
                "description": "For students interested in engineering, medicine, or research",
                "subjects": ["Physics", "Chemistry", "Mathematics/Biology"],
                "duration": "2 years",
                "next_steps": [
                    "JEE Main/Advanced for Engineering",
                    "NEET for Medical",
                    "B.Sc. in Pure Sciences",
                    "B.Tech/B.E. in Engineering"
                ],
                "career_options": [
                    "Software Engineer", "Doctor", "Research Scientist", 
                    "Data Scientist", "Biotechnologist", "Pharmacist"
                ]
            },
            {
                "name": "Commerce Stream (11th-12th)",
                "description": "For students interested in business, finance, and economics",
                "subjects": ["Accountancy", "Business Studies", "Economics", "Mathematics/Informatics"],
                "duration": "2 years",
                "next_steps": [
                    "CA Foundation",
                    "B.Com/BBA",
                    "B.Economics",
                    "CS Foundation"
                ],
                "career_options": [
                    "Chartered Accountant", "Financial Analyst", "Business Analyst",
                    "Investment Banker", "Tax Consultant", "Corporate Lawyer"
                ]
            },
            {
                "name": "Arts/Humanities (11th-12th)",
                "description": "For students interested in literature, history, and social sciences",
                "subjects": ["History", "Political Science", "Geography", "Literature", "Psychology"],
                "duration": "2 years",
                "next_steps": [
                    "B.A. in various subjects",
                    "Mass Communication",
                    "Journalism",
                    "Law (BA+LLB)"
                ],
                "career_options": [
                    "Journalist", "Lawyer", "Teacher", "Psychologist",
                    "Social Worker", "Content Writer", "Public Relations Officer"
                ]
            },
            {
                "name": "Polytechnic/Diploma",
                "description": "Technical education for immediate job opportunities",
                "subjects": ["Engineering", "Technology", "Applied Sciences"],
                "duration": "3 years",
                "next_steps": [
                    "Direct entry to 2nd year B.Tech (Lateral Entry)",
                    "Job opportunities in technical fields",
                    "Government jobs",
                    "Entrepreneurship"
                ],
                "career_options": [
                    "Technician", "Junior Engineer", "Technical Officer",
                    "Quality Inspector", "Maintenance Engineer", "Field Engineer"
                ]
            }
        ]
    },
    "after_12th": {
        "title": "Path After 12th Grade",
        "description": "Higher education and career options after 12th grade",
        "paths": [
            {
                "name": "Engineering (B.Tech/B.E.)",
                "description": "4-year undergraduate program in engineering",
                "branches": ["Computer Science", "Mechanical", "Civil", "Electrical", "Electronics"],
                "duration": "4 years",
                "entrance_exams": ["JEE Main", "JEE Advanced", "State Engineering Exams"],
                "next_steps": [
                    "M.Tech/M.E. for specialization",
                    "MBA for management roles",
                    "Job opportunities in core companies",
                    "Higher studies abroad"
                ],
                "career_options": [
                    "Software Engineer", "Mechanical Engineer", "Civil Engineer",
                    "Data Engineer", "Product Manager", "Research Engineer"
                ]
            },
            {
                "name": "Medical (MBBS)",
                "description": "5.5-year undergraduate medical program",
                "subjects": ["Anatomy", "Physiology", "Biochemistry", "Pathology", "Medicine"],
                "duration": "5.5 years (4.5 years + 1 year internship)",
                "entrance_exams": ["NEET-UG"],
                "next_steps": [
                    "MD/MS for specialization",
                    "DM/MCh for super-specialization",
                    "Government medical officer",
                    "Private practice"
                ],
                "career_options": [
                    "General Physician", "Surgeon", "Specialist Doctor",
                    "Medical Researcher", "Public Health Officer", "Medical Administrator"
                ]
            },
            {
                "name": "Commerce & Business",
                "description": "Business and commerce related programs",
                "programs": ["B.Com", "BBA", "B.Economics", "CA", "CS", "CMA"],
                "duration": "3-5 years",
                "entrance_exams": ["CUET", "IPMAT", "SET", "NPAT"],
                "next_steps": [
                    "MBA for management roles",
                    "Professional courses (CA, CS, CMA)",
                    "M.Com/MBA",
                    "Job opportunities in corporate"
                ],
                "career_options": [
                    "Chartered Accountant", "Financial Analyst", "Business Analyst",
                    "Investment Banker", "Tax Consultant", "Management Consultant"
                ]
            },
            {
                "name": "Arts & Humanities",
                "description": "Liberal arts and humanities programs",
                "programs": ["B.A.", "B.Sc. (Social Sciences)", "Mass Communication", "Journalism"],
                "duration": "3 years",
                "entrance_exams": ["CUET", "DUET", "BHU UET"],
                "next_steps": [
                    "M.A. for specialization",
                    "Law (BA+LLB or LLB)",
                    "M.Phil/Ph.D.",
                    "Government jobs"
                ],
                "career_options": [
                    "Journalist", "Lawyer", "Teacher", "Psychologist",
                    "Social Worker", "Content Creator", "Public Relations Officer"
                ]
            },
            {
                "name": "Science",
                "description": "Pure and applied science programs",
                "programs": ["B.Sc.", "B.Sc. (Hons)", "B.Pharm", "B.Sc. Agriculture"],
                "duration": "3-4 years",
                "entrance_exams": ["CUET", "JEE Main (for B.Pharm)", "ICAR AIEEA"],
                "next_steps": [
                    "M.Sc. for specialization",
                    "Research (M.Phil/Ph.D.)",
                    "Professional courses",
                    "Job opportunities in industry"
                ],
                "career_options": [
                    "Research Scientist", "Lab Technician", "Pharmacist",
                    "Agricultural Scientist", "Biotechnologist", "Environmental Scientist"
                ]
            }
        ]
    },
    "after_graduation": {
        "title": "Path After Graduation",
        "description": "Career and higher education options after graduation",
        "paths": [
            {
                "name": "Higher Studies",
                "description": "Advanced degrees and specializations",
                "programs": ["M.Tech", "MBA", "M.Sc", "M.A.", "M.Com", "Ph.D."],
                "duration": "2-5 years",
                "entrance_exams": ["GATE", "CAT", "GRE", "GMAT", "UGC NET"],
                "next_steps": [
                    "Research opportunities",
                    "Academic positions",
                    "Industry leadership roles",
                    "Entrepreneurship"
                ],
                "career_options": [
                    "Research Scientist", "Professor", "Senior Manager",
                    "Technical Lead", "Consultant", "Entrepreneur"
                ]
            },
            {
                "name": "Professional Courses",
                "description": "Industry-specific certifications and courses",
                "courses": ["CA", "CS", "CMA", "CFA", "FRM", "PMP"],
                "duration": "1-3 years",
                "requirements": ["Graduation", "Entrance exams", "Articleship (for CA)"],
                "next_steps": [
                    "Senior professional roles",
                    "Independent practice",
                    "Corporate leadership",
                    "Consulting opportunities"
                ],
                "career_options": [
                    "Chartered Accountant", "Company Secretary", "Cost Accountant",
                    "Financial Analyst", "Risk Manager", "Project Manager"
                ]
            },
            {
                "name": "Government Jobs",
                "description": "Public sector employment opportunities",
                "exams": ["UPSC", "SSC", "Banking", "Railways", "Defense"],
                "duration": "Preparation + Selection process",
                "requirements": ["Graduation", "Age limits", "Physical fitness (for some)"],
                "next_steps": [
                    "Career progression in government",
                    "Specialized training",
                    "Leadership roles",
                    "Retirement benefits"
                ],
                "career_options": [
                    "IAS/IPS Officer", "Banking Officer", "Railway Officer",
                    "Defense Officer", "Government Engineer", "Administrative Officer"
                ]
            },
            {
                "name": "Private Sector Jobs",
                "description": "Corporate and industry employment",
                "sectors": ["IT", "Finance", "Manufacturing", "Healthcare", "Education"],
                "duration": "Immediate to ongoing",
                "requirements": ["Relevant skills", "Experience", "Certifications"],
                "next_steps": [
                    "Career growth within company",
                    "Job switching for better opportunities",
                    "Skill development",
                    "Leadership roles"
                ],
                "career_options": [
                    "Software Developer", "Financial Analyst", "Marketing Manager",
                    "HR Manager", "Operations Manager", "Sales Executive"
                ]
            },
            {
                "name": "Entrepreneurship",
                "description": "Starting your own business",
                "areas": ["Technology", "E-commerce", "Services", "Manufacturing"],
                "duration": "Ongoing",
                "requirements": ["Business idea", "Capital", "Skills", "Market research"],
                "next_steps": [
                    "Business planning",
                    "Funding acquisition",
                    "Team building",
                    "Market expansion"
                ],
                "career_options": [
                    "Startup Founder", "Business Owner", "Freelancer",
                    "Consultant", "Investor", "Mentor"
                ]
            }
        ]
    }
}

@roadmap_bp.route("", methods=["GET"])
@roadmap_bp.route("/", methods=["GET"])
def get_roadmaps():
    """Get all available roadmaps"""
    return jsonify(EDUCATION_ROADMAPS), 200

@roadmap_bp.route("/<education_level>", methods=["GET"])
def get_roadmap_by_level(education_level):
    """Get roadmap for specific education level"""
    if education_level not in EDUCATION_ROADMAPS:
        return jsonify({"error": "Invalid education level"}), 400
    
    return jsonify(EDUCATION_ROADMAPS[education_level]), 200

@roadmap_bp.route("/personalized", methods=["POST"])
def get_personalized_roadmap():
    """Generate personalized roadmap based on user profile"""
    try:
        data = request.get_json()
        education_level = data.get("education_level", "")
        interests = data.get("interests", "")
        skills = data.get("skills", "")
        goals = data.get("goals", "")
        test_scores = data.get("test_scores", {})
        personality_traits = data.get("personality_traits", {})
        academic_performance = data.get("academic_performance", {})
        
        # Create comprehensive prompt for AI analysis
        prompt = f"""
        Based on the following comprehensive user profile, provide a detailed personalized career roadmap:
        
        EDUCATION LEVEL: {education_level}
        
        INTERESTS: {interests}
        
        CURRENT SKILLS: {skills}
        
        CAREER GOALS: {goals}
        
        TEST SCORES: {test_scores}
        
        PERSONALITY TRAITS: {personality_traits}
        
        ACADEMIC PERFORMANCE: {academic_performance}
        
        Please provide a comprehensive analysis including:
        
        1. STREAM RECOMMENDATION:
           - Recommended stream/field based on interests, skills, and test scores
           - Why this stream is suitable for the user
           - Alternative streams to consider
        
        2. IMMEDIATE NEXT STEPS (Next 6 months):
           - Specific actions to take immediately
           - Subjects/courses to focus on
           - Skills to develop
           - Resources to use
        
        3. SHORT-TERM ROADMAP (6 months - 2 years):
           - Educational path to follow
           - Entrance exams to prepare for
           - Certifications to pursue
           - Internships/experiences to gain
        
        4. LONG-TERM ROADMAP (2-5 years):
           - Higher education options
           - Career progression path
           - Specialization areas
           - Industry opportunities
        
        5. SKILL DEVELOPMENT PLAN:
           - Technical skills to acquire
           - Soft skills to develop
           - Online courses and resources
           - Practical projects to work on
        
        6. CAREER OPPORTUNITIES:
           - Entry-level positions
           - Mid-level positions
           - Senior-level positions
           - Salary expectations
           - Top companies in the field
        
        7. RISK MITIGATION:
           - Backup plans
           - Alternative career paths
           - Market trends to watch
           - Skills that will remain relevant
        
        Format the response as a detailed, actionable roadmap with specific timelines and recommendations.
        """
        
        personalized_roadmap = gemini_ask(prompt)
        
        return jsonify({
            "personalized_roadmap": personalized_roadmap,
            "education_level": education_level,
            "recommended_stream": _get_recommended_stream(interests, skills, test_scores),
            "confidence_score": _calculate_confidence_score(test_scores, academic_performance),
            "timestamp": "2025-01-01T00:00:00Z"
        }), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

def _get_recommended_stream(interests, skills, test_scores):
    """Helper function to recommend stream based on user data"""
    # Simple logic to recommend stream - can be enhanced with ML
    interests_lower = interests.lower()
    skills_lower = skills.lower()
    
    if any(word in interests_lower for word in ['technology', 'computer', 'programming', 'software', 'engineering']):
        return "Science (Engineering Focus)"
    elif any(word in interests_lower for word in ['medicine', 'health', 'biology', 'doctor', 'medical']):
        return "Science (Medical Focus)"
    elif any(word in interests_lower for word in ['business', 'finance', 'commerce', 'accounting', 'management']):
        return "Commerce"
    elif any(word in interests_lower for word in ['arts', 'literature', 'history', 'psychology', 'social']):
        return "Arts/Humanities"
    else:
        return "Science (General)"

def _calculate_confidence_score(test_scores, academic_performance):
    """Calculate confidence score based on test scores and academic performance"""
    # Simple scoring algorithm - can be enhanced
    score = 0
    if test_scores:
        avg_score = sum(test_scores.values()) / len(test_scores) if test_scores else 0
        score += min(avg_score / 100, 1) * 50
    
    if academic_performance:
        avg_performance = sum(academic_performance.values()) / len(academic_performance) if academic_performance else 0
        score += min(avg_performance / 100, 1) * 50
    
    return min(score, 100)

@roadmap_bp.route("/assessment-based", methods=["POST"])
def get_assessment_based_roadmap():
    """Generate roadmap based on assessment results"""
    try:
        data = request.get_json()
        assessment_results = data.get("assessment_results", {})
        user_profile = data.get("user_profile", {})
        
        # Extract key information from assessment
        personality_type = assessment_results.get("personality_type", "")
        strengths = assessment_results.get("strengths", [])
        interests = assessment_results.get("interests", [])
        career_matches = assessment_results.get("career_matches", [])
        learning_style = assessment_results.get("learning_style", "")
        
        prompt = f"""
        Based on the following comprehensive assessment results, provide a detailed personalized career roadmap:
        
        PERSONALITY TYPE: {personality_type}
        
        STRENGTHS: {', '.join(strengths) if strengths else 'Not specified'}
        
        INTERESTS: {', '.join(interests) if interests else 'Not specified'}
        
        CAREER MATCHES: {', '.join(career_matches) if career_matches else 'Not specified'}
        
        LEARNING STYLE: {learning_style}
        
        USER PROFILE: {user_profile}
        
        Please provide:
        
        1. TOP 3 STREAM RECOMMENDATIONS:
           - Primary recommendation with detailed reasoning
           - Secondary options with pros/cons
           - Alternative paths to consider
        
        2. PERSONALIZED ROADMAP:
           - Immediate actions (next 3 months)
           - Short-term goals (3-12 months)
           - Long-term vision (1-5 years)
           - Specific milestones and timelines
        
        3. SKILL DEVELOPMENT STRATEGY:
           - Skills to prioritize based on strengths
           - Areas for improvement
           - Learning resources and methods
           - Practical projects and experiences
        
        4. CAREER PATH OPTIONS:
           - Entry-level opportunities
           - Mid-career progression
           - Senior-level positions
           - Entrepreneurship possibilities
        
        5. SUCCESS FACTORS:
           - Key competencies to develop
           - Industry trends to watch
           - Networking opportunities
           - Mentorship and guidance
        
        6. RISK MANAGEMENT:
           - Potential challenges
           - Backup plans
           - Market adaptability
           - Skill redundancy prevention
        
        Format as a comprehensive, actionable roadmap with specific recommendations.
        """
        
        assessment_roadmap = gemini_ask(prompt)
        
        return jsonify({
            "assessment_roadmap": assessment_roadmap,
            "recommended_streams": _get_top_streams(career_matches, interests),
            "confidence_level": _calculate_assessment_confidence(assessment_results),
            "next_steps": _get_immediate_next_steps(strengths, interests),
            "timestamp": "2025-01-01T00:00:00Z"
        }), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

def _get_top_streams(career_matches, interests):
    """Get top 3 stream recommendations based on assessment"""
    streams = []
    
    # Map career matches to streams
    stream_mapping = {
        'engineering': 'Science (Engineering)',
        'medicine': 'Science (Medical)',
        'business': 'Commerce',
        'arts': 'Arts/Humanities',
        'technology': 'Science (Engineering)',
        'finance': 'Commerce',
        'education': 'Arts/Humanities',
        'research': 'Science (General)'
    }
    
    for career in career_matches[:3]:
        for key, stream in stream_mapping.items():
            if key in career.lower():
                streams.append(stream)
                break
    
    return streams[:3] if streams else ['Science (General)', 'Commerce', 'Arts/Humanities']

def _calculate_assessment_confidence(assessment_results):
    """Calculate confidence level based on assessment completeness"""
    factors = ['personality_type', 'strengths', 'interests', 'career_matches']
    completed_factors = sum(1 for factor in factors if assessment_results.get(factor))
    return (completed_factors / len(factors)) * 100

def _get_immediate_next_steps(strengths, interests):
    """Get immediate next steps based on strengths and interests"""
    steps = []
    
    if 'analytical' in strengths or 'problem-solving' in strengths:
        steps.append("Focus on mathematics and logical reasoning")
    
    if 'creative' in strengths or 'artistic' in interests:
        steps.append("Explore creative fields and portfolio building")
    
    if 'leadership' in strengths or 'communication' in strengths:
        steps.append("Develop leadership and communication skills")
    
    if 'technical' in interests or 'technology' in interests:
        steps.append("Start learning programming or technical skills")
    
    return steps[:3] if steps else ["Take career assessment", "Research different fields", "Talk to professionals"]

@roadmap_bp.route("/job-opportunities", methods=["POST"])
def get_job_opportunities():
    """Get job opportunities based on education level and field"""
    try:
        data = request.get_json()
        education_level = data.get("education_level", "")
        field = data.get("field", "")
        location = data.get("location", "")
        
        prompt = f"""
        Provide detailed job opportunities for someone with:
        Education Level: {education_level}
        Field: {field}
        Preferred Location: {location}
        
        Include:
        1. Entry-level positions
        2. Mid-level positions
        3. Senior-level positions
        4. Salary ranges (in INR)
        5. Required skills and qualifications
        6. Top companies hiring in this field
        7. Growth prospects
        
        Format as a comprehensive list with details for each opportunity.
        """
        
        job_opportunities = gemini_ask(prompt)
        
        return jsonify({
            "job_opportunities": job_opportunities,
            "education_level": education_level,
            "field": field,
            "location": location
        }), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ---------------------------
# Efficient structured roadmap
# ---------------------------

def _tokenize_to_set(value):
    """Accepts string or list; returns a normalized lowercase set of tokens."""
    if not value:
        return set()
    if isinstance(value, list):
        items = value
    else:
        # split by comma or semicolon
        items = [x.strip() for x in str(value).replace(";", ",").split(",")]
    return set([x.lower() for x in items if x])

def _score_match(tokens, keywords):
    """Score overlap between token set and keyword list (case-insensitive)."""
    if not tokens:
        return 0
    return sum(1 for k in keywords if any(k in t for t in tokens))

def _derive_stream_scores(interests_tokens, skills_tokens):
    """Compute stream scores based on interests and skills overlap."""
    stream_keywords = {
        "science_engineering": ["technology", "computer", "programming", "software", "engineering", "math", "mathematics", "physics", "electronics", "data"],
        "science_medical": ["medicine", "biology", "health", "doctor", "medical", "pharmacy", "biotech"],
        "commerce": ["business", "finance", "commerce", "accounting", "marketing", "management", "economics"],
        "arts_humanities": ["arts", "literature", "history", "psychology", "social", "design", "journalism", "law"]
    }
    scores = {}
    for stream, keywords in stream_keywords.items():
        scores[stream] = _score_match(interests_tokens, keywords) * 2 + _score_match(skills_tokens, keywords)
    return scores

def _pick_streams(scores):
    sorted_items = sorted(scores.items(), key=lambda x: x[1], reverse=True)
    ordered = [k for k, _ in sorted_items]
    primary = ordered[0] if ordered else "science_engineering"
    secondary = ordered[1:3]
    mapping = {
        "science_engineering": "Science (Engineering Focus)",
        "science_medical": "Science (Medical Focus)",
        "commerce": "Commerce",
        "arts_humanities": "Arts/Humanities"
    }
    return mapping.get(primary, "Science (Engineering Focus)"), [mapping.get(s, s) for s in secondary]

def _suggest_exams_and_steps(education_level, primary_stream):
    exams = []
    immediate = []
    short_term = []
    long_term = []
    if education_level == "after_10th":
        if "Science" in primary_stream:
            exams = ["JEE Main", "JEE Advanced", "NEET" ]
            immediate = ["Choose PCM or PCB based on interest", "Build maths and science fundamentals", "Join olympiad/NTSE prep"]
            short_term = ["Take mock tests for JEE/NEET", "Do 2 projects (electronics/coding)"]
            long_term = ["Target B.Tech/MBBS", "Explore internships in labs/tech clubs"]
        elif primary_stream == "Commerce":
            exams = ["CA Foundation", "CUET"]
            immediate = ["Choose Commerce with Maths (if possible)", "Start with basic accounting and economics"]
            short_term = ["Attempt finance case competitions", "Excel + Power BI basics"]
            long_term = ["B.Com/BBA", "Prep for professional certifications (CA/CS)"]
        else:
            exams = ["CUET"]
            immediate = ["Select humanities subjects aligned to interests", "Build writing and critical thinking"]
            short_term = ["Create a portfolio (blogs/design)", "Participate in debates/MUNs"]
            long_term = ["BA/Integrated Law/Mass Comm", "Seek internships in media/NGOs"]
    elif education_level == "after_12th":
        if "Engineering" in primary_stream:
            exams = ["JEE Main", "State CET"]
            immediate = ["Pick a branch (CSE/Mech/etc.) after research", "Learn DSA + Git basics"]
            short_term = ["Build 2-3 projects", "Enter hackathons"]
            long_term = ["Summer internships", "Consider M.Tech/MBA later"]
        elif "Medical" in primary_stream:
            exams = ["NEET-UG"]
            immediate = ["Reinforce Bio/Physics/Chem basics", "Volunteer in health camps"]
            short_term = ["Prep for NEET mocks", "Shadow a doctor if possible"]
            long_term = ["MBBS/BDS/B.Pharm", "PG specialization later"]
        elif primary_stream == "Commerce":
            exams = ["CUET", "IPMAT"]
            immediate = ["Finance/accounting fundamentals", "Excel + SQL"]
            short_term = ["Financial modeling basics", "Intern in a small firm"]
            long_term = ["BBA/B.Com + CA/CS/CMA/CFA path", "MBA option later"]
        else:
            exams = ["CUET"]
            immediate = ["Build writing/speaking", "Start a public portfolio (blog/YouTube)"]
            short_term = ["Campus media clubs", "Freelance content work"]
            long_term = ["BA/Journalism/Design/Law", "Specialize via Masters"]
    else:  # after_graduation
        if "Science" in primary_stream:
            exams = ["GATE", "GRE"]
            immediate = ["Identify target roles (SWE/Data/Research)", "Strengthen core + projects"]
            short_term = ["Apply to internships/trainee roles", "Publish GitHub portfolio"]
            long_term = ["M.Tech/MS or industry specialization", "Leadership track later"]
        elif primary_stream == "Commerce":
            exams = ["CAT", "CFA", "FRM"]
            immediate = ["Quant + Excel/PowerBI", "Intern in finance/ops"]
            short_term = ["Sit for Level 1 (CFA/FRM)", "Case competitions"]
            long_term = ["MBA/advanced certifications", "Managerial roles"]
        else:
            exams = ["CAT", "CLAT-PG" ]
            immediate = ["Polish communication/portfolio", "Intern with agencies/NGOs"]
            short_term = ["Publish articles/videos", "Client projects"]
            long_term = ["Masters/LLB", "Senior specialist roles"]
    return exams, immediate, short_term, long_term

def _suggest_skill_gaps(skills_tokens, primary_stream):
    needed = []
    if "Engineering" in primary_stream:
        needed = ["programming", "data structures", "git", "linux", "basic electronics", "aptitude"]
    elif "Medical" in primary_stream:
        needed = ["biology", "chemistry", "anatomy", "ethics", "communication"]
    elif primary_stream == "Commerce":
        needed = ["accounting", "excel", "sql", "business communication", "statistics"]
    else:
        needed = ["writing", "research", "communication", "design thinking", "portfolio"]
    return [n for n in needed if all(n not in s for s in skills_tokens)]

def _suggest_projects(primary_stream, education_level):
    if "Engineering" in primary_stream:
        return ["Build a personal website/portfolio", "Data analysis mini-project", "Contribute to open source"]
    if "Medical" in primary_stream:
        return ["Community health awareness project", "First-aid certification", "Research summary on a condition"]
    if primary_stream == "Commerce":
        return ["Excel budget tracker", "Market analysis report", "Small business case study"]
    return ["Start a blog/newsletter", "Design a small brand kit", "Volunteer project report"]

@roadmap_bp.route("/smart", methods=["POST"])
def get_smart_roadmap():
    """Deterministic, efficient personalized roadmap without relying on LLMs."""
    try:
        data = request.get_json() or {}
        education_level = (data.get("education_level") or "").strip()
        if education_level not in {"after_10th", "after_12th", "after_graduation"}:
            return jsonify({"error": "education_level must be one of: after_10th, after_12th, after_graduation"}), 400

        interests_tokens = _tokenize_to_set(data.get("interests"))
        skills_tokens = _tokenize_to_set(data.get("skills"))

        scores = _derive_stream_scores(interests_tokens, skills_tokens)
        primary_stream, secondary_streams = _pick_streams(scores)

        exams, immediate, short_term, long_term = _suggest_exams_and_steps(education_level, primary_stream)
        gaps = _suggest_skill_gaps(skills_tokens, primary_stream)
        projects = _suggest_projects(primary_stream, education_level)

        # Confidence: normalized score out of a simple max baseline
        max_possible = 15  # heuristic
        confidence = int(min(100, round((max(scores.values()) if scores else 0) / max_possible * 100)))

        plan = {
            "summary": {
                "education_level": education_level,
                "primary_stream": primary_stream,
                "secondary_streams": secondary_streams,
                "confidence": confidence
            },
            "exams_to_target": exams,
            "immediate_next_6_months": immediate,
            "short_term_6_to_24_months": short_term,
            "long_term_2_to_5_years": long_term,
            "recommended_projects": projects,
            "skill_gaps": gaps,
        }

        return jsonify(plan), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500