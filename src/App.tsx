import React, { useState, useEffect } from "react";
import { ActiveTab, ClaudeQuestion, ExamSession } from "./types";
import { INITIAL_QUESTIONS } from "./data/claudeQuestions";
import { Navbar } from "./components/Navbar";
import { AnalyticsDashboard } from "./components/AnalyticsDashboard";
import { ExamSimulator } from "./components/ExamSimulator";
import { PracticeMode } from "./components/PracticeMode";
import { FlashcardMode } from "./components/FlashcardMode";
import { AiQuestionGenerator } from "./components/AiQuestionGenerator";
import { AndroidFramePreview } from "./components/AndroidFramePreview";
import { AiTutorModal } from "./components/AiTutorModal";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("dashboard");
  const [questions, setQuestions] = useState<ClaudeQuestion[]>(() => {
    const saved = localStorage.getItem("claude_questions_bank");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Merge parsed questions with INITIAL_QUESTIONS to ensure all default questions exist
          const parsedIds = new Set(parsed.map((q: ClaudeQuestion) => q.id));
          const missingInitial = INITIAL_QUESTIONS.filter((q) => !parsedIds.has(q.id));
          return [...parsed, ...missingInitial];
        }
      } catch (e) {
        console.error("Failed to parse saved questions", e);
      }
    }
    return INITIAL_QUESTIONS;
  });

  const [examHistory, setExamHistory] = useState<ExamSession[]>(() => {
    const saved = localStorage.getItem("claude_exam_history");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse exam history", e);
      }
    }
    return [];
  });

  // Tutor modal state
  const [isTutorOpen, setIsTutorOpen] = useState(false);
  const [tutorQuestion, setTutorQuestion] = useState("");

  // Save questions when changed
  useEffect(() => {
    localStorage.setItem("claude_questions_bank", JSON.stringify(questions));
  }, [questions]);

  // Save exam history when changed
  useEffect(() => {
    localStorage.setItem("claude_exam_history", JSON.stringify(examHistory));
  }, [examHistory]);

  // Calculate readiness score
  const readinessScore = React.useMemo(() => {
    if (examHistory.length === 0) return 70; // baseline for initial study
    const latest3 = examHistory.slice(-3);
    const avg = latest3.reduce((acc, curr) => acc + curr.percentage, 0) / latest3.length;
    return Math.min(100, Math.max(30, Math.round(avg)));
  }, [examHistory]);

  const handleAddQuestions = (newQs: ClaudeQuestion[]) => {
    setQuestions((prev) => [...newQs, ...prev]);
  };

  const handleCompleteExam = (session: ExamSession) => {
    setExamHistory((prev) => [session, ...prev]);
  };

  const handleOpenTutorWithQuestion = (qText: string) => {
    setTutorQuestion(qText);
    setIsTutorOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-indigo-500 selection:text-white flex flex-col">
      {/* Navbar Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        questionCount={questions.length}
        readinessScore={readinessScore}
        onOpenTutor={() => {
          setTutorQuestion("Explain Anthropic Messages API prompt caching breakpoints and minimum token requirements.");
          setIsTutorOpen(true);
        }}
      />

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {activeTab === "dashboard" && (
          <AnalyticsDashboard
            questions={questions}
            examHistory={examHistory}
            readinessScore={readinessScore}
            setActiveTab={setActiveTab}
            onStartExam={() => setActiveTab("exam")}
          />
        )}

        {activeTab === "exam" && (
          <ExamSimulator
            questions={questions}
            onCompleteExam={handleCompleteExam}
            onOpenTutorWithQuestion={handleOpenTutorWithQuestion}
          />
        )}

        {activeTab === "practice" && (
          <PracticeMode
            questions={questions}
            onOpenTutorWithQuestion={handleOpenTutorWithQuestion}
          />
        )}

        {activeTab === "flashcards" && (
          <FlashcardMode
            questions={questions}
            onOpenTutorWithQuestion={handleOpenTutorWithQuestion}
          />
        )}

        {activeTab === "generator" && (
          <AiQuestionGenerator onAddQuestions={handleAddQuestions} />
        )}

        {activeTab === "android_preview" && (
          <AndroidFramePreview questions={questions} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            Claude Certification Prep & Practice Engine • Official Anthropic Specs
          </div>
          <div className="text-slate-600 font-medium">
            {questions.length} Questions in Active Storage • Mobile & Web App
          </div>
        </div>
      </footer>

      {/* AI Tutor Modal */}
      <AiTutorModal
        isOpen={isTutorOpen}
        onClose={() => setIsTutorOpen(false)}
        initialQuestion={tutorQuestion}
      />
    </div>
  );
}
