import React, { useRef, useState } from "react";
import { uploadResume } from "../../services/api";
import { marked } from "marked"; // <-- Import marked
import ScoreCircle from "./ScoreCircle";
import { Card, Button } from "../common";

export default function ResumeUpload() {
  const fileInput = useRef();
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(null);

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setFileName(e.dataTransfer.files[0].name);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setFileName(e.target.files[0].name);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    setResult("");
    setScore(null); // Reset score
    if (!file) {
      setResult("No file selected.");
      return;
    }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("resume", file);

      const res = await uploadResume(formData);
      setResult(res.data.analysis);
      setScore(res.data.score); // <-- Set the score from backend
    } catch (err) {
      console.error("Upload error:", err);
      setResult("Analysis failed. " + (err.response?.data?.error || err.message || ""));
    }
    setLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <Card className="p-8 text-center">
        <div className="text-4xl text-gray-400 mb-2">📄</div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Resume Analyzer</h2>
        <div className="text-gray-600 dark:text-gray-300 text-base mt-2 mb-6">Get AI-powered feedback to improve your resume's effectiveness</div>
        <div
          onClick={() => fileInput.current.click()}
          onDrop={handleDrop}
          onDragOver={e => e.preventDefault()}
          className="border-2 border-dashed border-gray-300 dark:border-dark-600 rounded-2xl bg-white dark:bg-dark-800 py-12 mx-auto mb-4 w-11/12 max-w-4xl cursor-pointer flex flex-col items-center justify-center hover:border-primary-500 transition"
        >
          <div className="text-5xl mb-3">📁</div>
          <div className="font-semibold text-lg text-gray-900 dark:text-white">{fileName ? fileName : "Upload Your Resume"}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">Support PDF, DOC, DOCX files up to 5MB</div>
          <input
            ref={fileInput}
            type="file"
            accept=".pdf,.doc,.docx"
            style={{ display: "none" }}
            onChange={handleFileChange}
          />
        </div>
        <Button onClick={handleUpload} disabled={loading} loading={loading} className="mt-2 px-7">{loading ? "Analyzing..." : "Analyze"}</Button>
      </Card>
      {result && (
        <Card className="p-6 mt-6 relative text-left">
          {score !== null && <ScoreCircle score={score} />}
          <h4 className="text-primary-500 font-semibold mb-3">AI Resume Feedback:</h4>
          <div
            dangerouslySetInnerHTML={{ __html: marked.parse(result) }}
            className="text-gray-800 dark:text-gray-200 leading-7"
            style={{ wordBreak: 'break-word' }}
          />
        </Card>
      )}
    </div>
  );
}
