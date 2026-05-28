import { knowledgePoints, questions } from "./content";
import type { KnowledgeFilters, KnowledgePoint, Question, QuestionFilters } from "./types";

function includesQuery(values: string[], query: string) {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) {
    return true;
  }

  return values.some((value) => value.toLowerCase().includes(normalizedQuery));
}

export function filterQuestions(filters: QuestionFilters, source: Question[] = questions) {
  return source.filter((question) => {
    const topicMatches = filters.topic === "all" || question.topic === filters.topic;
    const typeMatches = filters.type === "all" || question.type === filters.type;
    const difficultyMatches = filters.difficulty === "all" || question.difficulty === filters.difficulty;
    const optionLabels = question.type === "choice" ? question.options.flatMap((option) => [option.label.zh, option.label.en]) : [];
    const queryMatches = includesQuery(
      [
        question.id,
        question.topic,
        question.title.zh,
        question.title.en,
        question.explanation.zh,
        question.explanation.en,
        ...optionLabels
      ],
      filters.query
    );

    return topicMatches && typeMatches && difficultyMatches && queryMatches;
  });
}

export function filterKnowledgePoints(filters: KnowledgeFilters, source: KnowledgePoint[] = knowledgePoints) {
  return source
    .filter((point) => {
      const topicMatches = filters.topic === "all" || point.topic === filters.topic;
      const queryMatches = includesQuery(
        [point.id, point.topic, point.title.zh, point.title.en, point.summary.zh, point.summary.en, point.details.zh, point.details.en],
        filters.query
      );

      return topicMatches && queryMatches;
    })
    .sort((left, right) => right.date.localeCompare(left.date));
}
