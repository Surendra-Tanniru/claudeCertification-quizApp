export type DifficultyLevel = "beginner" | "intermediate" | "advanced";

export type QuestionCategory =
  | "Claude Model Family"
  | "Prompt Engineering"
  | "Messages API & SDK"
  | "Prompt Caching"
  | "Enterprise & Security";

export type PromptTechnique = "chain_of_thought" | "xml_structured" | "prefill_fewshot" | "standard";

export interface ClaudeQuestion {
  id: string;
  question_text: string;
  options: [string, string, string, string] | string[];
  correct_option_index: number; // 0, 1, 2, or 3
  explanation: string;
  difficulty_level: DifficultyLevel;
  category: QuestionCategory;
  code_snippet?: string;
  cot_reasoning?: string;
  xml_formatted_output?: string;
  prompt_technique_used?: PromptTechnique;
}

export interface UserAnswer {
  questionId: string;
  selectedOptionIndex: number | null;
  isCorrect?: boolean;
  timeTakenSeconds?: number;
}

export interface ExamSession {
  id: string;
  timestamp: string;
  mode: "full_exam" | "domain_practice" | "custom_quiz";
  totalQuestions: number;
  score: number;
  percentage: number;
  passed: boolean;
  timeSpentSeconds: number;
  answers: Record<string, number>; // questionId -> selectedIndex
  categoryBreakdown: Record<string, { correct: number; total: number }>;
}

export interface QuizFilter {
  category: QuestionCategory | "All";
  difficulty: DifficultyLevel | "All";
  searchQuery: string;
}

export type ActiveTab =
  | "dashboard"
  | "exam"
  | "practice"
  | "flashcards"
  | "generator"
  | "android_preview";
