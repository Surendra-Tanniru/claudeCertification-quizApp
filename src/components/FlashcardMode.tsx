import React, { useState } from "react";
import { ClaudeQuestion, DifficultyLevel } from "../types";
import {
  Layers,
  RotateCw,
  ArrowLeft,
  ArrowRight,
  HelpCircle,
  Filter,
  BarChart2
} from "lucide-react";

interface FlashcardModeProps {
  questions: ClaudeQuestion[];
  onOpenTutorWithQuestion: (q: string) => void;
}

export const FlashcardMode: React.FC<FlashcardModeProps> = ({
  questions,
  onOpenTutorWithQuestion,
}) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | "All">("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredCards, setMasteredCards] = useState<Record<string, boolean>>({});

  // Filter questions by difficulty
  const filteredQuestions = questions.filter((q) => {
    return selectedDifficulty === "All" || q.difficulty_level === selectedDifficulty;
  });

  const currentQ = filteredQuestions[currentIndex] || filteredQuestions[0];

  const handleDifficultyChange = (level: DifficultyLevel | "All") => {
    setSelectedDifficulty(level);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleNext = () => {
    setIsFlipped(false);
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const handlePrev = () => {
    setIsFlipped(false);
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else {
      setCurrentIndex(filteredQuestions.length - 1);
    }
  };

  const handleToggleMastered = (id: string) => {
    setMasteredCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Counts for difficulty levels
  const getCount = (level: DifficultyLevel | "All") => {
    if (level === "All") return questions.length;
    return questions.filter((q) => q.difficulty_level === level).length;
  };

  const levels: { id: DifficultyLevel | "All"; label: string }[] = [
    { id: "All", label: "All Levels" },
    { id: "beginner", label: "Beginner" },
    { id: "intermediate", label: "Intermediate" },
    { id: "advanced", label: "Advanced" },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Header & Level Selection Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-800">
            <Layers className="w-5 h-5 text-indigo-600" />
            <h2 className="font-semibold text-sm">Flashcard Memory Drill</h2>
          </div>
          {filteredQuestions.length > 0 && (
            <span className="text-xs text-slate-500 font-mono">
              Card {currentIndex + 1} of {filteredQuestions.length}
            </span>
          )}
        </div>

        {/* Expertise Level Selector Buttons */}
        <div className="pt-2 border-t border-slate-100 flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 mr-1">
            <BarChart2 className="w-3.5 h-3.5 text-slate-400" />
            Expertise Level:
          </span>

          {levels.map((lvl) => {
            const isActive = selectedDifficulty === lvl.id;
            const count = getCount(lvl.id);
            return (
              <button
                key={lvl.id}
                onClick={() => handleDifficultyChange(lvl.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200"
                }`}
              >
                <span>{lvl.label}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                    isActive
                      ? "bg-indigo-500 text-white"
                      : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {!currentQ || filteredQuestions.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-4 shadow-xs">
          <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <Filter className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-800">No Flashcards Found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            There are no flashcards available for the selected expertise level (
            <span className="capitalize font-semibold">{selectedDifficulty}</span>).
          </p>
          <button
            onClick={() => handleDifficultyChange("All")}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition cursor-pointer"
          >
            Show All Levels
          </button>
        </div>
      ) : (
        <>
          {/* FLASHCARD INTERACTIVE CONTAINER */}
          <div className="perspective-1000 min-h-[380px]">
            <div
              onClick={() => setIsFlipped(!isFlipped)}
              className={`w-full h-full min-h-[380px] rounded-2xl border-2 transition-all duration-300 cursor-pointer p-6 sm:p-8 flex flex-col justify-between shadow-xs relative select-none ${
                isFlipped
                  ? "bg-indigo-50/40 border-indigo-400"
                  : "bg-white border-slate-200 hover:border-indigo-300"
              }`}
            >
              {/* Top Info Bar */}
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-200">
                    {currentQ.category}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] uppercase tracking-wider font-bold border border-slate-200">
                    {currentQ.difficulty_level}
                  </span>
                </div>

                <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                  <RotateCw className="w-3.5 h-3.5 text-indigo-600" />
                  {isFlipped ? "Click to Flip (Question)" : "Click to Flip (Answer)"}
                </span>
              </div>

              {/* Card Content Body */}
              {!isFlipped ? (
                /* FRONT: QUESTION */
                <div className="py-6 space-y-4 my-auto">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                    {currentQ.question_text}
                  </h3>

                  {currentQ.code_snippet && (
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs font-mono text-amber-300 overflow-x-auto">
                      <pre>{currentQ.code_snippet}</pre>
                    </div>
                  )}
                </div>
              ) : (
                /* BACK: ANSWER & EXPLANATION */
                <div className="py-4 space-y-4 my-auto animate-fadeIn">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider block">
                      Correct Answer:
                    </span>
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold text-sm">
                      {String.fromCharCode(65 + currentQ.correct_option_index)}.{" "}
                      {currentQ.options[currentQ.correct_option_index]}
                    </div>
                  </div>

                  <div className="space-y-1 pt-1">
                    <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider block">
                      Official Technical Rationale:
                    </span>
                    <p className="text-xs text-slate-700 leading-relaxed bg-white border border-slate-200 p-3.5 rounded-xl">
                      {currentQ.explanation}
                    </p>
                  </div>
                </div>
              )}

              {/* Bottom Flip Hint & Mastered Toggle */}
              <div className="flex items-center justify-between border-t border-slate-200 pt-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleMastered(currentQ.id);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    masteredCards[currentQ.id]
                      ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                      : "bg-slate-100 text-slate-600 border-slate-200"
                  }`}
                >
                  {masteredCards[currentQ.id] ? "✓ Card Mastered" : "Mark as Mastered"}
                </button>

                {isFlipped && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenTutorWithQuestion(currentQ.question_text);
                    }}
                    className="text-xs text-indigo-600 font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    Ask AI Tutor
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handlePrev}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-medium transition cursor-pointer shadow-xs"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous Card</span>
            </button>

            <button
              onClick={() => setIsFlipped(!isFlipped)}
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-indigo-700 font-semibold text-xs border border-slate-200 transition cursor-pointer"
            >
              Flip Card
            </button>

            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition cursor-pointer shadow-xs"
            >
              <span>Next Card</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

