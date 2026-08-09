import React, { useState } from "react";
import { ClaudeQuestion } from "../types";
import {
  Smartphone,
  Wifi,
  Battery,
  Award,
  BookOpen,
  CheckCircle2,
  XCircle,
  RotateCw,
  ChevronRight,
  ArrowLeft
} from "lucide-react";

interface AndroidFramePreviewProps {
  questions: ClaudeQuestion[];
}

export const AndroidFramePreview: React.FC<AndroidFramePreviewProps> = ({
  questions,
}) => {
  const [activeScreen, setActiveScreen] = useState<"home" | "quiz" | "result">("home");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const currentQ = questions[currentIdx] || questions[0];

  const handleSelectOption = (idx: number) => {
    setSelectedOpt(idx);
    if (idx === currentQ.correct_option_index) {
      setScore((prev) => prev + 1);
    }
    setTimeout(() => {
      setSelectedOpt(null);
      if (currentIdx < Math.min(5, questions.length) - 1) {
        setCurrentIdx((prev) => prev + 1);
      } else {
        setActiveScreen("result");
      }
    }, 1200);
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setActiveScreen("home");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* PHONE FRAME CENTERED CONTAINER */}
      <div className="flex justify-center py-2">
        {/* Android Device Outer Body */}
        <div className="w-[360px] h-[720px] bg-slate-900 border-[10px] border-slate-800 rounded-[48px] shadow-xl relative overflow-hidden flex flex-col">
          {/* Punch Hole Camera Notch */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-slate-900 border border-slate-700 z-50 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />
          </div>

          {/* Android System Status Bar */}
          <div className="h-8 bg-slate-900 px-6 pt-2 flex items-center justify-between text-[11px] font-mono text-slate-300 z-40 select-none">
            <span>09:41</span>
            <div className="flex items-center gap-2">
              <Wifi className="w-3 h-3 text-slate-300" />
              <Battery className="w-3.5 h-3.5 text-slate-300" />
            </div>
          </div>

          {/* APP VIEWPORT BODY */}
          <div className="flex-1 bg-slate-50 text-slate-900 p-4 overflow-y-auto flex flex-col justify-between select-none">
            {/* SCREEN 1: HOME DASHBOARD */}
            {activeScreen === "home" && (
              <div className="space-y-5 my-auto">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center mx-auto shadow-xs">
                    <Award className="w-6 h-6" />
                  </div>
                  <h3 className="font-extrabold text-lg text-slate-900">Claude Cert Prep</h3>
                  <p className="text-[11px] text-slate-500">
                    Anthropic Official LLM Exam Practice
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2 text-xs shadow-xs">
                  <div className="flex justify-between font-bold text-slate-800">
                    <span>Syllabus Progress</span>
                    <span className="text-indigo-600">100% Loaded</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-indigo-600 h-full w-full" />
                  </div>
                  <p className="text-[10px] text-slate-500">
                    {questions.length} MCQs loaded & ready.
                  </p>
                </div>

                <button
                  onClick={() => setActiveScreen("quiz")}
                  className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Start Mobile Practice (5 Qs)</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* SCREEN 2: MOBILE QUIZ */}
            {activeScreen === "quiz" && currentQ && (
              <div className="space-y-4 my-auto">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-mono font-semibold">
                    Q {currentIdx + 1} / 5
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-semibold border border-indigo-200">
                    {currentQ.category}
                  </span>
                </div>

                <h4 className="text-xs font-bold leading-relaxed text-slate-900">
                  {currentQ.question_text}
                </h4>

                <div className="space-y-2">
                  {currentQ.options.map((opt, idx) => {
                    const isSelected = selectedOpt === idx;
                    const isCorrect = idx === currentQ.correct_option_index;

                    let btnStyle = "bg-white border-slate-200 text-slate-800 hover:bg-slate-100";
                    if (selectedOpt !== null) {
                      if (isCorrect) btnStyle = "bg-emerald-50 border-2 border-emerald-600 text-emerald-900 font-bold";
                      else if (isSelected) btnStyle = "bg-rose-50 border-2 border-rose-500 text-rose-900 font-bold";
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectOption(idx)}
                        disabled={selectedOpt !== null}
                        className={`w-full text-left p-2.5 rounded-lg border text-[11px] transition flex items-center gap-2 cursor-pointer shadow-xs ${btnStyle}`}
                      >
                        <span className="w-5 h-5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold flex items-center justify-center shrink-0">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="line-clamp-2">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SCREEN 3: MOBILE RESULT */}
            {activeScreen === "result" && (
              <div className="text-center space-y-4 my-auto">
                <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 text-base">Quiz Completed!</h4>
                  <p className="text-xs text-slate-500">Score: {score} / 5</p>
                </div>

                <button
                  onClick={handleRestart}
                  className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs cursor-pointer shadow-xs"
                >
                  Restart Mobile Quiz
                </button>
              </div>
            )}
          </div>

          {/* Android Navigation Gesture Home Bar */}
          <div className="h-5 bg-slate-900 flex items-center justify-center z-40">
            <div className="w-28 h-1 rounded-full bg-slate-600" />
          </div>
        </div>
      </div>
    </div>
  );
};
