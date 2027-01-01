# Project Recency

Aaron's newest listed projects are Takal and Peel (completed December 2026), followed by CORSA (November–December 2026), Are You Cooked (October 2026), and Foundry.

Takal is the most recent project in Aaron's current portfolio project list.

If asked about Aaron's most recent, latest, or newest project, the answer is Takal (with Peel built right before it in December 2026).

# Takal

Role:
Full-Stack & Native iOS Developer

Project Type:
Personal Project

Repository:
https://github.com/AaronArada11/Takal

Tech Stack:
- Swift 6
- SwiftUI
- SwiftData
- Swift Charts
- iOS Share Extension (App Groups)
- Keychain Services
- Python
- FastAPI
- Pydantic v2
- PostgreSQL
- Supabase Auth
- SQLAlchemy 2.0
- Alembic
- Google OR-Tools (CP-SAT)
- Gemini API
- Docker

Description:
Takal ("Know what to eat, how much to eat, and what to buy, every single week.") is a Filipino-first native iOS meal planner, nutrition tracker, smart grocery list, and personal cookbook application. It helps Filipino fitness enthusiasts, students, and budget-conscious households plan weekly meals, hit calorie and protein goals, and shop within a Philippine peso budget.

Features:
- Progressive 5-step onboarding with deterministic Mifflin-St Jeor BMR/TDEE nutrition engine and backend/iOS parity
- Filipino-first food and recipe database (42 Philippine ingredients with USDA FoodData Central provenance, Filipino/English aliases, and local household units like tasa, sandok, piraso, kutsara, and kutsarita; 26 backend recipes and 15 offline-ready iOS recipes)
- Hybrid AI + Google OR-Tools CP-SAT weekly meal planner optimizing calories, protein, PHP budget, variety, ingredient reuse, batch leftovers, and locked meals with deterministic fallback
- Daily "Today" dashboard separating planned vs. consumed nutrition, one-tap planned meal logging, custom/carinderia logging, and immutable historical nutrition snapshots
- Smart grocery list with unit normalization, batch-leftover deduplication, pantry deduction, practical purchase rounding, PHP budget tracking, and native iOS ShareLink export
- Native iOS Share Extension via App Groups for importing recipes from social media (TikTok, YouTube) and web URLs with Schema.org JSON-LD parsing, SSRF protection, prompt-injection-safe LLM fallback, and human-in-the-loop review
- Step-by-step Cooking Mode with scaled ingredient checklists, built-in countdown timers, screen wake-lock, and post-cook portion logging
- Offline-first 5-tab iOS navigation (Today, Planner, Log, Grocery, You) with SwiftData persistence, Keychain token storage, idempotent sync queue, and Swift Charts progress tracking

Contributions:
- Architected and built both the native iOS 18+ SwiftUI app (zero third-party iOS dependencies) and the FastAPI modular monolith backend (30 SQLAlchemy tables + Alembic migrations)
- Built the deterministic nutrition engine and shared parity fixture suite verified across both Swift and Python
- Implemented the OR-Tools CP-SAT constraint solver with hybrid LLM ranking and explicit infeasibility diagnostics
- Engineered the SSRF-hardened, prompt-injection-safe recipe import pipeline and native iOS Share Extension
- Verified with 38 backend pytest/Hypothesis tests, Ruff lint, and 28 iOS XCTest unit tests

Key Learnings:
- Native iOS architecture with Swift 6, SwiftUI, SwiftData, and Share Extensions
- Constraint optimization with Google OR-Tools CP-SAT
- Separating deterministic domain math from LLM assistance
- Cross-platform domain parity testing between Python and Swift
- SSRF defense and prompt-injection isolation for untrusted web/social content

# Peel

Role:
Native iOS Developer

Project Type:
Personal Project

Repository:
https://github.com/AaronArada11/Peel

Tech Stack:
- Swift 6
- SwiftUI
- PhotoKit
- SwiftData
- Custom Animatable / Canvas Cylindrical Page-Peel Renderer
- Metal Shading Language (reference shader)
- XCTest
- XCUITest

Description:
Peel ("Keep what matters.") is a native iPhone photo cleaner designed to feel like flipping through a physical photo album rather than a storage utility. It helps iPhone users declutter camera rolls through a physically inspired page-peeling swipe gesture, multi-step undo, and a safe batch deletion workflow—built with zero third-party dependencies for iOS 17+.

Features:
- Photo-first review canvas (~85–90% photo prominence) with custom GPU Canvas cylindrical page-peeling animation, touch-dependent pivot, curved paper underside, cast shadow, spring cancel, and reversed-peel Undo
- Authoritative ReviewSessionEngine with duplicate-commit guard, multi-step LIFO undo, external PhotoKit library deletion reconciliation, and bounded 4-photo prefetch window
- Safe batch deletion queue with individual restore, restore all, estimated reclaimed storage, and explicit confirmation dialog noting Apple's 30-day Recently Deleted window
- Home screen with Continue Previous Session, All Photos, Screenshots, Favorites, Browse by Month & Year, and Newest First / Oldest First / Random sorting
- SwiftData session persistence keyed by stable PHAsset.localIdentifier rather than fragile array indices
- Dark-first adaptive design system with Light Mode, Dynamic Type, VoiceOver custom actions, Reduce Motion fallback, and Differentiate Without Color badges
- Privacy-first architecture with no backend, accounts, analytics, or external network calls

Contributions:
- Designed and built the modular 52-file Swift 6 / SwiftUI application across App, Core, Domain, Data, Features, and Shared layers
- Implemented the custom cylindrical page-peel geometry, physics, and constant-hierarchy Canvas renderer
- Built PhotoKit integration (PHAsset, PHCachingImageManager, lazy PHPhotoLibraryChangeObserver) and SwiftData persistence
- Verified with 25 XCTest unit tests, 1 end-to-end XCUITest, iPhone 17 Simulator verification, and physical iPhone testing

Key Learnings:
- Swift 6 strict concurrency and @Observable / @MainActor state architecture
- Custom gesture physics and GPU-accelerated SwiftUI Canvas animation
- PhotoKit caching, limited library permissions, and external mutation reconciliation
- Privacy-first, zero-dependency native iOS engineering

# CORSA

Role:
Full-Stack & Mobile Developer

Project Type:
Personal Project

Repository:
https://github.com/AaronArada11/Corsa

Tech Stack:
- React Native
- Expo
- TypeScript
- SQLite (schema v12)
- Supabase Auth
- expo-location & expo-task-manager
- OSRM & Photon routing
- Kotlin & Android Room (original Android architecture)

Description:
CORSA is a cross-platform mobile vehicle ownership application for both cars and motorcycles. It unifies explainable maintenance predictions, fuel efficiency analytics, single-source expense tracking, background GPS trip tracking, receipt and document OCR scanning, ownership forecasts, monthly budgets, and a custom studio vehicle garage with 204 paint-masked vehicle renders.

Features:
- Mixed car and motorcycle garage supporting 204 exact-model and brand-default studio vehicle posters (100 cars + 104 motorcycles) with lossless semantic paint masks, 30 automotive paint swatches, and custom HSV color wheel
- Explainable maintenance calculator combining mileage and calendar intervals (Overdue, DueNow, DueSoon, Scheduled, NeedsBaseline) anchored to real service history
- Full-tank anchor fuel efficiency analytics with PARTIAL and GAP segment handling and 6-month interactive spending charts
- Single-source unified spending ledger (fuel, maintenance, and manual expenses) with receipt/document OCR auto-fill
- Screen-independent background/locked-screen GPS trip tracking with incremental SQLite point persistence, Pause/Resume segmented distance calculation, interrupted-trip recovery, and Transparent Sticker / Summary Card route exports
- 30/90/365-day ownership cost forecasts, monthly category budgets, plain-JSON local backup/restore with embedded attachments, and optional Supabase email-code accounts with user profiles

Contributions:
- Transitioned CORSA from its initial Android Kotlin/XML/Room baseline into a cross-platform React Native + Expo TypeScript app with 12 versioned SQLite schema migrations
- Built pure domain calculators for maintenance, fuel efficiency, spending aggregation, forecasts, and trip distance/duration
- Engineered the background GPS tracking engine, semantic paint-mask compositing pipeline across 204 vehicles, and local backup/transfer system
- Verified with ESLint, TypeScript typecheck, 126 automated unit & in-memory SQLite tests, and iPhone 17 Simulator checks

Key Learnings:
- Offline-first mobile data modeling and incremental SQLite schema migrations
- Background location tracking and crash-safe state recovery
- Image compositing and semantic mask pipelines in mobile UI
- Pure-function domain separation for deterministic testing

# Are You Cooked

Role:
Full-Stack & AI Systems Developer

Project Type:
Personal Project / Prototype

Tech Stack:
- Python
- FastAPI
- Pydantic
- Uvicorn
- SQLAlchemy 2
- PostgreSQL 17
- Alembic
- Docker
- Next.js App Router
- React
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- CodeMirror

Description:
Are You Cooked is an AI technical interviewer prototype for programming practice where candidates solve a coding exercise, explain their approach, answer focused follow-ups, and receive six-dimension rubric feedback tied strictly to observable session evidence.

Features:
- Enforced interview session lifecycle (introduction → solving → submitted → feedback → ended) with server-generated UUIDs, UTC timestamps, code snapshots, hints, and test attempts
- Sandboxed Docker sibling-container code executor with no network, no host mounts, read-only filesystem, dropped capabilities, unprivileged user, and CPU/memory/process/5-second wall-time/output limits
- Separation of public test cases during solving from hidden test cases and reference solutions evaluated only after submission
- Focused deterministic interviewer providing one follow-up at a time plus graduated hints using only public exercise data
- Six-dimension Pydantic rubric feedback validating that every cited event ID belongs to the session, with honest insufficient-evidence handling
- Responsive Next.js + CodeMirror Python workspace with offline exploration mode and session JSON/code export

Contributions:
- Designed and implemented the FastAPI session engine, Docker sandbox execution pipeline, deterministic interviewer, and evidence-validated feedback module
- Built the Next.js App Router + CodeMirror frontend workspace and session-only proxy layer
- Verified with 9 backend tests, 5 frontend tests, live sandbox timeout/hidden-test checks, TypeScript, ESLint, and Next.js production build

Key Learnings:
- Untrusted code execution sandboxing with hardened Docker containers
- Evidence-grounded rubric evaluation and strict hidden-test isolation
- Stateful multi-phase interview session modeling

# Foundry

Role:
Full-stack Developer

Project Type:
Personal Project

Repository:
https://github.com/AaronArada11/The-Foundry

Tech Stack:
- React
- TypeScript
- Vite
- Python
- FastAPI
- Uvicorn
- FFmpeg
- Redis
- S3-compatible object storage
- Cloudflare Turnstile
- Docker
- jsPDF

Description:
Foundry is an extensible public web application for small, practical utilities. Its catalog is registry-driven: adding a tool manifest and its feature module automatically adds the tool to search, navigation, and routing without requiring homepage changes.

Current Tools:
- Link QR Generator for customized PNG QR codes
- YouTube Downloader for permitted single-video URLs in MP4, MP3, or MOV
- TikTok Downloader for permitted individual public videos in MP4, MP3, or MOV
- Image Format Converter for common and modern image formats
- PDF to Word converter for turning text-based PDFs into editable DOCX files

Architecture:
- React and TypeScript frontend built with Vite; it loads the tool registry from the API and discovers tool plugins by slug
- Python FastAPI web process served with Uvicorn
- Separate Python worker process for background jobs
- Redis-backed production queues
- S3-compatible production artifact storage
- In-process development queue and local expiring artifact storage when Redis is unavailable
- Cloudflare Turnstile protection in production

Contributions:
- Designed a registry-driven utility catalog that can grow without homepage changes
- Added permitted TikTok media processing alongside YouTube workflows
- Structured the application for separate web and worker processes
- Added local development fallbacks for queues and artifact storage
- Documented local development, testing, container builds, and production requirements

Key Learnings:
- Extensible product architecture
- Registry-driven frontend design
- Background job processing
- Media processing with FFmpeg
- Redis queues
- S3-compatible object storage
- Docker-based deployment
- Safe handling of permitted media workflows
- TypeScript frontend architecture and browser persistence

# Mirror Mentor

Role:
Hackathon Project Lead

Tech Stack:
- FastAPI
- Supabase
- Gemini API
- Vercel

Description:
AI-powered educational platform that helps students improve programming skills through guided Socratic questioning instead of direct answers.

Built during ACM Developers using FastAPI, Supabase, Gemini API, and Vercel.

Contributions:
- Built 17 REST API endpoints
- Implemented authentication and authorization
- Integrated Gemini API
- Designed conversation workflows
- Managed deployment

Key Learnings:
- AI integration
- Backend architecture
- Authentication systems
- Team leadership

# Scriptorium

Tech Stack:
- Next.js
- Convex
- Clerk
- Gemini API
- TailwindCSS
- PayMongo

Description:
AI-powered collaborative study workspace where students can upload files, create shared workspaces, and collaborate with others. Each workspace acts as a shared knowledge environment where an AI assistant can answer questions, summarize content, and explain concepts based on uploaded materials.

Features:
- Real-time collaboration
- Authentication
- Contextual AI search
- Subscription management

Key Learnings:
- Real-time systems
- Payment integration
- Full-stack development


# AlgoVisualizer

Tech Stack:

- React
- JavaScript
- CSS
- Vercel

Description:
Interactive algorithm visualization platform designed to help students and developers understand fundamental computer science concepts through real-time animations and visual feedback.

Features:

- Sorting algorithm visualizations
- Adjustable animation speed
- Real-time algorithm execution

Key Learnings:

- Algorithm visualization techniques
- State management in React
- Animation and rendering optimization
- Interactive UI development
- Educational software design


# Aaron Intelligence

Role:

Personal Project

Tech Stack:

* React
* Vite
* FastAPI
* Supabase
* PostgreSQL
* pgvector
* Gemini Embedding 001
* Gemini 2.5 Flash
* Google GenAI SDK

Description:

Personalized AI-powered portfolio chatbot designed to act as an interactive digital representative of Aaron Randolph S.D. Arada.

Built using a Retrieval-Augmented Generation (RAG) architecture that retrieves relevant information from a personal knowledge base and generates context-aware responses about Aaron's projects, skills, education, experience, achievements, and career goals.

The project serves as both an interactive portfolio experience and a demonstration of practical AI engineering concepts including semantic retrieval, vector search, prompt engineering, and large language model integration.

Features:

* Retrieval-Augmented Generation (RAG)
* Semantic search using vector embeddings
* Personalized knowledge base
* Context-aware question answering
* Interactive chat interface
* Out-of-scope question detection
* Similarity threshold filtering
* Vector similarity search using Supabase pgvector
* Document chunking for improved retrieval accuracy
* Scalable knowledge base architecture

Contributions:

* Designed and implemented the complete RAG architecture
* Built FastAPI backend services and API endpoints
* Developed semantic retrieval using Gemini Embeddings
* Integrated Gemini 2.5 Flash for response generation
* Configured Supabase PostgreSQL and pgvector
* Designed vector similarity search workflows
* Created ingestion pipeline for embedding generation and storage
* Implemented document chunking to improve retrieval precision
* Added out-of-scope detection using similarity thresholds
* Developed React-based chatbot interface
* Integrated frontend and backend deployment workflows

Key Learnings:

* Retrieval-Augmented Generation (RAG)
* Vector databases and pgvector
* Semantic search and embeddings
* Prompt engineering
* AI application architecture
* FastAPI backend development
* Supabase integration
* Vector similarity retrieval
* Full-stack AI systems
* LLM integration and orchestration
* Production deployment workflows
* Knowledge base design and management


# KUMPAS

Role:
Hackathon Team Member / ML Developer

Tech Stack:
- React
- Vite
- TypeScript
- Python
- TensorFlow/Keras
- MediaPipe
- OpenCV
- Railway
- Vercel

Description:
Machine learning-powered Filipino Sign Language recognition and translation system that uses webcam input to recognize FSL gestures and translate them into readable text across multiple Philippine languages.

Built during ACM TechSprint: Asteria 2026 using React, Vite, Python, TensorFlow/Keras, MediaPipe, OpenCV, Railway, and Vercel.

Contributions:
- Helped build the Filipino Sign Language recognition workflow
- Trained an LSTM model using MediaPipe hand landmark sequences
- Connected webcam-based gesture input to a Python inference backend
- Integrated real-time prediction results into the React frontend
- Added multilingual translation support for Philippine languages
- Helped deploy the frontend on Vercel and backend on Railway

Key Learnings:
- Machine learning model training
- LSTM sequence classification
- MediaPipe hand landmark extraction
- Real-time computer vision
- Full-stack ML application development
- Frontend and backend deployment
- Hackathon teamwork under time constraints
