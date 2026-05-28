import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { App } from "../App";
import { progressStorageKey } from "../progress";

describe("AI Knowledge Gym app", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("switches language and stores a graded choice answer", () => {
    render(<App />);

    expect(screen.getByText("Agent、RAG、大模型与架构的双语交互题库")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Switch to English" }));

    expect(screen.getByText("Bilingual practice for Agents, RAG, LLMs, and architecture")).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole("button", { name: "Practice" })[0]);
    fireEvent.click(screen.getByRole("button", { name: /An agent can plan, use tools, and iterate toward a goal/ }));

    expect(screen.getAllByText("Correct").length).toBeGreaterThan(0);
    expect(localStorage.getItem(progressStorageKey)).toContain("q-agent-01");
  });
});
