import React, { useState, useEffect } from 'react';
import { Card, Button, SearchInput, FilterDropdown, LoadingSpinner } from '../common';

// Enhanced career data with more details
const careerData = [
  {
    id: 1,
    name: "Data Scientist",
    summary: "Analyze and interpret complex data to help companies make better decisions.",
    skills: ["Python", "Statistics", "Machine Learning", "SQL", "R"],
    avgSalary: "$110,000",
    growth: "Much faster than average",
    education: "Bachelor's or Master's",
    experience: "2-5 years",
    category: "Technology",
    difficulty: "High",
    demand: "Very High",
    workType: ["Remote", "Office", "Hybrid"],
    industries: ["Tech", "Finance", "Healthcare", "E-commerce"]
  },
  {
    id: 2,
    name: "UX Designer",
    summary: "Design user-friendly and visually appealing products and websites.",
    skills: ["Figma", "User Research", "Prototyping", "Adobe XD", "Sketch"],
    avgSalary: "$90,000",
    growth: "Faster than average",
    education: "Bachelor's",
    experience: "1-3 years",
    category: "Design",
    difficulty: "Medium",
    demand: "High",
    workType: ["Remote", "Office", "Hybrid"],
    industries: ["Tech", "Marketing", "E-commerce", "Consulting"]
  },
  {
    id: 3,
    name: "Cybersecurity Analyst",
    summary: "Protect computer systems and networks from security breaches.",
    skills: ["Networking", "Risk Analysis", "Security Tools", "Linux", "Python"],
    avgSalary: "$105,000",
    growth: "Much faster than average",
    education: "Bachelor's",
    experience: "2-4 years",
    category: "Technology",
    difficulty: "High",
    demand: "Very High",
    workType: ["Office", "Hybrid"],
    industries: ["Tech", "Finance", "Government", "Healthcare"]
  },
  {
    id: 4,
    name: "Product Manager",
    summary: "Lead product development and strategy to deliver successful products.",
    skills: ["Project Management", "Analytics", "Communication", "Leadership", "Agile"],
    avgSalary: "$120,000",
    growth: "Faster than average",
    education: "Bachelor's or MBA",
    experience: "3-7 years",
    category: "Management",
    difficulty: "High",
    demand: "High",
    workType: ["Office", "Hybrid"],
    industries: ["Tech", "E-commerce", "Finance", "Healthcare"]
  },
  {
    id: 5,
    name: "Digital Marketing Specialist",
    summary: "Develop and execute digital marketing campaigns across various platforms.",
    skills: ["SEO", "Social Media", "Google Ads", "Analytics", "Content Creation"],
    avgSalary: "$65,000",
    growth: "Faster than average",
    education: "Bachelor's",
    experience: "1-3 years",
    category: "Marketing",
    difficulty: "Medium",
    demand: "High",
    workType: ["Remote", "Office", "Hybrid"],
    industries: ["Marketing", "E-commerce", "Tech", "Agency"]
  },
  {
    id: 6,
    name: "Software Engineer",
    summary: "Design, develop, and maintain software applications and systems.",
    skills: ["JavaScript", "Python", "Java", "React", "Node.js"],
    avgSalary: "$95,000",
    growth: "Much faster than average",
    education: "Bachelor's",
    experience: "0-3 years",
    category: "Technology",
    difficulty: "High",
    demand: "Very High",
    workType: ["Remote", "Office", "Hybrid"],
    industries: ["Tech", "Finance", "Healthcare", "E-commerce"]
  }
];

export default function CareerPaths() {
  const [expanded, setExpanded] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState('');
  const [filterWorkType, setFilterWorkType] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [loading, setLoading] = useState(false);

  // Filter and search logic
  const filteredCareers = careerData.filter(career => {
    const matchesSearch = career.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         career.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         career.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = !filterCategory || career.category === filterCategory;
    const matchesDifficulty = !filterDifficulty || career.difficulty === filterDifficulty;
    const matchesWorkType = !filterWorkType || career.workType.includes(filterWorkType);

    return matchesSearch && matchesCategory && matchesDifficulty && matchesWorkType;
  });

  // Sort logic
  const sortedCareers = [...filteredCareers].sort((a, b) => {
    switch (sortBy) {
      case 'salary':
        return parseInt(b.avgSalary.replace(/[$,]/g, '')) - parseInt(a.avgSalary.replace(/[$,]/g, ''));
      case 'demand':
        const demandOrder = { 'Very High': 4, 'High': 3, 'Medium': 2, 'Low': 1 };
        return demandOrder[b.demand] - demandOrder[a.demand];
      case 'difficulty':
        const difficultyOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
        return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
      default:
        return a.name.localeCompare(b.name);
    }
  });

  const toggleExpand = (id) => {
    setExpanded(expanded === id ? null : id);
  };

  const toggleBookmark = (id) => {
    setBookmarks(
      bookmarks.includes(id)
        ? bookmarks.filter(b => b !== id)
        : [...bookmarks, id]
    );
  };

  const categories = [...new Set(careerData.map(career => career.category))];
  const difficulties = [...new Set(careerData.map(career => career.difficulty))];
  const workTypes = [...new Set(careerData.flatMap(career => career.workType))];

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'High': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'Low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  const getDemandColor = (demand) => {
    switch (demand) {
      case 'Very High': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'High': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'Low': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          <span className="text-gradient">Career Path Suggestions</span>
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Based on your assessment, these roles may be a great match for you!
        </p>
      </div>

      {/* Search and Filters */}
      <Card className="p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-2">
            <SearchInput
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search careers, skills, or industries..."
              className="w-full"
            />
          </div>
          
          <FilterDropdown
            options={[
              { value: '', label: 'All Categories' },
              ...categories.map(cat => ({ value: cat, label: cat }))
            ]}
            value={filterCategory}
            onChange={setFilterCategory}
            placeholder="Category"
          />
          
          <FilterDropdown
            options={[
              { value: '', label: 'All Difficulties' },
              ...difficulties.map(diff => ({ value: diff, label: diff }))
            ]}
            value={filterDifficulty}
            onChange={setFilterDifficulty}
            placeholder="Difficulty"
          />
          
          <FilterDropdown
            options={[
              { value: '', label: 'All Work Types' },
              ...workTypes.map(type => ({ value: type, label: type }))
            ]}
            value={filterWorkType}
            onChange={setFilterWorkType}
            placeholder="Work Type"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field w-auto"
            >
              <option value="name">Name</option>
              <option value="salary">Salary</option>
              <option value="demand">Demand</option>
              <option value="difficulty">Difficulty</option>
            </select>
          </div>
          
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Showing {sortedCareers.length} of {careerData.length} careers
          </div>
        </div>
      </Card>

      {/* Career Cards */}
      <div className="grid gap-6">
        {sortedCareers.map((career, index) => (
          <Card
            key={career.id}
            hover
            className="p-6 animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {career.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {career.summary}
                    </p>
                  </div>
                  <button
                    onClick={() => toggleBookmark(career.id)}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      bookmarks.includes(career.id)
                        ? 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/30'
                        : 'text-gray-400 hover:text-yellow-500 hover:bg-yellow-100 dark:hover:bg-yellow-900/30'
                    }`}
                    aria-label={bookmarks.includes(career.id) ? 'Remove bookmark' : 'Add bookmark'}
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </button>
                </div>

                {/* Quick Stats */}
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(career.difficulty)}`}>
                    {career.difficulty} Difficulty
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDemandColor(career.demand)}`}>
                    {career.demand} Demand
                  </span>
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                    {career.category}
                  </span>
                </div>

                {/* Key Info */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Salary:</span>
                    <p className="text-gray-600 dark:text-gray-400">{career.avgSalary}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Education:</span>
                    <p className="text-gray-600 dark:text-gray-400">{career.education}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Experience:</span>
                    <p className="text-gray-600 dark:text-gray-400">{career.experience}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Growth:</span>
                    <p className="text-gray-600 dark:text-gray-400">{career.growth}</p>
                  </div>
                </div>
              </div>

              <Button
                onClick={() => toggleExpand(career.id)}
                variant="outline"
                className="lg:w-auto w-full"
              >
                {expanded === career.id ? 'Hide Details' : 'View Details'}
              </Button>
            </div>

            {expanded === career.id && (
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-dark-700 animate-slide-down">
                <div className="grid gap-6">
                  {/* Skills */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Key Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {career.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-full text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Work Types */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Work Types</h4>
                    <div className="flex flex-wrap gap-2">
                      {career.workType.map((type, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-medium"
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Industries */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Industries</h4>
                    <div className="flex flex-wrap gap-2">
                      {career.industries.map((industry, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium"
                        >
                          {industry}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Bookmarks Section */}
      {bookmarks.length > 0 && (
        <Card className="p-6 mt-8 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <svg className="w-6 h-6 mr-2 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            Your Bookmarked Career Paths
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {bookmarks.map(id => {
              const career = careerData.find(c => c.id === id);
              return career ? (
                <div key={id} className="p-4 bg-white dark:bg-dark-800 rounded-lg border border-gray-200 dark:border-dark-700">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{career.name}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{career.summary}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-primary-600 dark:text-primary-400">{career.avgSalary}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDemandColor(career.demand)}`}>
                      {career.demand}
                    </span>
                  </div>
                </div>
              ) : null;
            })}
          </div>
        </Card>
      )}

      {sortedCareers.length === 0 && (
        <Card className="p-12 text-center">
          <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.709M15 6.291A7.962 7.962 0 0012 4c-2.34 0-4.29 1.009-5.824 2.709" />
          </svg>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No careers found</h3>
          <p className="text-gray-600 dark:text-gray-300">Try adjusting your search criteria or filters</p>
        </Card>
      )}
    </div>
  );
}