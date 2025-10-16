import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme, Button, Card } from '../components/common/index.jsx';

const Home = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();

  useEffect(() => {
    const email = localStorage.getItem("email");
    if (email) navigate("/dashboard");
  }, [navigate]);

  const handleFeatureClick = () => {
    if (!localStorage.getItem("email")) {
      navigate("/login");
    }
  };

  const features = [
    {
      icon: '🎯',
      title: 'AI-Powered Assessment',
      description: 'Take our comprehensive career assessment powered by advanced AI to discover your perfect career path.',
      gradient: 'from-blue-500 to-purple-600',
    },
    {
      icon: '🗺️',
      title: 'Career Roadmaps',
      description: 'Get detailed roadmaps for different education levels - from 10th grade to post-graduation.',
      gradient: 'from-green-500 to-teal-600',
    },
    {
      icon: '🤖',
      title: 'AI Career Assistant',
      description: 'Chat with our intelligent AI assistant for personalized career guidance and advice.',
      gradient: 'from-orange-500 to-red-600',
    },
    {
      icon: '📄',
      title: 'Resume Analysis',
      description: 'Upload your resume and get AI-powered feedback to improve your job applications.',
      gradient: 'from-purple-500 to-pink-600',
    },
    {
      icon: '📚',
      title: 'Learning Paths',
      description: 'Get personalized learning recommendations based on your career goals and interests.',
      gradient: 'from-indigo-500 to-blue-600',
    },
    {
      icon: '💼',
      title: 'Job Opportunities',
      description: 'Discover job opportunities tailored to your skills, education level, and career preferences.',
      gradient: 'from-emerald-500 to-green-600',
    },
  ];

  const stats = [
    { number: '10K+', label: 'Students Helped' },
    { number: '95%', label: 'Success Rate' },
    { number: '50+', label: 'Career Paths' },
    { number: '24/7', label: 'AI Support' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            {/* Main Heading */}
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 animate-fade-in">
              <span className="text-gradient">AI-Powered</span>
              <br />
              Career Guidance
            </h1>
            
            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto animate-slide-up">
              Discover your perfect career path with personalized AI recommendations, 
              comprehensive assessments, and detailed learning roadmaps.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-scale-in">
              <Button
                onClick={handleFeatureClick}
                className="px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                Get Started Free
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate('/login')}
                className="px-8 py-4 text-lg font-semibold"
              >
                Sign In
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto animate-slide-up">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm md:text-base text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Everything You Need for Career Success
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Our comprehensive platform provides all the tools and guidance you need 
              to make informed career decisions and achieve your professional goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                hover
                className="p-8 text-center group cursor-pointer"
                onClick={handleFeatureClick}
              >
                <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center text-3xl transform group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50 dark:bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Get started in just three simple steps and begin your journey to career success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Take Assessment',
                description: 'Complete our comprehensive career assessment to understand your interests, skills, and personality.',
                icon: '📝',
              },
              {
                step: '02',
                title: 'Get AI Recommendations',
                description: 'Receive personalized career recommendations and detailed roadmaps based on your assessment results.',
                icon: '🎯',
              },
              {
                step: '03',
                title: 'Start Your Journey',
                description: 'Follow your personalized learning path and get ongoing support from our AI career assistant.',
                icon: '🚀',
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-8">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-2xl font-bold text-white mb-4">
                    {item.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent-orange rounded-full flex items-center justify-center text-sm font-bold text-white">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-secondary-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Discover Your Career Path?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of students who have found their perfect career with our AI-powered guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handleFeatureClick}
              variant="secondary"
              className="px-8 py-4 text-lg font-semibold"
            >
              Start Your Journey
            </Button>
            <Button
              onClick={() => navigate('/register')}
              variant="outline"
              className="px-8 py-4 text-lg font-semibold border-white text-white hover:bg-white hover:text-primary-500"
            >
              Create Account
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-dark-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-lg">🚀</span>
                </div>
                <h3 className="text-xl font-bold">AI Career Guide</h3>
              </div>
              <p className="text-gray-400 mb-4">
                Empowering students and professionals with AI-driven career guidance 
                to make informed decisions about their future.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Career Assessment</li>
                <li>AI Assistant</li>
                <li>Learning Paths</li>
                <li>Resume Analysis</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 AI Career Guide. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;