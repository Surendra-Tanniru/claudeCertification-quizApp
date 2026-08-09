import React, { useState, useEffect } from "react";
import { ClaudeQuestion, ExamSession } from "../types";
import {
  Award,
  CheckCircle2,
  XCircle,
  Clock,
  Flag,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  AlertTriangle,
  Code2,
  BookOpen,
  Filter,
  Check,
  X
} from "lucide-react";

interface ExamSimulatorProps {
  questions: ClaudeQuestion[];
  onCompleteExam: (session: ExamSession) => void;
  onOpenTutorWithQuestion: (q: string) => void;
}

export const ExamSimulator: React.FC<ExamSimulatorProps> = ({
  questions,
  onCompleteExam,
  onOpenTutorWithQuestion,
}) => {
  // Exam Setup state
  const [examStarted, setExamStarted] = useState(false);
  const [examQuestionsCount, setExamQuestionsCount] = useState<number>(15);
  const [examTimeLimitMinutes, setExamTimeLimitMinutes] = useState<number>(20);

  // Active Exam state
  const [activeQuestions, setActiveQuestions] = useState<ClaudeQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<string, boolean>>({});
  const [timeLeftSeconds, setTimeLeftSeconds] = useState<number>(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);

  // Review Filter
  const [reviewFilter, setReviewFilter] = useState<"all" | "incorrect" | "flagged">("all");

  // Timer effect
  useEffect(() => {
    let timer: any;
    if (examStarted && !isSubmitted && timeLeftSeconds > 0) {
      timer = setInterval(() => {
        setTimeLeftSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            handleSubmitExam();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [examStarted, isSubmitted, timeLeftSeconds]);

  // Start Exam
  const handleStartExam = () => {
    // Shuffle or slice questions
    const shuffled = [...questions].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, Math.min(examQuestionsCount, questions.length));
    setActiveQuestions(selected);
    setCurrentIndex(0);
    setUserAnswers({});
    setFlaggedQuestions({});
    setTimeLeftSeconds(examTimeLimitMinutes * 60);
    setIsSubmitted(false);
    setShowConfirmSubmit(false);
    setExamStarted(true);
  };

  // Select Option
  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (isSubmitted) return;
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  // Toggle Flag
  const handleToggleFlag = (questionId: string) => {
    setFlaggedQuestions((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  // Submit Exam
  const handleSubmitExam = () => {
    setIsSubmitted(true);
    setShowConfirmSubmit(false);

    // Calculate score
    let score = 0;
    const categoryBreakdown: Record<string, { correct: number; total: number }> = {};

    activeQuestions.forEach((q) => {
      const selected = userAnswers[q.id];
      const isCorrect = selected === q.correct_option_index;
      if (isCorrect) score += 1;

      if (!categoryBreakdown[q.category]) {
        categoryBreakdown[q.category] = { correct: 0, total: 0 };
      }
      categoryBreakdown[q.category].total += 1;
      if (isCorrect) {
        categoryBreakdown[q.category].correct += 1;
      }
    });

    const percentage = Math.round((score / activeQuestions.length) * 100);
    const timeSpentSeconds = examTimeLimitMinutes * 60 - timeLeftSeconds;

    const session: ExamSession = {
      id: `exam-${Date.now()}`,
      timestamp: new Date().toISOString(),
      mode: "full_exam",
      totalQuestions: activeQuestions.length,
      score,
      percentage,
      passed: percentage >= 75,
      timeSpentSeconds,
      answers: userAnswers,
      categoryBreakdown,
    };

    onCompleteExam(session);
  };

  // Format seconds into MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Setup Screen
  if (!examStarted) {
    return (
      <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mx-auto">
            <Award className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-semibold text-slate-900">
            Anthropic Claude Certification Exam Simulator
          </h2>
          <p className="text-xs text-slate-500 max-w-lg mx-auto">
            Simulate official test conditions: timed execution, randomized questions across all 5 certification domains, and deep explanatory feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
            <label className="text-xs font-semibold text-slate-700 block">
              Number of Exam Questions
            </label>
            <select
              value={examQuestionsCount}
              onChange={(e) => setExamQuestionsCount(Number(e.target.value))}
              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-indigo-600"
            >
              <option value={10}>10 Questions (Quick Check)</option>
              <option value={15}>15 Questions (Standard Mock)</option>
              <option value={20}>20 Questions (Full Mock)</option>
              <option value={Math.min(30, questions.length)}>
                {Math.min(30, questions.length)} Questions (Comprehensive)
              </option>
            </select>
            <p className="text-[11px] text-slate-500">
              Selected from pool of {questions.length} certified questions.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
            <label className="text-xs font-semibold text-slate-700 block">
              Timer Allocation
            </label>
            <select
              value={examTimeLimitMinutes}
              onChange={(e) => setExamTimeLimitMinutes(Number(e.target.value))}
              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-indigo-600"
            >
              <option value={10}>10 Minutes (Strict Speed)</option>
              <option value={20}>20 Minutes (Standard Pace)</option>
              <option value={30}>30 Minutes (Relaxed Mode)</option>
            </select>
            <p className="text-[11px] text-slate-500">
              Auto-submits when timer reaches 00:00.
            </p>
          </div>
        </div>

        {/* Exam Rules Card */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs text-slate-600">
          <div className="font-semibold text-slate-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-indigo-600" />
            Official Exam Parameters & Rules:
          </div>
          <ul className="list-disc list-inside space-y-1 text-slate-600">
            <li>Passing Score threshold: <strong>75%</strong> or higher.</li>
            <li>Questions feature 4 options with exactly ONE correct answer.</li>
            <li>You can flag questions for review and jump between questions freely.</li>
            <li>Comprehensive explanation breakdown provided upon submission.</li>
          </ul>
        </div>

        <button
          onClick={handleStartExam}
          className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition shadow-xs cursor-pointer"
        >
          Begin Certification Exam Now
        </button>
      </div>
    );
  }

  const currentQ = activeQuestions[currentIndex];
  const totalQ = activeQuestions.length;
  const answeredCount = Object.keys(userAnswers).length;

  // Review Filtered Questions
  const filteredReviewQuestions = activeQuestions.filter((q) => {
    if (reviewFilter === "incorrect") {
      return userAnswers[q.id] !== q.correct_option_index;
    }
    if (reviewFilter === "flagged") {
      return flaggedQuestions[q.id];
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Header Bar during Exam */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-200">
            {isSubmitted ? "Exam Result Review" : `Question ${currentIndex + 1} of ${totalQ}`}
          </span>
          {!isSubmitted && (
            <span className="text-xs text-slate-500 font-medium">
              {answeredCount} of {totalQ} Answered
            </span>
          )}
        </div>

        {/* Timer Display */}
        {!isSubmitted ? (
          <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-800 font-mono text-sm font-semibold">
            <Clock className="w-4 h-4 text-indigo-600" />
            <span>{formatTime(timeLeftSeconds)}</span>
          </div>
        ) : (
          <button
            onClick={() => setExamStarted(false)}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold border border-slate-300 cursor-pointer shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5 text-indigo-600" />
            <span>Retake New Exam</span>
          </button>
        )}
      </div>

      {/* QUESTION NAVIGATOR GRID */}
      <div className="bg-white border border-slate-200 rounded-xl p-3 flex flex-wrap items-center gap-2 overflow-x-auto shadow-xs">
        {activeQuestions.map((q, idx) => {
          const isAnswered = userAnswers[q.id] !== undefined;
          const isFlagged = flaggedQuestions[q.id];
          const isCurrent = idx === currentIndex && !isSubmitted;
          const isCorrect = userAnswers[q.id] === q.correct_option_index;

          let btnClass = "bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200";

          if (isSubmitted) {
            btnClass = isCorrect
              ? "bg-emerald-500 text-white border-emerald-600 font-bold"
              : "bg-rose-500 text-white border-rose-600 font-bold";
          } else if (isCurrent) {
            btnClass = "bg-indigo-600 text-white font-bold border-indigo-600 ring-2 ring-indigo-200";
          } else if (isFlagged) {
            btnClass = "bg-purple-100 text-purple-800 border-purple-300 font-semibold";
          } else if (isAnswered) {
            btnClass = "bg-indigo-100 text-indigo-800 border-indigo-200 font-medium";
          }

          return (
            <button
              key={q.id}
              onClick={() => setCurrentIndex(idx)}
              className={`w-8 h-8 rounded-lg border text-xs font-medium flex items-center justify-center transition cursor-pointer relative ${btnClass}`}
            >
              {idx + 1}
              {isFlagged && !isSubmitted && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-purple-600" />
              )}
            </button>
          );
        })}
      </div>

      {/* ACTIVE QUESTION PANEL (Before Submission) */}
      {!isSubmitted && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs relative">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200">
                {currentQ.category}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 border border-purple-200 uppercase tracking-wider">
                {currentQ.difficulty_level}
              </span>
            </div>

            <button
              onClick={() => handleToggleFlag(currentQ.id)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border transition cursor-pointer ${
                flaggedQuestions[currentQ.id]
                  ? "bg-purple-100 text-purple-800 border-purple-300"
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900"
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              <span>{flaggedQuestions[currentQ.id] ? "Flagged for Review" : "Flag for Review"}</span>
            </button>
          </div>

          {/* Question Text */}
          <div className="space-y-4">
            <span className="text-indigo-600 font-bold text-sm block">Question {currentIndex + 1}</span>
            <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 leading-snug">
              {currentQ.question_text}
            </h3>

            {currentQ.code_snippet && (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 overflow-x-auto text-xs font-mono text-amber-300 leading-relaxed">
                <pre>{currentQ.code_snippet}</pre>
              </div>
            )}
          </div>

          {/* Options List */}
          <div className="space-y-3 pt-2">
            {currentQ.options.map((optText, optIdx) => {
              const isSelected = userAnswers[currentQ.id] === optIdx;
              return (
                <button
                  key={optIdx}
                  onClick={() => handleSelectOption(currentQ.id, optIdx)}
                  className={`w-full text-left p-5 rounded-xl border-2 transition-colors flex items-center gap-4 cursor-pointer ${
                    isSelected
                      ? "border-indigo-600 bg-indigo-50 text-indigo-900 font-medium"
                      : "border-slate-200 bg-white hover:border-indigo-200 text-slate-700"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-sm font-medium ${
                      isSelected
                        ? "bg-indigo-600 text-white shadow-xs"
                        : "border border-slate-300 text-slate-500 bg-slate-50"
                    }`}
                  >
                    {String.fromCharCode(65 + optIdx)}
                  </div>
                  <span className="leading-relaxed font-medium">{optText}</span>
                </button>
              );
            })}
          </div>

          {/* Bottom Navigation Buttons */}
          <div className="flex items-center justify-between border-t border-slate-200 pt-6">
            <button
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="px-6 py-2 border border-slate-300 rounded-lg text-slate-600 font-medium hover:bg-slate-50 transition-colors disabled:opacity-40 cursor-pointer text-xs flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {currentIndex < totalQ - 1 ? (
              <button
                onClick={() => setCurrentIndex((prev) => Math.min(totalQ - 1, prev + 1))}
                className="px-8 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 shadow-xs transition-all cursor-pointer text-xs flex items-center gap-2"
              >
                <span>Next Question</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => setShowConfirmSubmit(true)}
                className="px-8 py-2 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 shadow-xs transition-all cursor-pointer text-xs flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Submit Answer</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* SUBMISSION MODAL */}
      {showConfirmSubmit && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md w-full space-y-4 shadow-xl">
            <div className="flex items-center gap-3 text-amber-600">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="text-lg font-bold text-slate-900">Submit Exam Now?</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              You have answered <strong>{answeredCount}</strong> out of <strong>{totalQ}</strong> questions. Unanswered questions will be scored as incorrect.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowConfirmSubmit(false)}
                className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium cursor-pointer"
              >
                Return to Exam
              </button>
              <button
                onClick={handleSubmitExam}
                className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-xs cursor-pointer"
              >
                Confirm & Calculate Score
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EXAM RESULT & EXPLANATION REVIEW SCREEN */}
      {isSubmitted && (
        <div className="space-y-6">
          {/* Result Score Banner */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xs text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-50 border border-slate-200 mx-auto">
              {Math.round((Object.keys(userAnswers).filter((qId) => userAnswers[qId] === activeQuestions.find((q) => q.id === qId)?.correct_option_index).length / totalQ) * 100) >= 75 ? (
                <CheckCircle2 className="w-10 h-10 text-emerald-600" />
              ) : (
                <XCircle className="w-10 h-10 text-rose-600" />
              )}
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">
                {Math.round(
                  (Object.keys(userAnswers).filter(
                    (qId) =>
                      userAnswers[qId] ===
                      activeQuestions.find((q) => q.id === qId)?.correct_option_index
                  ).length /
                    totalQ) *
                    100
                ) >= 75
                  ? "Congratulations! Certification Exam Passed"
                  : "Needs Review - Below 75% Passing Threshold"}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Official Anthropic Certification Standard Passing Benchmark is 75%.
              </p>
            </div>

            <div className="flex items-center justify-center gap-6 pt-2">
              <div className="bg-slate-50 border border-slate-200 rounded-xl px-5 py-3">
                <div className="text-2xl font-bold text-indigo-600">
                  {
                    Object.keys(userAnswers).filter(
                      (qId) =>
                        userAnswers[qId] ===
                        activeQuestions.find((q) => q.id === qId)?.correct_option_index
                    ).length
                  }{" "}
                  / {totalQ}
                </div>
                <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">
                  Correct MCQs
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl px-5 py-3">
                <div className="text-2xl font-bold text-slate-900">
                  {Math.round(
                    (Object.keys(userAnswers).filter(
                      (qId) =>
                        userAnswers[qId] ===
                        activeQuestions.find((q) => q.id === qId)?.correct_option_index
                    ).length /
                      totalQ) *
                      100
                  )}
                  %
                </div>
                <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">
                  Final Score
                </div>
              </div>
            </div>
          </div>

          {/* Review Filter Tabs */}
          <div className="flex items-center justify-between bg-white border border-slate-200 rounded-xl p-3 shadow-xs">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-indigo-600" />
              <span className="text-xs font-semibold text-slate-700">Filter Review:</span>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setReviewFilter("all")}
                className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                  reviewFilter === "all"
                    ? "bg-indigo-600 text-white font-bold"
                    : "bg-slate-100 text-slate-600 hover:text-slate-900"
                }`}
              >
                All ({activeQuestions.length})
              </button>
              <button
                onClick={() => setReviewFilter("incorrect")}
                className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                  reviewFilter === "incorrect"
                    ? "bg-rose-600 text-white font-bold"
                    : "bg-slate-100 text-slate-600 hover:text-slate-900"
                }`}
              >
                Incorrect Only
              </button>
            </div>
          </div>

          {/* DETAILED QUESTIONS REVIEW LIST */}
          <div className="space-y-6">
            {filteredReviewQuestions.map((q, idx) => {
              const selectedOpt = userAnswers[q.id];
              const isCorrect = selectedOpt === q.correct_option_index;

              return (
                <div
                  key={q.id}
                  className={`bg-white border rounded-2xl p-6 space-y-4 shadow-xs ${
                    isCorrect ? "border-emerald-300 bg-emerald-50/10" : "border-rose-300 bg-rose-50/10"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-md bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center">
                        #{idx + 1}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200">
                        {q.category}
                      </span>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                        isCorrect
                          ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                          : "bg-rose-100 text-rose-800 border border-rose-200"
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Correct
                        </>
                      ) : (
                        <>
                          <X className="w-3.5 h-3.5" /> Incorrect
                        </>
                      )}
                    </span>
                  </div>

                  <h4 className="text-base font-semibold text-slate-800 leading-snug">
                    {q.question_text}
                  </h4>

                  {q.code_snippet && (
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 overflow-x-auto text-xs font-mono text-amber-300">
                      <pre>{q.code_snippet}</pre>
                    </div>
                  )}

                  {/* Options List */}
                  <div className="space-y-2">
                    {q.options.map((optText, optIdx) => {
                      const isThisSelected = selectedOpt === optIdx;
                      const isThisCorrect = optIdx === q.correct_option_index;

                      let optStyle = "bg-slate-50 border-slate-200 text-slate-600";
                      if (isThisCorrect) {
                        optStyle = "bg-emerald-50 border-2 border-emerald-600 text-emerald-900 font-medium";
                      } else if (isThisSelected && !isThisCorrect) {
                        optStyle = "bg-rose-50 border-2 border-rose-500 text-rose-900 line-through";
                      }

                      return (
                        <div
                          key={optIdx}
                          className={`p-3 rounded-xl border text-xs flex items-center justify-between ${optStyle}`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="font-bold">{String.fromCharCode(65 + optIdx)}.</span>
                            <span>{optText}</span>
                          </div>
                          {isThisCorrect && (
                            <span className="text-[10px] uppercase font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                              Correct Option
                            </span>
                          )}
                          {isThisSelected && !isThisCorrect && (
                            <span className="text-[10px] uppercase font-bold text-rose-700 bg-rose-100 px-2 py-0.5 rounded">
                              Your Pick
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Official Anthropic Technical Explanation */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
                    <div className="font-bold text-indigo-700 flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-indigo-600" />
                      Official Anthropic Technical Documentation Breakdown:
                    </div>
                    <p className="text-slate-700 leading-relaxed">{q.explanation}</p>

                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={() => onOpenTutorWithQuestion(q.question_text)}
                        className="text-[11px] text-indigo-600 hover:text-indigo-800 font-semibold underline flex items-center gap-1 cursor-pointer"
                      >
                        Ask AI Tutor to explain deeper →
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
