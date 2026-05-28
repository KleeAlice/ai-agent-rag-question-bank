export type Language = "zh" | "en";

export type Topic =
  | "Agent"
  | "RAG"
  | "LLM"
  | "Architecture"
  | "Evaluation"
  | "Prompting"
  | "Vector Database"
  | "Tool Use";

export type Difficulty = "beginner" | "intermediate" | "advanced";
export type QuestionType = "choice" | "short";

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface ChoiceOption {
  id: string;
  label: LocalizedText;
}

export interface BaseQuestion {
  id: string;
  topic: Topic;
  difficulty: Difficulty;
  title: LocalizedText;
  explanation: LocalizedText;
}

export interface ChoiceQuestion extends BaseQuestion {
  type: "choice";
  options: ChoiceOption[];
  answer: string;
}

export interface ShortQuestion extends BaseQuestion {
  type: "short";
  rubric: LocalizedText;
}

export type Question = ChoiceQuestion | ShortQuestion;

export interface KnowledgePoint {
  id: string;
  date: string;
  topic: Topic;
  title: LocalizedText;
  summary: LocalizedText;
  details: LocalizedText;
  relatedQuestionIds: string[];
}

export interface QuestionFilters {
  topic: Topic | "all";
  difficulty: Difficulty | "all";
  type: QuestionType | "all";
  query: string;
}

export interface KnowledgeFilters {
  topic: Topic | "all";
  query: string;
}

export type AttemptStatus = "correct" | "incorrect" | "mastered" | "review";

export interface QuestionAttempt {
  status: AttemptStatus;
  attempts: number;
  lastAnsweredAt: string;
}

export interface ProgressState {
  questionAttempts: Record<string, QuestionAttempt>;
  favoriteKnowledgeIds: string[];
}
