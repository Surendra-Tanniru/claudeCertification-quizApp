import React, { useState } from "react";
import { ClaudeQuestion, DifficultyLevel, QuestionCategory } from "../types";
import {
  BookOpen,
  CheckCircle2,
  XCircle,
  Filter,
  Search,
  Sparkles,
  HelpCircle,
  ArrowRight,
  RotateCcw
} from "lucide-react";

interface PracticeModeProps {
  questions: ClaudeQuestion[];
  onOpenTutorWithQuestion: (q: string) => void;
}

export const PracticeMode: React.FC<PracticeModeProps> = ({
  questions,
  onOpenTutorWithQuestion,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<QuestionCategory | "All">("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  // Filter Questions
  const filteredQuestions = questions.filter((q) => {
    const matchesCategory = selectedCategory === "All" || q.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === "All" || q.difficulty_level === selectedDifficulty;
    const matchesSearch =
      searchQuery.trim() === "" ||
      q.question_text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.explanation.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesDifficulty && matchesSearch;
  });

  const currentQ = filteredQuestions[currentIndex] || filteredQuestions[0];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const categories: (QuestionCategory | "All")[] = [
    "All",
    "Claude Model Family",
    "Prompt Engineering",
    "Messages API & SDK",
    "Prompt Caching",
    "Enterprise & Security",
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header & Controls */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              Anthropic Certification Domain Practice
            </h2>
            <p className="text-xs text-slate-500">
              Instant feedback practice with technical explanation breakdowns citing official Anthropic specs.
            </p>
          </div>

          <span className="px-3 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-lg text-xs font-semibold">
            {filteredQuestions.length} Questions Available
          </span>
        </div>

        {/* Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          {/* Category Filter */}
          <div>
            <label className="text-[11px] font-semibold text-slate-600 block mb-1">
              Filter Domain Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value as any);
                setCurrentIndex(0);
                setIsAnswered(false);
                setSelectedOption(null);
              }}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-indigo-600"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty Filter */}
          <div>
            <label className="text-[11px] font-semibold text-slate-600 block mb-1">
              Difficulty Level
            </label>
            <select
              value={selectedDifficulty}
              onChange={(e) => {
                setSelectedDifficulty(e.target.value as any);
                setCurrentIndex(0);
                setIsAnswered(false);
                setSelectedOption(null);
              }}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-indigo-600"
            >
              <option value="All">All Difficulties</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          {/* Search Box */}
          <div>
            <label className="text-[11px] font-semibold text-slate-600 block mb-1">
              Search Question Keywords
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search prompt caching, prefill, etc..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentIndex(0);
                  setIsAnswered(false);
                  setSelectedOption(null);
                }}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-indigo-600 placeholder-slate-400"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            </div>
          </div>
        </div>
      </div>

      {/* QUESTION CARD */}
      {filteredQuestions.length > 0 && currentQ ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs relative">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <span className="text-xs font-semibold text-slate-500">
              Question {currentIndex + 1} of {filteredQuestions.length}
            </span>

            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-medium border border-indigo-200">
                {currentQ.category}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 text-xs font-medium uppercase tracking-wider border border-purple-200">
                {currentQ.difficulty_level}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 leading-snug">
              {currentQ.question_text}
            </h3>

            {currentQ.code_snippet && (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 overflow-x-auto text-xs font-mono text-amber-300 leading-relaxed">
                <pre>{currentQ.code_snippet}</pre>
              </div>
            )}
          </div>

          {/* Options */}
          <div className="space-y-3">
            {currentQ.options.map((optText, optIdx) => {
              const isSelected = selectedOption === optIdx;
              const isCorrect = optIdx === currentQ.correct_option_index;

              let style = "bg-white hover:bg-slate-50 border-slate-200 text-slate-700";

              if (isAnswered) {
                if (isCorrect) {
                  style = "bg-emerald-50 border-2 border-emerald-600 text-emerald-900 font-semibold";
                } else if (isSelected && !isCorrect) {
                  style = "bg-rose-50 border-2 border-rose-500 text-rose-900 font-semibold";
                } else {
                  style = "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
                }
              }

              return (
                <button
                  key={optIdx}
                  onClick={() => handleSelectOption(optIdx)}
                  disabled={isAnswered}
                  className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm transition-all flex items-start justify-between gap-3 cursor-pointer ${style}`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                        isAnswered && isCorrect
                          ? "bg-emerald-600 text-white"
                          : isAnswered && isSelected && !isCorrect
                          ? "bg-rose-600 text-white"
                          : "bg-slate-100 text-slate-600 border border-slate-200"
                      }`}
                    >
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span className="leading-relaxed">{optText}</span>
                  </div>

                  {isAnswered && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  {isAnswered && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Box (Visible after answering) */}
          {isAnswered && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-indigo-700 flex items-center gap-1.5 text-sm">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  Anthropic Technical Rationale & Breakdown:
                </span>
                <button
                  onClick={() => onOpenTutorWithQuestion(currentQ.question_text)}
                  className="text-[11px] text-indigo-600 hover:text-indigo-800 font-semibold underline flex items-center gap-1 cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Deep explanation from AI Tutor</span>
                </button>
              </div>

              <p className="text-slate-700 leading-relaxed text-xs sm:text-sm">
                {currentQ.explanation}
              </p>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-xs transition cursor-pointer"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500 space-y-3 shadow-xs">
          <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-sm">No questions match your current filter selection.</p>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSelectedDifficulty("All");
              setSearchQuery("");
            }}
            className="text-xs text-indigo-600 hover:underline font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};
