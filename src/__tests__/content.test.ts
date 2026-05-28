import { describe, expect, it } from "vitest";
import { knowledgePoints, questions, topics } from "../content";

describe("seed content", () => {
  it("ships the planned first batch", () => {
    expect(questions).toHaveLength(16);
    expect(knowledgePoints).toHaveLength(8);
  });

  it("covers every planned topic at least once", () => {
    const coveredTopics = new Set([
      ...questions.map((question) => question.topic),
      ...knowledgePoints.map((point) => point.topic)
    ]);

    expect(topics.every((topic) => coveredTopics.has(topic))).toBe(true);
  });

  it("keeps bilingual fields filled", () => {
    for (const question of questions) {
      expect(question.title.zh).toBeTruthy();
      expect(question.title.en).toBeTruthy();
      expect(question.explanation.zh).toBeTruthy();
      expect(question.explanation.en).toBeTruthy();
    }
  });
});
