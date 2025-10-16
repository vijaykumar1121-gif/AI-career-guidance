import axios from "axios";

// Make sure to use your backend API base URL
const BASE = "http://localhost:5000/api";

// Register a new user
export const register = async (payload) =>
  axios.post(`${BASE}/auth/register`, payload);

// Login an existing user
export const login = async (payload) =>
  axios.post(`${BASE}/auth/login`, payload);

// Submit assessment form for AI career suggestions
export const submitAssessment = async (profile, token) =>
  axios.post(`${BASE}/assessment`, profile, {
    headers: { Authorization: `Bearer ${token}` },
  });

// Send a message to the AI chatbot (to be used in Chatbot component)
export const sendChat = async (query, userId) =>
  axios.post(
    `${BASE}/chatbot`,
    { query, user_id: userId }
    // No Authorization header needed
  );

// Upload a resume PDF for AI-powered analysis
export const uploadResume = async (formData) =>
  axios.post(`${BASE}/resume`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export function changePassword(email, newPassword) {
  return axios.post("/api/auth/change-password", { email, newPassword });
}

// Roadmap API functions
export const getRoadmaps = async () =>
  axios.get(`${BASE}/roadmap`);

export const getRoadmapByLevel = async (level) =>
  axios.get(`${BASE}/roadmap/${level}`);

export const getPersonalizedRoadmap = async (userData) =>
  axios.post(`${BASE}/roadmap/personalized`, userData);

export const getJobOpportunities = async (jobData) =>
  axios.post(`${BASE}/roadmap/job-opportunities`, jobData);