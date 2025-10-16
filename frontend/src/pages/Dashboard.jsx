import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../components/common/index.jsx";
import Header from "../components/layout/Header";
import { Card, Button, LoadingSpinner } from "../components/common/index.jsx";
import {
  LazyAssessmentForm,
  LazyCareerPaths,
  LazyResumeUpload,
  LazyChatbot,
  LazyLearningPath,
  LazyAdminPanel,
  LazyProfilePage,
  LazyRoadmap,
  LoadingWrapper,
  LazyErrorBoundary
} from "../components/common/performance.jsx";

export default function Dashboard() {
  // Get initial name from localStorage profile
  const email = localStorage.getItem('email') || "";
  function getProfile(email) {
    try {
      return JSON.parse(localStorage.getItem(`profile_${email}`)) || {};
    } catch {
      return {};
    }
  }
  const initialName = getProfile(email).name || (localStorage.getItem('email')?.split("@")[0] || "User");

  // State management
  const [userName, setUserName] = useState(initialName);
  const [show, setShow] = useState("dashboard");
  const userRole = localStorage.getItem('role') || "user";
  const navigate = useNavigate();
  const { isDark } = useTheme();

  // Dummy stats (replace with real data if available)
  const stats = [
    { 
      icon: "📊", 
      label: "Career Assessment", 
      value: "Not Started", 
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-900/20"
    },
    { 
      icon: "🎯", 
      label: "Career Matches", 
      value: "0", 
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-900/20"
    },
    { 
      icon: "💬", 
      label: "Chat Sessions", 
      value: "12", 
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50 dark:bg-green-900/20"
    },
    { 
      icon: "📈", 
      label: "Learning Progress", 
      value: "0%", 
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50 dark:bg-orange-900/20"
    },
  ];

  // Feature cards with modern design
  const features = [
    {
      icon: "📝",
      title: "Take Assessment",
      description: "Complete our comprehensive career assessment to discover your perfect career path",
      btn: "Start Assessment",
      onClick: () => setShow("assessment"),
      gradient: "from-blue-500 to-purple-600",
      bgGradient: "bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20"
    },
    {
      icon: "🎯",
      title: "Learning Paths",
      description: "Get personalized learning roadmaps tailored to your career goals",
      btn: "View Paths",
      onClick: () => setShow("learning"),
      gradient: "from-green-500 to-teal-600",
      bgGradient: "bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20"
    },
    {
      icon: "🗺️",
      title: "Career Roadmap",
      description: "Explore comprehensive career guidance for all education levels",
      btn: "Explore Roadmaps",
      onClick: () => setShow("roadmap"),
      gradient: "from-orange-500 to-red-600",
      bgGradient: "bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20"
    },
    {
      icon: "🤖",
      title: "AI Assistant",
      description: "Chat with our intelligent career guidance AI for personalized advice",
      btn: "Start Chat",
      onClick: () => setShow("chatbot"),
      gradient: "from-purple-500 to-pink-600",
      bgGradient: "bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20"
    },
    {
      icon: "📄",
      title: "Resume Analysis",
      description: "Upload your resume and get AI-powered feedback to improve your applications",
      btn: "Upload Resume",
      onClick: () => setShow("resume"),
      gradient: "from-indigo-500 to-blue-600",
      bgGradient: "bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20"
    },
    {
      icon: "🎨",
      title: "Career Paths",
      description: "Discover career options that match your skills and interests",
      btn: "View Careers",
      onClick: () => setShow("careers"),
      gradient: "from-emerald-500 to-green-600",
      bgGradient: "bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20"
    },
  ];

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem('email');
    localStorage.removeItem('role');
    navigate('/');
  };

  // Update name if profile in localStorage changes
  React.useEffect(() => {
    const profile = getProfile(email);
    if (profile.name && profile.name !== userName) {
      setUserName(profile.name);
    }
  }, [email, userName]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900 transition-colors duration-300">
      {/* Modern Header */}
      <Header
        userName={userName}
        userRole={userRole}
        onLogout={handleLogout}
        currentSection={show}
        onSectionChange={setShow}
      />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Home */}
        {show === "dashboard" && (
          <div className="space-y-8">
            {/* Welcome Section */}
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 animate-fade-in">
                Welcome back, <span className="text-gradient">{userName}</span>! 👋
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 animate-slide-up">
                Your personalized career guidance dashboard
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <Card key={index} className={`p-6 ${stat.bgColor} border-0 animate-slide-up`} style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex items-center">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center text-2xl mr-4`}>
                      {stat.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.label}</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  hover
                  className={`p-8 ${feature.bgGradient} border-0 animate-scale-in`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-center">
                    <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center text-3xl transform group-hover:scale-110 transition-transform duration-300`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                      {feature.description}
                    </p>
                    <Button
                      onClick={feature.onClick}
                      className="w-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                    >
                      {feature.btn}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {/* Quick Actions */}
            <Card className="p-8 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-4">Ready to Start Your Career Journey?</h3>
                <p className="text-primary-100 mb-6 text-lg">
                  Take our comprehensive assessment to discover your perfect career path
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    onClick={() => setShow("assessment")}
                    variant="secondary"
                    className="px-8 py-3 text-lg font-semibold"
                  >
                    Take Assessment Now
                  </Button>
                  <Button
                    onClick={() => setShow("roadmap")}
                    variant="outline"
                    className="px-8 py-3 text-lg font-semibold border-white text-white hover:bg-white hover:text-primary-500"
                  >
                    Explore Roadmaps
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Section Content */}
        {show !== "dashboard" && (
          <div className="animate-fade-in">
            {/* Back Button */}
            <Button
              onClick={() => setShow("dashboard")}
              variant="ghost"
              className="mb-6 flex items-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Dashboard
            </Button>

            {/* Section Components with Lazy Loading */}
            <div className="max-w-6xl mx-auto">
              <LazyErrorBoundary>
                <LoadingWrapper fallback={
                  <div className="text-center py-20">
                    <LoadingSpinner size="lg" className="mx-auto mb-4" />
                    <p className="text-lg text-gray-600 dark:text-gray-300">Loading component...</p>
                  </div>
                }>
                  {show === "assessment" && <LazyAssessmentForm />}
                  {show === "careers" && <LazyCareerPaths />}
                  {show === "resume" && <LazyResumeUpload />}
                  {show === "chatbot" && <LazyChatbot />}
                  {show === "learning" && <LazyLearningPath />}
                  {show === "roadmap" && <LazyRoadmap />}
                  {show === "admin" && userRole === "admin" && <LazyAdminPanel />}
                  {show === "profile" && <LazyProfilePage userName={userName} setUserName={setUserName} />}
                </LoadingWrapper>
              </LazyErrorBoundary>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}