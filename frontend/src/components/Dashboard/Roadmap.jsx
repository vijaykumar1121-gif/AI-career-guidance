import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, Button, LoadingSpinner, SearchInput, FilterDropdown } from '../common';

const API_BASE_URL = 'http://localhost:5000/api';

export default function Roadmap() {
  const [selectedLevel, setSelectedLevel] = useState('after_10th');
  const [roadmapData, setRoadmapData] = useState(null);
  const [expandedPath, setExpandedPath] = useState(null);
  const [loading, setLoading] = useState(false);
  const [personalizedData, setPersonalizedData] = useState({
    education_level: '',
    interests: '',
    skills: ''
  });
  const [smartPlan, setSmartPlan] = useState(null);

  const educationLevels = [
    { value: 'after_10th', label: 'After 10th Grade' },
    { value: 'after_12th', label: 'After 12th Grade' },
    { value: 'after_graduation', label: 'After Graduation' }
  ];

  useEffect(() => {
    fetchRoadmapData();
  }, [selectedLevel]);

  const fetchRoadmapData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/roadmap/${selectedLevel}`);
      setRoadmapData(response.data);
    } catch (error) {
      console.error('Error fetching roadmap data:', error);
    }
    setLoading(false);
  };

  const togglePath = (pathIndex) => {
    setExpandedPath(expandedPath === pathIndex ? null : pathIndex);
  };

  const handlePersonalizedSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const smart = await axios.post(`${API_BASE_URL}/roadmap/smart`, personalizedData);
      setSmartPlan(smart.data);
    } catch (err) {
      console.error('Error generating smart roadmap:', err);
    }
    setLoading(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
      setPersonalizedData({
        ...personalizedData,
        [name]: value
      });
  };

  const handleAssessmentBasedSubmit = async () => {
    setLoading(true);
    try {
      // Get assessment results from localStorage or API
      const storedAssessment = localStorage.getItem('assessmentResults');
      const assessmentData = storedAssessment ? JSON.parse(storedAssessment) : {
        personality_type: 'Analytical',
        strengths: ['Problem-solving', 'Analytical thinking'],
        interests: ['Technology', 'Mathematics'],
        career_matches: ['Software Engineer', 'Data Scientist'],
        learning_style: 'Visual'
      };

      const response = await axios.post(`${API_BASE_URL}/roadmap/assessment-based`, {
        assessment_results: assessmentData,
        user_profile: personalizedData
      });
      
      setAssessmentResults(response.data);
      setShowAssessmentBased(true);
    } catch (error) {
      console.error('Error generating assessment-based roadmap:', error);
    }
    setLoading(false);
  };

  const loadAssessmentResults = () => {
    const storedAssessment = localStorage.getItem('assessmentResults');
    if (storedAssessment) {
      const assessment = JSON.parse(storedAssessment);
      setAssessmentResults(assessment);
      setShowAssessmentBased(true);
    } else {
      alert('Please complete the career assessment first to get personalized recommendations.');
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="text-center py-20">
          <LoadingSpinner size="lg" className="mx-auto mb-4" />
          <p className="text-lg text-gray-600 dark:text-gray-300">Loading roadmap data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          <span className="text-gradient">Career Roadmap Guide</span>
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Comprehensive career guidance for all education levels
        </p>
      </div>

      {/* Education Level Selector */}
      <Card className="p-6 mb-8">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 text-center">
          Select Your Education Level
        </h3>
        <div className="flex flex-wrap justify-center gap-3">
          {educationLevels.map(level => (
            <Button
              key={level.value}
              onClick={() => setSelectedLevel(level.value)}
              variant={selectedLevel === level.value ? "primary" : "outline"}
              className="px-6 py-3 text-sm font-medium"
            >
              {level.label}
            </Button>
          ))}
        </div>
      </Card>

      {/* Roadmap Content */}
      {roadmapData && (
        <div className="space-y-6">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {roadmapData.title}
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              {roadmapData.description}
            </p>
          </div>

          <div className="grid gap-6">
            {roadmapData.paths.map((path, index) => (
              <Card
                key={index}
                hover
                className="p-6 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {path.name}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {path.description}
                    </p>
                    {path.duration && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300">
                        Duration: {path.duration}
                      </span>
                    )}
                  </div>
                  <Button
                    onClick={() => togglePath(index)}
                    variant="outline"
                    className="lg:w-auto w-full"
                  >
                    {expandedPath === index ? 'Hide Details' : 'View Details'}
                  </Button>
                </div>

                {expandedPath === index && (
                  <div className="mt-6 p-6 bg-gray-50 dark:bg-dark-700 rounded-lg animate-slide-down">
                    <div className="grid gap-6">
                      {path.subjects && (
                        <div>
                          <h5 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Subjects</h5>
                          <div className="flex flex-wrap gap-2">
                            {path.subjects.map((subject, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-full text-sm font-medium"
                              >
                                {subject}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {path.branches && (
                        <div>
                          <h5 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Branches/Specializations</h5>
                          <div className="flex flex-wrap gap-2">
                            {path.branches.map((branch, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-medium"
                              >
                                {branch}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {path.entrance_exams && (
                        <div>
                          <h5 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Entrance Exams</h5>
                          <ul className="space-y-2">
                            {path.entrance_exams.map((exam, idx) => (
                              <li key={idx} className="flex items-center text-gray-700 dark:text-gray-300">
                                <svg className="w-4 h-4 mr-2 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {exam}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {path.next_steps && (
                        <div>
                          <h5 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Next Steps</h5>
                          <ul className="space-y-2">
                            {path.next_steps.map((step, idx) => (
                              <li key={idx} className="flex items-center text-gray-700 dark:text-gray-300">
                                <svg className="w-4 h-4 mr-2 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                                {step}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {path.career_options && (
                        <div>
                          <h5 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Career Options</h5>
                          <div className="flex flex-wrap gap-2">
                            {path.career_options.map((career, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300 rounded-full text-sm font-semibold"
                              >
                                {career}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Personalized Roadmap Section */}
      <Card className="p-8 mt-12 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Get Your Personalized Career Roadmap
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Tell us about yourself and get a customized career plan
          </p>
        </div>
        
        <form onSubmit={handlePersonalizedSubmit} className="max-w-xl mx-auto form-section">
          <div className="space-y-6">
            <div className="form-group">
              <label className="form-label">Current Education Level</label>
              <select
                name="education_level"
                value={personalizedData.education_level}
                onChange={handleInputChange}
                className="input-field-lg"
                required
              >
                <option value="">Select your education level</option>
                <option value="after_10th">After 10th Grade</option>
                <option value="after_12th">After 12th Grade</option>
                <option value="after_graduation">After Graduation</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Your Interests</label>
              <input
                name="interests"
                value={personalizedData.interests}
                onChange={handleInputChange}
                placeholder="e.g., Technology, Medicine, Business, Arts..."
                className="input-field-lg"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Your Skills</label>
              <textarea
                name="skills"
                value={personalizedData.skills}
                onChange={handleInputChange}
                placeholder="e.g., Programming, Communication, Problem-solving..."
                className="input-field-lg min-h-[160px] resize-none"
                required
              />
            </div>
          </div>

          <div className="mt-8">
            <Button
              type="submit"
              disabled={loading}
              loading={loading}
              className="w-full py-4 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
            >
              {loading ? 'Generating Your Roadmap...' : 'Generate My Personalized Roadmap'}
            </Button>
          </div>
        </form>

        {/* Removed narrative LLM-based roadmap output */}

        {smartPlan && (
          <div className="mt-8 p-6 bg-white dark:bg-dark-800 rounded-lg border border-gray-200 dark:border-dark-700 animate-slide-down">
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white">Smart Roadmap (Deterministic)</h4>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium">
                  Level: {smartPlan.summary.education_level}
                </span>
                <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-medium">
                  {smartPlan.summary.primary_stream}
                </span>
                <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300 rounded-full text-sm font-medium">
                  Confidence: {smartPlan.summary.confidence}%
                </span>
              </div>
            </div>
            
            {smartPlan.summary.secondary_streams && smartPlan.summary.secondary_streams.length > 0 && (
              <div className="mb-6">
                <h5 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Alternatives</h5>
                <div className="flex flex-wrap gap-2">
                  {smartPlan.summary.secondary_streams.map((s, i) => (
                    <span key={i} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300 rounded-full text-sm font-medium">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-4">
                <h6 className="font-semibold mb-2">Exams To Target</h6>
                <ul className="list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300">
                  {smartPlan.exams_to_target.map((e, i) => (<li key={i}>{e}</li>))}
                </ul>
              </Card>
              <Card className="p-4">
                <h6 className="font-semibold mb-2">Recommended Projects</h6>
                <ol className="list-decimal pl-6 space-y-3 text-gray-700 dark:text-gray-300">
                  {smartPlan.recommended_projects.map((project, index) => {
                    const checkboxId = `project-${index}`;
                    return (
                      <li key={index} className="flex items-start gap-3">
                        <input id={checkboxId} type="checkbox" className="mt-1.5 h-4 w-4 rounded border-gray-300 dark:border-gray-600 text-primary-500 focus:ring-primary-500" />
                        <label htmlFor={checkboxId} className="flex-1 leading-relaxed cursor-pointer">
                          {project}
                        </label>
                      </li>
                    );
                  })}
                </ol>
              </Card>
              <Card className="p-4">
                <h6 className="font-semibold mb-2">Immediate (0-6 months)</h6>
                <ul className="list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300">
                  {smartPlan.immediate_next_6_months.map((s, i) => (<li key={i}>{s}</li>))}
                </ul>
              </Card>
              <Card className="p-4">
                <h6 className="font-semibold mb-2">Short Term (6-24 months)</h6>
                <ul className="list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300">
                  {smartPlan.short_term_6_to_24_months.map((s, i) => (<li key={i}>{s}</li>))}
                </ul>
              </Card>
              <Card className="p-4 md:col-span-2">
                <h6 className="font-semibold mb-2">Long Term (2-5 years)</h6>
                <ul className="list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300">
                  {smartPlan.long_term_2_to_5_years.map((s, i) => (<li key={i}>{s}</li>))}
                </ul>
              </Card>
              {smartPlan.skill_gaps && smartPlan.skill_gaps.length > 0 && (
                <Card className="p-4 md:col-span-2">
                  <h6 className="font-semibold mb-2">Suggested Skill Gaps To Address</h6>
                  <div className="flex flex-wrap gap-2">
                    {smartPlan.skill_gaps.map((g, i) => (
                      <span key={i} className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300 rounded-full text-sm font-semibold">{g}</span>
                    ))}
              </div>
                </Card>
              )}
            </div>
          </div>
        )}

        {/* Removed assessment-based roadmap section */}
      </Card>
    </div>
  );
}
