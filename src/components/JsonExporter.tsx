import React, { useState } from "react";
import { ClaudeQuestion, DifficultyLevel, QuestionCategory } from "../types";
import {
  FileJson,
  Copy,
  Check,
  Download,
  Filter,
  Code2,
  Smartphone,
  Sparkles
} from "lucide-react";

interface JsonExporterProps {
  questions: ClaudeQuestion[];
}

export const JsonExporter: React.FC<JsonExporterProps> = ({ questions }) => {
  const [selectedCategory, setSelectedCategory] = useState<QuestionCategory | "All">("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | "All">("All");
  const [copied, setCopied] = useState(false);
  const [activeFormat, setActiveFormat] = useState<"json" | "kotlin">("json");

  // Filtered
  const filteredQuestions = questions.filter((q) => {
    const matchesCategory = selectedCategory === "All" || q.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === "All" || q.difficulty_level === selectedDifficulty;
    return matchesCategory && matchesDifficulty;
  });

  // Strict JSON array output conforming strictly to prompt schema:
  // {
  //   "question_text": string,
  //   "options": [string, string, string, string],
  //   "correct_option_index": number,
  //   "explanation": string,
  //   "difficulty_level": "beginner" | "intermediate" | "advanced"
  // }
  const strictJsonOutput = filteredQuestions.map((q) => ({
    question_text: q.question_text,
    options: q.options,
    correct_option_index: q.correct_option_index,
    explanation: q.explanation,
    difficulty_level: q.difficulty_level,
  }));

  const jsonString = JSON.stringify(strictJsonOutput, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `claude_certification_questions_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Sample Kotlin model snippet for Android
  const kotlinModelSnippet = `// Android Kotlin Room / Gson Model Structure
data class ClaudeQuestion(
    @PrimaryKey val id: String = UUID.randomUUID().toString(),
    @SerializedName("question_text") val questionText: String,
    @SerializedName("options") val options: List<String>,
    @SerializedName("correct_option_index") val correctOptionIndex: Int,
    @SerializedName("explanation") val explanation: String,
    @SerializedName("difficulty_level") val difficultyLevel: String
)

// Example Retrofit / Asset Loader Function
fun loadClaudeQuestionsFromAssets(context: Context): List<ClaudeQuestion> {
    val json = context.assets.open("claude_questions.json").bufferedReader().use { it.readText() }
    val type = object : TypeToken<List<ClaudeQuestion>>() {}.type
    return Gson().fromJson(json, type)
}`;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Exporter Header Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center">
              <FileJson className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                JSON Question Bank Exporter & Android Tooling
              </h2>
              <p className="text-xs text-slate-500">
                Exports valid unwrapped JSON array adhering to official TypeScript MCQ schema. Perfect for seed data, database imports, or Android Room model integration.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-xs transition cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? "Copied Raw JSON!" : "Copy Raw JSON"}</span>
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-semibold text-xs transition cursor-pointer shadow-xs"
            >
              <Download className="w-4 h-4 text-emerald-600" />
              <span>Download .json</span>
            </button>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-200 pt-4">
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">
              Filter Domain Category ({filteredQuestions.length} items)
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as any)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-indigo-600"
            >
              <option value="All">All Categories ({questions.length})</option>
              <option value="Claude Model Family">Claude Model Family</option>
              <option value="Prompt Engineering">Prompt Engineering</option>
              <option value="Messages API & SDK">Messages API & SDK</option>
              <option value="Prompt Caching">Prompt Caching</option>
              <option value="Enterprise & Security">Enterprise & Security</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">
              Filter Difficulty Level
            </label>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value as any)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-indigo-600"
            >
              <option value="All">All Difficulties</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </div>
      </div>

      {/* Format Selector Tabs */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setActiveFormat("json")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeFormat === "json"
              ? "bg-indigo-600 text-white shadow-xs"
              : "bg-white border border-slate-200 text-slate-600 hover:text-slate-900"
          }`}
        >
          <FileJson className="w-4 h-4" />
          <span>Raw JSON Array ({filteredQuestions.length} MCQs)</span>
        </button>

        <button
          onClick={() => setActiveFormat("kotlin")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeFormat === "kotlin"
              ? "bg-sky-600 text-white shadow-xs"
              : "bg-white border border-slate-200 text-slate-600 hover:text-slate-900"
          }`}
        >
          <Smartphone className="w-4 h-4" />
          <span>Android Kotlin Model Helper</span>
        </button>
      </div>

      {/* CODE DISPLAY WINDOW */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xs relative">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <span className="text-xs font-mono text-amber-300 font-semibold">
            {activeFormat === "json" ? "claude_questions.json" : "ClaudeQuestionModel.kt"}
          </span>

          <button
            onClick={handleCopy}
            className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5 text-indigo-400" />
            <span>Copy Code</span>
          </button>
        </div>

        <pre className="text-xs font-mono text-slate-300 leading-relaxed overflow-x-auto max-h-[500px] scrollbar-thin select-all">
          {activeFormat === "json" ? jsonString : kotlinModelSnippet}
        </pre>
      </div>
    </div>
  );
};
