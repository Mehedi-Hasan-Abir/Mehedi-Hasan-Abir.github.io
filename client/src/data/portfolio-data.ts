// Static portfolio data for GitHub Pages deployment
export const educationData = [
  { institution: "Ahsanullah University of Science and Technology (AUST)", degree: "Bachelor of Science in Computer Science & Engineering", period: "Apr 2016 – Jan 2021" },
  { institution: "Hermann Gmeiner School, Mirpur", degree: "Higher Secondary Certificate (HSC)", period: "2013 – 2015" },
  { institution: "Mirpur Bangla School & College", degree: "Secondary School Certificate (SSC)", period: "2003 – 2013" }
];

export const researchData = [
  { title: "Bengali Intent Classification with Generative Adversarial BERT", authors: "Mehedi Hasan (First Author)", venue: "2023 ICCIT / IEEE Xplore", year: "2023", link: "https://ieeexplore.ieee.org/document/10440989/" },
  { title: "Design of an Arrhythmia Classification Algorithm Using 2-D Convolutional Neural Network", authors: "Mehedi Hasan (First Author)", venue: "Undergraduate Thesis, AUST", year: "2021", link: "" }
];

export const interestsData = [
  { icon: "\u26BD", title: "Football", desc: "I love watching and playing football whenever I can" },
  { icon: "\uD83C\uDFAC", title: "Cinema & Series", desc: "A true cinefile who watches movies and series religiously" },
  { icon: "\uD83D\uDCF8", title: "Photography", desc: "Passionate about art, especially photography and visual storytelling" },
  { icon: "\u2708\uFE0F", title: "Travel", desc: "Always up for exploring new places and cultures" },
  { icon: "\uD83C\uDFC6", title: "All Sports", desc: "Tennis, cricket, basketball, table tennis - I watch them all" },
  { icon: "\uD83C\uDFB5", title: "Music", desc: "Music is a big part of my life and creative process" }
];

export const heroPhrases = [
  "Building production-grade LLM systems",
  "Designing resilient AI pipelines",
  "Turning complex documents into useful data",
  "Shipping fast interfaces with measurable impact",
];

export const portfolioData = {
  personalInfo: {
    id: 1,
    name: "Mehedi Hasan Abir",
    role: "AI/ML Engineer",
    bio: "Senior AI/ML Engineer with 5+ years of experience building production AI systems across LLMs, RAG, document intelligence, and distributed services.",
    // Primary, public address. Drives every mailto on the site.
    email: "hello@mhabir.dev",
    // Retained as a live secondary. Listed in the footer only, never as the
    // primary contact, so the domain address stays the one people use.
    secondaryEmail: "abir.aust.102@gmail.com",
    phone: "(+880) 1521323549",
    github: "https://github.com/Mehedi-Hasan-Abir",
    linkedin: "https://linkedin.com/in/mehedihasan102",
    location: "Dhaka, Bangladesh",
    avatarUrl: "/images/profile_re.webp",
    resumeUrl: "/images/resume.pdf",
    facebook: "https://www.facebook.com/mehedihasan.abir.7/",
    instagram: "https://www.instagram.com/___abracadabra_____/",
    medium: "https://medium.com/@mhabir102",
  },
  experiences: [
    {
      id: 1,
      title: "Senior Software Engineer (AI/ML)",
      company: "Technonext",
      period: "Jun 2025 – Present",
      description: [
        "CRM Platform - Built a multi-step agentic customer-care system with hybrid RAG, MCP-based tooling, contextual capability filtering, and cloud/local model fallbacks.",
        "Tech: LangGraph, Hybrid RAG, MCP, OpenAI API, Gemini API, vLLM",
        "Candidate Speech Assessment - Built a multi-tenant voice assessment pipeline with validated scoring, asynchronous job tracking, and scheduled processing.",
        "Tech: Google Gemini 3.1 Pro, Pydantic, S3, PostgreSQL, Redis, RabbitMQ, Celery Beat",
        "Food Delivery - Built a gRPC cuisine-prediction service with vector retrieval and Redis-powered personalization; optimized ONNX inference to 100 RPS on 2 vCPU.",
        "Tech: gRPC, Sentence Transformers, FAISS, PostgreSQL, Redis, ONNX",
        "E-commerce - Built visual product search with catalog ingestion, Kafka processing, Spark ETL, vector retrieval, and ranking.",
        "Tech: CLIP, FAISS, Elasticsearch, Kafka, Apache Spark, ONNX, OpenVINO",
        "Passport MRZ Scanner - Built a real-time extraction pipeline with micro-batching and CPU-isolated workers.",
        "Tech: ONNX, Redis Streams, Python, Golang, Multiprocessing",
        "Infrastructure - Deployed and monitored production services with containerization, orchestration, CI/CD, and automated scaling.",
        "Tech: Docker, Docker Compose, Kubernetes, GitHub Actions, Prometheus, Grafana",
      ],
    },
    {
      id: 2,
      title: "Senior AI Engineer",
      company: "Next Solution Lab",
      period: "Jun 2023 – Jun 2025",
      description: [
        "Led English DeepICR for contracts and invoices, covering text detection, layout detection, recognition, and data extraction with noise, handwriting, and spell-correction handling.",
        "Tech: Mask R-CNN, OpenCV, YOLOv7, DBNet, RCNN+Attention, LCNN, LayoutLM, BROS",
        "Optimized training and inference through fine-tuning, parallel processing, multi-GPU training, and PDF batching.",
        "Tech: PyTorch DDP, CUDA, cuDNN, joblib, Keras, TensorFlow",
        "Standardized evaluation reports, packaged services, and managed deployments and monitoring.",
        "Tech: XlsxWriter, pandas, Docker, Node.js, React, AWS, Elasticsearch, CloudWatch",
        "Built LoRA/PEFT LLM adaptation workflows and inference acceleration pipelines.",
        "Tech: HuggingFace Transformers, TRL, BitsAndBytes, ONNX",
        "Built a Japanese legal RAG system with memory and inference caching for conversational Q&A.",
        "Tech: LangChain, ChromaDB, Elasticsearch, FastAPI",
      ],
    },
    {
      id: 3,
      title: "AI Engineer",
      company: "Next Solution Lab",
      period: "Jun 2022 – Jun 2023",
      description: [
        "Built a Japanese text-recognition training pipeline with augmentation, evaluation, automated reporting, and ~5,000-character coverage.",
        "Tech: RCNN+CTC",
        "Trained and tested English DeepICR models on new datasets each sprint and standardized onboarding and regression tests.",
        "Built DocQA for contracts and invoices.",
        "Tech: BERT, RoBERTa, Flask, Streamlit",
        "Implemented multilingual OCR for Arabic, Vietnamese, Thai, and Indonesian documents.",
        "Tech: Google Vision API",
        "Evaluated deepfake detection, speech-to-text/text-to-speech, and speaker-verification approaches.",
        "Tech: FastAPI, NVIDIA NeMo",
      ],
    },
    {
      id: 4,
      title: "Associate AI Engineer",
      company: "Next Solution Lab",
      period: "Jun 2021 – Jun 2022",
      description: [
        "Built a deterministic key-value extraction module for 128 fields across 44 document clusters; authored SRS and test plans.",
        "Tech: OpenCV, REST API",
        "Developed a camera-only cattle-monitoring proof of concept under a no-RFID policy.",
        "Tech: Detectron2, SORT",
        "Implemented driving-licence extraction.",
        "Tech: YOLOv5, FastAPI, Streamlit",
      ],
    },
  ],
  projects: [
    {
      id: 1,
      title: "Agami Assistant - Voice-First Enterprise AI Assistant",
      description:
        "Voice-first enterprise assistant providing grounded spoken answers from product catalogs, policies, and IT records, with live transcripts and captions.",
      techStack: [
        "FastAPI",
        "Next.js",
        "Pydantic AI",
        "Gemini Embeddings",
        "FAISS",
        "Groq",
        "SSE",
        "PyO3/Rust",
        "ASR/TTS",
        "Render",
      ],
      link: "https://agami-assistant-925x.onrender.com/",
    },
    {
      id: 2,
      title: "Search Microservice - High-Performance Product Discovery",
      description:
        "Typo-tolerant search for 1M products and ~29K brands. Resource-limited tests reached about 180 QPS at 3.2 ms P95 for warm queries and 179 QPS at 13 ms P95 for unseen typos.",
      techStack: [
        "Python",
        "FastAPI",
        "gRPC",
        "OpenSearch",
        "PostgreSQL",
        "Redis",
        "Nginx",
        "Docker Compose",
        "k6",
        "Prometheus",
      ],
      link: "https://github.com/Mehedi-Hasan-Abir/search-microservice",
    },
    {
      id: 3,
      title: "Shorol Notes — AI-Powered Note-Taking",
      description:
        "Voice notes with AI transcription and summarization; calendar sync with Bangla-first UX. Pluggable backends supporting OpenAI, Ollama, and Hugging Face models.",
      techStack: [
        "React",
        "TypeScript",
        "Vite",
        "Node.js",
        "Express",
        "TailwindCSS",
        "OpenAI API",
        "Hugging Face",
        "Ollama",
      ],
      link: "https://github.com/Mehedi-Hasan-Abir/Shorol-Notes-AI-Powered",
    },
    {
      id: 4,
      title: "Japanese Lawyer Assistant",
      description:
        "Legal Q&A over a Japanese corpus using RAG, FAISS retrieval, and an instruct LLM with a knowledge-base pipeline and custom prompts.",
      techStack: [
        "Python",
        "LangChain",
        "FAISS",
        "FastAPI",
        "ELYZA LLaMA-2",
        "Hugging Face",
      ],
      link: "https://github.com/Mehedi-Hasan-Abir/Japanese-Lawyer-Assistant-Langchain-LLM",
    },
    {
      id: 5,
      title: "Outlet Fraud Detection - No-Label Verification Screening",
      description:
        "No-label fraud screening for outlet-verification photos. Every image is compared only against other photos from the same outlet — visually isolated shots and reused uploads get flagged with an evidence-based reason.",
      techStack: [
        "Python",
        "Computer Vision",
        "Image Embeddings",
        "Docker",
      ],
      link: "https://github.com/Mehedi-Hasan-Abir/outlet-fraud-detection",
    },
    {
      id: 6,
      title: "Aethion RAG - Naive vs Streaming Retrieval Shootout",
      description:
        "Full-stack AI agent answering questions over company documents, comparing Naive RAG against StreamRAG — retrieval fired in parallel with generation and streamed to the user.",
      techStack: [
        "Python",
        "RAG",
        "Streaming",
        "Rust",
        "Docker",
      ],
      link: "https://github.com/Mehedi-Hasan-Abir/aethion-rag",
    },
    {
      id: 7,
      title: "AI Research Agent - Multi-Source LLM Assistant",
      description:
        "LLM research assistant and multi-source AI agent capable of answering complex research questions across sources.",
      techStack: ["Python", "LLM Agents", "RAG"],
      link: "https://github.com/Mehedi-Hasan-Abir/AI_Powered_Research_Agent-LLM-",
    },
    {
      id: 8,
      title: "ECG Arrhythmia Classification - 2-D CNN",
      description:
        "2-D convolutional classifier detecting arrhythmia from ECG beats through careful signal preprocessing and feature extraction.",
      techStack: [
        "Python",
        "Deep Learning",
        "CNN",
        "VGGNet",
        "Signal Processing",
        "Jupyter",
      ],
      link: "https://github.com/Mehedi-Hasan-Abir/ECG-Arrythmia-Classification",
    },
    {
      id: 9,
      title: "ToLet Dhaka - Rental Listings",
      description:
        "Flat-renting website with property posts and contact details, enhanced with interactive elements.",
      techStack: ["HTML5", "CSS", "PHP", "JavaScript"],
      link: "https://github.com/Mehedi-Hasan-Abir/Tolet-Dhaka",
    },
    {
      id: 10,
      title: "School Management System",
      description:
        "School administration console for student records, classes, and fees.",
      techStack: ["Java"],
      link: "https://github.com/Mehedi-Hasan-Abir/School-Management-System",
    },
    {
      id: 11,
      title: "Bangla Alarm Clock",
      description: "Alarm clock application with a Bangla interface.",
      techStack: ["Java"],
      link: "https://github.com/Mehedi-Hasan-Abir/Bangla-Alarm-Clock",
    },
    {
      id: 12,
      title: "Dhaka City Bus Routes",
      description:
        "Route-finder Android app covering Dhaka city transit lines with map lookup.",
      techStack: ["Java", "Google Maps API", "JSON"],
      link: "https://github.com/Mehedi-Hasan-Abir/-Dhaka-City-Bus-Routes-",
    },
    {
      id: 13,
      title: "Bank Management System",
      description:
        "Transactional banking features with account handling and balance tracking.",
      techStack: ["Java", "Java GUI", "MySQL"],
      link: "https://github.com/Mehedi-Hasan-Abir/Bank-Management-Sysytem",
    },
    {
      id: 14,
      title: "DX Ball Remastered",
      description:
        "Classic brick-breaker ball and paddle game with 4 new levels.",
      techStack: ["C++"],
      link: "https://github.com/Mehedi-Hasan-Abir/DX-Ball-Remastered",
    },
    {
      id: 15,
      title: "Hospital Management",
      description:
        "Full-stack hospital management system with patient, doctor, and appointment workflows.",
      techStack: ["ASP.NET MVC", "C#", "Razor"],
      link: "https://github.com/Mehedi-Hasan-Abir/HospitalManagement",
    },
    {
      id: 16,
      title: "Railway Station Management System",
      description:
        "Railway station records and scheduling with client-server components in PL/SQL.",
      techStack: ["PL/SQL"],
      link: "https://github.com/Mehedi-Hasan-Abir/Railway-Station-Management-System",
    },
    {
      id: 17,
      title: "BanglaNet - Handwritten Recognition",
      description:
        "Lightweight CNN recognizing 50 Bangla handwritten characters and 10 numerals for OCR-style digitization.",
      techStack: ["Python", "CNN", "OCR"],
      link: "https://github.com/Mehedi-Hasan-Abir/BanglaNet-for-Bangla-Handwritten-Characters-and-Numerals-Recognition",
    },
    {
      id: 18,
      title: "bd-union-explorer",
      description:
        "An independent, clickable atlas of all 4,584 unions in Bangladesh, built from the BBS 2022 Union Statistics. Search any union, upazila or district, recolour the map across 62 census indicators, and open a profile where every figure links back to its source PDF page. Ships as one self-contained HTML file with the dataset embedded and no external calls.",
      techStack: ["Vanilla JS", "Canvas 2D", "Python", "pdfplumber", "Static HTML"],
      link: "/demos/bd-union-explorer/",
    },
    {
      id: 19,
      title: "Hazari Card Game Scoring",
      description:
        "A free offline scorekeeper for the Hazari card game in English and Bangla. Installable on a phone, with a large one-hand keypad, saved games on the device, and an optional read-only live scoreboard that friends can watch from a link.",
      techStack: ["React", "TypeScript", "Vite", "Dexie", "Firebase", "PWA"],
      link: "https://hazari-card-game-scoring.vercel.app/",
    },
    {
      id: 20,
      title: "AI Coding Harness Kit - Persistent Memory for AI Coding Agents",
      description:
        "Open-source toolkit that gives Claude Code, Codex, Cursor, Windsurf, Antigravity, Copilot, Gemini CLI and OpenCode memory between sessions: AGENTS.md, SESSION.md, CHECKLIST.md and HANDOFF.md, five reusable skills, a CLI and a zero-dependency MCP server.",
      techStack: ["Node.js", "MCP", "Agent Skills", "AGENTS.md", "CLI", "Claude Code", "Codex", "Cursor"],
      link: "https://github.com/Mehedi-Hasan-Abir/ai-coding-harness-kit",
    },
  ],
  skills: [
    {
      id: 1,
      category: "Programming",
      items: [
        "Python",
        "JavaScript",
        "TypeScript",
        "Node.js",
        "Golang",
        "C#",
        "Java",
      ],
    },
    {
      id: 2,
      category: "ML & Deep Learning",
      items: [
        "PyTorch",
        "TensorFlow",
        "HuggingFace Transformers",
        "ONNX Runtime",
        "OpenVINO",
        "YOLOv7",
        "Mask R-CNN",
        "LayoutLM",
      ],
    },
    {
      id: 3,
      category: "LLMs & Agentic AI",
      items: [
        "LangGraph",
        "vLLM",
        "LangChain",
        "RAG (Retrieval-Augmented Generation)",
        "BGE / E5 Embeddings",
        "Reranking",
        "LoRA / PEFT",
        "DPO",
        "LLaMA 3",
        "Gemma",
        "Mistral",
      ],
    },
    {
      id: 4,
      category: "Vector & Search",
      items: [
        "Qdrant",
        "FAISS",
        "Elasticsearch",
        "ChromaDB",
        "Hybrid Search (BM25 + Vector)",
      ],
    },
    {
      id: 5,
      category: "Backend & Distributed Systems",
      items: [
        "FastAPI",
        "gRPC",
        "Kafka",
        "Redis Streams",
        "Microservices",
        "Asyncio",
        "PostgreSQL",
        "MySQL",
      ],
    },
    {
      id: 6,
      category: "Frontend",
      items: [
        "React",
        "TypeScript",
        "TailwindCSS",
        "Vite",
        "Material-UI",
      ],
    },
    {
      id: 7,
      category: "DevOps & Cloud",
      items: [
        "Kubernetes",
        "Docker",
        "AWS (EC2, ECS, S3, Lambda, ECR)",
        "Prometheus",
        "Grafana",
        "OpenTelemetry",
        "CI/CD (GitHub Actions)",
        "CloudWatch",
      ],
    },
  ],
  blogs: [
    {
      id: 9,
      title: "12 GitHub Repos That Turn AI Into Your Slide, Report and Marketing Team (No Coding Needed)",
      description: "Part 2: free, open-source Claude skills and skill packs that make Claude, Codex and OpenCode build decks, reports, dashboards, SVG graphics, web pages and campaigns from plain-English requests, with no coding.",
      thumbnail: "/images/blog-ai-team-repos-12.webp",
      thumbnailWidth: 1200,
      thumbnailHeight: 670,
      externalLink: "https://pub.towardsai.net/12-github-repos-that-turn-ai-into-your-slide-report-and-marketing-team-no-coding-needed-35071c96c885",
      // On-site quick reference; the full article stays on Towards AI.
      internalPath: "/blog/claude-skills-for-slides-reports-marketing/",
      platform: "Medium",
      date: "2026-11-12",
      tags: ["Claude Skills", "AI Agents", "Productivity", "Digital Marketing", "GitHub"]
    },
    {
      id: 8,
      title: "15 GitHub Repos That Turn Claude Code, Codex and OpenCode Into a Real Team",
      description: "Your AI coding agent is only as good as what you plug into it. Fifteen community-starred repos grouped by the job they do, from planning and memory to design, visibility and plumbing, plus the catch nobody puts in the README.",
      thumbnail: "/images/blog-agent-repos-15.webp",
      thumbnailWidth: 1200,
      thumbnailHeight: 670,
      externalLink: "https://pub.towardsai.net/15-github-repos-that-turn-claude-code-codex-and-opencode-into-a-real-team-fb4b18a99efe",
      internalPath: "/blog/best-github-repos-claude-code-codex-opencode/",
      platform: "Medium",
      date: "2026-11-05",
      tags: ["Claude Code", "Codex", "OpenCode", "Agent Skills", "GitHub"]
    },
    {
      id: 1,
      title: "The System Design Decisions Behind Big Tech Stacks",
      description: "System design lessons from Uber, Netflix, Stripe, and other tech giants. A practical breakdown of distributed systems, cloud-native infrastructure, high-performance backends, and the trade-offs tech leads must understand.",
      thumbnail: "/images/blog-system-design-big-tech.webp",
      thumbnailWidth: 1024,
      thumbnailHeight: 572,
      externalLink: "https://mhabir.substack.com/p/the-system-design-decisions-behind",
      platform: "Substack",
      date: "2026-01-07",
      tags: ["System Design", "Software Architecture", "Tech Lead", "Distributed Systems", "Big Tech", "Scalability"]
    },
    {
      id: 2,
      title: "LLM Latency in Production (Part 1) — Model-Level Optimization",
      description: "A tech lead's playbook for reducing LLM inference latency in production. Part 1 focuses on model-level optimization: GPU bottlenecks, memory bandwidth limits, quantization (INT8/INT4), Flash Attention, and vLLM internals.",
      thumbnail: "/images/blog-llm-latency-production.webp",
      thumbnailWidth: 1024,
      thumbnailHeight: 572,
      externalLink: "https://mhabir.substack.com/p/3-part-series-llm-latency-in-production",
      platform: "Substack",
      date: "2026-01-07",
      tags: ["LLM", "Inference", "Latency", "GPU", "Quantization", "vLLM", "Production Systems"]
    },
    {
      id: 3,
      title: "How to Use, Optimize and Serve an LLM in Your Production System",
      description: "An end-to-end guide covering the full lifecycle of deploying LLMs in production: model selection, quantization and pruning strategies, inference optimization, and high-performance serving with vLLM and ONNX Runtime.",
      thumbnail: "/images/blog-llm-production-system.webp",
      thumbnailWidth: 1200,
      thumbnailHeight: 670,
      externalLink: "https://medium.com/towards-artificial-intelligence/how-to-use-optimize-and-serve-an-llm-in-your-production-system-25fd40f63b6a",
      // Full text is published on this site; the cross-post stays as the
      // secondary link so the existing card layout is unchanged.
      internalPath: "/blog/llm-in-production/",
      platform: "Medium",
      date: "2026-06-20",
      tags: ["LLM", "Production Systems", "Optimization", "Inference", "MLOps", "vLLM", "ONNX"]
    },
    {
      id: 4,
      title: "LLM Latency in Production (Part 2) — Serve-Level Speed",
      description: "Part 2 of the LLM latency series. Covers serve-level architecture: request batching, async queuing, load balancing, and system design patterns that stabilize P95/P99 tail latency in production LLM services.",
      thumbnail: "/images/blog-llm-latency-serve.webp",
      thumbnailWidth: 1200,
      thumbnailHeight: 670,
      externalLink: "https://medium.com/towards-artificial-intelligence/part-2-serve-level-speed-system-design-that-stabilizes-p95-p99-61543d856588",
      platform: "Medium",
      date: "2026-06-20",
      tags: ["LLM", "Latency", "P95", "P99", "System Design", "Inference Serving", "Production Systems"]
    },
    {
      id: 5,
      title: "LLM Latency in Production (Part 3) — Engine-Level Runtime Selection",
      description: "Part 3 of the LLM latency series. A deep dive into inference engine selection — vLLM, TensorRT-LLM, ONNX Runtime — and how choosing the right runtime gives you throughput, latency, and hardware efficiency for free.",
      thumbnail: "/images/blog-llm-latency-engine.webp",
      thumbnailWidth: 1200,
      thumbnailHeight: 800,
      externalLink: "https://medium.com/towards-artificial-intelligence/part-3-implementation-engine-level-choosing-the-runtime-that-gives-you-these-for-free-b0e9081205b0",
      platform: "Medium",
      date: "2026-06-20",
      tags: ["LLM", "Runtime", "vLLM", "TensorRT", "ONNX", "Inference Engine", "Production Systems"]
    },
    {
      id: 6,
      title: "AI Coding Harness: 4 Files That Give Claude Code and OpenCode Memory",
      description: "How to set up Claude Code and OpenCode before writing any code: four plain Markdown files plus the right skills. What belongs in AGENTS.md, SESSION.md, CHECKLIST.md, and HANDOFF.md, and the one prompt that starts your MVP.",
      thumbnail: "/images/blog-coding-harness.webp",
      thumbnailWidth: 1200,
      thumbnailHeight: 670,
      // Full text is published on this site (also on Towards AI). The open-source
      // kit has its own case study at /projects/ai-coding-harness-kit/.
      internalPath: "/blog/ai-coding-harness/",
      platform: "Medium",
      date: "2026-10-03",
      tags: ["AI", "Programming", "Claude", "Software Development", "Productivity", "Open Source"]
    },
    {
      id: 7,
      title: "How I Built an Offline Hazari Scoring App Friends Can Watch Live",
      description: "Why scoring Hazari on paper goes wrong, and how I built a free offline scorekeeper in English and Bangla with a read-only live scoreboard you share by link.",
      thumbnail: "/images/blog-hazari-scoring.webp",
      thumbnailWidth: 1200,
      thumbnailHeight: 630,
      internalPath: "/blog/hazari-scoring-app/",
      platform: "mhabir.dev",
      date: "2026-11-21",
      tags: ["Hazari", "Card Games", "Progressive Web App", "React", "Offline First", "Bangladesh"]
    },
  ],
};
