import React from "react";

export default function LoggedInHome({ goTo }) {
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #181c23 60%, #1e2a38 100%)",
      color: "#fff",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center"
    }}>
      <h1 style={{ color: "#00bcd4", fontWeight: 700, fontSize: "2.5rem", marginBottom: 12 }}>
        AI-Powered Career Guidance
      </h1>
      <p style={{ fontSize: "1.2rem", marginBottom: 32, color: "#b0bec5" }}>
        Discover your perfect career path with personalized AI recommendations, assessments, and learning roadmaps.
      </p>
      <button
        style={{
          background: "#00bcd4",
          color: "#fff",
          padding: "8px 22px",
          fontSize: "1rem",
          borderRadius: "10px",
          fontWeight: 500,
          border: "none",
          marginBottom: 36,
          minWidth: 0,
          boxShadow: "0 2px 8px #0002",
          cursor: "pointer",
          width: "auto",
          display: "block",
          marginLeft: "auto",
          marginRight: "auto"
        }}
        onClick={() => goTo("dashboard")}
      >
        Get Started
      </button>
      <div style={{
        display: "flex",
        gap: 24,
        flexWrap: "wrap",
        justifyContent: "center"
      }}>
        <div
          className="card-hover"
          style={{
            background: "#23272f",
            borderRadius: 12,
            padding: 24,
            minWidth: 220,
            minHeight: 160,
            textAlign: "center",
            boxShadow: "0 2px 12px #00000022",
            cursor: "pointer"
          }}
          onClick={() => goTo("assessment")}
        >
          <div style={{ fontSize: 32, marginBottom: 8 }}>📊</div>
          <div style={{ fontWeight: 600 }}>Smart Assessment</div>
          <div style={{ color: "#b0bec5", marginTop: 6, fontSize: 15 }}>
            Comprehensive career assessment using AI analysis
          </div>
        </div>
        <div
          className="card-hover"
          style={{
            background: "#23272f",
            borderRadius: 12,
            padding: 24,
            minWidth: 220,
            minHeight: 160,
            textAlign: "center",
            boxShadow: "0 2px 12px #00000022",
            cursor: "pointer"
          }}
          onClick={() => goTo("chatbot")}
        >
          <div style={{ fontSize: 32, marginBottom: 8 }}>🤖</div>
          <div style={{ fontWeight: 600 }}>AI Chatbot</div>
          <div style={{ color: "#b0bec5", marginTop: 6, fontSize: 15 }}>
            Get instant answers to your career questions
          </div>
        </div>
        <div
          className="card-hover"
          style={{
            background: "#23272f",
            borderRadius: 12,
            padding: 24,
            minWidth: 220,
            minHeight: 160,
            textAlign: "center",
            boxShadow: "0 2px 12px #00000022",
            cursor: "pointer"
          }}
          onClick={() => goTo("resume")}
        >
          <div style={{ fontSize: 32, marginBottom: 8 }}>📄</div>
          <div style={{ fontWeight: 600 }}>Resume Analysis</div>
          <div style={{ color: "#b0bec5", marginTop: 6, fontSize: 15 }}>
            AI-powered resume optimization and feedback
          </div>
        </div>
        <div
          className="card-hover"
          style={{
            background: "#23272f",
            borderRadius: 12,
            padding: 24,
            minWidth: 220,
            minHeight: 160,
            textAlign: "center",
            boxShadow: "0 2px 12px #00000022",
            cursor: "pointer"
          }}
          onClick={() => goTo("learning")}
        >
          <div style={{ fontSize: 32, marginBottom: 8 }}>🎯</div>
          <div style={{ fontWeight: 600 }}>Learning Paths</div>
          <div style={{ color: "#b0bec5", marginTop: 6, fontSize: 15 }}>
            Personalized roadmaps to achieve your goals
          </div>
        </div>
      </div>
    </div>
  );
}