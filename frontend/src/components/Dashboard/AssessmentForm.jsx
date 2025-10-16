import { useState } from "react";
import { submitAssessment } from "../../services/api";
import { marked } from "marked";
import { Card, Button } from "../common";

function parseMCQs(mcqText) {
  // Split by Qn: and filter out empty
  const blocks = mcqText.split(/Q\d+:/).filter(Boolean);
  const questions = [];

  blocks.forEach((block) => {
    // Match question (until first option)
    const questionMatch = block.match(/^(.*?)(?:\n|$)A\)/s);
    let question = "";
    if (questionMatch) {
      question = questionMatch[1]
        .replace(/\*\*/g, "")
        .replace(/^[\s:*-]+/, "") // Remove leading symbols
        .trim();
    } else {
      // fallback: first line
      question = block.split("\n")[0].replace(/\*\*/g, "").trim();
    }

    // Ignore empty or invalid questions
    if (!question || question === "**") return;

    // Match options
    const options = {};
    const optionMatches = [...block.matchAll(/([A-D])\)\s*(.*?)(?=\n[A-D]\)|\nAnswer:|\n?$)/gs)];
    optionMatches.forEach((m) => {
      options[m[1]] = m[2].replace(/\*\*/g, "").trim();
    });

    // Match answer
    const answerMatch = block.match(/Answer:\s*([A-D])/);
    const answer = answerMatch ? answerMatch[1] : "";

    questions.push({ question, options, answer, userAnswer: "" });
  });

  return questions;
}

export default function AssessmentForm() {
  const [form, setForm] = useState({
    skills: "",
    interests: "",
    goals: "",
  });
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState("");
  const [mcqs, setMcqs] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuggestions("");
    setMcqs([]);
    setShowResults(false);
    setScore(null);
    try {
      const token = localStorage.getItem("jwt");
      const data = { ...form };
      const res = await submitAssessment(data, token);
      setSuggestions(res.data.suggestions);

      // Parse MCQs
      if (res.data.mcqs) {
        setMcqs(parseMCQs(res.data.mcqs));
      }
    } catch (err) {
      setSuggestions("Failed to get suggestions.");
    }
    setLoading(false);
  };

  // Handle MCQ answer selection
  const handleMCQChange = (idx, value) => {
    setMcqs((mcqs) =>
      mcqs.map((q, i) => (i === idx ? { ...q, userAnswer: value } : q))
    );
  };

  // Evaluate MCQ answers
  const handleMCQSubmit = (e) => {
    e.preventDefault();
    let correct = 0;
    mcqs.forEach((q) => {
      if (q.userAnswer && q.userAnswer.toUpperCase() === q.answer.toUpperCase())
        correct++;
    });
    setScore(`${correct} / ${mcqs.length}`);
    setShowResults(true);

    // Save numeric score in localStorage for Learning Path
    const email = localStorage.getItem("email") || "guest";
    localStorage.setItem(`assessment_score_${email}`, Math.round((correct / mcqs.length) * 100));
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <Card className="p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">AI Career Assessment</h2>
        <form onSubmit={handleSubmit} className="form-section">
          <div className="form-group">
            <label className="form-label">Top Skills</label>
            <input
              name="skills"
              placeholder="e.g., Programming, Communication, Problem-solving"
              value={form.skills}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Interests</label>
            <input
              name="interests"
              placeholder="e.g., Technology, Healthcare, Finance"
              value={form.interests}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Career Goals</label>
            <input
              name="goals"
              placeholder="e.g., Become a Data Scientist"
              value={form.goals}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <Button type="submit" disabled={loading} loading={loading} className="w-full py-3 text-lg font-semibold">
            {loading ? "Analyzing..." : "Get Suggestions"}
          </Button>
        </form>
      </Card>
      {/* REMOVE OR COMMENT OUT THIS BLOCK */}
      {/* {suggestions && (
        <div style={{ marginTop: 20 }}>
          <h4 style={{ color: "#00bcd4" }}>Suggestions:</h4>
          <div
            style={{
              color: "#e0e0e0",
              fontFamily: "inherit",
              wordBreak: "break-word",
            }}
            dangerouslySetInnerHTML={{
              __html: marked.parse(
                Array.isArray(suggestions)
                  ? suggestions.join("\n\n")
                  : String(suggestions)
              ),
            }}
          />
        </div>
      )} */}
      {/* MCQ Section */}
      {mcqs.length > 0 && (
        <Card className="p-6 mt-8">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 text-center">Skill-based MCQ Test</h3>
          <form onSubmit={handleMCQSubmit} className="space-y-6">
            {mcqs.map((q, idx) => (
              <Card key={idx} className="p-5">
                <div className="font-semibold mb-3 text-gray-900 dark:text-white" dangerouslySetInnerHTML={{
                  __html: marked.parse(`Q${idx + 1}: ${q.question}`)
                }} />
                <div className="flex flex-col gap-2">
                  {Object.entries(q.options).map(([opt, text]) => (
                    <label key={opt} className={`flex items-center rounded-lg px-4 py-2 border transition ${q.userAnswer === opt ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-500/10' : 'border-gray-300 dark:border-dark-600 bg-white dark:bg-dark-800'} ${showResults ? '' : 'cursor-pointer'}`}>
                      <input
                        type="radio"
                        name={`mcq_${idx}`}
                        value={opt}
                        checked={q.userAnswer === opt}
                        onChange={() => handleMCQChange(idx, opt)}
                        disabled={showResults}
                        className="mr-3 h-5 w-5 text-primary-600 focus:ring-primary-500"
                      />
                      <span className="text-gray-800 dark:text-gray-200"><span className="font-semibold">{opt})</span> {text}</span>
                    </label>
                  ))}
                </div>
                {showResults && (
                  <div className={`mt-3 font-semibold ${q.userAnswer === q.answer ? 'text-green-500' : 'text-red-500'}`}>
                    {q.userAnswer
                      ? q.userAnswer === q.answer
                        ? "Correct!"
                        : `Incorrect. Correct answer: ${q.answer}`
                      : `Correct answer: ${q.answer}`}
                  </div>
                )}
              </Card>
            ))}
            {!showResults && (
              <div className="flex justify-center">
                <Button type="submit" className="px-8 text-base">Submit Answers</Button>
              </div>
            )}
            {showResults && (
              <div className="mt-6 font-bold text-primary-500 text-xl text-center">Your Score: {score}</div>
            )}
          </form>
        </Card>
      )}
    </div>
  );
}
