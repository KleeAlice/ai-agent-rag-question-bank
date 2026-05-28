import { describe, expect, it } from "vitest";
import {
  createEmptyProgress,
  getProgressStats,
  markChoiceAnswer,
  markKnowledgeFavorite,
  markShortAnswer
} from "../progress";

describe("progress state", () => {
  it("records choice attempts and computes accuracy", () => {
    const first = markChoiceAnswer(createEmptyProgress(), "q-1", true);
    const second = markChoiceAnswer(first, "q-2", false);

    expect(second.questionAttempts["q-1"].status).toBe("correct");
    expect(second.questionAttempts["q-2"].status).toBe("incorrect");
    expect(getProgressStats(second)).toMatchObject({
      practicedCount: 2,
      correctCount: 1,
      wrongCount: 1,
      accuracy: 50
    });
  });

  it("records short answer self assessment", () => {
    const progress = markShortAnswer(createEmptyProgress(), "q-essay", "review");

    expect(progress.questionAttempts["q-essay"].status).toBe("review");
    expect(progress.questionAttempts["q-essay"].attempts).toBe(1);
  });

  it("toggles knowledge favorites", () => {
    const added = markKnowledgeFavorite(createEmptyProgress(), "kp-1");
    const removed = markKnowledgeFavorite(added, "kp-1");

    expect(added.favoriteKnowledgeIds).toEqual(["kp-1"]);
    expect(removed.favoriteKnowledgeIds).toEqual([]);
  });
});
