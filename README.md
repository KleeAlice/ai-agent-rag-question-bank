# AI Knowledge Gym

Interactive bilingual question bank for AI agents, RAG, LLMs, and system architecture.

This repository powers a static GitHub Pages learning site with practice questions, daily knowledge points, local progress tracking, and a lightweight review workflow. It is designed as a portfolio-friendly study product: easy to maintain, easy to demo, and useful for daily GitHub contributions.

## Features

- Bilingual Chinese/English interface and content.
- 16 seed questions across Agent, RAG, LLM, Architecture, Evaluation, Prompting, Vector Database, and Tool Use.
- 8 daily knowledge points connected to related questions.
- Choice questions with instant grading and explanations.
- Short-answer questions with reference answers and self-assessment.
- Browser-local progress, accuracy, favorites, and wrong-question review.
- Static deployment through GitHub Pages.

## Tech Stack

- Vite
- React
- TypeScript
- Vitest
- GitHub Pages

## Local Development

```powershell
npm install
npm run dev
```

## Verification

```powershell
npm run typecheck
npm test
npm run build
```

## Content Format

Questions and knowledge points live in `src/content.ts`.

New questions follow this shape:

```ts
{
  id: "q-topic-03",
  topic: "RAG",
  difficulty: "intermediate",
  type: "choice",
  title: { zh: "...", en: "..." },
  options: [
    { id: "a", label: { zh: "...", en: "..." } }
  ],
  answer: "a",
  explanation: { zh: "...", en: "..." }
}
```

New daily knowledge points follow this shape:

```ts
{
  id: "kp-topic-name",
  date: "2026-06-05",
  topic: "Agent",
  title: { zh: "...", en: "..." },
  summary: { zh: "...", en: "..." },
  details: { zh: "...", en: "..." },
  relatedQuestionIds: ["q-agent-01"]
}
```

## Deployment

The site is built by GitHub Actions and published to GitHub Pages from the `main` branch.

Expected URL:

```text
https://kleealice.github.io/ai-agent-rag-question-bank/
```
