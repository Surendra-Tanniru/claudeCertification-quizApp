import React, { useState } from "react";
import { ClaudeQuestion, DifficultyLevel, PromptTechnique } from "../types";
import {
  Sparkles,
  Plus,
  Loader2,
  CheckCircle2,
  BookOpen,
  Code2,
  Copy,
  Check,
  Brain,
  Terminal,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  FileCode
} from "lucide-react";

interface AiQuestionGeneratorProps {
  onAddQuestions: (newQuestions: ClaudeQuestion[]) => void;
}

export const AiQuestionGenerator: React.FC<AiQuestionGeneratorProps> = ({
  onAddQuestions,
}) => {
  const [topic, setTopic] = useState("Messages API Tool Calling and Extended Thinking");
  const [difficulty, setDifficulty] = useState<DifficultyLevel>("intermediate");
  const [count, setCount] = useState<number>(3);
  const [technique, setTechnique] = useState<PromptTechnique>("chain_of_thought");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedQuestions, setGeneratedQuestions] = useState<ClaudeQuestion[]>([]);
  const [addedSuccess, setAddedSuccess] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  // Expanded card toggles
  const [expandedCot, setExpandedCot] = useState<Record<string, boolean>>({});
  const [expandedXml, setExpandedXml] = useState<Record<string, boolean>>({});

  const presets = [
    "Messages API Tool Calling & Structured Outputs",
    "Prompt Caching Ephemeral Breakpoints & Costing",
    "Claude 3.7 Sonnet Extended Thinking Budgeting",
    "System Prompts, Prefill & XML Tag Structuring",
    "AWS Bedrock & GCP Vertex AI Enterprise Deployments",
  ];

  const techniqueDescriptions: Record<PromptTechnique, { title: string; badge: string; desc: string; icon: any }> = {
    chain_of_thought: {
      title: "Chain-of-Thought (CoT) Reasoning",
      badge: "CoT Prompting",
      desc: "Forces model to think step-by-step through spec analysis, developer misconceptions, distractor engineering, and rationale drafting before outputting final question payload.",
      icon: Brain,
    },
    xml_structured: {
      title: "XML Tag Structured Output",
      badge: "XML Tags",
      desc: "Uses Anthropic-recommended <system_instructions>, <topic_context>, and <mcq> XML tags for precise boundary separation and structured output formatting.",
      icon: Terminal,
    },
    prefill_fewshot: {
      title: "Assistant Prefill & Few-Shot Exemplars",
      badge: "Prefill + Exemplar",
      desc: "Provides structured multi-shot exemplars and simulates assistant message prefilling to guarantee exact output schema adherence and edge-case coverage.",
      icon: FileCode,
    },
    standard: {
      title: "Standard Direct Prompting",
      badge: "Standard",
      desc: "Direct structured JSON generation without explicit multi-step reasoning instructions.",
      icon: Sparkles,
    },
  };

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setAddedSuccess(false);

    try {
      const response = await fetch("/api/generate-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          difficulty,
          count,
          promptTechnique: technique,
        }),
      });

      const data = await response.json();
      if (!data.success || !Array.isArray(data.questions)) {
        throw new Error(data.error || "Failed to generate questions array");
      }

      // Format questions with unique IDs and retain prompt engineering attributes
      const formatted: ClaudeQuestion[] = data.questions.map((q: any, idx: number) => ({
        id: `gen-${Date.now()}-${idx}`,
        question_text: q.question_text,
        options: q.options,
        correct_option_index: q.correct_option_index,
        explanation: q.explanation,
        difficulty_level: q.difficulty_level || difficulty,
        category: q.category || "Messages API & SDK",
        code_snippet: q.code_snippet,
        cot_reasoning: q.cot_reasoning,
        xml_formatted_output: q.xml_formatted_output,
        prompt_technique_used: q.prompt_technique_used || technique,
      }));

      setGeneratedQuestions(formatted);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred during question generation.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddAll = () => {
    if (generatedQuestions.length === 0) return;
    onAddQuestions(generatedQuestions);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 3000);
  };

  const handleCopyJson = () => {
    const exportClean = generatedQuestions.map((q) => ({
      question_text: q.question_text,
      options: q.options,
      correct_option_index: q.correct_option_index,
      explanation: q.explanation,
      difficulty_level: q.difficulty_level,
      category: q.category,
      code_snippet: q.code_snippet,
      cot_reasoning: q.cot_reasoning,
    }));

    navigator.clipboard.writeText(JSON.stringify(exportClean, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  const toggleCot = (id: string) => {
    setExpandedCot((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleXml = (id: string) => {
    setExpandedXml((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Generator Control Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                AI Custom MCQ Generator
              </h2>
              <p className="text-xs text-slate-500">
                Powered by Gemini 3.6 Flash on Server with Advanced Anthropic Prompt Engineering.
              </p>
            </div>
          </div>
        </div>

        {/* PROMPT ENGINEERING TECHNIQUE SELECTION */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
            <Brain className="w-4 h-4 text-indigo-600" />
            <span>Select Advanced Prompt Engineering Technique:</span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(Object.keys(techniqueDescriptions) as PromptTechnique[]).map((techKey) => {
              const tech = techniqueDescriptions[techKey];
              const IconComp = tech.icon;
              const isSelected = technique === techKey;

              return (
                <div
                  key={techKey}
                  onClick={() => setTechnique(techKey)}
                  className={`p-3.5 rounded-xl border-2 transition cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? "bg-indigo-50/50 border-indigo-600 shadow-xs"
                      : "bg-slate-50/50 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      <IconComp
                        className={`w-4 h-4 ${
                          isSelected ? "text-indigo-600" : "text-slate-500"
                        }`}
                      />
                      <span className={`text-xs font-bold ${isSelected ? "text-indigo-950" : "text-slate-800"}`}>
                        {tech.title}
                      </span>
                    </div>
                    <span
                      className={`px-2 py-0.5 text-[10px] rounded-md font-semibold ${
                        isSelected
                          ? "bg-indigo-600 text-white"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {tech.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {tech.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Preset Topic Chips */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-600">Quick Topics Presets:</label>
          <div className="flex flex-wrap gap-2">
            {presets.map((p) => (
              <button
                key={p}
                onClick={() => setTopic(p)}
                className={`px-3 py-1 rounded-lg text-xs transition cursor-pointer ${
                  topic === p
                    ? "bg-indigo-600 text-white font-bold shadow-xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Inputs Form */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold text-slate-700 block mb-1">
              Anthropic Technical Focus Area / Topic
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Prompt Caching minimum token thresholds"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-indigo-600"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">
              Difficulty Level
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as any)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-indigo-600"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">
              Question Count
            </label>
            <select
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-indigo-600"
            >
              <option value={3}>3 Questions</option>
              <option value={5}>5 Questions</option>
              <option value={8}>8 Questions</option>
              <option value={10}>10 Questions</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
            {error}
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold text-sm transition shadow-xs flex items-center justify-center gap-2 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Applying Prompt Engineering & Generating Questions...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Generate {count} Certified Questions ({techniqueDescriptions[technique].badge})</span>
            </>
          )}
        </button>
      </div>

      {/* GENERATED QUESTIONS PREVIEW */}
      {generatedQuestions.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              Generated Questions Preview ({generatedQuestions.length})
            </h3>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyJson}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-semibold cursor-pointer shadow-xs"
              >
                {copiedJson ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-indigo-600" />}
                <span>{copiedJson ? "Copied!" : "Copy Clean JSON"}</span>
              </button>

              <button
                onClick={handleAddAll}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add to Question Bank</span>
              </button>
            </div>
          </div>

          {addedSuccess && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Successfully added {generatedQuestions.length} questions to your active Question Bank!
            </div>
          )}

          <div className="space-y-4">
            {generatedQuestions.map((q, idx) => (
              <div
                key={q.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center">
                      #{idx + 1}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-medium border border-indigo-200">
                      {q.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 text-xs font-medium uppercase tracking-wider border border-purple-200">
                      {q.difficulty_level}
                    </span>
                  </div>

                  {q.prompt_technique_used && (
                    <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold flex items-center gap-1">
                      <Brain className="w-3.5 h-3.5 text-indigo-600" />
                      Technique: {techniqueDescriptions[q.prompt_technique_used]?.badge || q.prompt_technique_used}
                    </span>
                  )}
                </div>

                <h4 className="text-base font-bold text-slate-900">{q.question_text}</h4>

                {q.code_snippet && (
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs font-mono text-amber-300 overflow-x-auto">
                    <pre>{q.code_snippet}</pre>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {q.options.map((opt, optIdx) => (
                    <div
                      key={optIdx}
                      className={`p-2.5 rounded-lg border ${
                        optIdx === q.correct_option_index
                          ? "bg-emerald-50 border-2 border-emerald-600 text-emerald-900 font-semibold"
                          : "bg-slate-50 border-slate-200 text-slate-700"
                      }`}
                    >
                      <span className="font-bold mr-2">{String.fromCharCode(65 + optIdx)}.</span>
                      {opt}
                    </div>
                  ))}
                </div>

                {/* CHAIN-OF-THOUGHT REASONING EXPANDABLE */}
                {q.cot_reasoning && (
                  <div className="space-y-1">
                    <button
                      onClick={() => toggleCot(q.id)}
                      className="flex items-center gap-1.5 text-xs text-indigo-600 font-bold hover:underline cursor-pointer"
                    >
                      <Brain className="w-3.5 h-3.5" />
                      <span>{expandedCot[q.id] ? "Hide Chain-of-Thought Reasoning" : "View Chain-of-Thought Reasoning Breakdown"}</span>
                      {expandedCot[q.id] ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    {expandedCot[q.id] && (
                      <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 text-xs text-slate-800 space-y-1.5 animate-fadeIn">
                        <strong className="text-indigo-900 font-bold block flex items-center gap-1">
                          <Lightbulb className="w-3.5 h-3.5 text-indigo-600" />
                          Step-by-Step AI Model Reasoning (CoT):
                        </strong>
                        <p className="text-slate-700 text-xs leading-relaxed whitespace-pre-wrap">
                          {q.cot_reasoning}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* XML FORMATTED OUTPUT EXPANDABLE */}
                {q.xml_formatted_output && (
                  <div className="space-y-1">
                    <button
                      onClick={() => toggleXml(q.id)}
                      className="flex items-center gap-1.5 text-xs text-slate-600 font-bold hover:underline cursor-pointer"
                    >
                      <Terminal className="w-3.5 h-3.5 text-slate-500" />
                      <span>{expandedXml[q.id] ? "Hide XML Tag Format" : "View Raw XML Tagged Representation"}</span>
                      {expandedXml[q.id] ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    {expandedXml[q.id] && (
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-[11px] font-mono text-emerald-400 overflow-x-auto leading-relaxed animate-fadeIn">
                        <pre>{q.xml_formatted_output}</pre>
                      </div>
                    )}
                  </div>
                )}

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-700 leading-relaxed">
                  <strong className="text-indigo-700 block mb-1">Technical Rationale & Explanation:</strong>
                  {q.explanation}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

