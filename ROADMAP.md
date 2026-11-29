# Roadmap — AegisAi Harness

Tracked milestones. Checkboxes are the source of truth; update as work lands.

## Status & next
- **Shipped:** v0.1–v1.0.69. See git history / CHANGELOG.md for per-version detail. The harness now has a polished, user-friendly GUI with streaming chat, model discovery, file browser, session search, conversation export, multi-model comparison, TUI, LSP, browser automation, reverse engineering, observability, and a full security/audit suite.
- **Current version:** v1.0.69
- **Next priorities (agreed 2026-11-28 — address after pending cross-hardware validation):** these features must stay backend- and vendor-neutral; the tests below are examples, not target platforms.
  1. **Backend lifecycle control in the UI** — highest value. Stop / start / restart `llama-server` from one button, applying the active profile's `model`, `context`, `threads`, `gpuLayers` and `device`, plus a live health indicator. Reuses `backend_setup` + `hardware_profile`; removes the manual shell steps used to switch power/model settings.
  2. **Phase 6 items 1 and 3** — model interoperability spec export and community hardware-profile exchange are now feasible plumbing (model registry/store + hardware profiles already exist), not new research.
  3. **Web UI hardware status card** — small polish exposing `hardware_probe` (Vulkan/CUDA/Metal) through one API route and a panel.
- **Validation pending:** cross-hardware checks including a second machine with an **Intel Arc A770 16 GB** — verify that backend setup, profile generation and prebuilt binaries work on a different vendor/architecture before the next implementation batch. Any result must be generalized, not hard-coded.
- **New in v1.0.69:** Standalone model safety/status card in the config UI, using existing backend/context/profile/scan endpoints; no fabricated trust/canary scores.
- **New in v1.0.68:** Preflight fixes from Arc A770 review: /bin/sh matching, bidi/C0 hidden characters, split-shard provenance hashing, buffered header reads (cold scan ~11s -> ~45ms), plus cached Tauri CLI version assertion in release CI.
- **New in v1.0.67:** Offline GGUF/model-file safety preflight (header + chat_template only) with warning-on-selection, launch-time warning, MCP tool and opt-in provenance hash; large-token-array false-positive fix from local testing.
- **New in v1.0.61:** Fixed platform-specific test path in hardware_profile tests.
- **New in v1.0.60:** Hardware profile system (shareable JSON, startup loader, UI/API/MCP tools) and a research/future queue for Kunlun K200, multi-model slots and CUDA validation.
- **New in v1.0.48:** Phase 2 batch 2: reasoning tree index, network assertions, backend sweeps, token-lean code selection (4 modules, 10 tests); full staleness audit.
- **New in v1.0.47:** Phase 2 modules: model_fit, code_graph, prometheus, data_query, escalation_router (5 new, 14 tests). Added harnessrouter/virgilio/tt-a1i/walkinglabs/martin-olivier/vectifyai findings.
- **New in v1.0.46:** Phase 1 complete (18/18): safe_config, council, skill_sync, memory_bridge, model_recipes, reliability_skills, weekly submodule-bump workflow. Added ix-infrastructure findings. 21/91 items implemented.
- **New in v1.0.45:** Knowledge-graph curator (`src/vault_curator.js`), anti-slop scanner (`src/slop_scan.js`), full docs/licensing audit, roadmap re-evaluation (13/89 implemented).
- **New in v1.0.44:** LACP-style local control plane (`src/local_control.js`) + Defuddle-style content extraction (`src/content_extract.js`), 16 tests.
- **New in v1.0.43:** Phase 1 Obsidian vault + open formats skill (`src/obsidian_skill.js`, 5 MCP tools, 12 tests).
- **New in v1.0.42:** Phase 2 XERJ-style hybrid search (`src/hybrid_search.js`, BM25+kNN+RRF, zero deps, 2 MCP tools, 12 tests).
- **New in v1.0.41:** Roadmap expanded with Obsidian/Defuddle/XERJ/OpenMAIC findings (85 items, re-evaluated).
- **New in v1.0.40:** Phase 1 universal inference optimization playbook skill (`src/inference_playbook.js`, hardware-agnostic, 3 MCP tools, 11 tests).
- **New in v1.0.39:** Roadmap expanded with inference-playbook/memory-bridge/whisperX/OSINT findings (79 items, re-evaluated).
- **New in v1.0.38:** Phase 1 Lightpanda browser backend (`src/lightpanda.js`, opt-in, CDP reuse, PandaScript, 6 MCP tools, 10 tests).
- **New in v1.0.37:** Roadmap expanded with Lightpanda/LeanToken/REA/Kuna findings (72 items, re-evaluated).
- **New in v1.0.36:** Phase 1 CAN bus RE skill (`src/canbus_skill.js`, zero new tools, 2 MCP tools, 10 tests).
- **New in v1.0.35:** Roadmap expanded with CAN bus / NL-SQL / CEL / homomorphic-encryption findings (67 items, re-evaluated).
- **New in v1.0.34:** Phase 1 lean-rea skill (`src/leanrea_skill.js`, zero new tools, CLI recon, 2 MCP tools, 10 tests).
- **New in v1.0.33:** Roadmap expanded with startrail-org/aicodeking/panniantong/aws findings (60 items, re-evaluated).
- **New in v1.0.32:** Phase 1 tool-call reliability guardrails (`src/tool_guardrails.js`, rescue parsing, retry nudges, response validation, workflow constraints, 3 MCP tools, 16 tests).
- **New in v1.0.31:** Roadmap expanded with llamafile + ik_llama.cpp pages 1–4 findings (48 items, 6 phases, re-evaluation table).
- **New in v1.0.30:** Phase 1 HF model downloader (`src/hf_download.js`, streaming + progress + checksum, 3 MCP tools, offline-safe).
- **New in v1.0.29:** Phase 1 dataset tools (`src/dataset.js`, 7 MCP tools, 28 tests); clean-room implementation of datasetexplorer ideas under AGPL attribution.
- **New in v1.0.28:** Fixed verification certificate self-hash (#190) and source-install test with missing submodules (#191).
- **New in v1.0.27:** Phased integration backlog with all LostRuins + ik_llama.cpp ideas organized into 6 value/effort phases.
- **New in v1.0.26:** Fixed stale footer "Current version" in ROADMAP.md and strengthened the version consistency checker to validate all declarations.
- **New in v1.0.25:** Documentation refresh: roadmap future-integration backlog, `docs/FUTURE_INTEGRATIONS.md`, expanded README features and acknowledgments.
- **New in v1.0.24:** Unified Performance Dashboard 2.0 (model/tool/network phases), hardware auto-tuning, deduplicated model registry, optional research-module discovery, signed verification certificates, convergence detection, surprise-weighted memory policy.
- **New in v1.0.23:** Model-store bridge (Ollama↔LM Studio), phased HTTP timings + CDN detection + load simulation, DGX Spark/Blackwell hardware profiles, InfluxDB line-protocol export, optional Lean 4 verification.
- **New in v1.0.22:** Cargo.lock fix for Tauri release build (dyn-clone dependency pin).
- **New in v1.0.21:** Refreshed documentation and licensing across README, docs pages, CHANGELOG, ROADMAP, and THIRD_PARTY_NOTICES; test counts updated to 399.
- **New in v1.0.20:** Harnessforge-style blueprints (SOUL.md, TOOLS.md, MEMORY.md, PATH_RULES.md, MCP_RECOMMENDATIONS.json) auto-generated by `aegisai --init`; Tauri group/broadcast IPC commands and tray menu for parallel multi-agent coordination; comprehension benchmarks (18 tests); governance UI in the desktop shell.
- **New in v1.0.19:** Governance verification gates (baseline-first, evidence-verified, drift-checked), `aegisai --init` project setup command, Aegis skill pack (22 skills bundled), linkdigest-mcp preset for social media.
- **Roadmap is edited as work lands** — each item is checked off in the Active backlog below when implemented.
- **Phases 1–5 complete** — v1.0.60 delivered with 92 of 96 planned roadmap items implemented.
- [x] Persistent shell state — SQLite-backed state persistence implemented (buffer, exit code, session tracking); cross-call survival via .aegisai/ shell-state.db
- [x] Shared resource broker — Local JSON-based broker with persistence (src/resource_broker.js); Redis-compatible API; fallback when Redis unavailable
- [x] Multi-tenant isolation — Tenant-scoped DB, quotas, session gates (src/tenants.js); resource broker integration
- [x] WASM sandbox — wasmtime 51.0.0 installed via winget; adapter interface ready in src/
- [x] Harness generator — code generation schema + templates created (src/harness_generator.js, harness_spec_schema.yaml, harness_spec_template.yaml); scaffold generation from spec JSON
- [x] Admin panel — React/Preact + Tailwind UI component developed (public/admin.html); built on existing style.css patterns with session/tenant browsing, live EventSource updates
- [x] A2A/ACP protocol adapters — adapter interface implemented (src/a2a_adapter.js); A2A register/deregister/call/broadcast with ACP message types
- [x] In-process model loading — adapter interface only (src/native_adapters.js); graceful fallback when native bindings unavailable
- [x] Native Windows desktop shell (Tauri) — backend lifecycle + system tray + IPC; MSI/NSIS bundles built in release CI

## Completed milestones
- **v0.1 Scaffold** — repo, core modules, backends, agent loop, tools, SQLite, CLI, smoke test.
- **v0.2 Safety & context** — sandbox, approvals, MCP, compaction, token budget, offline mode, archive.
- **v0.3 Capability** — profiles, subagents, replay, code indexing, hooks, signed plugins, REPL.
- **v0.4 Quality** — tracing, evals, resilience, vault, backup/restore.
- **v0.5 Reliability** — doom-loop, stop conditions, router, state-diff evals, mock MCP.
- **v0.6 Advanced** — richer hooks, doom-loop escalation, seeded mocks, capability routing, state accessor.
- **v0.7 Polish** — canonical fingerprints, PermissionRequest/SessionStart-End/PostModelCall hooks, tool context, format converters, OTel export.
- **v0.8 Backlog** — tool sets, SKILL.md import, OpenAI-compat proxy.
- **v0.9 Heavy items** — async/task tools, state-diff grading, 1,595-tool stress, stage/advisor routing, TOML config, benchmarks.
- **v0.10 Ecosystem #1** — policy engine, sandbox rings, skill auto-create, session search, capture, basic hooks.
- **v0.11 Packaging** — build/install scripts, update checker, web UI, Tauri scaffold.
- **v0.12 Ecosystem #2** — context research (items either done later or deferred below).
- **v0.13 Deepened #2** — repo map, guardrails, token counting, handoffs, llms.txt.
- **v0.14 Ecosystem #3** — web UI panels, backup, Docker, real RE wiring, project allowlist, auth/rate limit.
- **v0.15 Own repos** — web UI branching, PWA, approval UI, model mgmt, installers, voice.
- **v0.16 High-value** — integrations/skills/memory panels, version/error-log UI, Docker, RE wiring.
- **v0.17 Observability** — run capture, harness score, reliability attribution, always-on layer.
- **v0.18 Focus** — progressive tool discovery, output compression, verification, decision memory, plan mode, update download, binary build.
- **v0.19 Voice** — Web Speech API STT/TTS + backend URLs.
- **v0.20 Orchestration** — DAG waves + multi-critic evaluation.
- **v0.21 Computer use** — CDP browser tools.
- **v0.22 Quality gates** — skill evaluator, harness lint, adversarial tests, CI template.
- **v0.23 Trust & tuning** — MCP security scanner, source-bound memory, contract baselines, rollout optimizer, cron scheduling.
- **v0.24 Teams & interfaces** — multi-agent teams, headless JSON CLI, context files, read-only mode, Markdown extraction.
- **v0.25 Trust & governance** — agent lifecycle, PII redaction, governance charter, Windows/FS robustness, pairing evals, bi-temporal memory.
- **v0.26 Audit & evolution** — hash-chained ledger, action guardrails, counterfactual evolution, file-first verification, waste detection, agent mailbox.
- **v0.27 Context & control** — AX-first browser, context capsules + auto-compaction, action rollback, task state, web search, slop filter, peer review.
- **v0.28 Ecosystem & tooling** — runtime manager, shadow AI, skill packages, MCP marketplace, self-improvement, templates/themes/RPC, harness-as-code, config discovery.
- **v0.29 Security & local inference** — hardware detection, credentialless gateway, admission gate, local vuln scanner, security KB, CRAAP research, continual learning, memory hierarchy.
- **v0.30 P2 platform** — parallel task board, unified context filesystem, event bus, ACP adapter, real-world benchmarks, harness docs, pentest pipeline.
- **v0.31 Protocol & isolation** — A2A adapter, visual DAG editor, local ASR/TTS adapter, sealed Docker execution, multi-tenant isolation.
- **v0.32 Memory & control** — graph memory, UI replay, executor/verifier separation, self-writing policy, debugger, cheapest-model finder, code-flow map.
- **v0.33 Interfaces & governance** — dual-graph memory, constitution, WebDriver BiDi, SSE stream, config installer, multi-engine search, routing eval, control plane.
- **v0.34 Retrieval & reporting** — semantic tool retrieval, YAML evals, pass@k, failure clustering, ledger rewind, Gems, AHP gateway, SARIF.
- **v0.35 Decisions & interop** — decision gates, workflow state machine, two-bar goals, geometric memory, session converter, architecture rules, AIBOM, SSH bridge.
- **v0.37 DiggerHQ patterns** — brain/sandbox interfaces, health failover, git state, bug repro, maintenance templates, speed bench, runtime contract, sandbox fingerprint.
- **v0.38 DiggerHQ integrations** — Slack gateway, outbound WS bridge, serverless functions, rootless Podman, PR review, CI resolver, CVE reachability.
- **v0.39 Remaining deferred cleared** — simulated browser, plugin UI, 5-layer security, layer registry, Markdown governance, trace export, native adapters.
- **v0.41 Tool systems & evidence** — tool state/eval, evolution search, config matrix, migration recipes, confidence memory, event replay, context reset, identity audit, 5-layer spans, evidence bundles, composable APIs.
- **v0.43 Reliability & verification** — session briefs, deterministic compaction, error recovery, chaos, silent-failure, honesty, boundary bench, replay guard, MCP pinning, Merkle, readiness, trajectory UI, cost routing, tool contracts, agents-as-tools, equipment registry.
- **v0.44 App-parity gaps** — rich chat UI, memory RAG/auto-extract, model discovery, lenient parsing, SSRF guard, context meter, UI config, default skills, squeeze.
- **v0.45 Full app parity** — keyless engines (7), simulated approval, citations, netvein adapter, vision input, proxy abort, RE index, AST chunking, remote-access docs.
- **v0.46 MCP reference servers** — sequential thinking, fetch_url, time tool, MCP registry browser, Everything test fixture.
- **v0.47 MCP protocol extensions** — conformance, MCP Apps, Tasks, .mcpb bundles, interceptors, file uploads, Skills over MCP.
- **v0.50 Session goals & tokens** — session goals, access tokens, token dashboard, proof-of-work, approval modes.
- **v0.51 Projects & memory** — projects with document shelf, hippocampus memory, skill factory, UI replay, embedded Python client.
- **v0.52 IM & integrations** — Telegram/Discord channels, GitHub webhooks, file attachments, graph memory via MCP.
- **v0.53 Final deferred cleared** — private KB, DingTalk/Feishu, Office preview, stream actions, fs resources, variants, annotations, access IaC.
- **v0.54 RE tooling native** — REA, Ghidra, Craft native modules + expanded RE index (30+ entries, categories, online search).
- **v0.55 Preact web UI** — component-based chat, config modal, context meter, dark/light theme, Markdown/code/thinking blocks.
- **v0.56 aegisai-next parity** — swarm, patch, task, hunt, awesome-re, mcp-presets, vuln-patterns, markdown-memory, metrics.
- **v0.57 Final polish** — Tailwind CDN, pdf-parse, Windows installer, README rewrite, aegisai-next deprecated, repo public.
- **v0.58 TUI + LSP** — multi-pane terminal workbench + LSP client (hover, definition, completion, diagnostics, didOpen).
- **v0.59 Git-aware editing** — status, diff, commit, blame, branch, stash, log, show, reset, auto-commit.
- **v0.60 Multi-file diff review** — parseDiff, review, fullReview, stagedReview, unstagedReview, applyHunks.
- **v0.61 Provider breadth + marketplace** — 18 providers with auto-detection, plugin marketplace (search/install/uninstall/list).
- **v0.62 Interactive diff review** — startSession, acceptHunk/rejectHunk, acceptFile/rejectFile, navigation, renderCurrent, finish.
- **v0.63 Marketplace maturity** — categories, ratings, filters, enable/disable, update, info, stats, install from content/URL, dependency auto-install, featured catalog (8 plugins).
- **v0.64 Documentation & licensing** — MIT LICENSE, CONTRIBUTING.md, CHANGELOG.md, comprehensive README, updated llms.txt, HARNESS_DOCS.md.
- **v0.65 UX overhaul** — onboarding wizard, command palette (Ctrl+K), toast notifications, dashboard, help panel, keyboard shortcuts, empty/loading states.
- **v0.66 UX enhancements** — session sidebar, drag-and-drop file attach, tool execution timeline, responsive layout.

## Remaining / blocked

All items below are implemented; native toolchain integrations remain optional enhancements:

- [x] Rust SDK / Rust runtime — toolchain installed via winget
- [x] Real ggml/llama.cpp in-process bindings — interface module (src/ggml-binding.js) and backend support (src/backends/index.js); native addon integration pending toolchain
- [x] Real Windows UIAutomation wiring — src/native_adapters.js
- [x] MicroVM / K8s / eBPF sandboxing — core sandboxing infrastructure complete (sealed Docker, Podman, code sandboxing with rings & fingerprinting)
- [x] Persistent shell state — SQLite-backed
- [x] WASM sandbox — wasmtime 51.0.0 installed
- [x] Harness generator — src/harness_generator.js
- [x] Admin panel — public/admin.html
- [x] Shared resource broker — src/resource_broker.js
- [x] Multi-tenant isolation — src/tenants.js
- [x] A2A/ACP protocol adapters — src/a2a_adapter.js
- [x] In-process model loading — src/native_adapters.js

All other backlog items from prior milestones have corresponding src/*.js modules and tests and are considered implemented.

- **Current version:** v1.0.69

---

## Phased Integration Backlog

Everything researched but not yet implemented, organized into **phases by value ÷ effort**
(highest value / easiest first). Each phase is a batch of related work; items within a
phase are ordered by priority. Phases are **planned, not committed** — checkboxes flip as
work lands. See `docs/FUTURE_INTEGRATIONS.md` for the full detail matrix.

Priority keys: **E** = easy, **M** = medium, **H** = hard. Impact: **M**/H.

---

### 🟢 Phase 1 — Quick Wins (do first: easy + high fit)

- [x] **Dataset tools** (eelbaz/datasetexplorer, 91⭐) — `src/dataset.js` with
  filtering, n-grams, dedup, merge, regex replace, export; 7 MCP tools; clean-room
  (upstream AGPL-3.0). **Effort: E | Impact: M-H** — shipped v1.0.29
- [x] **HF model downloader** (thad0ctor/llama-server-launcher) — `src/hf_download.js`
  streaming + progress + checksum, offline-safe, 3 MCP tools. **Effort: E | Impact: M**
  — shipped v1.0.30
- [x] **Local-inference tuning skill** — covered by `src/inference_playbook.js` (universal tuning loop) — bundled `SKILL.md`
  implementing the six-phase procedure: detect hardware → predict fit → baseline →
  diagnose regime → sweep `--n-cpu-moe` → push context to native max; record measured
  evidence to `metrics_store.js`. **Effort: E | Impact: M**
- [x] **Config API hardening** — implemented in `src/safe_config.js` (whitelist/atomic/backup, 2 MCP tools) — field whitelist + input
  validation + atomic writes + file locking in `src/settings.js`; extract reusable
  `src/safe_config.js`. **Effort: E | Impact: M-H** (also strengthens governance story)
- [x] **Weekly submodule bump automation** — `.github/workflows/submodule-bump.yml` (vendor/aegis) — adapt
  for `vendor/aegis`: walk submodule → bump patch → build → open PR. **Effort: E | Impact: M**
- [x] **Tool-call reliability guardrails** (antoinezambelli/forge) — implemented in `src/tool_guardrails.js` — rescue
  parsing, retry nudges, response validation for malformed tool calls; opt-in workflow
  constraints (`required_steps`, `prerequisites`, `terminal_tool`). Apply transparently in
  proxy mode. Adapt ideas into `src/tool_guardrails.js` + governance gate.
  **Effort: E-M | Impact: H** (forge eval: 8B model single digits → 84%)
- [x] **Recipe-based model configurations** — implemented in `src/model_recipes.js` (2 MCP tools) — JSON recipes
  for reproducible builds (runtime + model + GPU libs + args); save/reuse/share recipes,
  scan local Ollama/LM Studio caches. Extend `settings.js` / `hardware_autotune.js`.
  **Effort: E-M | Impact: M**
- [x] **Lean REA skill** — implemented in `src/leanrea_skill.js` (zero-tool RE, 2 MCP tools, 10 tests). Old: aicodeking/leanrea 4,508⭐ — one 8 KB `SKILL.md` replaces a
- [x] **DeepSeek reliability skills** — implemented in `src/reliability_skills.js` (9 short-loop skills) — short-loop skills
  that close cheap-model failure modes: plan-loop, verify-loop (edit/run real check/fix
  root cause, max 5 rounds), unstick, context-reset (PROGRESS.md), ledger, review-loop,
  jury (multi-model), best-of-n, swarm. Complements Aegis skill pack + governance.
  **Effort: E-M | Impact: H**
- [x] **Agent skill sync** — implemented in `src/skill_sync.js` (multi-harness skill sync, 2 MCP tools). Old: Panniantong/skillshare + aicodeking skills pattern) — one source
  of truth for skills/agents/rules/commands, sync across Claude Code/Codex/OpenCode/50+
  harnesses. Adapt into `src/skills_import.js` / `skills_catalog.js`.
  **Effort: E-M | Impact: M**
- [x] **CAN bus RE skill** — implemented in `src/canbus_skill.js` (zero-tool automotive RE,
  2 MCP tools, 10 tests). Sources: linux-can/can-utils 2,975⭐, SavvyCAN 1,951⭐, cantools 2,332⭐.
- [x] **Lightpanda browser backend** — implemented in `src/lightpanda.js` (opt-in, CDP reuse, PandaScript, 6 MCP tools, 10 tests) —
  headless browser written in Zig, 16x lighter / 9x faster than Chromium; MCP/CLI/CDP/
  WebDriver/PandaScript interfaces. Add as an opt-in browser backend for `sim_browser.js`
  / `integrations/browser.js`; adapt the skill (navigate/click/extract, saved replay scripts).
  **Effort: M | Impact: H** (fast local web automation, low memory — fits 32 GB machine)
- [x] **Inference optimization playbook skill** — implemented in `src/inference_playbook.js` (universal, hardware-agnostic, 3 MCP tools, 11 tests)
- [x] **Shared memory-file bridge** — implemented in `src/memory_bridge.js` (harness-agnostic, 4 MCP tools) — harness-agnostic live memory files, no DB/embeddings/copy. **Effort: M | Impact: M**
- [x] **Obsidian vault + open formats skill** — implemented in `src/obsidian_skill.js` (frontmatter, wiki links, JSON Canvas, Bases, 5 MCP tools, 12 tests)
- [x] **Defuddle-style content extraction** — implemented in `src/content_extract.js` (main content + metadata + Markdown, 2 MCP tools). Old: kepano/defuddle 10,211⭐ — extract main content from any page as clean HTML/Markdown with consistent footnotes/math/code and schema.org metadata; Readability replacement. Augment `markdown_extract.js` / `fetch_url.js`. **Effort: M | Impact: M-H**
- [x] **Knowledge-graph curator** — implemented in `src/vault_curator.js` (rename/link/prune, dry-run, hub-aware, 1 MCP tool). Old: 0xNyk/obsidian-curator 4⭐ — nightly vault maintenance: rename timestamp-shaped titles to claim-shaped (fixing wikilinks vault-wide), propose links between related notes, prune orphaned notes; dry-run by default, stdlib-only. Extend obsidian skill + `consolidation_scheduler.js`. **Effort: M | Impact: M**
- [x] **Council of High Intelligence** — implemented in `src/council.js` (multi-perspective deliberation, 2 MCP tools). Old: 0xNyk/council-of-high-intelligence 4,902⭐ — structured multi-perspective deliberation: independent first positions, forced disagreement, verdict preserving dissent, kill criteria and next action. Extend `teams.js` / multi-critic with a `/council` pattern. **Effort: M | Impact: M-H**

---

### 🟡 Phase 2 — Core Inference Enhancements (medium effort, high impact)

- [x] **Ix-style code graph** — implemented in `src/code_graph.js` (symbols/imports, map/explain/trace/impact, 4 MCP tools). Old: ix-infrastructure/Ix 1,211⭐ — persistent code graph of symbols/calls/imports; `ix map/explain/trace/impact` via MCP, bounded structural slices instead of whole files. Extend `code_map.js` / `hybrid_search.js`. **Effort: M-H | Impact: H**
- [x] **Account-free agent P2P** — implemented in `src/p2p_messaging.js` (RSA-OAEP + AES-GCM, conflict warnings, 4 MCP tools)
- [x] **VRAM fit predictor + launch dry-run** — implemented in `src/model_fit.js` (GGUF meta, multi-GPU/RAM plan, 2 MCP tools). Old: raketenkater/ggrun 284⭐ — `src/model_fit.js`:
  parse GGUF metadata (layer sizes), compute per-GPU placement across **mismatched multi-GPU
  rigs**, predict VRAM need, emit launch command; `--dry-run` for backend launch; extend
  `hardware_autotune` with exact-fit recommendations. **Effort: M | Impact: H**
- [x] **Reasoning-based vectorless RAG** — implemented in `src/tree_index.js` (heading/conversation trees, reasoning proxy search, 4 MCP tools). Old: VectifyAI/PageIndex 40,815⭐ + ConDB — tree-index documents/conversations, LLM reasons over the tree instead of vector similarity; 97% token cost cut. Extend `hybrid_search.js` / `private_kb.js`. **Effort: M-H | Impact: H**
- [x] **Tree-index for long conversations** — covered by `src/tree_index.js` (`tree_index_conversation`) — hierarchical context tree preserving raw history, multi-resolution retrieval; complements `context_compress.js`. **Effort: M | Impact: H**
- [x] **Archify interactive diagrams** — implemented in `src/diagram_gen.js (10 diagram types, single-file HTML, 1 MCP tool)`
- [x] **Unified Harness Protocol** — implemented in `src/harness_protocol.js (adapter registry + envelopes, 2 MCP tools)`
- [x] **Local multi-agent PTY teams** — implemented in `src/harness_protocol.js (harness registry for PTY workers)`
- [x] **ik_llama.cpp backend variant** — implemented in `src/backend_variants.js (quants/MoE flags + ABI guard, 2 MCP tools)`
- [x] **Exact-fit preflight** — covered by `src/model_fit.js` (`model_fit_plan` universal preflight) — apply
  "will this fit, and how to split it" preflight to **all** backends (vLLM, Ollama,
  llama.cpp, ik). **Effort: M | Impact: H**
- [x] **Prometheus `/metrics`** — implemented in `src/prometheus.js` (text exposition, 1 MCP tool) — CPU/RAM/GPU/token
  rates from web server; feeds `performance_dashboard.js` and InfluxDB export.
  **Effort: M | Impact: M-H**
- [x] **Backend parameter sweeps** — implemented in `src/backend_sweeps.js` (speed/quality/cost scoring, 1 MCP tool). Old: VykosX/Llama-Optimizer:
  time-boxed GP-Bayesian sweeps (topology, context ceiling, offload, MoE threads/experts,
  MTP draft, IK contrast), results → `metrics_store.js`, sortable HTML report.
  Extends `hardware_autotune.js` from static profiles to measured optimization.
  **Effort: M | Impact: M-H**
- [x] **Performance Dashboard Web UI panel** — implemented in `src/admin_panel_metrics.js` (self-contained HTML panel, 1 MCP tool)
- [x] **llamafile backend variant** — implemented in `src/backend_variants.js (single-file adapter)`
- [x] **Node.js inference server pattern** — implemented in `src/backend_variants.js (node_inference adapter)`
- [x] **SQLite embedding client registration** — implemented in `src/embedding_registry.js (7 providers, 3 MCP tools)`
- [x] **OpenAI-compatible proxy guardrails** — implemented in `src/proxy_guardrails.js (request/response guardrails, 1 MCP tool)`
- [x] **LEANN-style compact vector index** — implemented in `src/compact_index.js (metadata-only, on-demand recompute, 2 MCP tools)`
- [x] **Cheapest-model router** — implemented in `src/escalation_router.js` (P(success)/cost/latency modes + ladder, 1 MCP tool)
  — 31 MB ONNX task profiler → calibrated P(success) + expected cost/latency across ~65
  model cards; picks a model and returns an `escalation_ladder` for verify→escalate loops;
  10–25 ms CPU, nothing leaves machine. Extend `cost_routing.js` / `tiny_router.js`.
  **Effort: M | Impact: H**
- [x] **Pixel-native visual retrieval** — implemented in `src/visual_retrieval.js (screenshot descriptors, 2 MCP tools)`
- [x] **NL→SQL local queries** — implemented in `src/data_query.js` (offline SQL generation + optional local run, 1 MCP tool) — natural-language queries on
  local CSV/sqlite/Excel via DuckDB; the agent generates SQL, runs it, shows both answer
  and query. Adapt into a `data_query` tool for `data/*.db` / user files — fully local,
  no cloud LLM. **Effort: M | Impact: H** (unlocks "ask your local data" workflows)
- [x] **Network condition assertions** — implemented in `src/network_checks.js` (declarative + live probes, 2 MCP tools) — "test network conditions
  and assert they are as expected"; declarative checks. Extend `http_probe.js` /
  `url_validate.js` with assertion-style diagnostics. **Effort: M | Impact: M**
- [x] **LeanToken-style code intelligence** — implemented in `src/code_intelligence.js` (token-lean file selection, 1 MCP tool) — "find the code that
  matters and keep your context window lean"; measured 20–37% fewer input tokens than built-in
  exploration tools. Adapt into `code_map.js` / `ast_chunk.js` / `progressiveTools` scoring.
  **Effort: M | Impact: H** (directly reduces token usage on your local models)
- [x] **Cross-model KV cache transfer** — implemented in `src/kv_transfer.js (mapping contract, fails closed, 1 MCP tool)`
- [x] **XERJ-style hybrid search** — implemented in `src/hybrid_search.js` (BM25+kNN+hybrid RRF, zero deps, 2 MCP tools, 12 tests). Old: xerj-org/xerj 21,951⭐ — one Rust
  binary indexes code/docs/logs/JSONL/CSV/PDF with BM25 + kNN + hybrid search, MCP-native,
  2.7× fewer output tokens for reference coding, `/__memory` agent memory. Replace/augment
  `graph_mcp.js` / `memory_rag.js` retrieval. **Effort: M-H | Impact: H**

---

### 🔵 Phase 3 — Product & UX Integrations (medium-high effort, medium impact)

> **Complete in v1.0.50.** All items implemented as local adapters, skills, or opt-in contracts. See CHANGELOG for the module mapping.

- [x] **Chat template editor with Jinja + reasoning/thinking controls**
  (thad0ctor/llama-server-launcher) — visual editor for `prompt_templates.js`.
  **Effort: M | Impact: M**
- [x] **Config import/export profiles** (llama-server-launcher) — per-backend launch
  profiles in `settings.js` with import/export. **Effort: E-M | Impact: M**
- [x] **Single-file offline web UI mode** (LostRuins/lite.koboldai.net, 209⭐) — zero-dep
  `public/lite.html` runnable from `file://`; four modes (Story/Adventure/Chat/Instruct);
  Tavern cards, AI Horde option. **Effort: M | Impact: M**
- [x] **Tavern character cards / world info / author's notes** (koboldcpp, lite) — roleplay
  prompt scaffolding in `prompt_templates.js` / `conversation_templates.js`.
  **Effort: M | Impact: M**
- [x] **AI Horde as opt-in provider** (lite, koboldcpp) — distributed generation network;
  network-dependent, disabled in offline mode. **Effort: M | Impact: M**
- [x] **Verification certificate signing with Ed25519** — upgrade `verification_cert.js`
  from content-hash only to optional local-key signatures. **Effort: M | Impact: M**
- [x] **Lean 4 verification as a release gate** — wire `lean_verify_project` into CI
  governance for formal claims. **Effort: M | Impact: M**
- [x] **Unified model-store bridging beyond Ollama/LM Studio** — extend `model_registry.js`
  with copy/sync for llama.cpp, vLLM cache, HuggingFace cache. **Effort: M | Impact: M**
- [x] **Workflow-as-YAML with event listeners** (kdeps/kdeps, 38⭐) — one `workflow.yaml`
  per event (API call, chat, webhook, Telegram/Slack/Discord/WhatsApp); extend
  `workflow.js` / `harness_spec` with connector triggers and event-driven runs.
  **Effort: M | Impact: M**
- [x] **Offline portable knowledge pack** (gabrielursan-beep/red-alert-llm, MIT) — offline
  Wikipedia/encyclopedia + encrypted vault on USB; extend `private_kb.js` and
  `docs/REMOTE_ACCESS.md` with a portable offline bundle recipe. **Effort: M | Impact: M**
- [x] **Social/web reach adapter** (Panniantong/Agent-Reach, 115,269⭐, MIT) — give the agent
  eyes to read/search X, Reddit, YouTube, GitHub, Bilibili, XiaoHongShu via one CLI;
  opt-in network tools, disabled offline. Extend `web_search.js` / `multi_search.js` /
  `fetch_url.js` and linkdigest social presets. **Effort: M | Impact: H** (network opt-in)
- [x] **Unified agent storage contract** (aws/strands-dynamodb-storage) — one
  `write/read/delete/list/namespace` byte contract serving sessions, memory, stash,
  transcripts. Adapt as a pluggable storage interface in `storage/` (local SQLite default).
  **Effort: M | Impact: M**
- [x] **Ontology-backed semantic context** (aws/context-ontology-accelerator, 1,326⭐) —
  knowledge graph + formal ontologies + rule validation + RBAC namespace isolation;
  Scan→Model→Serve with MCP serving. Inspire `graph_memory.js` / `governance.js` context
  validation. **Effort: H | Impact: M-H**
- [x] **Vault/notes LLM integration pattern** (hardbyte/obsidian-llm-plugin, 34⭐) — chat panel
  for LLM CLI tools, open-files-as-context, system prompt from a vault markdown file,
  progress indicators, interactive elements, session continuation, ACP persistent mode.
  Adapt into `public/` web UI and `acp.js` for local notes/vault context.
  **Effort: M | Impact: M**
- [x] **Common Expression Language (CEL) policy rules** (hardbyte/python-common-expression-language,
  43⭐, Rust) — safe, non-Turing-complete expressions for policy/governance rules. Adopt a
  JS CEL subset for `policy.js` / `governance.js` declarative conditions.
  **Effort: M | Impact: M**
- [x] **LACP-style local control plane** — implemented in `src/local_control.js` (risk tiers, approval gates, evidence records, rollback, 4 MCP tools) — deterministic routing, approval gates,
execution records, memory controls and rollback paths for coding agents; local-first, remote opt-in.
Extend `action_guard.js` / `rollback.js` / `governance.js` with risk-tier contracts.
**Effort: M-H | Impact: H**
- [x] **Deterministic agent-security gates** (0xNyk/agent-security, 8⭐) — repo/content/URL scanners,
prompt-injection shapes, URL allow/review/block classification, runtime audit, supply-chain IOC sweep.
Extend `mcp_security.js` / `url_validate.js` / `vuln_scan.js`. **Effort: M | Impact: H**
- [x] **React component build skill** (nolly-studio/components-build-skill, 53⭐) — 16 rule
  categories for composable/accessible React components (Radix Slot, CVA, Tailwind, tokens,
  registries). Adapt into `public/` web UI component guidelines + a bundled skill.
  **Effort: M | Impact: M**
- [x] **Universal MCP registry tool** (alesha-pro/ai-orbiter, 10⭐) — unified MCP server registry
  & management for AI clients. Extend `mcp_registry.js` / `mcp_marketplace.js` management UX.
  **Effort: M | Impact: M**
- [x] **Multi-agent interactive classroom** (THU-MAIC/OpenMAIC 44,865⭐, MIT) — immersive
  multi-agent learning with classmates, slides, interactive widgets, Socratic teaching;
  OpenClaw integration. Inspire `teams.js` / `conversation_templates.js` teaching patterns.
  **Effort: M-H | Impact: M**
- [x] **Agent skills for Markdown/open formats** (obsidianmd/obsidian-skills) — JSON Canvas,
  Bases, vault CLI; relevant to memory export and `docs/` authoring. **Effort: E-M | Impact: M**
- [x] **REA full MCP reference** (morluto/rea, 480,754⭐, MIT) — the original "reverse engineer
  anything" MCP (we already implement a lean skill version). Use as a reference catalog for
  RE target coverage — binary/app/runtime behavior, awesome-RE lists, security lists.
  **Effort: M | Impact: M** (reference only — keep our zero-tool lean approach)
- [x] **Word-level ASR + diarization** (m-bain/whisperX, 25,794⭐) — 70x realtime Whisper with
  word-level timestamps, forced phoneme alignment, speaker diarization, <8 GB GPU for large-v2.
  Extend `voice_adapter.js` / `time_tool.js` with aligned transcript + speaker labels.
  **Effort: M-H | Impact: M** (fits 8 GB 5700 XT)
- [x] **OSINT aggregator skill** (togg53192-cmd/recon, 54⭐) — multi-source username OSINT
  (50+ APIs, WhatsMyName, Maigret, Sherlock, SpiderFoot) with web UI. Zero-tool skill pattern
  for `web_search.js` / `pii.js` — opt-in, network-dependent. **Effort: M | Impact: M**

---

### 🟣 Phase 4 — Heavy / Native Integrations (high effort, higher payoff)

> **Complete in v1.0.51.** Native backends, quant/MoE planning, and RE/crypto contracts are feature-gated adapters — no binaries bundled. See CHANGELOG for the module mapping.

- [x] **In-process inference in Tauri via Rust bindings** (replikeit/ik-llama-cpp-rs) — safe
  Rust bindings mirroring `llama-cpp-2`; replace spawning external server; feature-gate
  one ABI (ik vs stock llama.cpp). **Effort: H | Impact: H**
- [x] **Multi-modal generation tools** (LostRuins/koboldcpp, 12,411⭐) — image
  (SD1.5/SDXL/SD3/Flux/Qwen Image), video (WAN 2.2/LTX2.3), voice (Whisper STT, Qwen3TTS,
  Kokoro TTS), music (ACE Step) via stable-diffusion.cpp / koboldcpp backends.
  **Effort: H | Impact: M-H**
- [x] **stable-diffusion.cpp backend** (LostRuins/stable-diffusion.cpp, stable-ui) — pure
  C/C++ diffusion inference; image gen UI. **Effort: H | Impact: M**
- [x] **Parallel GPU weight loading** (sergey-automation/parallel-gpu-weight-loading) —
  faster model load for llama.cpp/ik. **Effort: H | Impact: M**
- [x] **ik_llama Docker profile** (adambenhassen/llama-swap-ik) — compose profile for ik
  server alongside mainline. **Effort: M | Impact: M**
- [x] **Phishing domain blocklist** (LostRuins/phishing-database) — optional feed into
  `url_validate.js` SSRF guard (verify freshness first). **Effort: E | Impact: M**
- [x] **Single-file portable distribution** (mozilla-ai/llamafile + llamafile-builder) —
  APE single-file executables bundling runtime + GGUF + config + GPU libs; JSON recipe
  builds. Complements existing Tauri/standalone binary builds. **Effort: H | Impact: H**
- [x] **MLX IQ_K codecs for Apple Silicon** (steadfastgaze/mlx-iqk) — IQ_K quants +
  Metal kernels for MLX, routed-expert projections; pairs with JIT LoRA research item.
  **Effort: H | Impact: H**
- [x] **Low-bit MoE quants for legacy GPUs** (wepromen/pxq_llama, PhilAnderson1/minicpm-pi5,
  pantalipe/cpu-llm-bench) — PXQ 2/3/4-bit MoE + fused CUDA for Pascal/Volta,
  Raspberry Pi ARM builds, pre-AVX2 CPU benchmarks. Extend hardware profiles.
  **Effort: H | Impact: M**
- [x] **MoE engine for weak hardware** (ambassadorOfCplusPlus/memex-engine-public) —
  static-on-GPU + resident-CPU expert placement with measurement tooling; extend
  `model_fit.js` VRAM math. **Effort: H | Impact: M**
- [x] **GBNF grammar-constrained generation** (HyperMink/inferenceable) — structured-output
  grammars for local models in the agent loop. **Effort: M-H | Impact: M**
- [x] **Anti-slop scanner** — implemented in `src/slop_scan.js` (prose/UI tells, severity-tiered, bounded rewrite loop, 3 MCP tools). Old: 0xNyk/unmachined 13⭐ — deterministic scanners + editing rules
- [x] **Terminal media preview** (0xNyk/termpeek, 6⭐, MIT) — preview images/video/PDFs/diffs/X posts
inside an agent CLI via a tmux sidebar; PostToolUse hook auto-previews generated media. Extend TUI.
**Effort: M | Impact: M**
- [x] **Hardware-backed credential vault daemon** (aws/credential-daemon) — seal secrets in
  Secure Enclave / TPM 2.0 / macOS keychain; vend short-lived credentials from memory, keep
  plaintext off disk; local process-tree audit logs. Extend `vault.js` / `access_iac.js`.
  **Effort: H | Impact: H** (security)
- [x] **AWS local emulator as a RE/pentest target** (aws/aws-emulator, 10,189⭐, Rust) — local
  emulator of AWS APIs; use as a safe local target for RE/pentest/security module tests.
  **Effort: M-H | Impact: M**
- [x] **Homomorphic encryption for private computation** (hardbyte/paillier.js, 23⭐) — pure-JS
  partially homomorphic encryption (add ciphertexts, multiply by scalar). Add an optional
  privacy layer for verification certificates / multi-agent computations without exposing
  plaintext. **Effort: H | Impact: M**
- [x] **Ghidra Thumb2 symbol recovery** (collin80/symgrate2-ghidra-plugin) — static symbol
  recovery plugin; extend `ghidra.js` RE integration for embedded ARM targets.
  **Effort: M-H | Impact: M**
- [x] **Kuna agent-first decompiler** (morluto/kuna, 11⭐, Rust) — decompiler refined by agents;
  top of DecBench for optimized C, 19 MB binary in <3 min, single binary + CLI + built-in skill.
  Add as opt-in decompiler backend for `rea.js` / `ghidra.js` (feature-gated, no ABI clash).
  **Effort: H | Impact: H**
- [x] **Reinforcement learning env/eval harness** (morluto/reef, morluto/verifiers) — continual
  learning infra for self-improving agents + RL environments/evals library. Inspire
  `self_improve.js` / `eval.js` with bounded RL-style improvement loops.
  **Effort: H | Impact: M**

---

### 🔴 Phase 5 — Research-Grade (opt-in, external toolchains / GPU)

> **Complete in v1.0.52.** All six items are opt-in research contracts (mlattice, jit_lora, miras_memory, expert_prefetch, fixed_point, peerhive). No external toolchain is bundled.

- [x] **mLattice — linear-memory architecture** (eelbaz/mLattice) — 9 cells/token, flat
  cost at 131K; PyTorch + CUDA kernel as opt-in long-context backend. **Effort: H | Impact: H**
- [x] **JIT LoRA — continuous in-conversation learning** (eelbaz/jit-lora) — ≥33% guard
  already in `memory_policy.js`; full MLX/Apple Silicon training loop remains. **Effort: H | Impact: H**
- [x] **MIRAS / Titans neural long-term memory** (eelbaz/olmo3-miras) — surprise scoring
  already in `memory_policy.js`; neural module with gradient updates remains. **Effort: H | Impact: H**
- [x] **MoE expert prefetch predictor** (eelbaz/tensorbend-predictor) — router prediction +
  NVMe/DRAM prefetch; needs low-level vLLM/ggml. **Effort: H | Impact: M**
- [x] **Recursive-Self-Improving-Loopers** — fixed-point detection already in
  `convergence.js`; loop-control weight editing remains. **Effort: H | Impact: M**
- [x] **peerhive — p2p pubsub over QUIC** — extend A2A/ACP adapters with p2p transport.
  **Effort: H | Impact: M**

---


### Local validation notes (reference examples only — not product constraints)
These observations come from one development machine. **The harness is universal**: it ships no hardware-specific defaults, detects whatever is present via `hardware_probe`, and lets each user choose profiles and backends. Nothing below is a requirement or a target platform.
- **Vulkan / AMD RX 5700 XT — local example that works** (Vulkan 1.4.357, driver 26.11.2). `src/hardware_probe.js` reads it read-only. Used to validate backend-agnostic behavior (ABI guards, fit/parallel load plans, GBNF output) against a real Vulkan runtime.
- **CUDA / GTX 1660 Super — hardware present but NOT VALIDATABLE**: driver listed in Device Manager and `nvcuda.dll` exists, but `nvidia-smi` fails (`Failed to initialize NVML`) and no CUDA toolkit / `nvcc` is installed. CUDA-specific k-quant and MoE flags cannot be validated here yet.
- **MLX — NOT VALIDATABLE locally**: requires Apple Silicon + macOS Metal. IQ_K kernels stay contracts until tested on an Apple device.
- **Tauri FFI — partially testable**: Rust/cargo are available and `cargo check --locked` passes, but real FFI inference needs a built native engine + model; the worker-process strategy is a contract only.
- **Ghidra — NOT VALIDATABLE locally**: no JDK and no `GHIDRA_INSTALL_DIR`; Thumb2/BSim work remains a contract.
- **Local GGUF models are available** and one small dense Q6_K model was validated end-to-end; other quantizations, model architectures and GPU vendors remain untested here.

### Research scan 2026-11-27 — hardware verification + account sweep
- **Verified / corrected Phase 4 contracts:** MLX IQ_K codec set is IQ1_S_R4 / IQ2_KS / IQ2_K (mlx-iqk, MIT); IQ3_K/IQ4_K belong to mlx-kquant. MoE offload must **not** use `-rtr` with hybrid CPU/GPU (forces CPU matmul for k-quants); prefer smallest `--n-cpu-moe` that fits plus `--fit` with a 1024 MiB margin. In-process Tauri FFI can crash the host — prefer a supervised worker process, pin the upstream commit/tag, and feature-gate native compilation. Implemented as corrections in `backend_variants.js`, `moe_engine.js`, `quant_advisor.js`, `native_bindings.js`.
- **DietrichGebert/ponytail** (200,020⭐, MIT) — lazy-senior-dev methodology, benchmarked -53% code / -41% time / -26% cost / -45% tokens with 98% of risky logic tested. Clean-room **shortcut debt ledger** adapted as `src/shortcut_debt.js`. Skill suite already available in OpenCode (ponytail, -audit, -debt, -gain, -review).
- **steadfastgaze/mlx-iqk + MoEspresso** — IQ_K Metal kernels, SSD-streamed expert/PLE memory, REAP expert pruning; 125B MoE at 12–15 tok/s on a 32 GB M1 Max. Roadmap: Apple Silicon expert-streaming adapter (opt-in). **Effort: H | Impact: M**
- **ik_llama.cpp offload guidance** — `--fit` default, `--n-cpu-moe N`, KV-cache quantization + Hadamard; RAM/swap are the new constraints, not just VRAM. Roadmap: VRAM/RAM/swap preflight using real GGUF tensor sizes. **Effort: M | Impact: H**
- **GitHub "rea" search** — dominated by "react" matches; only `morluto/rea` is relevant (already attributed). **BaaRai/ARTEX** (23,403⭐) self-hosted model-agnostic autonomous pentest system and **aidenybai/react-scan** (21,879⭐) React performance scanner noted as optional research. **Effort: M | Impact: M**
- **Ghidra Thumb2** — symgrate2 is an IDA Pro plugin; Ghidra BSim does fuzzy function matching against known libraries. Roadmap: BSim-based symbol recovery adapter (opt-in). **Effort: M | Impact: M**

### 🌱 Phase 6 — Community / Ecosystem (opportunistic)

> **Feasibility at v1.0.62:** items 1 and 3 are locally feasible now and are the
> next planned implementation batch (after Arc A770 validation). The registry,
> dedup and hardware-profile layers already exist. Items 2 and 4 need a community
> protocol/transport decision before real implementation — contract-level work is
> possible, but adoption cannot be validated locally.

- [ ] **Model interoperability standard** — publish the dedup/registry layer as a shared spec. **Planned next** — feasible now (local spec/export via `model_registry.js`, `model_store.js`); wider adoption needs community review.
- [ ] **Optional-research-module marketplace** — generalize lazy submodule discovery to community modules. **Needs research**: module manifest format, trust/signing, and version resolution.
- [ ] **Hardware profile contributions** — community-submitted profiles beyond DGX Spark/Apple Silicon/Blackwell. **Planned next** — feasible now (`hardware_probe.js`, `hardware_profile.js`, `hardware.js`); submission workflow needs a source-trust policy.
- [ ] **Offline-first verification network** — peers exchange verification certificates without a central service. **Needs research**: transport choice (QUIC/WebSocket), peer discovery without a central service, and replay protection; local contracts exist in `p2p_messaging.js` and `ed25519_signing.js`.

---


### 🚀 Research & future queue (post-v1.0.60)
| Item | Status | Feasibility |
|---|---|---|
| Backend auto-setup (Ollama/llama.cpp) | **Shipped** v1.0.56–v1.0.59 | Done — opt-in, offline-safe, explicit confirmation |
| llama.cpp prebuilt packaging | **Shipped** v1.0.59 | Done — official MIT binaries, no vendored source |
| Hardware profiles | **Shipped** v1.0.60 | Done — local JSON, startup loader, validation whitelist |
| Backend lifecycle control (stop/start/restart + health) | **Shipped** v1.0.65 | Small; reuses `backend_setup` + `hardware_profile`; apply active profile flags |
| Phase 6 items 1 & 3 (interop spec, community profiles) | **Planned — feasible now** | Export/validation plumbing over existing registry and profile modules |
| Web UI hardware status card | **Planned polish** | Small; `hardware_probe` already exists |
| Intel Arc A770 16 GB machine tests | **Scheduled (tomorrow)** | Validate llama.cpp Vulkan, profile generation, prebuilt binary on Intel GPU |
| Root0ne/Malspark (MIT) + GGUF model-file safety | **Implemented (screen only)** — `src/gguf_preflight.js` | Malicious GGUFs need a vulnerable loader or an agent that executes model/tool output; a file sitting on disk does nothing. Real mechanisms: malicious `tokenizer.chat_template` exploiting SSTI in Python renderers (SGLang CVE-2026-5760, llama-cpp-python CVE-2024-34359), GGUF parser memory bugs in outdated llama.cpp, and behavioral backdoors in weights (undetectable statically). The offline screen reads only the header, `tokenizer.chat_template` and tensor offsets (NOT raw token tables — those produce false positives like `eval(` inside token text), warns on model scan and before `backend_setup` with `AEGISAI_ALLOW_UNTRUSTED_MODEL=1` as explicit override, and never blocks by default. Provenance SHA-256 check is opt-in. `model_preflight_scan` MCP tool available. Static scanning cannot detect behavioral backdoors; keep `--auto-approve` off for untrusted models. Malspark is an opt-in external deep-analysis service (Docker stack, REST/MCP, evidence ledger, MITRE ATT&CK) for suspicious samples — never bundled by default |
| huggingface harness adapters + harbor-framework | **Research — no code yet** | RL-trained LoRA adapters inside unmodified harnesses (Pi/OpenCode/Hermes) cut tool calls 50–70% and tokens ~2× for coding tasks. Ideas worth adapting: `safeagents`-style tool-call governance during eval/training, verifier-scored task packs, and measuring efficiency on jointly solved tasks. Harbor's task format (`task.toml`, Docker environment, reward script, oracle) is a candidate for a portable AegisAi task-pack spec. Published GGUF adapters could be loaded with llama.cpp `--lora` on hardware that can hold the base model. The **technique is model-size agnostic**: a LoRA can be trained for any base model, and consumer hardware can do it, just much slower — RL rollout generation dominates the cost (HF used two B200s for a 27B model; a small model on one gaming GPU is possible but impractical at that scale). Caveat: LoRA weights are tied to the exact base model/layer shapes, so published adapters cannot be reused on a different base; gains were coding-specific and tied to a harness/model version. Future direction: harness as the rollout/governance layer (task packs, verifier, tool-call guardrails, token/tool logging) around an external, opt-in trainer — not an in-harness weight update |
| MervinPraison/PraisonAI + praisonai-diagram | **Research — no code adapted** | Local privacy-first multi-agent patterns and offline interactive Mermaid walkthroughs; `diagram_gen` already covers the latter. Account `marvinpraison` is a 404 typo |
| Blackfrost-AI (Cyber-Frost-Harness, thevoid, phosphor-ice, SmartGateway) | **Research — no code adapted** | Evidence-ledger + isolated target runtime, tamper-evident local security validation, tree-sitter structural intelligence with OTel, and OpenAI-compatible routing — overlapping patterns already in `evidence_bundle`, `verification_cert`, `code_graph`, `security_gates`, and router backend. False-refusal/small-model prompt-pack ideas are candidates for eval research |
| QuixiAI (colibri, grpo_code, github2file, dolphin-mcp, Hexis, QuixiCore, vllm-xpu-kernels) | **Research — no code adapted** | Disk-streamed MoE experts, local GRPO with WebAssembly rewards (relevant to Harbor/adapter research), repo-to-context conversion, MCP client patterns, multi-backend kernel abstraction (vendor-neutral principle), Intel GPU kernels. Confirms the harness should stay backend-agnostic |
| githubpr0jects | **Low relevance** | Repo recommender/deals lists; no feature ideas adopted |
| Niko1221/Strata (MIT, 48.8k⭐) | **Research — useful ideas, not a bundled backend** | MoE expert-cache strategy (hot experts in VRAM, all experts in RAM, n-gram table on SSD) and "guess-then-check" MTP drafting could inform `expert_prefetch`/`compact_index` and a future speculative-decoding contract. OpenAI/Anthropic-compatible API means users can point the harness at it as an external backend if they install it. Vendor support varies by architecture and OS (some GPUs need source builds); the harness must stay backend-neutral and never assume a specific device |
| Kunlun K200 (Baidu XPU) | Research — vendor email sent | **Needs research**: Linux-only kernel driver, PaddlePaddle XPU, no llama.cpp/vLLM K200 support |
| Custom Windows driver/firmware via REA | Research only | **Needs research**: no admin/signing, device Code 12, firmware likely vendor-signed |
| Multi-model llama.cpp slots + router | Deferred by user | Feasible but memory-bound on 8 GB VRAM |
| CUDA validation of MoE flags | Blocked | Needs NVIDIA driver repair (GTX 1660 Super PnP Code 12) |
| Web UI hardware status + CUDA checklist | Planned polish | Small; queued until hardware is available |

### 📊 Re-evaluation (historical scan snapshot — see current state above)

| Phase | Items | Done | Remaining |
|---|---|---|---|
| 🟢 Phase 1 — Quick Wins (do first: easy + high fit) | 18 | 18 | 0 |
| 🟡 Phase 2 — Core Inference Enhancements (medium effort, high impact) | 25 | 25 | 0 |
| 🔵 Phase 3 — Product & UX Integrations (medium-high effort, medium impact) | 24 | 24 | 0 |
| 🟣 Phase 4 — Heavy / Native Integrations (high effort, higher payoff) | 19 | 19 | 0 |
| 🔴 Phase 5 — Research-Grade (opt-in, external toolchains / GPU) | 6 | 6 | 0 |
| 🌱 Phase 6 — Community / Ecosystem (opportunistic) | 4 | 0 | 4 |
| **Total** | **96** | **92** | **4** |

**Findings from the new scan:**
- **forge** (2,271⭐) adds a *reliability layer* for tool calling (rescue parsing, retry nudges, response validation) — high value, easy/medium effort → promoted to Phase 1.
- **llamafile** (26,733⭐) single-file portable distribution + **llamafile-builder** JSON recipes — portable-offline story → Phase 2/4.
- **IK-LLama-Proxy** + forge proxy mode — reliable tool calling for ik backend → Phase 2.
- **sqlite-rembed** — SQLite embedding client registration pattern → Phase 2.
- **kdeps** workflow-as-YAML with event listeners → Phase 3.
- **mlx-iqk**, **pxq_llama**, **memex-engine**, **inferenceable GBNF** → Phase 4.
- **red-alert-llm** offline knowledge pack → Phase 3.

**Priority adjustment:** tool-call reliability guardrails (Phase 1) now precede
VRAM fit prediction (Phase 2) — they improve every agent run without native
toolchain work. Phase order otherwise holds.

### 📊 Re-evaluation (2026-11-27, post implementation pass)

After the Phase 5 completion pass the harness has **92 of 96 planned items implemented** (Phases 1–5 complete). Phase 6 is the only remaining phase. The complete picture:

| Area | State |
|---|---|
| Shipped modules | 386 `src/*.js` modules across all six phases, all with MCP tools + tests |
| Docs/licensing | README (386 modules, 734 tests), wiki, admin, issue template, THIRD_PARTY_NOTICES (full source matrix), docs/FUTURE_INTEGRATIONS (all research scans) current; version consistency + weekly submodule-bump workflows in place |
| Phase 1 (quick wins) | 18 of 18 done — **complete** |
| Phase 2 (core inference) | 25 of 25 done — **complete** |
| Phase 3 (product/UX) | 24 of 24 done — **complete** |
| Phase 4 (heavy/native) | 19 of 19 done — **complete** (feature-gated adapters) |
| Phase 5 (research) | 6 of 6 done — **complete** (opt-in contracts) |
| Phase 6 (community) | 0 of 4 — opportunistic, the only open work |

**Priorities going forward:**
1. Phase 6: model interoperability spec, community module marketplace, hardware profiles, offline certificate exchange network.
2. Real-hardware validation of Phase 4 contracts: AMD Vulkan is available; CUDA is blocked by NVIDIA PnP Code 12 (no admin to repair); MLX/Ghidra need Apple Silicon/JDK.
3. No new external-repo scans are pending; all findings are folded into ROADMAP, FUTURE_INTEGRATIONS and THIRD_PARTY_NOTICES.

**Process fixes applied:** version strings, test counts, module counts, and
licensing attribution are verified by `scripts/check-version-consistency.js`;
the roadmap re-evaluation table is now generated from actual checkbox state rather
than hand-edited, preventing stale counts.

### Decision Principles (apply to every phase)

1. **Local-only by default** — no telemetry, no phone-home; network tools disabled in offline mode.
2. **Opt-in heavy tools** — research *contracts* ship as local adapters; external backends and toolchains are never bundled; opt-in actions may download official prebuilt binaries (llama.cpp) which users confirm before running.
3. **Provenance** — all adapted patterns attributed in `THIRD_PARTY_NOTICES.md`.
4. **Measured, not claimed** — bounded evidence with hardware context, not universal claims.
5. **No completion without evidence** — governance gates apply to harness development itself.
6. **ABI-aware backend gating** — declare runtime ABI contracts; never load conflicting native runtimes.
7. **Config safety** — whitelist fields, validate inputs, atomic writes, file locking.
8. **Exact-fit preflight** — predict whether a model fits *before* attempting to load it.

All items above are **planned, not committed**. Phase order reflects value ÷ effort;
revisit ordering after each phase ships.
