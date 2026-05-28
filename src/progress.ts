import type { AttemptStatus, ProgressState } from "./types";

export const progressStorageKey = "ai-knowledge-gym-progress";

export function createEmptyProgress(): ProgressState {
  return {
    questionAttempts: {},
    favoriteKnowledgeIds: []
  };
}

function stamp() {
  return new Date().toISOString();
}

export function markChoiceAnswer(progress: ProgressState, questionId: string, isCorrect: boolean): ProgressState {
  const previous = progress.questionAttempts[questionId];

  return {
    ...progress,
    questionAttempts: {
      ...progress.questionAttempts,
      [questionId]: {
        status: isCorrect ? "correct" : "incorrect",
        attempts: (previous?.attempts ?? 0) + 1,
        lastAnsweredAt: stamp()
      }
    }
  };
}

export function markShortAnswer(progress: ProgressState, questionId: string, status: Extract<AttemptStatus, "mastered" | "review">): ProgressState {
  const previous = progress.questionAttempts[questionId];

  return {
    ...progress,
    questionAttempts: {
      ...progress.questionAttempts,
      [questionId]: {
        status,
        attempts: (previous?.attempts ?? 0) + 1,
        lastAnsweredAt: stamp()
      }
    }
  };
}

export function markKnowledgeFavorite(progress: ProgressState, knowledgeId: string): ProgressState {
  const favoriteSet = new Set(progress.favoriteKnowledgeIds);

  if (favoriteSet.has(knowledgeId)) {
    favoriteSet.delete(knowledgeId);
  } else {
    favoriteSet.add(knowledgeId);
  }

  return {
    ...progress,
    favoriteKnowledgeIds: Array.from(favoriteSet)
  };
}

export function getProgressStats(progress: ProgressState) {
  const attempts = Object.values(progress.questionAttempts);
  const correctCount = attempts.filter((attempt) => attempt.status === "correct" || attempt.status === "mastered").length;
  const wrongCount = attempts.filter((attempt) => attempt.status === "incorrect" || attempt.status === "review").length;
  const practicedCount = attempts.length;

  return {
    practicedCount,
    correctCount,
    wrongCount,
    accuracy: practicedCount === 0 ? 0 : Math.round((correctCount / practicedCount) * 100)
  };
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(progressStorageKey);
    if (!raw) {
      return createEmptyProgress();
    }

    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      questionAttempts: parsed.questionAttempts ?? {},
      favoriteKnowledgeIds: parsed.favoriteKnowledgeIds ?? []
    };
  } catch {
    return createEmptyProgress();
  }
}

export function saveProgress(progress: ProgressState) {
  localStorage.setItem(progressStorageKey, JSON.stringify(progress));
}
