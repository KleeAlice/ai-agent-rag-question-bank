import { describe, expect, it } from "vitest";
import { filterKnowledgePoints, filterQuestions } from "../selectors";
import type { QuestionFilters } from "../types";

describe("content selectors", () => {
  it("filters questions by topic, type, difficulty, and bilingual query", () => {
    const filters: QuestionFilters = {
      topic: "RAG",
      type: "choice",
      difficulty: "intermediate",
      query: "chunk"
    };

    const results = filterQuestions(filters);

    expect(results.length).toBeGreaterThan(0);
    expect(results.every((question) => question.topic === "RAG")).toBe(true);
    expect(results.every((question) => question.type === "choice")).toBe(true);
    expect(results.every((question) => question.difficulty === "intermediate")).toBe(true);
  });

  it("searches knowledge points across both languages", () => {
    const results = filterKnowledgePoints({ topic: "all", query: "routing" });

    expect(results.some((point) => point.topic === "Architecture")).toBe(true);
  });
});
