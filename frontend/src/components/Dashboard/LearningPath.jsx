import React, { useState } from "react";
import { marked } from "marked";
import axios from "axios";
import jsPDF from "jspdf"; // Add this import at the top
import { Card, Button } from "../common";

// Helper: fetch learning path from backend
async function fetchLearningPath(profile) {
  // You can adjust the endpoint as needed
  const res = await axios.post("/api/assessment/learning-path", profile);
  return res.data;
}

export default function LearningPath() {
  const email = localStorage.getItem("email") || "guest"; // <-- Move this up!
  const [form, setForm] = useState({
    goal: "",
    skills: "",
    interests: "",
  });
  const [loading, setLoading] = useState(false);
  const [steps, setSteps] = useState([]);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [rawResponse, setRawResponse] = useState("");
  const [score, setScore] = useState(
    localStorage.getItem(`assessment_score_${email}`) || ""
  );

  function getProfile(email) {
    try {
      return JSON.parse(localStorage.getItem(`profile_${email}`)) || {};
    } catch {
      return {};
    }
  }

  // Handle input change
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // Submit to backend for AI learning path
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSteps([]);
    setRawResponse("");
    try {
      const data = await fetchLearningPath({ ...form, score });
      // Now data.steps is an array of {step, resource}
      if (Array.isArray(data.steps)) {
        setSteps(
          data.steps.map((item, i) => ({
            id: i + 1,
            title: item.step,
            done: false,
            resource: item.resource,
          }))
        );
        setRawResponse("");
      } else if (typeof data.steps === "string") {
        setRawResponse(data.steps);
      }
    } catch (err) {
      setError("Failed to generate learning path.");
    }
    setLoading(false);
  };

  // Mark step as done
  const markDone = (id) => {
    setSteps((steps) =>
      steps.map((step) =>
        step.id === id ? { ...step, done: !step.done } : step
      )
    );
  };

  // Calculate progress
  React.useEffect(() => {
    if (steps.length > 0) {
      setProgress(Math.round((steps.filter((s) => s.done).length / steps.length) * 100));
    }
  }, [steps]);

  // Certificate download handler
  const handleDownloadCertificate = () => {
    const doc = new jsPDF({
      orientation: "landscape",
      unit: "pt",
      format: "a4",
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // Cream background
    doc.setFillColor("#fdf6e3");
    doc.rect(0, 0, pageWidth, pageHeight, "F");

    // Drop shadow for border
    doc.setDrawColor("#bdb76b");
    doc.setLineWidth(8);
    doc.rect(36, 36, pageWidth - 72, pageHeight - 72);

    // Black border
    doc.setDrawColor("#222");
    doc.setLineWidth(4);
    doc.rect(60, 60, pageWidth - 120, pageHeight - 120);

    // Watermark logo/text in center
    doc.setFont("times", "bolditalic");
    doc.setFontSize(80);
    doc.setTextColor("#f5e6b3");
    doc.text("AI Career Guide", pageWidth / 2, pageHeight / 2 + 30, { align: "center", opacity: 0.13 });

    // Title
    doc.setFont("times", "bold");
    doc.setFontSize(54);
    doc.setTextColor("#222");
    doc.text("Certificate of Completion", pageWidth / 2, 170, { align: "center" });

    // Decorative gold line
    doc.setDrawColor("#FFD700");
    doc.setLineWidth(3);
    doc.line(pageWidth / 2 - 220, 190, pageWidth / 2 + 220, 190);

    // Subtitle
    doc.setFont("times", "italic");
    doc.setFontSize(28);
    doc.setTextColor("#444");
    doc.text("This is to certify that", pageWidth / 2, 240, { align: "center" });

    // Name (centered, blue, bold)
    doc.setFont("helvetica", "bold");
    doc.setFontSize(44);
    doc.setTextColor("#1976d2");
    doc.text(userName, pageWidth / 2, 295, { align: "center" });

    // Achievement
    doc.setFont("times", "normal");
    doc.setFontSize(26);
    doc.setTextColor("#222");
    doc.text(
      "has successfully completed the AI Career Learning Path.",
      pageWidth / 2,
      340,
      { align: "center" }
    );

    // Date (centered)
    doc.setFontSize(20);
    doc.setTextColor("#444");
    doc.text(
      `Date: ${new Date().toLocaleDateString()}`,
      pageWidth / 2,
      390,
      { align: "center" }
    );

    // Certificate ID for authenticity
    const certId = "CG-" + Math.floor(Math.random() * 1000000);
    doc.setFont("courier", "normal");
    doc.setFontSize(13);
    doc.setTextColor("#888");
    doc.text(`Certificate ID: ${certId}`, pageWidth / 2, pageHeight - 80, { align: "center" });

    // --- Removed Gold seal with white checkmark (bottom left) ---
    // doc.setFillColor("#FFD700");
    // doc.circle(110, pageHeight - 110, 40, "F");
    // doc.setFont("helvetica", "bold");
    // doc.setFontSize(38);
    // doc.setTextColor("#fff");
    // doc.text("✓", 110, pageHeight - 100, { align: "center" });

    // Signature line (bottom right) -- removed blue line above signature
    // doc.setDrawColor("#1976d2");
    // doc.setLineWidth(1.5);
    // doc.line(pageWidth - 260, pageHeight - 120, pageWidth - 100, pageHeight - 120);

    // Signature text (handwritten style)
    doc.setFont("times", "italic");
    doc.setFontSize(22);
    doc.setTextColor("#1976d2");
    doc.text(
      "Salman Shaik",
      pageWidth - 180,
      pageHeight - 100,
      { align: "center" }
    );
    doc.setFontSize(14);
    doc.setTextColor("#444");
    doc.text(
      "CEO, Co-Founder",
      pageWidth - 180,
      pageHeight - 80,
      { align: "center" }
    );

    doc.save("Career_Certificate.pdf");
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card className="p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">AI-Powered Learning Path</h2>
        <form onSubmit={handleSubmit} className="form-section">
          <div className="form-group">
            <label className="form-label">Career Goal</label>
            <input
              name="goal"
              placeholder="e.g., Data Scientist"
              value={form.goal}
              onChange={handleChange}
              required
              className="input-field"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Skills</label>
            <input
              name="skills"
              placeholder="Comma separated, e.g., Python, SQL, Statistics"
              value={form.skills}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Interests</label>
            <input
              name="interests"
              placeholder="Comma separated, e.g., AI, Data, Finance"
              value={form.interests}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Assessment Score (%)</label>
            <input
              name="score"
              placeholder="Auto from Assessment"
              value={score}
              onChange={e => setScore(e.target.value)}
              readOnly
              className="input-field"
            />
          </div>
          <Button type="submit" disabled={loading} loading={loading} className="w-full py-3 text-lg font-semibold">
            {loading ? "Generating..." : "Generate Learning Path"}
          </Button>
        </form>
      </Card>
      {error && <div style={{ color: "#ff5252" }}>{error}</div>}
      {/* Render steps as checklist */}
      {steps.length > 0 && (
        <>
          <div style={{ margin: "10px 0" }}>
            <div style={{ background: "#eee", height: 16, borderRadius: 8 }}>
              <div
                style={{
                  width: progress + "%",
                  background: "#4caf50",
                  height: "100%",
                  borderRadius: 8,
                  transition: "width 0.4s",
                }}
              />
            </div>
            <div style={{ fontSize: 15, marginTop: 3, color: "#fff" }}>{progress}% complete</div>
          </div>
          <ul style={{ padding: 0, listStyle: "none", marginTop: 24 }}>
            {steps.map((step) => (
              <li
                key={step.id}
                style={{
                  margin: "18px 0",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  fontSize: 17,
                  color: step.done ? "#b0bec5" : "#fff",
                }}
              >
                <div style={{ display: "flex", alignItems: "center" }}>
                  <input
                    type="checkbox"
                    checked={step.done}
                    onChange={() => markDone(step.id)}
                    style={{ marginRight: 12, width: 18, height: 18 }}
                  />
                  <span
                    style={{
                      textDecoration: step.done ? "line-through" : "none",
                      color: step.done ? "#b0bec5" : "#fff",
                      transition: "color 0.2s",
                    }}
                  >
                    {step.title}
                  </span>
                </div>
                {/* Enhanced resource card */}
                <div
                  style={{
                    background: "#181c23",
                    borderRadius: 8,
                    marginTop: 10,
                    padding: "12px 18px",
                    boxShadow: "0 2px 8px #00000022",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    border: "1px solid #23272f",
                    width: "100%",
                    maxWidth: 480,
                  }}
                >
                  <span style={{ color: "#00bcd4", fontWeight: 600, fontSize: 15 }}>
                    Resource:
                  </span>
                  {step.resource && step.resource.url ? (
                    <a
                      href={step.resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: "#00bcd4",
                        fontSize: 16,
                        fontWeight: 500,
                        textDecoration: "underline",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        transition: "color 0.2s",
                        wordBreak: "break-word"
                      }}
                    >
                      {/* Clean up the title */}
                      {(step.resource.title || "Online Material")
                        .replace(/\*\*Title:\*\*/i, "")
                        .replace(/\*\*URL:\*\*/i, "")
                        .replace(/Title:/i, "")
                        .replace(/URL:/i, "")
                        .replace(/^\s*|\s*$/g, "")
                      }
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#00bcd4"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ marginLeft: 2 }}
                      >
                        <path d="M18 13v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  ) : (
                    <span style={{ color: "#f44336", fontSize: 15 }}>
                      No resource found
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
          {progress === 100 && (
            <div style={{ color: "#4caf50", fontWeight: "bold", marginTop: 15 }}>
              🎉 Congratulations! You've completed your learning path!
              <br />
              <button
                style={{
                  marginTop: 18,
                  background: "#00bcd4",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  padding: "10px 28px",
                  fontWeight: 600,
                  fontSize: 17,
                  cursor: "pointer",
                  minWidth: 0,
                  display: "inline-block"
                }}
                onClick={handleDownloadCertificate}
              >
                Download Certificate
              </button>
            </div>
          )}
        </>
      )}
      {/* If backend returns markdown string */}
      {rawResponse && (
        <div
          style={{ marginTop: 24, color: "#e0e0e0" }}
          dangerouslySetInnerHTML={{ __html: marked.parse(rawResponse) }}
        />
      )}
    </div>
  );
}
