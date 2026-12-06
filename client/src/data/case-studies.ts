/** Public, source-backed case studies. Keep claims aligned with the linked project repositories. */
export interface CaseStudy {
  projectId: number;
  slug: string;
  title: string;
  summary: string;
  challenge: string;
  approach: string[];
  outcome: string;
  caveat: string;
  /** Hosted app, when the project is a live product rather than only a repository. */
  liveLink?: string;
  /** Related section on this site, shown beside the live link. */
  guides?: { href: string; label: string };
  /** Open-source code project: emitted as SoftwareSourceCode structured data on the project page. */
  software?: { repository: string; languages: string[]; license: string; keywords: string[] };
}

export const caseStudies: CaseStudy[] = [
  {
    projectId: 20,
    slug: "ai-coding-harness-kit",
    title: "AI Coding Harness Kit: Memory for AI Coding Agents",
    summary: "Open-source toolkit that gives Claude Code, Codex, Cursor and other AI coding agents memory between sessions: four Markdown files, skills, a CLI and an MCP server.",
    challenge: "AI coding agents start every session from zero. They repeat dead ends, undo yesterday's decisions, and need the project explained again. The problem gets worse when several agents (Claude Code, Codex, Cursor, OpenCode) work on the same repository, or when a project is picked up again after months.",
    approach: [
      "The project's working state lives in four plain files at the repository root. AGENTS.md holds how to work here and a short loop every agent follows. SESSION.md is the dated log of changes, findings, failed attempts, open issues and the next action. CHECKLIST.md is the deliverables or task list, ticked only with evidence. HANDOFF.md is the starting point for the next agent or person.",
      "One command, npx ai-coding-harness-kit init, adds the files without overwriting anything. When a repository already has an AGENTS.md, it appends the workflow section. It also copies five skills (setup, log, verify, handoff, resume) into the folders each tool reads: .claude/skills for Claude Code, .agents/skills for Codex, Cursor, Copilot, Antigravity and OpenCode, and .windsurf/skills for Windsurf.",
      "A zero-dependency MCP server exposes the harness to any MCP client as tools (status, log, set next action, handoff, init, doctor, archive), with the skills available as prompts. The kit also ships as a Claude Code plugin and a Gemini CLI extension. A doctor command flags when SESSION.md has fallen behind the git history.",
    ],
    outcome: "The kit is published on GitHub under the MIT license, with an automated test suite for the CLI and the MCP protocol that runs on Linux, macOS and Windows. It grew out of the four-file setup described in the AI Coding Harness article, which I reuse on every project.",
    caveat: "The harness depends on the agent following the instructions in AGENTS.md. Current frontier models generally do, but not always. SESSION.md needs occasional archiving on long projects, and agents working in parallel still need separate tasks.",
    guides: { href: "/blog/ai-coding-harness/", label: "Read the article behind the kit" },
    software: {
      repository: "https://github.com/Mehedi-Hasan-Abir/ai-coding-harness-kit",
      languages: ["JavaScript", "Markdown"],
      license: "https://opensource.org/licenses/MIT",
      keywords: ["AI coding harness", "Claude Code", "Codex", "Cursor", "Windsurf", "Antigravity", "AGENTS.md", "MCP server", "agent memory", "persistent context"],
    },
  },
  {
    projectId: 2,
    slug: "search-microservice",
    title: "Search Microservice: Product Discovery at Million-Item Scale",
    summary: "A typo-tolerant search API for one million products and roughly 29,000 brands, designed for a small cloud VM.",
    challenge: "A product search needs to handle misspelled queries and concurrent traffic without requiring a large server. The project targets a two-CPU, 12 GB RAM environment and keeps the database out of the request-time search path.",
    approach: [
      "PostgreSQL holds the source records while OpenSearch provides a rebuildable search index. A FastAPI service queries the product and brand indices concurrently and applies field boosts to favor relevant titles.",
      "An in-process LRU cache and a short-lived Redis cache absorb repeated queries. Nginx applies a per-IP rate limit before traffic reaches the API. Docker Compose and k6 provide a reproducible way to run and load-test the stack.",
    ],
    outcome: "In the published, resource-limited benchmarks, warm repeat queries reached about 180 requests per second at 3.2 ms P95. Unseen typo queries reached 179 requests per second at 13 ms P95. A separate unthrottled ceiling test reached 1,046 requests per second with much higher latency; it is not the normal serving target.",
    caveat: "The repository explains the benchmark setup and an adversarial typo test that exposed failures hidden by warm-cache runs. The public clone does not include the multi-gigabyte product dataset.",
  },
  {
    projectId: 5,
    slug: "outlet-fraud-detection",
    title: "Outlet Fraud Detection: Evidence-First Photo Screening",
    summary: "A no-label review pipeline that compares verification photos only with other photos from the same outlet.",
    challenge: "When field teams collect many outlet photographs, manually checking every folder for recycled or off-topic evidence does not scale. A useful tool should rank suspicious photos and explain why they need review without claiming to prove fraud automatically.",
    approach: [
      "The pipeline detects exact re-uploads by file hash, extracts image embeddings, and builds a per-outlet similarity view. Density, gap, minority-cluster, and duplicate rules produce review flags with deterministic reasons.",
      "A local review interface shows the outlet image grid, rule badges, and a similarity heatmap. The repository includes a small sample outlet and committed results so the workflow can be inspected without private field data.",
    ],
    outcome: "On the repository's labeled manual benchmark of 213 images from 15 outlets, the combined rules plus duplicate detection reported 83.3% precision and 85.7% recall. These are benchmark results for that sample, not a production guarantee.",
    caveat: "The suspicion score is a rank within an outlet, not a probability of fraud. Small photo sets and missing time information limit what the tool can conclude; a human reviewer makes the final decision.",
  },
  {
    projectId: 19,
    slug: "hazari-card-game-scoring",
    title: "Hazari Card Game Scoring: An Offline Scorekeeper Friends Can Watch Live",
    summary: "A free, installable scorekeeper for the Hazari card game in English and Bangla. It works offline and can share a read-only live scoreboard by link.",
    challenge: "Hazari is scored over many rounds, usually on paper or in a phone note, and running totals are easy to get wrong. Players at the table or watching from elsewhere also want to see who is leading without asking the scorer to read the numbers out.",
    approach: [
      "The scorer enters each round on a large keypad built for one-handed use on a small phone. Round totals are checked against the game rules, with a confirmation step when a round does not add up. Scores, rounds and recent player names stay on the device in IndexedDB, so scoring works with no connection once the app has loaded.",
      "The scoring rules are a small, pure TypeScript module with unit tests, kept separate from the interface and storage. The app is a React 19 and Vite progressive web app that can be installed on a phone, with English and Bangla text and optional Bangla digits.",
      "Live sharing is deliberate and read-only. The scorer starts sharing as a guest, with optional Google sign-in, and friends open a link to watch the leaderboard update. Spectators cannot change scores, and a shared link can be revoked or expires. Firebase is used only for this sharing, and the scoreboard shows leader, dealer and streak highlights for viewers.",
    ],
    outcome: "The app is live and has been used for roughly 80 games so far, according to its owner. It has a unit test suite for the scoring rules and browser tests for the main flows, including offline use and accessibility checks.",
    caveat: "Rules for Hazari differ between regions, so the app follows a standard four-player rule set with an adjustable target and round total. It is a scorekeeper first. A practice mode plays against three computer opponents, but the app does not deal cards for a table of friends and has no online multiplayer.",
    liveLink: "https://hazari-card-game-scoring.vercel.app/",
    guides: { href: "/hazari/", label: "Hazari card game guides" },
  },
];

export function caseStudyForProject(projectId: number) {
  return caseStudies.find((study) => study.projectId === projectId);
}
