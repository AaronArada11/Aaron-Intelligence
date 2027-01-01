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

// Ordered reverse-chronologically (most recent first)
export const projects = [
  {
    ...projectImage("takal", 1024, 576),
    name: "Takal",
    year: "Dec 2026",
    imageAlt:
      "Takal iOS app mockup displaying daily calorie tracking, macro targets, and a planned Peanut Banana Overnight Oats meal.",
    shortDescription:
      "Filipino-first native iOS meal planner, nutrition tracker, smart grocery list, and personal cookbook powered by Swift 6, FastAPI, OR-Tools CP-SAT, and Gemini.",
    description:
      "Native iOS 18+ meal planning and nutrition platform built for Filipino kitchens and Philippine peso budgets—combining a deterministic Mifflin-St Jeor nutrition engine, Google OR-Tools CP-SAT weekly optimization, smart grocery aggregation, Cooking Mode, and an iOS Share Extension for SSRF-hardened recipe importing.",
    tags: [
      "Swift 6",
      "SwiftUI",
      "SwiftData",
      "Python",
      "FastAPI",
      "OR-Tools",
      "PostgreSQL",
      "Gemini",
    ],
    role: "Full-Stack & Native iOS Developer",
    context: "Personal project",
    category: "Native iOS & AI",
    accentColor: "var(--ctp-green)",
    previewColor: "var(--ctp-green)",
    previewMeta: {
      platform: "iOS 18+ · FastAPI · OR-Tools",
      tagline:
        "Know what to eat, how much to eat, and what to buy, every single week.",
      metrics: [
        { label: "Backend", value: "30 tables" },
        { label: "Tests", value: "66 passing" },
        { label: "Catalog", value: "42 PH foods" },
      ],
    },
    highlights: [
      "Built a zero-dependency Swift 6 / SwiftUI / SwiftData offline-first iOS app with a 5-tab architecture, Keychain token storage, Cooking Mode, Swift Charts progress tracking, and a native Share Extension via App Groups.",
      "Engineered a FastAPI modular monolith (30 SQLAlchemy 2.0 tables + Alembic migrations) pairing a deterministic Mifflin-St Jeor nutrition engine with a Google OR-Tools CP-SAT weekly meal optimizer and explicit infeasibility diagnostics.",
      "Implemented an SSRF-hardened, prompt-injection-safe recipe import pipeline supporting TikTok, YouTube, and Schema.org JSON-LD web URLs with human-in-the-loop review.",
      "Verified backend/iOS nutrition parity with shared fixtures, 38 backend pytest/Hypothesis tests, and 28 iOS XCTest unit tests.",
    ],
    caseStudy: {
      problem:
        "Most meal-planning and nutrition apps center on Western ingredients, omit Philippine peso budgeting, and rely on ungrounded LLM calorie estimates.",
      architecture:
        "SwiftUI + SwiftData iOS app & Share Extension (App Groups) → FastAPI modular monolith → Deterministic nutrition engine + OR-Tools CP-SAT solver + Gemini structured extraction → PostgreSQL / Supabase.",
      tradeoffs:
        "Keeping all calorie, macro, and metabolic math deterministic instead of delegating to an LLM adds upfront domain modeling, but guarantees reproducible accuracy and strict allergy/budget constraint enforcement.",
      outcomes:
        "38 backend tests (including Hypothesis property tests) and 28 iOS unit tests passing with verified Swift/Python nutrition parity.",
    },
    github: "https://github.com/AaronArada11/Takal",
  },
  {
    ...projectImage("peel", 1024, 576),
    name: "Peel",
    year: "Dec 2026",
    imageAlt:
      "Peel iOS app mockup showing the cylindrical page-peeling gesture with a Keep badge over a photo review card.",
    shortDescription:
      "Zero-dependency native iPhone photo cleaner with custom GPU Canvas page-peeling gestures, multi-step LIFO undo, and safe batch deletion.",
    description:
      "Native iOS 17+ photo cleaner designed to feel like flipping through a physical photo album rather than a storage utility—built with Swift 6, SwiftUI, PhotoKit, and SwiftData.",
    tags: ["Swift 6", "SwiftUI", "PhotoKit", "SwiftData", "XCTest", "iOS"],
    role: "Native iOS Developer",
    context: "Personal project",
    category: "Native iOS",
    accentColor: "var(--ctp-teal)",
    previewColor: "var(--ctp-teal)",
    previewMeta: {
      platform: "Native iOS 17+ · Zero Dependencies",
      tagline:
        "Keep what matters—physically inspired page-peeling gestures over a privacy-first camera roll cleaner.",
      metrics: [
        { label: "Codebase", value: "52 Swift files" },
        { label: "Tests", value: "25 unit + UI" },
        { label: "Deps", value: "0 third-party" },
      ],
    },
    highlights: [
      "Engineered a custom cylindrical page-peeling renderer (PagePeelGeometry, PeelPhysics, constant-hierarchy GPU Canvas) with touch-dependent pivots, curved paper underside, cast shadow, spring cancel, and reversed-peel undo.",
      "Separated transient gesture state from the authoritative ReviewSessionEngine, adding duplicate-commit guards, multi-step LIFO undo, bounded 4-photo prefetching, and external PhotoKit deletion reconciliation.",
      "Persisted sessions in SwiftData keyed by stable PHAsset.localIdentifier and staged deletions in a reviewable batch queue noting Apple's 30-day Recently Deleted window.",
      "Verified with 25 XCTest unit tests, an end-to-end XCUITest on iPhone 17 Simulator, and physical iPhone testing.",
    ],
    caseStudy: {
      problem:
        "Camera-roll cleaners typically feel like clinical storage utilities with anxiety-inducing instant deletes and no tactile sense of browsing memories.",
      architecture:
        "SwiftUI photo canvas + GPU Canvas PagePeelModifier → ReviewSessionEngine (@Observable/@MainActor) → PhotoKit (PHCachingImageManager) + SwiftData session store keyed by PHAsset.localIdentifier.",
      tradeoffs:
        "Staging left-swipes in a batch DeletionQueueView instead of deleting immediately adds one confirmation step, but eliminates accidental photo loss while keeping swipe flow fast.",
      outcomes:
        "Zero third-party dependencies, 25 unit tests + 1 end-to-end UI test passing, and tested on physical iPhone hardware.",
    },
    github: "https://github.com/AaronArada11/Peel",
  },
  {
    ...projectImage("corsa", 1024, 576),
    name: "CORSA",
    year: "Nov 2026",
    imageAlt:
      "CORSA mobile app mockup displaying a Toyota Vios odometer, brake inspection reminder, and studio garage background with a car and motorcycle.",
    shortDescription:
      "Cross-platform car & motorcycle ownership app with explainable maintenance predictions, background GPS trip tracking, receipt OCR, and 204 paint-masked studio vehicle renders.",
    description:
      "Offline-first mobile garage built with React Native, Expo, TypeScript, and SQLite (12 schema migrations) that turns mileage, service history, fuel fill-ups, and GPS drives into explainable maintenance deadlines and ownership analytics.",
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "SQLite",
      "Supabase",
      "OSRM",
      "Kotlin",
    ],
    role: "Full-Stack & Mobile Developer",
    context: "Personal project",
    category: "Mobile systems",
    accentColor: "var(--ctp-red)",
    previewColor: "var(--ctp-red)",
    previewMeta: {
      platform: "React Native · Expo · SQLite v12",
      tagline:
        "Explainable maintenance predictions, fuel efficiency, background GPS trips, and a 204-vehicle custom studio garage.",
      metrics: [
        { label: "Garage Art", value: "204 renders" },
        { label: "Tests", value: "126 passing" },
        { label: "Schema", value: "SQLite v12" },
      ],
    },
    highlights: [
      "Built pure domain calculators for mileage/calendar maintenance deadlines, consecutive full-tank fuel efficiency with GAP/PARTIAL handling, 30/90/365-day ownership forecasts, and monthly category budgets.",
      "Engineered screen-independent background GPS trip tracking with incremental SQLite point persistence, Pause/Resume segmented distance calculation, interrupted-trip recovery, and route sticker/card exports.",
      "Produced and audited 204 exact-model and brand-default studio vehicle posters (100 cars + 104 motorcycles) with lossless semantic paint masks and luminance-adaptive paint compositing.",
      "Verified with ESLint, TypeScript typecheck, 126 automated unit & in-memory SQLite tests, and iPhone 17 Simulator checks.",
    ],
    caseStudy: {
      problem:
        "Vehicle owners scatter service records, fuel receipts, documents, and trip logs across notes and spreadsheets, making true ownership costs and upcoming maintenance hard to track.",
      architecture:
        "Expo Router (TypeScript) → Pure domain calculators (Maintenance, Fuel, Forecasts, Trip Engine) → Offline SQLite repository (v12 migrations) + optional Supabase email-code auth & local JSON backup.",
      tradeoffs:
        "Enforcing a single source of truth per financial record (fuel_log, maintenance_log, expense) via unified projections avoids duplicate expense synchronization bugs at the cost of explicit cross-table query design.",
      outcomes:
        "126/126 automated unit & SQLite tests passing, 204/204 vehicle paint masks verified by pixel audit, and background GPS trips validated on simulator.",
    },
    github: "https://github.com/AaronArada11/Corsa",
  },
  {
    name: "Are You Cooked",
    year: "Oct 2026",
    shortDescription:
      "Evidence-based AI technical interviewer prototype with hardened Docker code sandboxing, hidden-test isolation, and six-dimension rubric feedback.",
    description:
      "Programming interview practice platform where candidates solve a coding exercise in a CodeMirror workspace, explain their approach, answer focused follow-ups, and receive rubric feedback validated strictly against recorded session event IDs.",
    tags: [
      "Python",
      "FastAPI",
      "Docker",
      "PostgreSQL",
      "Next.js",
      "TypeScript",
      "CodeMirror",
    ],
    role: "Full-Stack & AI Systems Developer",
    context: "Personal prototype",
    category: "AI systems",
    accentColor: "var(--ctp-peach)",
    previewColor: "var(--ctp-peach)",
    previewMeta: {
      platform: "FastAPI · Docker Sandbox · Next.js",
      tagline:
        "Isolated sibling-container execution and six-dimension rubric feedback grounded strictly in session evidence.",
      metrics: [
        { label: "Sandbox", value: "5s cap · RO" },
        { label: "Rubric", value: "6 dimensions" },
        { label: "Tests", value: "14 passing" },
      ],
    },
    highlights: [
      "Engineered a hardened Docker sibling-container executor for untrusted candidate Python code with no network, no host mounts, read-only filesystem, dropped capabilities, unprivileged user, and strict CPU/memory/process/5-second wall-time caps.",
      "Enforced a strict session lifecycle (introduction → solving → submitted → feedback → ended) keeping hidden tests and reference solutions isolated from interviewer inputs until submission.",
      "Built a six-dimension Pydantic feedback validator that verifies every cited event ID belongs to the session and reports honest insufficient-evidence states.",
      "Paired the FastAPI backend with a Next.js App Router + CodeMirror workspace supporting offline exploration and session JSON/code downloads.",
    ],
    caseStudy: {
      problem:
        "Coding practice platforms grade only final passing tests, missing how candidates reason, communicate trade-offs, and react to follow-up probes during real technical interviews.",
      architecture:
        "Next.js App Router + CodeMirror UI → Session proxy → FastAPI session state machine → Disposable hardened Docker Python sandbox → Pydantic evidence-linked rubric validator.",
      tradeoffs:
        "Running every submission in a disposable read-only sibling container adds orchestration complexity, but ensures untrusted candidate code never executes in the backend process or host shell.",
      outcomes:
        "9 backend tests and 5 frontend tests passing, with verified 5-second infinite-loop containment and public/hidden test separation.",
    },
  },
  {
    ...projectImage("foundry", 3420, 1914, "v2"),
    name: "Foundry",
    year: "Sep 2026",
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
    ...projectImage("aaron-intelligence", 870, 840),
    name: "Aaron Intelligence",
    year: "Jun–Sep 2026",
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
    year: "Jun 2026",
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
  {
    ...projectImage("mirror-mentor", 1800, 1045),
    name: "Mirror Mentor",
    year: "May 2026",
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
];
