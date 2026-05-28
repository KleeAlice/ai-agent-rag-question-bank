import { useEffect, useMemo, useState } from "react";
import {
  BookOpenCheck,
  BrainCircuit,
  CheckCircle2,
  Languages,
  ListChecks,
  RotateCcw,
  Search,
  Star,
  Target,
  XCircle
} from "lucide-react";
import { knowledgePoints, questions, topics } from "./content";
import {
  createEmptyProgress,
  getProgressStats,
  loadProgress,
  markChoiceAnswer,
  markKnowledgeFavorite,
  markShortAnswer,
  saveProgress
} from "./progress";
import { filterKnowledgePoints, filterQuestions } from "./selectors";
import type { Difficulty, KnowledgeFilters, Language, ProgressState, Question, QuestionFilters, QuestionType, Topic } from "./types";

type View = "dashboard" | "practice" | "knowledge" | "review";

const copy = {
  zh: {
    product: "AI Knowledge Gym",
    subtitle: "Agent、RAG、大模型与架构的双语交互题库",
    dashboard: "总览",
    practice: "练习",
    knowledge: "知识点",
    review: "错题",
    totalQuestions: "题目",
    knowledgePoints: "知识点",
    practiced: "已练习",
    accuracy: "正确率",
    favorites: "收藏",
    search: "搜索题目、概念或关键词",
    allTopics: "全部主题",
    allDifficulty: "全部难度",
    allTypes: "全部题型",
    choice: "选择题",
    short: "简答题",
    beginner: "入门",
    intermediate: "进阶",
    advanced: "高级",
    explain: "解析",
    reference: "参考答案",
    rubric: "评分要点",
    reveal: "查看参考",
    mastered: "掌握",
    reviewLater: "待复习",
    correct: "正确",
    incorrect: "错误",
    wrongBook: "错题本",
    noResults: "没有匹配内容",
    reset: "重置本地记录",
    toggleLanguage: "Switch to English",
    knowledgeSearch: "搜索知识点",
    related: "关联题目",
    dailyPoint: "每日知识点",
    latestPoint: "最新知识点",
    trainingDeck: "训练面板",
    progressNote: "本地记录只保存在当前浏览器。"
  },
  en: {
    product: "AI Knowledge Gym",
    subtitle: "Bilingual practice for Agents, RAG, LLMs, and architecture",
    dashboard: "Dashboard",
    practice: "Practice",
    knowledge: "Knowledge",
    review: "Review",
    totalQuestions: "Questions",
    knowledgePoints: "Knowledge",
    practiced: "Practiced",
    accuracy: "Accuracy",
    favorites: "Favorites",
    search: "Search questions, concepts, or keywords",
    allTopics: "All topics",
    allDifficulty: "All difficulty",
    allTypes: "All types",
    choice: "Choice",
    short: "Short",
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
    explain: "Explanation",
    reference: "Reference",
    rubric: "Rubric",
    reveal: "Reveal reference",
    mastered: "Mastered",
    reviewLater: "Review later",
    correct: "Correct",
    incorrect: "Incorrect",
    wrongBook: "Wrong book",
    noResults: "No matching content",
    reset: "Reset local record",
    toggleLanguage: "切换到中文",
    knowledgeSearch: "Search knowledge",
    related: "Related questions",
    dailyPoint: "Daily point",
    latestPoint: "Latest point",
    trainingDeck: "Training deck",
    progressNote: "Local progress is stored only in this browser."
  }
};

const difficultyOrder: Array<Difficulty | "all"> = ["all", "beginner", "intermediate", "advanced"];
const questionTypes: Array<QuestionType | "all"> = ["all", "choice", "short"];

function statusLabel(status: string | undefined, lang: Language) {
  if (!status) {
    return "";
  }

  const labels = {
    correct: copy[lang].correct,
    incorrect: copy[lang].incorrect,
    mastered: copy[lang].mastered,
    review: copy[lang].reviewLater
  };

  return labels[status as keyof typeof labels];
}

function useStoredProgress() {
  const [progress, setProgress] = useState<ProgressState>(() => {
    if (typeof localStorage === "undefined") {
      return createEmptyProgress();
    }

    return loadProgress();
  });

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  return [progress, setProgress] as const;
}

export function App() {
  const [lang, setLang] = useState<Language>("zh");
  const [view, setView] = useState<View>("dashboard");
  const [progress, setProgress] = useStoredProgress();
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [revealedShortAnswers, setRevealedShortAnswers] = useState<Record<string, boolean>>({});
  const [questionFilters, setQuestionFilters] = useState<QuestionFilters>({
    topic: "all",
    difficulty: "all",
    type: "all",
    query: ""
  });
  const [knowledgeFilters, setKnowledgeFilters] = useState<KnowledgeFilters>({
    topic: "all",
    query: ""
  });

  const t = copy[lang];
  const stats = getProgressStats(progress);
  const filteredQuestions = useMemo(() => filterQuestions(questionFilters), [questionFilters]);
  const filteredKnowledge = useMemo(() => filterKnowledgePoints(knowledgeFilters), [knowledgeFilters]);
  const wrongQuestions = questions.filter((question) => progress.questionAttempts[question.id]?.status === "incorrect" || progress.questionAttempts[question.id]?.status === "review");
  const latestPoint = filterKnowledgePoints({ topic: "all", query: "" })[0];

  function resetProgress() {
    setProgress(createEmptyProgress());
    setSelectedAnswers({});
    setRevealedShortAnswers({});
  }

  return (
    <main className="app-shell">
      <aside className="sidebar" aria-label="AI Knowledge Gym navigation">
        <div className="brand-mark">
          <BrainCircuit aria-hidden="true" />
          <div>
            <p>{t.product}</p>
            <span>{t.subtitle}</span>
          </div>
        </div>

        <nav className="nav-stack">
          {[
            ["dashboard", t.dashboard, Target],
            ["practice", t.practice, ListChecks],
            ["knowledge", t.knowledge, BookOpenCheck],
            ["review", t.review, XCircle]
          ].map(([key, label, Icon]) => (
            <button className={view === key ? "nav-item active" : "nav-item"} key={key as string} onClick={() => setView(key as View)} type="button">
              <Icon aria-hidden="true" size={18} />
              <span>{label as string}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-actions">
          <button className="icon-action" title={t.toggleLanguage} aria-label={t.toggleLanguage} onClick={() => setLang(lang === "zh" ? "en" : "zh")} type="button">
            <Languages aria-hidden="true" />
            <span>{lang === "zh" ? "EN" : "中"}</span>
          </button>
          <button className="icon-action danger" title={t.reset} aria-label={t.reset} onClick={resetProgress} type="button">
            <RotateCcw aria-hidden="true" />
          </button>
        </div>

        <p className="local-note">{t.progressNote}</p>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">{t.trainingDeck}</p>
            <h1>{t.product}</h1>
          </div>
          <div className="streak-panel">
            <strong>{stats.practicedCount}</strong>
            <span>{t.practiced}</span>
          </div>
        </header>

        {view === "dashboard" && (
          <Dashboard lang={lang} latestPoint={latestPoint} progress={progress} setView={setView} stats={stats} wrongQuestions={wrongQuestions} />
        )}

        {view === "practice" && (
          <PracticeView
            filteredQuestions={filteredQuestions}
            filters={questionFilters}
            lang={lang}
            progress={progress}
            revealedShortAnswers={revealedShortAnswers}
            selectedAnswers={selectedAnswers}
            setFilters={setQuestionFilters}
            setProgress={setProgress}
            setRevealedShortAnswers={setRevealedShortAnswers}
            setSelectedAnswers={setSelectedAnswers}
          />
        )}

        {view === "knowledge" && (
          <KnowledgeView
            filteredKnowledge={filteredKnowledge}
            filters={knowledgeFilters}
            lang={lang}
            progress={progress}
            setFilters={setKnowledgeFilters}
            setProgress={setProgress}
          />
        )}

        {view === "review" && (
          <section className="content-grid">
            <div className="section-heading">
              <p className="eyebrow">{t.wrongBook}</p>
              <h2>{wrongQuestions.length}</h2>
            </div>
            {wrongQuestions.length === 0 ? <EmptyState lang={lang} /> : wrongQuestions.map((question) => <ReviewCard key={question.id} lang={lang} progress={progress} question={question} />)}
          </section>
        )}
      </section>
    </main>
  );
}

function Dashboard({
  lang,
  latestPoint,
  progress,
  setView,
  stats,
  wrongQuestions
}: {
  lang: Language;
  latestPoint: (typeof knowledgePoints)[number];
  progress: ProgressState;
  setView: (view: View) => void;
  stats: ReturnType<typeof getProgressStats>;
  wrongQuestions: Question[];
}) {
  const t = copy[lang];
  const favoriteCount = progress.favoriteKnowledgeIds.length;

  return (
    <section className="dashboard">
      <div className="metric-grid">
        <Metric label={t.totalQuestions} value={questions.length} />
        <Metric label={t.knowledgePoints} value={knowledgePoints.length} />
        <Metric label={t.practiced} value={stats.practicedCount} />
        <Metric label={t.accuracy} value={`${stats.accuracy}%`} />
        <Metric label={t.favorites} value={favoriteCount} />
        <Metric label={t.wrongBook} value={wrongQuestions.length} />
      </div>

      <div className="dashboard-lane">
        <article className="feature-panel">
          <p className="eyebrow">{t.latestPoint}</p>
          <h2>{latestPoint.title[lang]}</h2>
          <p>{latestPoint.summary[lang]}</p>
          <button className="text-command" type="button" onClick={() => setView("knowledge")}>
            {t.knowledge}
          </button>
        </article>
        <article className="feature-panel inverse">
          <p className="eyebrow">{t.practice}</p>
          <h2>{topics.length} Topics</h2>
          <p>{topics.join(" / ")}</p>
          <button className="text-command" type="button" onClick={() => setView("practice")}>
            {t.practice}
          </button>
        </article>
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: number | string }) {
  return (
    <article className="metric-card">
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  );
}

function PracticeView({
  filteredQuestions,
  filters,
  lang,
  progress,
  revealedShortAnswers,
  selectedAnswers,
  setFilters,
  setProgress,
  setRevealedShortAnswers,
  setSelectedAnswers
}: {
  filteredQuestions: Question[];
  filters: QuestionFilters;
  lang: Language;
  progress: ProgressState;
  revealedShortAnswers: Record<string, boolean>;
  selectedAnswers: Record<string, string>;
  setFilters: (filters: QuestionFilters) => void;
  setProgress: (updater: (progress: ProgressState) => ProgressState) => void;
  setRevealedShortAnswers: (updater: (answers: Record<string, boolean>) => Record<string, boolean>) => void;
  setSelectedAnswers: (updater: (answers: Record<string, string>) => Record<string, string>) => void;
}) {
  return (
    <section>
      <QuestionFilterBar filters={filters} lang={lang} setFilters={setFilters} />
      <div className="content-grid">
        {filteredQuestions.length === 0 ? (
          <EmptyState lang={lang} />
        ) : (
          filteredQuestions.map((question) => (
            <QuestionCard
              key={question.id}
              lang={lang}
              progress={progress}
              question={question}
              revealed={Boolean(revealedShortAnswers[question.id])}
              selectedAnswer={selectedAnswers[question.id]}
              setProgress={setProgress}
              onReveal={() => setRevealedShortAnswers((current) => ({ ...current, [question.id]: true }))}
              onSelect={(optionId) => setSelectedAnswers((current) => ({ ...current, [question.id]: optionId }))}
            />
          ))
        )}
      </div>
    </section>
  );
}

function QuestionFilterBar({ filters, lang, setFilters }: { filters: QuestionFilters; lang: Language; setFilters: (filters: QuestionFilters) => void }) {
  const t = copy[lang];

  return (
    <div className="filter-bar">
      <label className="search-box">
        <Search aria-hidden="true" />
        <input value={filters.query} onChange={(event) => setFilters({ ...filters, query: event.target.value })} placeholder={t.search} />
      </label>
      <select value={filters.topic} onChange={(event) => setFilters({ ...filters, topic: event.target.value as Topic | "all" })}>
        <option value="all">{t.allTopics}</option>
        {topics.map((topic) => (
          <option key={topic} value={topic}>
            {topic}
          </option>
        ))}
      </select>
      <select value={filters.difficulty} onChange={(event) => setFilters({ ...filters, difficulty: event.target.value as Difficulty | "all" })}>
        {difficultyOrder.map((difficulty) => (
          <option key={difficulty} value={difficulty}>
            {difficulty === "all" ? t.allDifficulty : t[difficulty]}
          </option>
        ))}
      </select>
      <select value={filters.type} onChange={(event) => setFilters({ ...filters, type: event.target.value as QuestionType | "all" })}>
        {questionTypes.map((type) => (
          <option key={type} value={type}>
            {type === "all" ? t.allTypes : t[type]}
          </option>
        ))}
      </select>
    </div>
  );
}

function QuestionCard({
  lang,
  onReveal,
  onSelect,
  progress,
  question,
  revealed,
  selectedAnswer,
  setProgress
}: {
  lang: Language;
  onReveal: () => void;
  onSelect: (optionId: string) => void;
  progress: ProgressState;
  question: Question;
  revealed: boolean;
  selectedAnswer?: string;
  setProgress: (updater: (progress: ProgressState) => ProgressState) => void;
}) {
  const t = copy[lang];
  const attempt = progress.questionAttempts[question.id];
  const isChoiceAnswered = question.type === "choice" && Boolean(selectedAnswer);
  const isCorrect = question.type === "choice" && selectedAnswer === question.answer;

  return (
    <article className="question-card">
      <div className="card-meta">
        <span>{question.topic}</span>
        <span>{t[question.difficulty]}</span>
        <span>{t[question.type]}</span>
        {attempt && <span className={`status-chip ${attempt.status}`}>{statusLabel(attempt.status, lang)}</span>}
      </div>
      <h2>{question.title[lang]}</h2>

      {question.type === "choice" ? (
        <div className="option-stack">
          {question.options.map((option) => {
            const selected = selectedAnswer === option.id;
            const correct = option.id === question.answer;
            const className = [
              "option-button",
              selected ? "selected" : "",
              isChoiceAnswered && correct ? "correct" : "",
              isChoiceAnswered && selected && !correct ? "wrong" : ""
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <button
                className={className}
                key={option.id}
                onClick={() => {
                  onSelect(option.id);
                  setProgress((current) => markChoiceAnswer(current, question.id, option.id === question.answer));
                }}
                type="button"
              >
                <span>{option.id.toUpperCase()}</span>
                {option.label[lang]}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="short-answer">
          <button className="text-command" onClick={onReveal} type="button">
            {t.reveal}
          </button>
          {revealed && (
            <>
              <p className="answer-block">
                <strong>{t.reference}</strong>
                {question.explanation[lang]}
              </p>
              <p className="answer-block">
                <strong>{t.rubric}</strong>
                {question.rubric[lang]}
              </p>
              <div className="self-check">
                <button type="button" onClick={() => setProgress((current) => markShortAnswer(current, question.id, "mastered"))}>
                  <CheckCircle2 aria-hidden="true" />
                  {t.mastered}
                </button>
                <button type="button" onClick={() => setProgress((current) => markShortAnswer(current, question.id, "review"))}>
                  <XCircle aria-hidden="true" />
                  {t.reviewLater}
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {isChoiceAnswered && (
        <p className={isCorrect ? "feedback correct-text" : "feedback wrong-text"}>
          <strong>{isCorrect ? t.correct : t.incorrect}</strong>
          {question.explanation[lang]}
        </p>
      )}
    </article>
  );
}

function KnowledgeView({
  filteredKnowledge,
  filters,
  lang,
  progress,
  setFilters,
  setProgress
}: {
  filteredKnowledge: typeof knowledgePoints;
  filters: KnowledgeFilters;
  lang: Language;
  progress: ProgressState;
  setFilters: (filters: KnowledgeFilters) => void;
  setProgress: (updater: (progress: ProgressState) => ProgressState) => void;
}) {
  const t = copy[lang];

  return (
    <section>
      <div className="filter-bar">
        <label className="search-box">
          <Search aria-hidden="true" />
          <input value={filters.query} onChange={(event) => setFilters({ ...filters, query: event.target.value })} placeholder={t.knowledgeSearch} />
        </label>
        <select value={filters.topic} onChange={(event) => setFilters({ ...filters, topic: event.target.value as Topic | "all" })}>
          <option value="all">{t.allTopics}</option>
          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </div>

      <div className="knowledge-list">
        {filteredKnowledge.length === 0 ? (
          <EmptyState lang={lang} />
        ) : (
          filteredKnowledge.map((point) => {
            const favorite = progress.favoriteKnowledgeIds.includes(point.id);
            return (
              <article className="knowledge-card" key={point.id}>
                <div className="knowledge-date">
                  <span>{t.dailyPoint}</span>
                  <strong>{point.date}</strong>
                </div>
                <div>
                  <div className="card-meta">
                    <span>{point.topic}</span>
                  </div>
                  <h2>{point.title[lang]}</h2>
                  <p>{point.summary[lang]}</p>
                  <p>{point.details[lang]}</p>
                  <small>
                    {t.related}: {point.relatedQuestionIds.join(", ")}
                  </small>
                </div>
                <button
                  className={favorite ? "star-button active" : "star-button"}
                  title={t.favorites}
                  aria-label={t.favorites}
                  onClick={() => setProgress((current) => markKnowledgeFavorite(current, point.id))}
                  type="button"
                >
                  <Star aria-hidden="true" />
                </button>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}

function ReviewCard({ lang, progress, question }: { lang: Language; progress: ProgressState; question: Question }) {
  const attempt = progress.questionAttempts[question.id];

  return (
    <article className="question-card compact">
      <div className="card-meta">
        <span>{question.topic}</span>
        <span className={`status-chip ${attempt.status}`}>{statusLabel(attempt.status, lang)}</span>
      </div>
      <h2>{question.title[lang]}</h2>
      <p>{question.explanation[lang]}</p>
    </article>
  );
}

function EmptyState({ lang }: { lang: Language }) {
  return (
    <article className="empty-state">
      <Target aria-hidden="true" />
      <p>{copy[lang].noResults}</p>
    </article>
  );
}
