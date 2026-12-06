/**
 * Original long-form writing published on this site.
 *
 * `blocks` is deliberately a small, plain data shape (no JSX, no HTML strings)
 * so the same source can be rendered by React at runtime AND serialised into
 * static HTML at build time by script/build.ts. That keeps the article readable
 * to crawlers and to visitors when JavaScript is unavailable, matching how the
 * rest of the site's content pages work.
 */
import { numbersArticles } from "./hazari-articles-numbers";
import { strategyArticles } from "./hazari-articles-strategy";
import { scoringArticles } from "./hazari-articles-scoring";
import { buildArticles } from "./hazari-articles-build";

export type ArticleBlock =
  | { t: "p"; text: string }
  | { t: "h2"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "code"; text: string }
  | { t: "note"; text: string };

export interface Article {
  slug: string;
  title: string;
  summary: string;
  date: string;
  updated?: string;
  tags: string[];
  /** Canonical location of the original cross-post, when one exists. */
  externalLink?: string;
  externalPlatform?: string;
  /** Blog-card id in portfolio-data.ts, so the listing can link here. Hub-only articles have no card. */
  blogId?: number;
  /** Section hub this article belongs to. Hub articles end with the app call to action. */
  hub?: "hazari";
  /** Group within the hub, shown as a heading on the hub page. */
  topic?: string;
  blocks: ArticleBlock[];
}

const coreArticles: Article[] = [
  {
    slug: "ai-coding-harness",
    title: "AI Coding Harness: 4 Files That Give Claude Code and OpenCode Memory",
    summary:
      "Stop re-explaining your project every session. AGENTS.md, SESSION.md, CHECKLIST.md and HANDOFF.md give Claude Code or OpenCode memory. Prompt included.",
    date: "2026-10-03",
    updated: "2026-12-06",
    tags: ["AI", "Programming", "Claude", "Software Development", "Productivity", "Open Source"],
    externalLink: "https://pub.towardsai.net/the-ai-coding-harness-i-reuse-on-every-project-4-files-skills-936cdd492c3e",
    externalPlatform: "Towards AI",
    blogId: 6,
    blocks: [
      { t: "note", text: "Update, December 2026: this harness is now open source as the AI Coding Harness Kit. Install it in any repo with npx ai-coding-harness-kit init. It works with Claude Code, Codex, Cursor, Windsurf, Antigravity, GitHub Copilot, Gemini CLI and OpenCode, and includes an MCP server. Source: github.com/Mehedi-Hasan-Abir/ai-coding-harness-kit" },
      { t: "p", text: "You spend an hour with an AI coding agent. It fixes the bug, refactors the module, and finds the real cause of the failing test." },
      { t: "p", text: "The next morning you open a new session and it knows none of it. It repeats the same dead end. It undoes a decision you made yesterday. You explain the project again from scratch." },
      { t: "p", text: "The model isn't the problem. The agent has nowhere to keep its work." },
      { t: "p", text: "So before I ask any agent to build a feature, I give it a place to keep it. Call it a harness: the instructions, memory, and skills wrapped around the model so its work survives between sessions. Mine is four plain Markdown files:" },
      { t: "p", text: "**`AGENTS.md`, `SESSION.md`, `CHECKLIST.md`, and `HANDOFF.md`.**" },
      { t: "p", text: "The most important one is **`SESSION.md`**. It works whether you use Claude Code, OpenCode, or another coding agent, and it takes about five minutes to set up." },
      { t: "p", text: "I came to this after years of building AI and AI-native software, including scalable services and systems. Working with frontier models such as Claude Opus taught me what an agent needs to record: what changed, what it learned, which issues are still open, and what the next agent needs to continue." },
      { t: "p", text: "These files hold the project's instructions and working state. Skills supply reusable procedures for planning, debugging, design, and verification. Together they give me a setup I can carry from project to project." },
      { t: "h2", text: "1. AGENTS.md: how I want the agent to work" },
      { t: "p", text: "This is where I put instructions that should outlive the current task:" },
      {
        t: "ul",
        items: [
          "What the project does and how the code is organized.",
          "Commands to run, build, and verify it.",
          "Engineering conventions and important constraints.",
          "When to read and update the other three files.",
        ],
      },
      { t: "p", text: "For a Python service, I include the boundaries between API handlers, business logic, and external services. I also make failure behavior explicit: what happens when a dependency times out, a request is invalid, or a background job fails?" },
      { t: "p", text: "A useful instruction to include is:" },
      { t: "note", text: "Before coding, read SESSION.md and CHECKLIST.md. After each meaningful change or investigation, update SESSION.md. Before finishing, review the checklist and prepare a handoff if work remains." },
      { t: "p", text: "**Use it for:** any repository you expect to revisit. Keep it short enough to read at the start of a session." },
      { t: "h2", text: "2. SESSION.md: the file that stops the forgetting" },
      { t: "p", text: "I want the reasoning and current state to stay with the project, not disappear when the chat closes." },
      { t: "p", text: "My session file captures **every meaningful change, its summary, findings, issues, and the review list**. An unsuccessful investigation belongs here too, because the next agent needs to know what was already tried." },
      { t: "p", text: "This is the structure I recommend:" },
      { t: "code", text: ["# Session", "", "## Current objective", "The outcome we are working toward now.", "", "## Changes", "What changed, where, and why. Keep concise dated entries.", "", "## Findings and decisions", "What we learned, the evidence, and the decision it informed.", "", "## Issues and review list", "Open, resolved, or blocked issues; what still needs review.", "", "## Verification", "Checks actually run and their results. Mark unrun checks clearly.", "", "## Next action", "The next concrete step and any blocker."].join("\n") },
      { t: "p", text: "For a document-processing MVP, an entry such as \"fixed parsing\" gives the next agent very little to work with. Record the failing input, the relevant parser, the change, and the check that confirmed it." },
      { t: "p", text: "Keep the current objective and next action easy to find. Older entries can move to an archive as the log grows." },
      { t: "p", text: "**Use it for:** debugging, refactoring, research, service development, and anything that spans sessions. For a tiny task, a few lines are enough." },
      { t: "h2", text: "3. CHECKLIST.md: what \"done\" means" },
      { t: "p", text: "A checklist turns \"build the MVP\" into something you can review." },
      { t: "p", text: "Each item needs an outcome and a way to confirm it. Here is an example for a document-processing app:" },
      { t: "code", text: ["# MVP deliverables", "", "- [ ] Accept a supported document upload.", "- [ ] Show extracted fields in an editable view.", "- [ ] Explain unsupported-file and processing errors.", "- [ ] Save a user's corrections.", "- [ ] Verify the upload-to-result flow with a sample document.", "- [ ] Document local setup and known limitations."].join("\n") },
      { t: "p", text: "Creating a route or a component does not complete an item by itself. I want evidence that the intended behavior works. A blocked item stays visible with its reason." },
      { t: "p", text: "**Use it for:** MVPs, releases, client work, and features with several deliverables. For a bug fix, it can be just the reproduction, the fix, and a regression check." },
      { t: "h2", text: "4. HANDOFF.md: how any agent picks up the work" },
      { t: "p", text: "When I switch agents or pass work to a reviewer, I need a clear starting point." },
      { t: "p", text: "My handoff includes:" },
      {
        t: "ul",
        items: [
          "The objective and current state.",
          "Relevant files and decisions, with references to SESSION.md.",
          "Remaining issues and verification gaps.",
          "The next action and how to check its result.",
        ],
      },
      { t: "p", text: "An example handoff could say: \"Upload validation is implemented. The browser flow still needs review. Start with the upload component, reproduce the unsupported-file case, and record the result in SESSION.md.\"" },
      { t: "p", text: "**Use it for:** another agent, another developer, a review, or a session you will resume later. Refresh it when transferring work; a short task completed in one sitting may not need it." },
      { t: "h2", text: "Which skills to add for which project" },
      { t: "p", text: "The four files are the foundation. Add skills according to the work in front of you." },
      { t: "p", text: "**Small script or focused bug fix:** Short instructions, a session note, and a completion checklist. Extra packs are optional." },
      { t: "p", text: "**Backend API or service:** The four-file structure plus one development workflow pack." },
      { t: "p", text: "**MVP with a user interface:** Add Frontend Design and Webapp Testing." },
      { t: "p", text: "**Dataset, model, or evaluation work:** Add the relevant Hugging Face skills." },
      { t: "p", text: "**Building an MCP server:** Add MCP Builder." },
      { t: "p", text: "**Long investigation or refactor:** Keep SESSION.md current. Add Planning with Files if its workflow helps manage the task." },
      { t: "p", text: "**Repeating your own engineering procedure:** Package that procedure with Skill Creator." },
      { t: "p", text: "Here is how I put those choices to work." },
      { t: "h3", text: "Backend work: choose one development workflow" },
      { t: "p", text: "I use [Superpowers](https://github.com/obra/superpowers) for structured planning, debugging, testing, and review. [Matt Pocock's skills](https://github.com/mattpocock/skills) are useful for clarifying a change and documenting decisions; the collection's `grill-with-docs` workflow fits that preparation." },
      { t: "p", text: "For an unclear feature, start with this instruction:" },
      { t: "note", text: "Clarify the expected behavior and failure cases. Record decisions in SESSION.md and turn the agreed scope into CHECKLIST.md before implementation." },
      { t: "p", text: "Pick one workflow to lead the task. For a backend-only MVP, this is where I start; design and ML packs can wait until the project needs them." },
      { t: "h3", text: "UI work: design it, then verify the interaction" },
      { t: "p", text: "I use [Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) to guide the interface and [Webapp Testing](https://github.com/anthropics/skills/tree/main/skills/webapp-testing) to inspect the local app with browser checks." },
      { t: "p", text: "Give the agent the main user journey: upload a document, correct a field, save it. Ask it to record screenshots, observed failures, and verification results against the checklist. Browser testing needs the required Playwright environment." },
      { t: "h3", text: "ML work: add only the relevant Hugging Face skills" },
      { t: "p", text: "[Hugging Face Skills](https://github.com/huggingface/skills) help with dataset, model, evaluation, and Hub workflows." },
      { t: "p", text: "I define the evaluation question first. For retrieval, that means deciding what a useful result looks like and which failure cases matter. Then I ask the agent to record dataset assumptions, commands, results, and unresolved findings in SESSION.md." },
      { t: "h3", text: "Agent tools: use MCP Builder when building the integration" },
      { t: "p", text: "I use [MCP Builder](https://github.com/anthropics/skills/tree/main/skills/mcp-builder) when exposing a service through an MCP server." },
      { t: "p", text: "Start with the tool's job, inputs, outputs, and failure behavior. Put the implementation and verification requirements in the checklist. The server and its connection still need to be configured and tested." },
      { t: "h3", text: "Longer work: give planning files one clear role" },
      { t: "p", text: "[Planning with Files](https://github.com/OthmanAdi/planning-with-files) provides persistent planning, findings, and progress workflows." },
      { t: "p", text: "It uses its own file conventions. If I add it, I decide which file owns each piece of state and link the records. Two competing progress logs make a handoff harder. My four-file setup already works without this pack; I add it when its workflow is useful." },
      { t: "h3", text: "Repeated work: turn your procedure into a skill" },
      { t: "p", text: "I use [Skill Creator](https://github.com/anthropics/skills/tree/main/skills/skill-creator) to make a recurring procedure reusable." },
      { t: "p", text: "A focused service-review skill could check validation, async behavior, timeouts, and dependency failures. Keep project-specific details in AGENTS.md and SESSION.md, so the procedure can travel to another repository." },
      { t: "h2", text: "The one prompt that starts your MVP" },
      { t: "p", text: "Copy this and fill in the brackets:" },
      { t: "code", text: ["Build an MVP for [product] that helps [user] achieve [main outcome].", "Use [stack]. The essential user journey is [steps].", "For this version, exclude [out-of-scope features].", "", "Inspect the repository first. Preserve existing instructions and work.", "Create or update these files before implementation:", "", "AGENTS.md — project structure, commands, conventions, and workflow.", "SESSION.md — objective, change summaries, findings, decisions,", "             every issue and its status, review list, verification,", "             and next action.", "CHECKLIST.md — MVP deliverables with acceptance criteria.", "HANDOFF.md — current state, relevant files, remaining work,", "             and instructions for the next agent.", "", "Use the available skills relevant to this project: [selected skills].", "If a requested skill is unavailable, say so and continue with a", "clear plan. Ask about missing information only when it blocks work.", "Record other assumptions in SESSION.md.", "", "Build the smallest complete user journey first. After each meaningful", "change or investigation, update SESSION.md. Verify deliverables with", "appropriate checks; only mark checklist items complete with evidence.", "Finish with run instructions, known gaps, and an updated handoff."].join("\n") },
      { t: "p", text: "One prompt can start the build and set up the workflow. A working MVP still depends on a manageable scope, the environment, and checking the result. I keep reviewing and refining as the work develops." },
      { t: "p", text: "On the next project, reuse the structure and the relevant skills. Reset the session, checklist, and handoff, and adapt the project instructions. Old project state should not become the new project's context." },
      { t: "h2", text: "Does this work in Claude Code and OpenCode?" },
      { t: "p", text: "Yes, with a few checks." },
      { t: "p", text: "[OpenCode supports AGENTS.md](https://opencode.ai/docs/rules/). [Current Claude Code supports it too](https://code.claude.com/docs/en/memory), with version and configuration conditions. If Claude Code is loading CLAUDE.md instead, its documented `@AGENTS.md` import lets you share the instructions. Confirm which file your agent actually loads." },
      { t: "p", text: "The other three files are ordinary project documents. The prompt and AGENTS.md tell the agent to read and maintain them." },
      { t: "p", text: "Both tools support skill files, including project skills under `.claude/skills/`; see the [Claude Code](https://code.claude.com/docs/en/skills) and [OpenCode](https://opencode.ai/docs/skills/) documentation. Keep companion resources with a skill and follow each pack's installation instructions for your agent. Reusing the files does not guarantee that every plugin or runtime dependency transfers automatically." },
      { t: "h2", text: "Start tomorrow's session where today's ended" },
      { t: "p", text: "For your first project, start with a clear deliverable and a useful SESSION.md. Add the skill that helps with your next task." },
      { t: "p", text: "When you come back tomorrow, or hand the work to another agent, you should be able to see what happened and continue from there. That is the whole point of the four files." },
      { t: "h2", text: "Get the AI Coding Harness Kit" },
      { t: "p", text: "I packaged this setup as an open-source toolkit, the [AI Coding Harness Kit](https://github.com/Mehedi-Hasan-Abir/ai-coding-harness-kit). One command adds the four files, a CLAUDE.md that imports AGENTS.md, and five skills (setup, log, verify, handoff, resume) without overwriting anything already in your repo:" },
      { t: "code", text: "npx ai-coding-harness-kit init" },
      { t: "p", text: "Cursor, Windsurf, Google Antigravity, GitHub Copilot, Codex and OpenCode read AGENTS.md natively, and the kit puts the skills where each tool looks. Its MCP server (`npx -y ai-coding-harness-kit mcp`) gives any MCP client tools to read the session state, log changes, set the next action and write the handoff. Gemini CLI users can install it as an extension, and Claude Code users as a plugin. Setup for each tool is in the repository's [integration guide](https://github.com/Mehedi-Hasan-Abir/ai-coding-harness-kit/blob/main/docs/INTEGRATIONS.md)." },
    ],
  },
  {
    slug: "llm-in-production",
    title: "How to Use, Optimize, and Serve an LLM in Your Production System",
    summary:
      "A plain-English map of production LLM serving: making the model itself faster, building a serving system that holds P95/P99, and choosing an inference engine. Written as the overview to a three-part technical series.",
    date: "2026-06-20",
    tags: ["LLM", "Production Systems", "Optimization", "Inference", "MLOps", "vLLM"],
    externalLink:
      "https://medium.com/towards-artificial-intelligence/how-to-use-optimize-and-serve-an-llm-in-your-production-system-25fd40f63b6a",
    externalPlatform: "Medium",
    blogId: 3,
    blocks: [
      { t: "p", text: "You shipped the demo. The model works. Stakeholders are happy. Then real traffic hits, and suddenly:" },
      {
        t: "ul",
        items: [
          "\"Why is the first response taking 3 seconds?\"",
          "\"We're burning $8,000/month on GPU bills — there has to be a better way.\"",
          "\"The model is fast in testing but crawls under load. What's going on?\"",
          "\"We tried vLLM, TensorRT-LLM, and SGLang — which one do we actually use?\"",
          "\"Our P99 latency is 4 seconds but P50 is fine. What does that even mean?\"",
          "\"Can we fit a 70B model on two GPUs without destroying the quality?\"",
          "\"Batch inference is killing our real-time users. How do we fix this?\"",
        ],
      },
      {
        t: "p",
        text: "If any of these hit close to home, this article is the map. I also wrote a three-part technical series that goes an order of magnitude deeper on each section, from GPU kernels to cluster scaling. This is the territory; the series is the map you walk through it with.",
      },

      { t: "h2", text: "Why this problem is harder than it looks" },
      {
        t: "p",
        text: "Deploying an LLM isn't like deploying a REST API. A Flask endpoint is stateless, horizontally scalable, and usually CPU-bound. An LLM inference server is none of those things.",
      },
      {
        t: "p",
        text: "**1. Two completely different compute phases, back to back.** Every LLM request has two phases. The *prefill* phase reads your prompt — it's compute-intensive, runs fast, and can process many tokens in parallel. The *decode* phase generates the response one token at a time — it's memory-bandwidth-bound and inherently sequential. The bottleneck for each phase is a different hardware resource, so optimizing one without the other gets you half the gains.",
      },
      {
        t: "p",
        text: "**2. The GPU's memory is both the product and the bottleneck.** The model weights live in GPU memory, and so does the KV cache — the stored attention state for every active request. These two fight each other. A 7B model in FP16 alone eats 14 GB of VRAM, so on a 40 GB A100 that leaves 26 GB for batching real users. How you manage that 26 GB decides whether you serve 4 concurrent users or 40.",
      },
      {
        t: "p",
        text: "**3. Latency and throughput are opposites.** The things that make throughput high — large batches, long waits for requests to fill the batch — make latency worse. The things that make latency low waste GPU capacity. Production systems have to serve both interactive users who need sub-500ms responses and background jobs that need to process millions of documents cheaply. You can't use one configuration for both.",
      },
      {
        t: "p",
        text: "**4. The ecosystem moves fast and breaks things.** vLLM, SGLang, TensorRT-LLM, and TGI have all had major changes in 2025 and 2026. What was best practice 12 months ago may be deprecated today — TGI, for example, was fully archived in March 2026, and if you're still building on it you need to migrate.",
      },

      { t: "h2", text: "The three-layer mental model" },
      {
        t: "p",
        text: "Every production LLM problem lives in one of three layers. This is the organizing principle of the full series:",
      },
      {
        t: "code",
        text: "┌─────────────────────────────────────────────────────┐\n│  Layer 3: ENGINE CHOICE                             │\n│  Which inference runtime? vLLM, SGLang, TRT-LLM?   │\n├─────────────────────────────────────────────────────┤\n│  Layer 2: SERVING SYSTEM                            │\n│  Queuing, traffic routing, autoscaling, SLAs        │\n├─────────────────────────────────────────────────────┤\n│  Layer 1: THE MODEL ITSELF                          │\n│  Quantization, attention, GPU kernels, KV cache     │\n└─────────────────────────────────────────────────────┘",
      },
      {
        t: "p",
        text: "Most engineers start at Layer 3 — picking an engine — and then discover their problems are actually in Layer 1 or 2. The right order is bottom-up: make the model efficient, then make the serving layer stable, then pick the engine that fits your workload.",
      },

      { t: "h2", text: "Layer 1 — Making the model itself faster" },
      { t: "h3", text: "The core insight: decode is starving your GPU" },
      {
        t: "p",
        text: "Modern GPUs have hundreds of TFLOPS of tensor core capacity. But when generating tokens one by one, the GPU is mostly *reading weights from memory and doing almost no math on them*. Arithmetic intensity during decode is roughly 1 FLOP per byte of memory read; saturating tensor cores needs over 200 FLOP/byte. For most of a request's lifetime your expensive GPU sits idle at maybe 5–15% compute utilization, bottlenecked entirely on memory bandwidth.",
      },
      {
        t: "p",
        text: "This is why quantization and caching work so well — they don't make the math faster, they reduce how much data the GPU has to haul across the memory bus per step.",
      },
      { t: "h3", text: "The five-level optimization ladder" },
      {
        t: "p",
        text: "**Level 1 — BF16 + Flash Attention (free wins, zero quality loss).** Flash Attention rewrites the attention operation to avoid materializing the full N×N attention matrix in GPU memory. Instead of writing intermediate results back to slow HBM and reading them again, it fuses the operation into a single kernel that stays in fast on-chip SRAM. The result is 30–50% faster prefill on prompts longer than ~2K tokens with zero change to model quality. It's already on by default in vLLM and SGLang; if you're running anything else, check that it is.",
      },
      {
        t: "p",
        text: "**Level 2 — INT8 quantization (1.5–2× batch size, negligible quality loss).** Storing weights as 8-bit integers instead of 16-bit floats halves memory use. Perplexity degradation is under 0.1% on standard benchmarks, which is essentially invisible, and you can fit twice the model — or twice as many concurrent users — into the same VRAM. Libraries like `bitsandbytes` make this close to a one-line change.",
      },
      {
        t: "p",
        text: "**Level 3 — INT4 quantization / AWQ / GPTQ (3–4× memory, 2–3× throughput).** Going to 4-bit gives a 4× memory reduction; the challenge is doing it without quality collapse. Two methods are production-grade:",
      },
      {
        t: "ul",
        items: [
          "**AWQ (Activation-Aware Weight Quantization)** identifies which weights actually matter by looking at activation magnitudes and protects them with higher precision. This is the recommended default for quality-sensitive deployments.",
          "**GPTQ** uses a Hessian-based approach to minimize quantization error per layer. For inference speed, set `desc_act=False` — it's 2–3× faster at inference time with minimal quality trade-off.",
        ],
      },
      { t: "p", text: "Both are well-supported in vLLM and SGLang." },
      {
        t: "p",
        text: "**Level 4 — Paged KV cache + KV cache quantization (2–3× concurrency).** Without memory management the KV cache fragments — you might have 40% of your VRAM technically allocated but unusable because it sits in non-contiguous chunks. vLLM's PagedAttention solves this the way an OS solves memory fragmentation: by managing the cache in fixed-size pages of 16–64 tokens. GPU memory utilization typically improves from ~45% to ~85%.",
      },
      {
        t: "p",
        text: "On top of that you can quantize the KV cache itself to FP8. The cost is ~5–10% throughput; the benefit is that the same VRAM holds twice as many active requests. At scale that trade is usually worth it.",
      },
      {
        t: "p",
        text: "**Level 5 — Speculative decoding + tensor parallelism.** Speculative decoding uses a small draft model to predict several tokens ahead, then verifies them all at once with the main model. When predictions are mostly right — common phrases and patterns often are — you effectively generate multiple tokens per main-model forward pass, cutting TTFT and per-token latency by 2–3× on the right workloads. Tensor parallelism splits the model across GPUs, the standard approach for 70B+ models that don't fit on one card.",
      },
      {
        t: "note",
        text: "Most teams stop at Level 3 and see TTFT drop from ~800ms to ~250ms with throughput improving from ~30 to ~80 tokens/second. Levels 4 and 5 are for teams with serious production scale.",
      },

      { t: "h2", text: "Layer 2 — Building a serving system that doesn't fall apart under load" },
      { t: "h3", text: "The counterintuitive truth: your latency problem is probably queueing, not compute" },
      {
        t: "p",
        text: "Once a model is reasonably optimized, P95 and P99 latency are almost never caused by the GPU being slow. They're caused by *requests waiting*. A request that takes 50ms of actual GPU work can easily spend 800ms in queue because the batch scheduler waited for one more request, or because a 4K-token document summary monopolized the prefill slot while 12 chat queries waited.",
      },
      { t: "h3", text: "The traffic lanes pattern" },
      {
        t: "p",
        text: "The single most impactful serving change most teams can make is also the simplest: **run interactive traffic and batch traffic on separate replicas.**",
      },
      {
        t: "p",
        text: "Interactive users — chat UI, streaming responses — need low time-to-first-token and can tolerate lower throughput. Batch jobs like document summarization and embedding pipelines need high throughput and can tolerate higher latency. These two workloads want opposite things from the scheduler, and forcing them to share a GPU means one will always suffer. vLLM lets you tune this per instance:",
      },
      {
        t: "code",
        text: "# Interactive lane: small batches, fast dispatch\n--max-num-seqs 4\n\n# Batch lane: large batches, maximum throughput\n--max-num-seqs 16",
      },
      {
        t: "p",
        text: "Add short-prompt vs. long-prompt splitting and you've removed the most common source of P99 spikes in production.",
      },
      { t: "h3", text: "Measure the right things" },
      {
        t: "p",
        text: "Most teams log \"total request time,\" which is nearly useless for diagnosis. Log these instead, on every request:",
      },
      {
        t: "ul",
        items: [
          "**TTFT (time-to-first-token)** — user-perceived responsiveness. This is the number users actually feel.",
          "**TPOT (time per output token)** — decode speed, e.g. 20 ms/token. The inverse of tokens-per-second.",
          "**Queue wait time** — how long the request waited before the GPU touched it. If this is high, your problem is the serving layer, not the model.",
          "**Prefill time** — cost of reading the prompt. Spikes here mean long prompts or that Flash Attention is off.",
          "**Decode time** — cost of generating the response. Spikes here mean quantization or batching issues.",
          "**P95/P99 per traffic lane** — not a global P99, but per-lane: interactive vs. batch, short vs. long prompt.",
        ],
      },
      {
        t: "p",
        text: "Per-lane P99 matters especially. If you mix 50-token chat queries with 4K-token RAG summaries, a global P99 will always look terrible and will always be caused by the wrong thing.",
      },
      { t: "h3", text: "Backpressure, admission control, graceful degradation" },
      {
        t: "p",
        text: "Production systems need a way to say \"no\" before they fall over:",
      },
      {
        t: "ul",
        items: [
          "**Admission control** — return HTTP `429 Too Many Requests` (or `503`) when queue depth exceeds a threshold. Far better than letting requests queue for 30 seconds and then time out.",
          "**Streaming backpressure** — if a client consumes tokens slowly, don't let it pin GPU memory indefinitely. Use a bounded async queue between the inference engine and the network layer.",
          "**Cancel-on-disconnect** — if a user closes the browser tab, stop generating. Sounds obvious; most teams don't implement it.",
        ],
      },
      { t: "h3", text: "Cold start and autoscaling" },
      {
        t: "p",
        text: "LLM replicas are expensive to start. Weight loading, KV cache allocation, and warmup can add 30–90 seconds. During an autoscale event the new replica can't help for over a minute, and during that minute the remaining replicas absorb the full load spike. Two mitigations:",
      },
      {
        t: "ol",
        items: [
          "Keep `minReplicaCount: 2` at all times. Never scale to zero for production models.",
          "Scale on `vllm:num_requests_waiting` (queue depth), not CPU/GPU utilization. By the time utilization-based autoscaling triggers, users are already waiting.",
        ],
      },

      { t: "h2", text: "Layer 3 — Choosing the right inference engine" },
      {
        t: "ul",
        items: [
          "**vLLM** — best for generalist production workloads, multi-LoRA, and broad model support. The default choice for most teams. Trade-off: not quite peak throughput on narrow, well-defined workloads.",
          "**SGLang** — best for high-throughput APIs and shared-prefix workloads (RAG, few-shot prompting). Used at xAI and Microsoft Azure scale. Trade-off: multi-GPU ops less mature than TRT-LLM.",
          "**TensorRT-LLM** — best for maximum raw throughput on NVIDIA hardware and latency-SLA-bound systems. Trade-off: requires compilation (~28 min for a 70B model) and a more complex setup.",
          "**llama.cpp** — best for edge, local development, CPU, or Apple Silicon. Runs anywhere. Trade-off: not for production GPU serving at scale.",
          "**LMDeploy** — near-SGLang throughput with simpler setup. Trade-off: smaller community and fewer integrations.",
          "~~**TGI (Text Generation Inference)**~~ — fully archived on GitHub in March 2026. Read-only, no new development. If you're still building on TGI, migrate to vLLM or SGLang.",
        ],
      },
      { t: "h3", text: "The decision shortcuts" },
      {
        t: "ul",
        items: [
          "**Starting fresh?** Use **vLLM**. Broadest model support, the most production documentation, and the default choice for most teams in 2026.",
          "**Workload is primarily RAG or few-shot prompting** (many requests sharing a long system prompt or example set)? Use **SGLang**. Its RadixAttention automatically caches shared prefixes, giving roughly 29% higher throughput than vLLM on these workloads.",
          "**Need the absolute lowest latency on NVIDIA hardware?** Compile with **TensorRT-LLM**. The ~28-minute compile for a 70B model is a one-time cost, and the runtime performance is the best available on NVIDIA GPUs.",
          "**On the edge or local hardware?** **llama.cpp**. It runs on anything.",
        ],
      },

      { t: "h2", text: "The full picture — why all three layers matter together" },
      {
        t: "p",
        text: "Here's how the layers interact in a real scenario. Suppose you have a 7B model serving a chat application with 500 concurrent users:",
      },
      {
        t: "ol",
        items: [
          "**Layer 1 (model optimization):** you apply AWQ INT4 quantization. The 14 GB FP16 model shrinks to ~4 GB, VRAM is freed for KV cache, and TTFT drops from 800ms to ~250ms.",
          "**Layer 2 (serving system):** you split interactive and batch traffic into separate replicas, add admission control at depth > 20 requests, and configure KEDA to scale on `vllm:num_requests_waiting` with `minReplicaCount: 2`. P99 drops from 3.5 seconds to ~600ms.",
          "**Layer 3 (engine choice):** you're using SGLang because your chat product has a long shared system prompt, so RadixAttention caches it automatically. Every request after the first skips re-computing 500 tokens of prefill, and throughput increases by ~29%.",
        ],
      },
      {
        t: "p",
        text: "None of these three layers alone gets you there. Model optimization means nothing if the queueing system serializes every request. Serving-system tuning means nothing if the model is eating all the VRAM. Engine choice means nothing if you haven't quantized.",
      },

      { t: "h2", text: "TL;DR — the one-page cheat sheet" },
      {
        t: "ul",
        items: [
          "**Slow first token (high TTFT)?** Layer 1 + Layer 2. Quantize to INT4/AWQ, split traffic lanes, add prefix caching.",
          "**High GPU cost or low concurrency?** Layer 1. Quantize the model, enable paged KV cache, consider KV FP8 quantization.",
          "**P99 much worse than P50?** Layer 2. Switch to per-lane metrics, add admission control (HTTP 429), implement cancel-on-disconnect.",
          "**Crashing under load?** Layer 2. Add backpressure with a bounded queue, scale on queue depth rather than GPU utilization.",
          "**Not sure which engine to use?** Layer 3. Start with vLLM. Move to SGLang if your workload is RAG or few-shot heavy. Use TRT-LLM only for hard latency SLAs on NVIDIA hardware.",
          "**Model doesn't fit on one GPU?** Layer 1 + Layer 3. Quantize first — a 70B model at INT4 fits on two 40 GB A100s. Add tensor parallelism only if quantization isn't enough.",
          "**Cold starts causing latency spikes?** Layer 2. Set `minReplicaCount: 2`, send warmup prompts on startup, and scale proactively on queue depth.",
        ],
      },
      {
        t: "note",
        text: "If this was useful, the three-part series goes an order of magnitude deeper on each section.",
      },
    ],
  },
  {
    slug: "hazari-scoring-app",
    title: "How I Built an Offline Hazari Scoring App Friends Can Watch Live",
    summary:
      "Why scoring Hazari on paper goes wrong, and how I built a free offline scorekeeper in English and Bangla with a read-only live scoreboard you share by link.",
    date: "2026-11-21",
    tags: ["Hazari", "Card Games", "Progressive Web App", "React", "Offline First", "Bangladesh"],
    blogId: 7,
    hub: "hazari",
    topic: "Behind the app",
    blocks: [
      { t: "p", text: "Hazari is a card game that runs for many rounds. Every round, each player's points are added to a running total, and the first to reach the target wins. By default I use a target of 1000 and 360 points shared in each round." },
      { t: "p", text: "Keeping that score on paper or in a phone note is where the arguments start. A number is copied wrong, a round is added twice, and nobody can say who is really ahead. I built a scorekeeper to fix exactly that, and you can use it free at [hazari-card-game-scoring.vercel.app](https://hazari-card-game-scoring.vercel.app/)." },
      { t: "h2", text: "What the app does" },
      {
        t: "ul",
        items: [
          "**Scores the game for you.** Enter each player's points for the round on a large keypad. The app adds the totals, ranks the players and shows how far each one is from the target.",
          "**Works offline.** Once it has loaded, you can score with no connection. Games, rounds and recent player names are saved on your own device.",
          "**English and Bangla.** The whole interface is available in both, with an optional switch to Bangla digits.",
          "**Installs like an app.** It is a progressive web app, so you can add it to your phone's home screen.",
          "**Lets friends watch live.** Start sharing and send a link. Everyone who opens it sees the leaderboard update as you save rounds, and no one else can change a score.",
        ],
      },
      { t: "h2", text: "Design choices that mattered" },
      { t: "h3", text: "A keypad you can use with one hand" },
      { t: "p", text: "Scoring happens at a table, often with a card in the other hand. So the keypad fills the remaining screen height, the buttons are at least 48 pixels, and the Next and Save buttons stay in a fixed place. There is a Fill button that completes the last player's score from what remains of the round total, and a one-tap Undo for a mistaken round." },
      { t: "h3", text: "A check that doesn't get in the way" },
      { t: "p", text: "A round should add up to the round total. When it doesn't, the app asks you to confirm before saving instead of blocking you, because house rules differ and sometimes the scorer knows better. Putting that choice in a dialog also means the keypad never moves while you type." },
      { t: "h3", text: "Rules kept apart from the interface" },
      { t: "p", text: "The scoring rules live in a small TypeScript module with its own unit tests, separate from the screens and the storage. That made it safe to change the interface many times without touching how points are counted." },
      { t: "h3", text: "Local first, then sharing" },
      { t: "p", text: "Scoring never needs an account or a server. Saved games live in the browser's IndexedDB. The only part that uses the cloud is live sharing, and it starts only when you choose to share. By default you share as a guest; signing in with Google is optional." },
      { t: "p", text: "A shared link is read-only and can be switched off. Viewers see a live leaderboard with who is leading and who deals next, plus small highlights such as a winning streak. The scorer's phone stays the single source of truth." },
      { t: "h3", text: "Playful tags" },
      { t: "p", text: "Because Hazari is a game among friends, the leaderboard teases players. Once two rounds are saved, each player gets a short tag based on their position, in English or Bangla, such as a boast for the leader and a friendly roast for whoever is last. The tag only changes when a new round is saved." },
      { t: "h2", text: "How it is built" },
      {
        t: "ul",
        items: [
          "React 19 and TypeScript, built with Vite.",
          "Dexie on IndexedDB for saved games, so scoring works without a network.",
          "A service worker that caches the app, so it reloads offline.",
          "Firebase only for the optional live scoreboard.",
          "Zod to validate data that comes from backups and shared links.",
          "Unit tests for the scoring rules and browser tests for the main flows, including offline use and accessibility.",
        ],
      },
      { t: "h2", text: "What it does not do" },
      { t: "p", text: "It is a scorekeeper first. A practice mode lets you play Hazari alone against three computer players, but it does not deal cards for a table of friends and there is no online multiplayer. Hazari rules also differ between regions, so the app follows a standard four-player rule set with an adjustable target and round total. If your table plays differently, change the numbers when you start a game." },
      { t: "h2", text: "Try it" },
      { t: "p", text: "Open the [Hazari scoring app](https://hazari-card-game-scoring.vercel.app/), start a game, and share the link with your table. The site also has short guides on [how to score Hazari](https://hazari-card-game-scoring.vercel.app/how-to-score-hazari) and the [rules of the game](https://hazari-card-game-scoring.vercel.app/hazari-game-rules), in English and Bangla." },
      { t: "p", text: "Want the details? See [how the computer opponent chooses its cards](/blog/how-the-hazari-computer-opponent-works/), the [design of the live scoreboard](/blog/read-only-live-scoreboard-design/) and the [offline-first notes](/blog/offline-first-scorekeeper-pwa/), or browse all the [Hazari guides](/hazari/)." },
      { t: "note", text: "More card-game scorekeepers may follow. If there is a game you would like scored this way, tell me through the contact page." },
    ],
  },
  {
    slug: "best-github-repos-claude-code-codex-opencode",
    title: "15 Best GitHub Repos for Claude Code, Codex and OpenCode",
    summary: "A quick reference to 15 popular GitHub repos and agent skills for Claude Code, Codex and OpenCode: what each does, how to install it, and which three to start with.",
    date: "2026-11-05",
    updated: "2026-11-25",
    tags: ["Claude Code", "Codex", "OpenCode", "Agent Skills", "GitHub", "AI Coding Agents"],
    externalLink: "https://pub.towardsai.net/15-github-repos-that-turn-claude-code-codex-and-opencode-into-a-real-team-fb4b18a99efe",
    externalPlatform: "Towards AI",
    blogId: 8,
    blocks: [
      { t: "p", text: "This is my quick reference for the 15 repos in [15 GitHub Repos That Turn Claude Code, Codex and OpenCode Into a Real Team](https://pub.towardsai.net/15-github-repos-that-turn-claude-code-codex-and-opencode-into-a-real-team-fb4b18a99efe), which I published in Towards AI. The full article explains each repo and its catch. This page is the short version: what each one does, which agents it supports, and the install command." },
      { t: "p", text: "The surprising part is that most of these are not software. They are folders of plain Markdown that tell a coding agent how to work, and they now sit among the most-starred projects on GitHub." },
      { t: "h2", text: "What an agent skill is" },
      { t: "p", text: "A skill is a folder with one instruction file, `SKILL.md`. The agent reads only its short description at startup and loads the full instructions when a task matches. The format is open, so the same skill usually works in Claude Code, OpenAI's Codex CLI and OpenCode. Most install with one line, `npx skills add owner/repo`, and Claude Code also has its own plugin marketplace." },
      { t: "h2", text: "The 15 repos at a glance" },
      { t: "h3", text: "Planning: make the agent think before it types" },
      { t: "ul", items: ["**obra/superpowers** (about 310K stars): a strict workflow of design first, small tasks, tests before code and proof before \"done\". Install in Claude Code with `/plugin install superpowers@claude-plugins-official`.", "**mattpocock/skills** (about 308K): `grill-me` questions your plan until it is clear, and `handoff` compresses a session so a fresh session or another agent can continue. Install with `npx skills@latest add mattpocock/skills`.", "**multica-ai/andrej-karpathy-skills** (about 228K): a single `CLAUDE.md` with four rules against silent guessing, over-building and editing code you never asked about."] },
      { t: "h3", text: "Memory and token cost" },
      { t: "ul", items: ["**affaan-m/ECC**, formerly everything-claude-code (about 294K): agents, skills, hooks, rules, memory and security scanning in one kit for Claude Code, Codex, OpenCode and Cursor. Take the parts you need.", "**thedotmack/claude-mem** (about 108K): summarises what the agent did and feeds the relevant parts into later sessions. Install with `npx claude-mem install`.", "**JuliusBrussee/caveman** (about 117K): makes the agent answer in fewer words. Its README reports about 65% fewer output tokens on average. Install with `npx skills add JuliusBrussee/caveman`."] },
      { t: "h3", text: "Design" },
      { t: "ul", items: ["**nextlevelbuilder/ui-ux-pro-max-skill** (about 143K): styles, colour palettes and UX rules the agent consults before it writes CSS. Use one design skill per project."] },
      { t: "h3", text: "Diagrams and code understanding" },
      { t: "ul", items: ["**tt-a1i/archify** (about 92K): architecture, sequence and data-flow diagrams as one HTML file, with PNG and SVG export. Install with `npx skills add tt-a1i/archify -g`.", "**Egonex-AI/Understand-Anything** (about 89K): turns a codebase into an interactive knowledge graph you can search and question. On Codex the command is `$understand`.", "**cathrynlavery/diagram-design** (about 64K): publication-style HTML and SVG diagrams that can match your brand. Install with `npx skills add cathrynlavery/diagram-design`."] },
      { t: "h3", text: "Plumbing and directories" },
      { t: "ul", items: ["**farion1231/cc-switch** (about 152K): a desktop app that switches API providers and manages MCP servers, skills and prompts across agents.", "**code-yeongyu/oh-my-openagent** (about 71K): turns OpenCode into an orchestrator with parallel specialist agents.", "**vercel-labs/skills** (about 37K): the `npx skills` installer itself. Run it with `--list` to preview a repo first.", "**anthropics/skills** (about 186K): Anthropic's official skills, the best example of what a well-made skill looks like.", "**hesreallyhim/awesome-claude-code** (about 57K): a curated directory of skills, agents and plugins for further reading."] },
      { t: "note", text: "Star counts are a snapshot from around 1 November 2026. Stars measure popularity, not quality or safety." },
      { t: "h2", text: "Which three to install first" },
      { t: "ul", items: ["**Starting out:** the Karpathy rules, Matt Pocock's skills and the `npx skills` installer.", "**Long sessions:** Superpowers, claude-mem and caveman.", "**Explaining code to people:** archify, Understand-Anything and diagram-design."] },
      { t: "h2", text: "Check a skill before you install it" },
      { t: "ul", items: ["Read the `SKILL.md`. A skill is an instruction your agent will follow.", "Open any bundled scripts and look for network calls.", "Prefer pinned versions over the latest commit.", "Install a few skills you understand rather than dozens. In one Vercel test, an available skill went unused in 56% of default cases."] },
      { t: "h2", text: "The takeaway" },
      { t: "p", text: "The most-starred AI tools this year are habits written in plain text: plan first, remember what happened, say less and show your work. You can adopt those habits even without installing a single package." },
      { t: "p", text: "Part 2 covers [Claude skills for slides, reports and marketing](/blog/claude-skills-for-slides-reports-marketing/), for people who do not write code. To see how I set up a project before adding any skill, read [the AI coding harness I reuse on every project](/blog/ai-coding-harness/). The full article, with the catch for every repo, is on [Towards AI](https://pub.towardsai.net/15-github-repos-that-turn-claude-code-codex-and-opencode-into-a-real-team-fb4b18a99efe)." },
    ],
  },
  {
    slug: "claude-skills-for-slides-reports-marketing",
    title: "12 Claude Skills for Slides, Reports and Marketing",
    summary: "12 free, open-source Claude skills that build slide decks, reports, landing pages, videos and marketing copy from plain-English requests, with no coding needed.",
    date: "2026-11-12",
    updated: "2026-11-25",
    tags: ["Claude Skills", "AI for Marketing", "Presentations", "Productivity", "GitHub", "No Code"],
    externalLink: "https://pub.towardsai.net/12-github-repos-that-turn-ai-into-your-slide-report-and-marketing-team-no-coding-needed-35071c96c885",
    externalPlatform: "Towards AI",
    blogId: 9,
    blocks: [
      { t: "p", text: "This is a quick reference for [12 GitHub Repos That Turn AI Into Your Slide, Report and Marketing Team (No Coding Needed)](https://pub.towardsai.net/12-github-repos-that-turn-ai-into-your-slide-report-and-marketing-team-no-coding-needed-35071c96c885), Part 2 of my series in Towards AI. Part 1 was for developers. This list is for marketers, founders, consultants, teachers and analysts who work in PowerPoint, Excel and the browser." },
      { t: "p", text: "Every repo here is a skill or skill pack: plain-text instructions that teach Claude, Codex or OpenCode how to do one job well. If you can type a request into a chat box, you can use them." },
      { t: "h2", text: "How to install a skill without writing code" },
      { t: "ol", items: ["**Paste the link.** In Claude Code or the Code tab of the Claude desktop app, paste the repo's GitHub link and write \"Install this skill\" followed by the link.", "**Paste one line.** Most repos give a command starting with `npx skills add`. The same line installs the skill for Claude Code, Codex and OpenCode.", "**Upload a zip to Claude.ai.** Zip the skill folder and add it in the Skills settings, with code execution switched on."] },
      { t: "h2", text: "The 12 repos by job" },
      { t: "h3", text: "Slides, reports and spreadsheets" },
      { t: "ul", items: ["**anthropics/skills** (about 181K stars): Anthropic's official skills create and edit Word, Excel with real formulas, PowerPoint and PDF files, including PDF forms. The four document skills are source-available rather than fully open.", "**zarazhangrui/frontend-slides** (about 27K): animated, well-designed decks that run in the browser. It shows style previews first and can convert an existing PowerPoint. The output is a web page, not a `.pptx` file.", "**nexu-io/open-design** (about 90K): a desktop app that turns your agent into a design studio for prototypes, landing pages, dashboards, slides and video, with export to HTML, PDF, PPTX and MP4."] },
      { t: "h3", text: "Web pages, design and video" },
      { t: "ul", items: ["**nextlevelbuilder/ui-ux-pro-max-skill** (about 135K): a searchable library of styles, palettes, font pairings and usability rules for building a whole site.", "**Leonxlnx/taste-skill** (about 95K): design variants such as minimalist, brutalist and soft, useful for redesigning a page that looks generic. Use one design skill per project.", "**heygen-com/hyperframes** (20K+): describe a video and the agent renders it to MP4. It runs on your own computer and needs Node.js and video tools, so it is the most technical item here."] },
      { t: "h3", text: "Marketing, SEO and writing" },
      { t: "ul", items: ["**coreyhaines31/marketingskills** (about 58K): about fifty MIT-licensed skills for copywriting, conversion, SEO audits, email sequences, ads, pricing and launches. Install with `npx skills add coreyhaines31/marketingskills`.", "**AgriciDaniel/claude-seo** (about 4K): a smaller SEO-only toolkit for auditing a site and its content.", "**blader/humanizer** (about 56K): rewrites drafts to remove obvious AI writing patterns. It fixes style, not facts."] },
      { t: "h3", text: "Research, notes and discovery" },
      { t: "ul", items: ["**mvanhorn/last30days-skill** (about 64K): a brief of what people said about a topic in the last 30 days on Reddit, Hacker News, GitHub and Polymarket.", "**kepano/obsidian-skills** (about 49K): lets the agent read, link and write notes inside an Obsidian vault.", "**ComposioHQ/awesome-claude-skills** (about 75K): the largest curated directory of Claude skills, plus a plugin that connects to many apps."] },
      { t: "note", text: "Star counts are approximate, from public snapshots between mid-2026 and early November 2026." },
      { t: "h2", text: "If you only install three" },
      { t: "p", text: "Start with **anthropics/skills**, **marketingskills** and **humanizer**. Together they cover the files you hand to people, the marketing thinking behind them and the voice they are written in. Add a design skill when you need a web page and a video skill when video is the deliverable." },
      { t: "h2", text: "Stay safe" },
      { t: "ul", items: ["Popular does not mean safe. An NVIDIA analysis of more than 31,000 public skills, as reported by Walma AI, found vulnerabilities in about a quarter of them.", "Before installing, ask your agent to read the skill and say whether it sends data anywhere or runs anything hidden.", "Install two or three skills, not twenty. Overlapping skills compete with each other."] },
      { t: "p", text: "Developers should start with Part 1: [the best GitHub repos and skills for Claude Code, Codex and OpenCode](/blog/best-github-repos-claude-code-codex-opencode/). The full article, with a worked prompt for every repo, is on [Towards AI](https://pub.towardsai.net/12-github-repos-that-turn-ai-into-your-slide-report-and-marketing-team-no-coding-needed-35071c96c885)." },
    ],
  },
];

export const articles: Article[] = [
  ...coreArticles,
  ...numbersArticles,
  ...strategyArticles,
  ...scoringArticles,
  ...buildArticles,
];

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);

/** Articles that belong to the Hazari hub, in the order they are written. */
export const hubArticles = (hub: "hazari") => articles.filter((article) => article.hub === hub);
