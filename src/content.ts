import type { KnowledgePoint, Question, Topic } from "./types";

export const topics: Topic[] = [
  "Agent",
  "RAG",
  "LLM",
  "Architecture",
  "Evaluation",
  "Prompting",
  "Vector Database",
  "Tool Use"
];

export const questions: Question[] = [
  {
    id: "q-agent-01",
    topic: "Agent",
    difficulty: "beginner",
    type: "choice",
    title: {
      zh: "AI Agent 与普通 LLM 调用最核心的区别是什么？",
      en: "What is the core difference between an AI agent and a plain LLM call?"
    },
    options: [
      { id: "a", label: { zh: "Agent 总是使用更大的模型", en: "An agent always uses a larger model" } },
      { id: "b", label: { zh: "Agent 能围绕目标规划、调用工具并迭代执行", en: "An agent can plan, use tools, and iterate toward a goal" } },
      { id: "c", label: { zh: "Agent 不需要上下文窗口", en: "An agent does not need a context window" } },
      { id: "d", label: { zh: "Agent 只能用于聊天机器人", en: "An agent can only be used in chatbots" } }
    ],
    answer: "b",
    explanation: {
      zh: "Agent 的关键不是模型大小，而是围绕目标进行状态管理、规划、工具调用和反馈循环。",
      en: "The key is not model size; it is goal-oriented state management, planning, tool use, and feedback loops."
    }
  },
  {
    id: "q-agent-02",
    topic: "Agent",
    difficulty: "intermediate",
    type: "short",
    title: {
      zh: "设计一个订票 Agent 时，为什么需要显式处理失败和人工确认？",
      en: "Why should a ticket-booking agent explicitly handle failures and human confirmation?"
    },
    explanation: {
      zh: "订票涉及真实成本、库存变化和用户偏好。失败处理能避免循环重试，人工确认能降低误操作风险。",
      en: "Booking involves real cost, changing availability, and user preferences. Failure handling prevents blind retries, and confirmation reduces harmful actions."
    },
    rubric: {
      zh: "答案应提到真实世界副作用、支付/库存风险、工具失败、用户确认和可恢复流程。",
      en: "A strong answer mentions real-world side effects, payment or inventory risk, tool failure, user confirmation, and recoverable flow."
    }
  },
  {
    id: "q-rag-01",
    topic: "RAG",
    difficulty: "intermediate",
    type: "choice",
    title: {
      zh: "在 RAG 中，chunk size 过大最常见的问题是什么？",
      en: "In RAG, what is a common problem when chunk size is too large?"
    },
    options: [
      { id: "a", label: { zh: "召回内容更精确", en: "Retrieved content becomes more precise" } },
      { id: "b", label: { zh: "每个 chunk 语义更集中", en: "Each chunk becomes semantically narrower" } },
      { id: "c", label: { zh: "检索结果可能包含太多无关信息，挤占上下文", en: "Retrieved chunks may include irrelevant text and waste context" } },
      { id: "d", label: { zh: "向量数据库无法存储", en: "Vector databases cannot store it" } }
    ],
    answer: "c",
    explanation: {
      zh: "chunk 太大时，向量相似度可能命中一个包含答案的长段落，但同时带入大量无关信息。",
      en: "Large chunks may retrieve a passage that contains the answer while also dragging in lots of irrelevant text."
    }
  },
  {
    id: "q-rag-02",
    topic: "RAG",
    difficulty: "advanced",
    type: "short",
    title: {
      zh: "什么时候应该在 RAG 流程中加入 reranker？",
      en: "When should a reranker be added to a RAG pipeline?"
    },
    explanation: {
      zh: "当初检召回覆盖率尚可但排序不稳定，或者 top-k 中噪声较多时，reranker 能用更精细的相关性判断重排候选。",
      en: "A reranker helps when first-stage recall is acceptable but ranking is unstable or noisy among top-k candidates."
    },
    rubric: {
      zh: "答案应区分召回和排序，提到成本、延迟、top-k 噪声、精排模型和评估指标。",
      en: "A strong answer distinguishes recall from ranking and mentions cost, latency, top-k noise, reranking models, and evaluation metrics."
    }
  },
  {
    id: "q-llm-01",
    topic: "LLM",
    difficulty: "beginner",
    type: "choice",
    title: {
      zh: "temperature 参数主要控制什么？",
      en: "What does the temperature parameter mainly control?"
    },
    options: [
      { id: "a", label: { zh: "输出随机性", en: "Output randomness" } },
      { id: "b", label: { zh: "上下文窗口长度", en: "Context window length" } },
      { id: "c", label: { zh: "训练数据规模", en: "Training data size" } },
      { id: "d", label: { zh: "API 网络延迟", en: "API network latency" } }
    ],
    answer: "a",
    explanation: {
      zh: "temperature 越高，采样越发散；越低，输出越保守和确定。",
      en: "Higher temperature makes sampling more diverse; lower temperature makes output more conservative and deterministic."
    }
  },
  {
    id: "q-llm-02",
    topic: "LLM",
    difficulty: "intermediate",
    type: "short",
    title: {
      zh: "为什么长上下文不能完全替代 RAG？",
      en: "Why can't long context fully replace RAG?"
    },
    explanation: {
      zh: "长上下文能容纳更多文本，但仍面临成本、延迟、注意力稀释、权限过滤和资料更新问题。",
      en: "Long context helps fit more text, but cost, latency, attention dilution, permissions, and freshness still matter."
    },
    rubric: {
      zh: "答案应提到成本/延迟、检索精度、数据权限、更新频率和上下文污染。",
      en: "A strong answer mentions cost/latency, retrieval precision, data permissions, freshness, and context pollution."
    }
  },
  {
    id: "q-arch-01",
    topic: "Architecture",
    difficulty: "intermediate",
    type: "choice",
    title: {
      zh: "在多 Agent 系统中，router 的主要职责是什么？",
      en: "In a multi-agent system, what is the primary role of a router?"
    },
    options: [
      { id: "a", label: { zh: "把所有任务都交给同一个 Agent", en: "Send every task to the same agent" } },
      { id: "b", label: { zh: "根据任务类型、上下文和能力选择合适处理路径", en: "Choose the right path by task type, context, and capability" } },
      { id: "c", label: { zh: "替代所有外部工具", en: "Replace every external tool" } },
      { id: "d", label: { zh: "只负责美化 UI", en: "Only improve UI styling" } }
    ],
    answer: "b",
    explanation: {
      zh: "router 是任务分发和控制流组件，负责把输入交给合适的专家、工具链或子流程。",
      en: "A router is a task dispatch and control-flow component that sends input to the right specialist, toolchain, or subflow."
    }
  },
  {
    id: "q-arch-02",
    topic: "Architecture",
    difficulty: "advanced",
    type: "short",
    title: {
      zh: "为什么 AI 应用架构中要把模型调用、业务规则和 UI 状态分层？",
      en: "Why should model calls, business rules, and UI state be separated in AI app architecture?"
    },
    explanation: {
      zh: "分层可以降低耦合，让模型替换、测试、权限控制和 UI 迭代互不干扰。",
      en: "Layering reduces coupling, making model replacement, testing, access control, and UI iteration independent."
    },
    rubric: {
      zh: "答案应提到可测试性、可替换模型、错误隔离、权限边界和前后端职责。",
      en: "A strong answer mentions testability, model replaceability, error isolation, permission boundaries, and frontend/backend responsibility."
    }
  },
  {
    id: "q-eval-01",
    topic: "Evaluation",
    difficulty: "intermediate",
    type: "choice",
    title: {
      zh: "评估 RAG 问答时，faithfulness 主要衡量什么？",
      en: "When evaluating RAG QA, what does faithfulness mainly measure?"
    },
    options: [
      { id: "a", label: { zh: "回答是否听起来流畅", en: "Whether the answer sounds fluent" } },
      { id: "b", label: { zh: "回答是否被检索证据支持", en: "Whether the answer is supported by retrieved evidence" } },
      { id: "c", label: { zh: "页面是否好看", en: "Whether the page looks good" } },
      { id: "d", label: { zh: "embedding 维度是否足够大", en: "Whether embedding dimension is large enough" } }
    ],
    answer: "b",
    explanation: {
      zh: "faithfulness 关注回答和证据之间是否一致，能帮助发现幻觉。",
      en: "Faithfulness checks consistency between the answer and evidence, helping detect hallucinations."
    }
  },
  {
    id: "q-eval-02",
    topic: "Evaluation",
    difficulty: "advanced",
    type: "short",
    title: {
      zh: "给一个 Agent 做评测集时，为什么只看最终答案不够？",
      en: "Why is final-answer-only evaluation insufficient for an agent?"
    },
    explanation: {
      zh: "Agent 的风险常出现在中间步骤：错误工具、错误参数、越权操作、无效重试和不可解释的分支。",
      en: "Agent risk often appears in intermediate steps: wrong tools, wrong parameters, unauthorized actions, useless retries, and opaque branches."
    },
    rubric: {
      zh: "答案应提到轨迹评估、工具调用、约束遵守、成本/延迟和失败恢复。",
      en: "A strong answer mentions trajectory evaluation, tool use, constraint following, cost/latency, and failure recovery."
    }
  },
  {
    id: "q-prompt-01",
    topic: "Prompting",
    difficulty: "beginner",
    type: "choice",
    title: {
      zh: "一个高质量系统提示词通常不应该只包含什么？",
      en: "What should a high-quality system prompt not contain only?"
    },
    options: [
      { id: "a", label: { zh: "角色和目标", en: "Role and goal" } },
      { id: "b", label: { zh: "输出格式", en: "Output format" } },
      { id: "c", label: { zh: "一句模糊口号", en: "A vague slogan" } },
      { id: "d", label: { zh: "边界和约束", en: "Boundaries and constraints" } }
    ],
    answer: "c",
    explanation: {
      zh: "提示词需要清晰定义任务、边界、输入输出和失败处理；口号式描述很难稳定约束行为。",
      en: "Prompts need task, boundaries, I/O, and failure handling; slogans rarely constrain behavior reliably."
    }
  },
  {
    id: "q-prompt-02",
    topic: "Prompting",
    difficulty: "intermediate",
    type: "short",
    title: {
      zh: "为什么在提示词里指定输出 schema 能提升工程稳定性？",
      en: "Why does specifying an output schema in a prompt improve engineering stability?"
    },
    explanation: {
      zh: "schema 让下游代码能可靠解析结果，也方便验证、重试和错误处理。",
      en: "A schema makes downstream parsing reliable and enables validation, retry, and error handling."
    },
    rubric: {
      zh: "答案应提到解析稳定性、类型约束、自动测试、错误恢复和下游接口。",
      en: "A strong answer mentions parsing stability, type constraints, automated tests, recovery, and downstream interfaces."
    }
  },
  {
    id: "q-vdb-01",
    topic: "Vector Database",
    difficulty: "beginner",
    type: "choice",
    title: {
      zh: "向量数据库在 RAG 中通常负责什么？",
      en: "What does a vector database usually do in RAG?"
    },
    options: [
      { id: "a", label: { zh: "存储和检索 embedding 表示", en: "Store and retrieve embedding representations" } },
      { id: "b", label: { zh: "训练基础大模型", en: "Train foundation models" } },
      { id: "c", label: { zh: "替用户写前端 CSS", en: "Write frontend CSS for users" } },
      { id: "d", label: { zh: "保证回答永远正确", en: "Guarantee answers are always correct" } }
    ],
    answer: "a",
    explanation: {
      zh: "向量数据库负责相似度搜索，帮助系统从知识库里找出语义相关的片段。",
      en: "A vector database supports similarity search so the system can retrieve semantically relevant chunks."
    }
  },
  {
    id: "q-vdb-02",
    topic: "Vector Database",
    difficulty: "advanced",
    type: "short",
    title: {
      zh: "为什么 metadata filter 对企业 RAG 很重要？",
      en: "Why are metadata filters important for enterprise RAG?"
    },
    explanation: {
      zh: "metadata filter 能按部门、权限、时间、文档类型等约束召回范围，减少越权和噪声。",
      en: "Metadata filters constrain retrieval by department, permission, time, document type, and more, reducing leakage and noise."
    },
    rubric: {
      zh: "答案应提到权限控制、租户隔离、时间过滤、文档类型和检索质量。",
      en: "A strong answer mentions access control, tenant isolation, time filters, document type, and retrieval quality."
    }
  },
  {
    id: "q-tool-01",
    topic: "Tool Use",
    difficulty: "intermediate",
    type: "choice",
    title: {
      zh: "工具调用 schema 最重要的作用是什么？",
      en: "What is the most important role of a tool-calling schema?"
    },
    options: [
      { id: "a", label: { zh: "让模型输出更长", en: "Make the model output longer" } },
      { id: "b", label: { zh: "约束工具名称、参数类型和必填字段", en: "Constrain tool name, parameter types, and required fields" } },
      { id: "c", label: { zh: "代替所有权限检查", en: "Replace all permission checks" } },
      { id: "d", label: { zh: "隐藏错误日志", en: "Hide error logs" } }
    ],
    answer: "b",
    explanation: {
      zh: "schema 让工具调用变得可验证、可解析，也能减少参数幻觉。",
      en: "A schema makes tool calls parseable and verifiable while reducing parameter hallucination."
    }
  },
  {
    id: "q-tool-02",
    topic: "Tool Use",
    difficulty: "advanced",
    type: "short",
    title: {
      zh: "为什么高风险工具调用需要权限边界和审计日志？",
      en: "Why do high-risk tool calls need permission boundaries and audit logs?"
    },
    explanation: {
      zh: "工具可能产生外部副作用。权限边界限制可执行动作，审计日志帮助追踪责任和复盘错误。",
      en: "Tools can create external side effects. Permissions limit actions, and audit logs support accountability and debugging."
    },
    rubric: {
      zh: "答案应提到外部副作用、最小权限、用户确认、可追溯性和事故复盘。",
      en: "A strong answer mentions side effects, least privilege, user confirmation, traceability, and incident review."
    }
  }
];

export const knowledgePoints: KnowledgePoint[] = [
  {
    id: "kp-agent-loop",
    date: "2026-05-28",
    topic: "Agent",
    title: { zh: "Agent 的核心闭环", en: "The Core Agent Loop" },
    summary: {
      zh: "Agent 通常由目标、状态、规划、工具调用和反馈更新组成。",
      en: "An agent usually combines goal, state, planning, tool use, and feedback updates."
    },
    details: {
      zh: "做 Agent 设计时，先明确目标和可用动作，再定义什么时候继续、什么时候停止、什么时候请求人工确认。",
      en: "When designing an agent, define the goal and available actions first, then specify when to continue, stop, or ask for human confirmation."
    },
    relatedQuestionIds: ["q-agent-01", "q-agent-02"]
  },
  {
    id: "kp-rag-chunking",
    date: "2026-05-29",
    topic: "RAG",
    title: { zh: "Chunking 是检索质量的地基", en: "Chunking Is the Foundation of Retrieval Quality" },
    summary: {
      zh: "chunk 过小容易丢上下文，过大容易带入噪声。",
      en: "Chunks that are too small lose context; chunks that are too large bring noise."
    },
    details: {
      zh: "实战中要结合文档结构、问题类型和评测集调 chunk size、overlap 与切分边界。",
      en: "In practice, tune chunk size, overlap, and boundaries with document structure, question types, and evaluation sets."
    },
    relatedQuestionIds: ["q-rag-01", "q-rag-02"]
  },
  {
    id: "kp-llm-parameters",
    date: "2026-05-30",
    topic: "LLM",
    title: { zh: "采样参数影响稳定性", en: "Sampling Parameters Shape Stability" },
    summary: {
      zh: "temperature 和 top-p 会影响输出的保守程度、创造性和可复现性。",
      en: "Temperature and top-p affect conservativeness, creativity, and reproducibility."
    },
    details: {
      zh: "结构化抽取和评测任务通常用低随机性；创意生成可以提高随机性，但要保留验证机制。",
      en: "Structured extraction and evaluation usually use lower randomness; creative generation can use more diversity with validation."
    },
    relatedQuestionIds: ["q-llm-01", "q-llm-02"]
  },
  {
    id: "kp-architecture-routing",
    date: "2026-05-31",
    topic: "Architecture",
    title: { zh: "Router 决定 AI 系统的控制流", en: "Routers Define AI System Control Flow" },
    summary: {
      zh: "Router 根据任务、上下文和能力把请求分配给合适模块。",
      en: "A router sends requests to suitable modules based on task, context, and capability."
    },
    details: {
      zh: "好的 router 应该可测试、可观测，并能处理未知任务和降级路径。",
      en: "A good router should be testable, observable, and able to handle unknown tasks and fallback paths."
    },
    relatedQuestionIds: ["q-arch-01", "q-arch-02"]
  },
  {
    id: "kp-eval-faithfulness",
    date: "2026-06-01",
    topic: "Evaluation",
    title: { zh: "Faithfulness 不是流畅度", en: "Faithfulness Is Not Fluency" },
    summary: {
      zh: "回答流畅不代表它被证据支持。",
      en: "A fluent answer is not necessarily supported by evidence."
    },
    details: {
      zh: "评估 RAG 时要同时看答案质量、证据相关性、事实一致性和引用可追溯性。",
      en: "RAG evaluation should check answer quality, evidence relevance, factual consistency, and citation traceability."
    },
    relatedQuestionIds: ["q-eval-01", "q-eval-02"]
  },
  {
    id: "kp-prompt-schema",
    date: "2026-06-02",
    topic: "Prompting",
    title: { zh: "输出 schema 是提示词工程化的入口", en: "Output Schemas Make Prompts Engineerable" },
    summary: {
      zh: "schema 把自然语言输出变成下游代码能验证的数据契约。",
      en: "A schema turns natural-language output into a data contract that code can validate."
    },
    details: {
      zh: "如果输出要被程序消费，就应该定义字段、类型、必填项和失败格式。",
      en: "If output is consumed by software, define fields, types, required properties, and failure format."
    },
    relatedQuestionIds: ["q-prompt-01", "q-prompt-02"]
  },
  {
    id: "kp-vector-metadata",
    date: "2026-06-03",
    topic: "Vector Database",
    title: { zh: "Metadata Filter 是企业 RAG 的安全阀", en: "Metadata Filters Are Enterprise RAG Guardrails" },
    summary: {
      zh: "metadata 能控制谁能检索什么、检索哪个时间段和哪类文档。",
      en: "Metadata controls who can retrieve what, from which time range, and from which document type."
    },
    details: {
      zh: "没有 metadata filter，向量相似度可能召回语义相关但权限错误的内容。",
      en: "Without metadata filters, similarity search may retrieve semantically relevant but unauthorized content."
    },
    relatedQuestionIds: ["q-vdb-01", "q-vdb-02"]
  },
  {
    id: "kp-tool-guardrails",
    date: "2026-06-04",
    topic: "Tool Use",
    title: { zh: "工具调用必须有边界", en: "Tool Use Needs Boundaries" },
    summary: {
      zh: "工具让模型能行动，也让错误产生真实副作用。",
      en: "Tools let models act, which also lets mistakes create real side effects."
    },
    details: {
      zh: "高风险工具应配置参数校验、权限控制、人工确认、审计日志和可回滚流程。",
      en: "High-risk tools should include validation, permissions, human confirmation, audit logs, and rollback flows."
    },
    relatedQuestionIds: ["q-tool-01", "q-tool-02"]
  }
];
