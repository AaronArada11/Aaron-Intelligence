const PROJECT_IMAGE_WIDTHS = [640, 960, 1280, 1800];

function projectImage(name, width, height, version = "v1") {
  const variantWidths = PROJECT_IMAGE_WIDTHS.filter((variant) => variant < width);

  if (width <= 1800) {
    variantWidths.push(width);
  }

  return {
    image: `/images/projects/${name}.png`,
    imageAvifSrcSet: [...new Set(variantWidths)]
      .sort((left, right) => left - right)
      .map(
        (variant) =>
          `/images/projects/optimized/${version}/${name}-${variant}.avif ${variant}w`,
      )
      .join(", "),
    imageWidth: width,
    imageHeight: height,
  };
}

export const projects = [
  {
    ...projectImage("aaron-intelligence", 870, 840),
    name: "Aaron Intelligence",
    year: "2026",
    shortDescription:
      "Production RAG portfolio assistant built with FastAPI, Gemini, Supabase pgvector, Langfuse tracing, and a 195-request evaluation suite.",
    description:
      "Personalized RAG assistant grounded in 19 structured Markdown knowledge documents about my projects, skills, education, leadership, and career goals—instrumented end-to-end with Langfuse observability and automated evaluation.",
    tags: ["Python", "FastAPI", "Gemini", "Supabase", "pgvector", "Langfuse", "React"],
    role: "AI & Full-Stack Engineer",
    context: "Flagship personal project",
    category: "AI engineering",
    accentColor: "var(--ctp-accent)",
    previewColor: "var(--ctp-accent)",
    imageAlt:
      "Aaron Intelligence chat interface introducing the AI portfolio representative.",
    imageFit: "contain",
    highlights: [
      "Engineered a retrieval-augmented generation pipeline using Gemini embeddings (gemini-embedding-001) and Supabase pgvector, reducing prompt context size by ~97% compared to full-corpus stuffing.",
      "Implemented hierarchical heading-aware Markdown chunking, query/document task-type alignment, similarity gating, and XML-delimited system instructions to prevent prompt injection and hallucination.",
      "Instrumented retrieval, context assembly, and generation spans in Langfuse alongside a 65-question × 3-run (195-request) evaluation harness measuring latency and token economics.",
      "Hardened the public FastAPI endpoint with sliding-window rate limiting, input/output token caps, least-privilege Supabase anon key reads, and non-blocking trace flushing.",
    ],
    caseStudy: {
      problem:
        "Recruiters and hiring managers rarely have time to dig through static resumes and multiple GitHub repositories to verify specific technical details.",
      architecture:
        "React 19 chat widget → FastAPI (/chat) → Gemini embedding (RETRIEVAL_QUERY) → Supabase pgvector match_documents RPC → similarity threshold gate → Gemini 2.5 Flash with separated system_instruction → Langfuse background trace flush.",
      tradeoffs:
        "A ~15.8k-token personal corpus could fit in long-context prompt caching, but building an explicit pgvector RAG + Langfuse + eval pipeline demonstrates production retrieval engineering, token-cost reduction (~97%), and observable latency attribution.",
      outcomes:
        "195-request Langfuse-instrumented evaluation pipeline across 19 curated Markdown knowledge documents, live in production on aaronarada.tech.",
    },
    github: "https://github.com/AaronArada11/Aaron-Intelligence",
    demoAction: "chat",
  },
  {
    ...projectImage("kumpas", 1800, 1045),
    name: "KUMPAS",
    year: "2026",
    shortDescription:
      "Real-time Filipino Sign Language recognition using MediaPipe landmarks + LSTM sequence modeling across 29 gesture classes and 6 Philippine languages.",
    description:
      "Accessibility-focused Filipino Sign Language translator built during ACM TechSprint: Asteria 2026. As the ML Developer, I built and deployed a live webcam recognition pipeline using 30-frame MediaPipe hand-landmark sequences (126 features/frame) classified by a TensorFlow LSTM model.",
    tags: ["Python", "TensorFlow", "LSTM", "MediaPipe", "OpenCV", "React", "Railway"],
    role: "ML Developer",
    context: "ACM TechSprint: Asteria 2026",
    category: "Machine learning",
    accentColor: "var(--ctp-accent)",
    previewColor: "var(--ctp-accent)",
    imageAlt:
      "KUMPAS homepage presenting its Filipino Sign Language translator and six-step workflow.",
    highlights: [
      "Trained and integrated a TensorFlow LSTM sequence classifier across 29 Filipino Sign Language gesture classes using 30-frame temporal windows.",
      "Extracted 126 normalized MediaPipe hand-landmark coordinates per frame via OpenCV for lighting- and background-resilient inference.",
      "Connected live webcam predictions to readable translations across six Philippine languages and deployed the split Vercel frontend + Railway ML backend.",
      "Authored 14 of the team repository's 42 commits as the project's ML Developer.",
    ],
    caseStudy: {
      problem:
        "Deaf and hard-of-hearing communities in the Philippines face daily communication barriers because mainstream sign-language tools focus almost exclusively on ASL rather than FSL and regional Philippine languages.",
      architecture:
        "Browser webcam → OpenCV/MediaPipe landmark extraction (126 features × 30 frames) → TensorFlow LSTM classifier (29 classes) on Railway → React/Vite frontend on Vercel with 6-language translation output.",
      tradeoffs:
        "Using skeletal hand landmarks (126 floats/frame) instead of raw RGB video frames drastically reduced model size, training data requirements, and inference latency on CPU-only hackathon hosting.",
      outcomes:
        "End-to-end real-time recognition across 29 FSL gesture classes and 6 Philippine languages shipped within hackathon constraints.",
    },
    github: "https://github.com/Praybeyt-Benjamin-Techsprint/Kumpas",
  },
  {
    ...projectImage("foundry", 3420, 1914, "v2"),
    name: "Foundry",
    year: "2026",
    shortDescription:
      "Registry-driven 6-tool utility platform with React, TypeScript, FastAPI, Redis worker queues, S3 artifact storage, Docker, and 24 test files.",
    description:
      "Extensible developer utility platform with six registered tools spanning media downloads, PDF-to-Word and image format conversion, schedule comparison, and QR generation—separating web and worker processes via Redis queues and S3-compatible storage.",
    tags: ["React", "TypeScript", "Python", "FastAPI", "Redis", "Docker", "FFmpeg", "S3"],
    role: "Full-Stack Developer",
    context: "Personal project",
    category: "Developer utilities",
    accentColor: "var(--ctp-accent)",
    previewColor: "var(--ctp-accent)",
    imageAlt:
      "Foundry interface showing its searchable utility catalog.",
    highlights: [
      "Designed a manifest-driven tool registry so adding a new feature module automatically registers it in search, navigation, and routing without manual homepage edits.",
      "Separated synchronous HTTP handling from heavy FFmpeg/document jobs using Redis-backed background worker queues and S3-compatible object storage.",
      "Ships six production utilities (Link QR Generator, YouTube/TikTok downloaders, Image Format Converter, PDF to Word, Schedule Comparator) packaged with Docker.",
      "Backed by 24 automated backend, frontend, and end-to-end test files.",
    ],
    caseStudy: {
      problem:
        "Everyday file-conversion and media utility sites are cluttered with ads, arbitrary paywalls, and fragile synchronous uploads that time out on large files.",
      architecture:
        "React + TypeScript (Vite) frontend → FastAPI API service → Redis job queue → containerized Python/FFmpeg workers → S3-compatible artifact storage.",
      tradeoffs:
        "Decoupling API and worker containers via Redis adds operational setup over a single monolith, but prevents CPU-heavy FFmpeg and PDF conversions from blocking web requests.",
      outcomes:
        "6 registered utilities running on a modular registry architecture verified by 24 test files.",
    },
    github: "https://github.com/AaronArada11/The-Foundry",
  },
  {
    ...projectImage("mirror-mentor", 1800, 1045),
    name: "Mirror Mentor",
    year: "2026",
    shortDescription:
      "4th-place hackathon Socratic AI coding mentor with 17 FastAPI endpoints, Supabase Auth/RLS/Realtime, and four-phase guided feedback.",
    description:
      "AI-powered educational platform built during ACM Developers Week to teach programming through guided Socratic questions instead of direct spoilers. As Project Lead, I architected 17 REST endpoints, Supabase Auth/RLS/Realtime integration, and a four-phase feedback loop.",
    tags: ["Gemini", "FastAPI", "Supabase", "RLS", "Realtime", "Vercel"],
    role: "Project Lead",
    context: "ACM Developers Week · 4th place",
    category: "AI education",
    accentColor: "var(--ctp-accent)",
    previewColor: "var(--ctp-blue)",
    imageAlt:
      "Mirror Mentor interface with side-by-side code editor and AI Professor panels.",
    highlights: [
      "Led team architecture and authored 18 of 28 repository commits, earning 4th place at ACM Developers Week.",
      "Built 17 FastAPI REST endpoints covering authentication, conversation history, monitoring, and Gemini-assisted code analysis.",
      "Implemented Supabase Auth, Row-Level Security (RLS), and Realtime updates alongside a structured four-phase Socratic prompt workflow.",
      "Usability-tested conversation flow, authentication, and feedback quality with five CS students.",
    ],
    caseStudy: {
      problem:
        "Generic LLM coding assistants hand students copy-pasteable solutions, bypassing the debugging and reasoning practice needed to learn programming.",
      architecture:
        "Side-by-side code editor UI → 17 FastAPI REST endpoints → 4-phase Socratic Gemini prompt state machine → Supabase Auth, RLS, and Realtime.",
      tradeoffs:
        "Enforcing a 4-phase Socratic state machine adds prompt-design complexity over freeform chat, but keeps the model from leaking full answers prematurely.",
      outcomes:
        "Awarded 4th place at ACM Developers Week; validated with 5 student testers.",
    },
    github: "https://github.com/Goodness-Gracious-GG/demo",
  },
  {
    ...projectImage("algo-visualizer", 3420, 1914),
    name: "AlgoVisualizer",
    year: "2026",
    shortDescription:
      "Interactive step-by-step visualizer for seven sorting algorithms with live speed and dataset controls.",
    description:
      "Interactive CS learning tool that turns seven sorting algorithms into step-by-step visual lessons, letting learners compare algorithmic behavior while adjusting array size and animation speed in real time.",
    tags: ["React", "JavaScript", "CSS"],
    role: "Frontend Developer",
    context: "Educational project",
    category: "Interactive systems",
    accentColor: "var(--ctp-accent)",
    previewColor: "var(--ctp-mauve)",
    imageAlt:
      "AlgoVisualizer sorting interface with algorithm controls and an array of green bars.",
    highlights: [
      "Visualizes seven sorting algorithms: merge, quick, heap, bubble, selection, radix, and insertion sort.",
      "Exposes element comparisons and swaps through configurable real-time animation controls.",
    ],
    github: "https://github.com/AaronArada11/AlgoVisualizer",
  },
];
