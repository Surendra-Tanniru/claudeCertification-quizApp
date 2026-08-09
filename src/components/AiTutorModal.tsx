import React, { useState, useEffect } from "react";
import {
  HelpCircle,
  X,
  Sparkles,
  Send,
  Loader2,
  BookOpen,
  Code2,
  AlertCircle
} from "lucide-react";

interface AiTutorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuestion?: string;
}

export const AiTutorModal: React.FC<AiTutorModalProps> = ({
  isOpen,
  onClose,
  initialQuestion,
}) => {
  const [question, setQuestion] = useState(initialQuestion || "");
  const [topic, setTopic] = useState("Messages API & Prompt Engineering");
  const [loading, setLoading] = useState(false);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialQuestion) {
      setQuestion(initialQuestion);
    }
  }, [initialQuestion]);

  if (!isOpen) return null;

  const handleAsk = async () => {
    if (!question.trim()) return;
    setLoading(true);
    setError(null);
    setExplanation(null);

    try {
      const response = await fetch("/api/explain-concept", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, topic }),
      });

      const data = await response.json();
      if (!data.success || !data.explanation) {
        throw new Error(data.error || "Failed to fetch concept explanation.");
      }

      setExplanation(data.explanation);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred while connecting to AI Tutor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full p-6 space-y-4 shadow-xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
            <Sparkles className="w-5 h-5" />
            <span>Anthropic Certification AI Tutor</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Input */}
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">
              Ask any question about Claude API, Prompts, or Model Specs:
            </label>
            <textarea
              rows={3}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g. Explain how ephemeral prompt caching works with minimum token thresholds in Messages API..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:border-indigo-600 placeholder-slate-400 resize-none"
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-700 focus:outline-none focus:border-indigo-600"
            >
              <option value="Messages API & Prompt Engineering">Messages API & Prompts</option>
              <option value="Prompt Caching & Performance">Prompt Caching</option>
              <option value="Claude 3.7 Extended Thinking">Claude 3.7 Extended Thinking</option>
              <option value="Tool Use / Function Calling">Tool Use / Function Calling</option>
              <option value="Bedrock & Vertex Deployments">AWS Bedrock & GCP Vertex</option>
            </select>

            <button
              onClick={handleAsk}
              disabled={loading || !question.trim()}
              className="flex items-center gap-2 px-5 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold text-xs rounded-xl transition shadow-xs cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Consulting Anthropic Specs...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Ask AI Tutor</span>
                </>
              )}
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Explanation Result Output */}
        {explanation && (
          <div className="flex-1 overflow-y-auto bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-800 space-y-2 leading-relaxed">
            <div className="font-bold text-indigo-700 flex items-center gap-1.5 text-xs border-b border-slate-200 pb-2 mb-2">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              <span>Official Anthropic Tutor Technical Explanation:</span>
            </div>
            <div className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-slate-700">
              {explanation}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
