import React from "react";
import { ActiveTab } from "../types";
import {
  Award,
  BookOpen,
  Code2,
  Cpu,
  Layers,
  Sparkles,
  Smartphone,
  BarChart2,
  HelpCircle
} from "lucide-react";

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  questionCount: number;
  readinessScore: number;
  onOpenTutor: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  questionCount,
  readinessScore,
  onOpenTutor,
}) => {
  const navItems: { id: ActiveTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: "dashboard", label: "Dashboard", icon: BarChart2 },
    { id: "exam", label: "Exam Simulator", icon: Award },
    { id: "practice", label: "Domain Practice", icon: BookOpen },
    { id: "flashcards", label: "Flashcards", icon: Layers },
    { id: "generator", label: "AI Generator", icon: Sparkles },
    { id: "android_preview", label: "Mobile App", icon: Smartphone },
  ];

  return (
    <header className="bg-white border-b border-slate-200 text-slate-800 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold shadow-sm">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-semibold text-lg text-slate-800 tracking-tight">
                  Claude <span className="text-indigo-600 font-bold">CertPrep</span>
                </h1>
                <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  Anthropic Standard
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">
                LLM Engineering & API Architect Certification Engine
              </p>
            </div>
          </div>

          {/* Quick Metrics & Tutor CTA */}
          <div className="flex items-center gap-3">
            {/* Readiness Meter */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs">
              <span className="text-slate-500 font-medium">Exam Readiness:</span>
              <span
                className={`font-bold ${
                  readinessScore >= 85
                    ? "text-emerald-600"
                    : readinessScore >= 65
                    ? "text-amber-600"
                    : "text-rose-600"
                }`}
              >
                {readinessScore}%
              </span>
            </div>

            {/* Question Bank Badge */}
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium">
              <Code2 className="w-3.5 h-3.5 text-indigo-600" />
              <span>{questionCount} MCQs Loaded</span>
            </div>

            {/* AI Tutor Button */}
            <button
              onClick={onOpenTutor}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition shadow-sm cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Ask Claude Tutor</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="flex items-center space-x-1 overflow-x-auto pb-2 scrollbar-none pt-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700 border border-indigo-200 font-semibold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-indigo-600" : "text-slate-500"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
