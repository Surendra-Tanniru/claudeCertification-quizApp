import React from "react";
import { ClaudeQuestion, ExamSession, QuestionCategory, ActiveTab } from "../types";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Sparkles,
  TrendingUp,
  Brain,
  Zap,
  Target,
  Smartphone
} from "lucide-react";

interface AnalyticsDashboardProps {
  questions: ClaudeQuestion[];
  examHistory: ExamSession[];
  readinessScore: number;
  setActiveTab: (tab: ActiveTab) => void;
  onStartExam: () => void;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({
  questions,
  examHistory,
  readinessScore,
  setActiveTab,
  onStartExam,
}) => {
  const categories: QuestionCategory[] = [
    "Claude Model Family",
    "Prompt Engineering",
    "Messages API & SDK",
    "Prompt Caching",
    "Enterprise & Security",
  ];

  // Calculate category questions counts
  const categoryCounts = categories.map((cat) => {
    const total = questions.filter((q) => q.category === cat).length;
    return { category: cat, total };
  });

  // Calculate total exam stats
  const totalExams = examHistory.length;
  const avgScore =
    totalExams > 0
      ? Math.round(
          examHistory.reduce((acc, curr) => acc + curr.percentage, 0) / totalExams
        )
      : 0;

  const passedExams = examHistory.filter((e) => e.passed).length;

  return (
    <div className="space-y-6">
      {/* Top Banner Hero */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold">
              <Zap className="w-3.5 h-3.5 text-indigo-600" />
              Anthropic Certified LLM Architect Prep
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
              Master the Claude Ecosystem & API Engineering
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
              Comprehensive exam simulation and question bank covering Claude 3.7 Sonnet extended thinking,
              Messages API, prompt caching, prefilling, XML tags, and cloud deployments on Bedrock & Vertex AI.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={onStartExam}
                className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-lg transition shadow-xs cursor-pointer"
              >
                <Award className="w-4 h-4" />
                <span>Start Full Exam Simulation</span>
              </button>
              <button
                onClick={() => setActiveTab("practice")}
                className="flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-medium text-sm rounded-lg transition cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-indigo-600" />
                <span>Practice by Domain</span>
              </button>
            </div>
          </div>

          {/* Score Readiness Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col items-center text-center shadow-xs">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">
              Certification Readiness
            </span>
            <div className="relative flex items-center justify-center w-28 h-28 my-1">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-200"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className={
                    readinessScore >= 80
                      ? "text-emerald-500"
                      : readinessScore >= 60
                      ? "text-indigo-600"
                      : "text-rose-500"
                  }
                  strokeDasharray={`${readinessScore}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <span className="absolute text-2xl font-bold text-slate-900">
                {readinessScore}%
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-2 font-medium">
              {readinessScore >= 80
                ? "Ready for Anthropic Certification."
                : readinessScore >= 60
                ? "Good progress. Review weak domains."
                : "Keep practicing questions."}
            </p>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-3 shadow-xs">
          <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
            <Brain className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-bold text-slate-800">{questions.length}</div>
            <div className="text-xs text-slate-500 font-medium">Total MCQs Bank</div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-3 shadow-xs">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-bold text-slate-800">{totalExams}</div>
            <div className="text-xs text-slate-500 font-medium">Mock Exams Completed</div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-3 shadow-xs">
          <div className="w-10 h-10 rounded-lg bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-bold text-slate-800">{avgScore}%</div>
            <div className="text-xs text-slate-500 font-medium">Average Exam Score</div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-3 shadow-xs">
          <div className="w-10 h-10 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-bold text-slate-800">{passedExams}</div>
            <div className="text-xs text-slate-500 font-medium">Passed Exams (≥75%)</div>
          </div>
        </div>
      </div>

      {/* Domain Breakdown & Quick Tools Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Domain Distribution */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-slate-800 text-sm flex items-center gap-2">
              <Target className="w-4 h-4 text-indigo-600" />
              Anthropic Certification Domain Coverage
            </h3>
            <span className="text-xs text-slate-500">
              5 Core Syllabus Domains
            </span>
          </div>

          <div className="space-y-3">
            {categoryCounts.map((cat) => {
              const percentage = Math.round((cat.total / questions.length) * 100) || 0;
              return (
                <div key={cat.category} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-slate-700">{cat.category}</span>
                    <span className="text-slate-500">
                      {cat.total} questions ({percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Practice & Mobile Tools */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-xs">
          <h3 className="font-semibold text-slate-800 text-sm flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-indigo-600" />
            Quick Practice & Tools
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Enhance your prep with custom AI question generation or experience the interactive mobile app view.
          </p>

          <div className="space-y-2.5 pt-1">
            <button
              onClick={() => setActiveTab("generator")}
              className="w-full flex items-center justify-between p-3 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs text-slate-800 font-medium transition cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>AI Custom Question Generator</span>
              </div>
              <span className="text-slate-400">Generate →</span>
            </button>

            <button
              onClick={() => setActiveTab("android_preview")}
              className="w-full flex items-center justify-between p-3 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs text-slate-800 font-medium transition cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Smartphone className="w-4 h-4 text-sky-600" />
                <span>Interactive Mobile App</span>
              </div>
              <span className="text-slate-400">Open App →</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
