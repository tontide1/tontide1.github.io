/**
 * PROFILE_DATA — Single-file configuration for tontide1.github.io
 *
 * Edit this file to update your personal CV details, links, and projects.
 * Fields marked [EDIT IN src/profile-data.js] are realistic placeholders
 * ready for your exact CV text.
 */

export const PROFILE_DATA = {
  // === IDENTITY & HERO ===
  handle: 'tontide1',
  fullName: 'tontide1', // [EDIT IN src/profile-data.js] Replace with your full name
  location: 'Ho Chi Minh City, Vietnam',
  statusBadge: 'ONLINE // HO CHI MINH CITY, VN',
  typedRoles: [
    'AI & Backend Engineer',
    'Agentic Systems Builder',
    'Hybrid RAG & LLM Engineer',
    'TUI & Developer Tooling Author',
  ],
  heroSummary:
    'Building deterministic AI agent tooling, structure-aware Hybrid RAG pipelines, and terminal-native developer experiences.',

  // === CONTACT & SOCIALS ===
  email: 'contact@tontide1.dev', // [EDIT IN src/profile-data.js]
  phone: '+84 000 000 000', // [EDIT IN src/profile-data.js]
  github: 'https://github.com/tontide1',
  linkedin: 'https://linkedin.com', // [EDIT IN src/profile-data.js]
  cvUrl: '', // [EDIT IN src/profile-data.js] e.g. './assets/cv.pdf'
  avatarUrl: '', // [EDIT IN src/profile-data.js] e.g. './assets/avatar.jpg' to auto-render ASCII portrait
  formspreeEndpoint: '', // [EDIT IN src/profile-data.js] Optional Formspree URL; falls back to mailto:

  // === 01 // ABOUT ===
  about: {
    bio: [
      'Pragmatic Backend & AI Engineer focused on reliable agentic workflows, context engineering, and production retrieval systems. I enjoy bridging low-level terminal ergonomics with modern LLM orchestration.',
      'My open-source work spans OpenCode & Pi coding-agent extensions (better-prompt, pi-blackhole, pi-open-tui), multi-agent pane orchestration (herdr-orch), and structure-aware Vietnamese legal RAG systems.',
    ],
  },

  // === 02 // EDUCATION === [EDIT IN src/profile-data.js]
  education: [
    {
      school: 'Industrial University of Ho Chi Minh City (IUH)',
      period: '2022 - 2026',
      degree: 'B.Eng. / B.Sc. in Computer Science & Data Engineering [EDIT]',
      gpa: 'GPA: 3.x / 4.0 [EDIT]',
      highlights: [
        'Graduation thesis: Vietnam Traffic Law Assistant — structure-aware hybrid RAG with verified legal citations.',
        'Focused on Information Retrieval, Natural Language Processing, and Distributed Backend Systems.',
      ],
    },
  ],

  // === 03 // EXPERIENCE === [EDIT IN src/profile-data.js]
  experience: [
    {
      role: 'AI & Backend Engineer [EDIT]',
      company: 'Independent / Open Source',
      period: '2025 - Present',
      location: 'Ho Chi Minh City, Vietnam',
      bullets: [
        'Designed and shipped developer-facing AI plugins and TUI tooling (better-prompt, pi-blackhole, pi-open-tui) used across terminal coding agents.',
        'Built end-to-end Hybrid RAG architectures combining BM25, dense vector search (Qdrant), and cross-encoder reranking with strict citation grounding.',
      ],
    },
    {
      role: 'Software / ML Engineering Intern [EDIT]',
      company: 'Tech / Research Lab [EDIT]',
      period: '2024 - 2025',
      location: 'Ho Chi Minh City, Vietnam',
      bullets: [
        'Developed FastAPI backend services, automated evaluation pipelines, and observability dashboards for LLM applications.',
      ],
    },
  ],

  // === 04 // PUBLICATIONS === [EDIT IN src/profile-data.js]
  publications: [
    {
      title: 'Structure-Aware Hybrid Retrieval for Vietnamese Road-Traffic Legal QA [EDIT / SAMPLE]',
      authors: 'tontide1 et al.',
      venue: 'Undergraduate Thesis / Technical Report · 2026',
      note: 'Evaluates Article/Clause/Point hierarchical chunking with BM25 + dense embeddings + Jev reranking.',
      url: 'https://github.com/tontide1/vn-traffic-law-bot',
    },
  ],

  // === 05 // FEATURED PROJECTS (Real tontide1 GitHub Repos) ===
  projects: [
    {
      id: 'better-prompt',
      title: 'better-prompt',
      meta: '27★ · TypeScript · OpenCode Plugin',
      year: '2026',
      description:
        'OpenCode plugin that deepens user prompts with real facts from the active repository (code, files, docs, logs), then sends the rewrite only after explicit user review.',
      repoUrl: 'https://github.com/tontide1/better-prompt',
      tags: ['TypeScript', 'OpenCode', 'Context Grounding', 'CLI'],
      asciiFrames: [
        [
          '┌─ /better-prompt ─────────────────────────┐',
          '│ prompt ─▶ [scan repo: git, docs, logs]   │',
          '│              │                           │',
          '│              ▼                           │',
          '│        [review diff] ──(y)──▶ dispatch   │',
          '└──────────────────────────────────────────┘',
        ],
        [
          '┌─ /better-prompt ─────────────────────────┐',
          '│ prompt ──▶ [scan repo: git, docs, logs]  │',
          '│              │  +14 grounded facts       │',
          '│              ▼                           │',
          '│        [review diff] ══(y)══▶ dispatch ▸ │',
          '└──────────────────────────────────────────┘',
        ],
      ],
    },
    {
      id: 'herdr-orch',
      title: 'herdr-orch',
      meta: '1★ · Agent Skills · Herdr TUI & herdr-core',
      year: '2026',
      description:
        'Minimal, zero-dependency agent skills to coordinate coding agents across Herdr terminal panes — inspect peers, delegate tasks, spawn helpers, and collect reports.',
      repoUrl: 'https://github.com/tontide1/herdr-orch',
      tags: ['Multi-Agent', 'Herdr', 'Orchestration', 'SKILL.md'],
      asciiFrames: [
        [
          '┌─ herdr-orch ─────────────────────────────┐',
          '│  [pane:0 main] ──delegate──▶ [pane:1 pi] │',
          '│        │                                 │',
          '│        └──────────spawn────▶ [pane:2 oc] │',
          '│  status: polling peer reports...         │',
          '└──────────────────────────────────────────┘',
        ],
        [
          '┌─ herdr-orch ─────────────────────────────┐',
          '│  [pane:0 main] ◀──report──── [pane:1 pi] │',
          '│        ▲                                 │',
          '│        └──────────report──── [pane:2 oc] │',
          '│  status: all 2 peer tasks merged [OK]    │',
          '└──────────────────────────────────────────┘',
        ],
      ],
    },
    {
      id: 'pi-open-tui',
      title: 'pi-open-tui',
      meta: 'Terminal UI · Pi Coding Agent',
      year: '2026',
      description:
        'Polished terminal interface for Pi featuring an animated logo header, Starship-style git/runtime footer, turn telemetry, and live thinking-peek preview.',
      repoUrl: 'https://github.com/tontide1/pi-open-tui',
      tags: ['TUI', 'Pi Agent', 'Telemetry', 'UX'],
      asciiFrames: [
        [
          '┌─ pi-open-tui ────────────────────────────┐',
          '│ ⠋ thinking: tracing shader uniforms...   │',
          '│ > edit src/field.js [42.1 tok/s · 1.2s]  │',
          '│ ──────────────────────────────────────── │',
          '│ main* │ node 26 │ ctx 18% │ $0.004       │',
          '└──────────────────────────────────────────┘',
        ],
        [
          '┌─ pi-open-tui ────────────────────────────┐',
          '│ ⠙ thinking: verifying WebGL2 fallback... │',
          '│ > edit src/field.js [44.8 tok/s · 1.4s]  │',
          '│ ──────────────────────────────────────── │',
          '│ main* │ node 26 │ ctx 19% │ $0.004       │',
          '└──────────────────────────────────────────┘',
        ],
      ],
    },
    {
      id: 'pi-blackhole',
      title: 'pi-blackhole',
      meta: 'Context Engineering · Compaction + Memory',
      year: '2026',
      description:
        'Unified deterministic structural compaction (/blackhole) and 3-worker observational memory (Observer, Reflector, Dropper) with per-worker fallback chains.',
      repoUrl: 'https://github.com/tontide1/pi-blackhole',
      tags: ['Compaction', 'Observational Memory', 'Pi', 'Agents'],
      asciiFrames: [
        [
          '┌─ pi-blackhole ───────────────────────────┐',
          '│ session log ──▶ [structural compact $0]  │',
          '│      │                                   │',
          '│      ├──▶ Observer ──▶ Reflector         │',
          '│      └──▶ Dropper  ──▶ [durable memory]  │',
          '└──────────────────────────────────────────┘',
        ],
        [
          '┌─ pi-blackhole ───────────────────────────┐',
          '│ session log ══▶ [structural compact $0]  │',
          '│      │          cooldown: ok             │',
          '│      ├──▶ Observer ══▶ Reflector         │',
          '│      └──▶ Dropper  ══▶ [memory synced]   │',
          '└──────────────────────────────────────────┘',
        ],
      ],
    },
    {
      id: 'vn-traffic-law-bot',
      title: 'vn-traffic-law-bot',
      meta: 'Python 3.11 · FastAPI · Qdrant · React 19',
      year: '2026',
      description:
        'Vietnamese road-traffic law QA assistant using legal-structure-aware hybrid RAG (BM25 + dense embeddings + Jev reranking) over Article/Clause/Point with verified citations.',
      repoUrl: 'https://github.com/tontide1/vn-traffic-law-bot',
      tags: ['FastAPI', 'Qdrant', 'PostgreSQL', 'Hybrid RAG'],
      asciiFrames: [
        [
          '┌─ vn-traffic-law-bot ─────────────────────┐',
          '│ query ─┬─▶ [BM25]  ─┐                    │',
          '│        └─▶ [Dense] ─┴─▶ [Jev Rerank]     │',
          '│                            │             │',
          '│  Article 5 · Clause 2 ◀────┘ [grounded]  │',
          '└──────────────────────────────────────────┘',
        ],
        [
          '┌─ vn-traffic-law-bot ─────────────────────┐',
          '│ query ─┬─▶ [BM25]  ─┐                    │',
          '│        └─▶ [Dense] ─┴─▶ [Jev Rerank] ▸   │',
          '│                            │             │',
          '│  Citation verified: 100% ◀─┘ [grounded]  │',
          '└──────────────────────────────────────────┘',
        ],
      ],
    },
    {
      id: 'villm-eval-fix',
      title: 'ViLLM-Eval-Fix & LLM Benchmarks',
      meta: 'Python 3.11 · PyTorch · VLSP 2023',
      year: '2025',
      description:
        'Modernized the VLSP-2023 ViLLM-Eval academic benchmark suite for Python 3.11 compatibility alongside multi-task LLM fine-tuning experiments.',
      repoUrl: 'https://github.com/tontide1/ViLLM-Eval-Fix',
      tags: ['Python 3.11', 'LLM Eval', 'VLSP', 'PyTorch'],
      asciiFrames: [
        [
          '┌─ ViLLM-Eval-Fix ─────────────────────────┐',
          '│ [VLSP-2023 Suite] ──▶ py3.11 runtime     │',
          '│   ├── MMLU-vi   [████████░░] 80%         │',
          '│   └── ARC-vi    [███████░░░] 72%         │',
          '│ status: reproducible benchmark pass      │',
          '└──────────────────────────────────────────┘',
        ],
        [
          '┌─ ViLLM-Eval-Fix ─────────────────────────┐',
          '│ [VLSP-2023 Suite] ──▶ py3.11 runtime     │',
          '│   ├── MMLU-vi   [█████████░] 88%         │',
          '│   └── ARC-vi    [████████░░] 79%         │',
          '│ status: reproducible benchmark pass [OK] │',
          '└──────────────────────────────────────────┘',
        ],
      ],
    },
  ],

  // === 06 // OPEN SOURCE HIGHLIGHTS ===
  openSource: [
    {
      name: 'nord-night-theme',
      stack: 'Zed Theme · JSON',
      stars: '0★',
      description: 'Nord Night theme for Zed — Tokyo Night Storm base with Nord Frost accents (used as this site palette).',
      url: 'https://github.com/tontide1/nord-night-theme',
    },
    {
      name: 'Traffic-law-chatbot',
      stack: 'Python · Graph RAG',
      stars: '1★',
      description: 'Vietnamese legal chatbot powered by Graph RAG knowledge modeling.',
      url: 'https://github.com/tontide1/Traffic-law-chatbot',
    },
    {
      name: 'Practice-Rag-Production',
      stack: 'Python',
      stars: '0★',
      description: 'Production-oriented RAG patterns, chunking strategies, and retrieval experiments.',
      url: 'https://github.com/tontide1/Practice-Rag-Production',
    },
    {
      name: 'TensorTonic-Solutions',
      stack: 'Python',
      stars: '0★',
      description: 'Solutions to TensorTonic machine learning and tensor computation problems.',
      url: 'https://github.com/tontide1/TensorTonic-Solutions',
    },
    {
      name: 'Rice-leaf-diseases-classification',
      stack: 'Jupyter · CV',
      stars: '1★',
      description: 'Deep learning image classification for rice leaf disease detection.',
      url: 'https://github.com/tontide1/Rice-leaf-diseases-classification',
    },
    {
      name: 'extensions',
      stack: 'Zed Editor',
      stars: '0★',
      description: 'Custom extensions and workflow tooling for the Zed editor.',
      url: 'https://github.com/tontide1/extensions',
    },
  ],

  // === 07 // AWARDS & ACTIVITIES === [EDIT IN src/profile-data.js]
  awards: [
    {
      title: 'Open Source Maintainer — better-prompt (27+ GitHub Stars) [EDIT]',
      meta: '2026 | Developer Tooling & AI Agents',
      description:
        'Built and maintained repo-grounded prompt enhancement tooling for terminal coding agents.',
    },
    {
      title: 'Academic & AI Club Activities [EDIT]',
      meta: '2023 - 2025 | Ho Chi Minh City',
      description:
        'Replace with your competition awards, scholarships, or community mentoring highlights.',
    },
  ],

  // === 08 // SKILLS ===
  skills: [
    {
      category: 'AI, LLM & Retrieval',
      items: ['Hybrid RAG', 'Graph RAG', 'BM25 + Dense', 'Qdrant', 'Reranking', 'Agentic Workflows', 'Prompt Engineering', 'PyTorch'],
    },
    {
      category: 'Backend & APIs',
      items: ['Python 3.11', 'FastAPI', 'TypeScript', 'Node.js', 'PostgreSQL', 'REST APIs'],
    },
    {
      category: 'TUI & Developer Tooling',
      items: ['Terminal UI', 'OpenCode Plugins', 'Pi Extensions', 'Herdr Orchestration', 'Zed Themes', 'WebGL2 / GLSL'],
    },
    {
      category: 'Infrastructure & Workflow',
      items: ['Docker Compose', 'GitHub Actions', 'Linux', 'Git', 'Cloudflare Tunnel'],
    },
  ],
};
