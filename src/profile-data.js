export const PROFILE_DATA = {

  handle: 'tontide1',
  fullName: 'tontide1',
  location: 'Ho Chi Minh City, Vietnam',
  statusBadge: 'Open to engineering roles and collaborations',
  typedRoles: [
    'AI Engineer',
    'Open Source Contributor',
    'Tech Tinkerer',
  ],
  heroSummary:
    'I build AI and backend systems, contribute to open source, and love optimizing AI-assisted workflows.',

  email: 'phantantaiforwork@gmail.com',
  phone: '+84 908 072 190',
  github: 'https://github.com/tontide1',
  linkedin: 'https://www.linkedin.com/in/tontide1/',
  cvUrl: '',
  avatarUrl: './assets/imgs/avatar.jpg',
  formspreeEndpoint: '',

  about: {
    bio: [
      'I am an AI Engineer with a background in Data Science and a passion for backend engineering, open source, and building useful software.',
      'I enjoy experimenting with AI agents, optimizing AI-assisted workflows, and tinkering with technology. I believe in simplicity, continuous learning, and building things that make everyday work better.',
    ],
  },

  education: [
    {
      school: 'Industrial University of Ho Chi Minh City (IUH)',
      period: '10/2022 - 03/2027',
      degree: 'Bachelor of Information Technology — Major in Data Science',
      highlights: [
        'Expected graduation with Very Good standing.',
        'Graduation thesis: Vietnam Traffic Law AI Platform — a structure-aware RAG system for Vietnamese road-traffic law using provision-tree chunking, where each chunk is a legal node with its subtree and inherited lead-ins under a token cap, exposed via a remote MCP server.',
        'Its admin AI copilot investigates user feedback and scheduled legal reviews, gathers verifiable evidence from the internal corpus and official sources, and drafts verdicts that require human approval before being recorded.',
      ],
    },
  ],

  experience: [
    {
      role: 'Data Automation Engineer (Part-time)',
      company: 'Byte Media',
      period: '03/2026 - Present',
      location: 'Ho Chi Minh City, Vietnam',
      bullets: [
        'Identified manual entry and rechecking of livestream orders as the bottleneck, proposed an AI extraction step, and shipped it into daily use.',
        'Built the pipeline (Facebook Graph API → Gemma 4 31B → regex checks → Google Sheets) so the ops team reviews extracted orders instead of typing them; 80% less processing time.',
      ],
    },
    {
      role: 'AI Engineer Intern',
      company: 'TMA Solutions',
      period: '08/2026 - 11/2026',
      location: 'Ho Chi Minh City, Vietnam',
      bullets: [
        'Built an AI FAQ chatbot with role-based MongoDB $text retrieval (top 30) and Gemini structured output, re-validating faqId with a top-hit fallback on errors or timeouts (35 s).',
        'Evaluated the chatbot’s RAG pipeline on a 300-question benchmark, achieving 98.7% Answer Correctness, ~3 ms retrieval latency, and ~1 s end-to-end response time.',
        'Benchmarked the chatbot against hybrid RAG (embedding retrieval + BGE reranker); retained the lexical + LLM design as hybrid RAG added 40% end-to-end latency without clear accuracy gains.',
        'Built an instructor recommendation system, replacing nearest-distance matching with a tunable weighted scoring model (proximity 0.30, fairness 0.25, rating 0.20, utilization 0.15, completion 0.10) over top 5 Redis GEOSEARCH candidates with distance fallback, helping advance a client pitch to contract discussions.',
        'Set up a Claude Code + Herdr agent workflow to split and review tasks, accelerating delivery of 4 Tourbook ops admin modules (Vue 3, NestJS, MongoDB).',
      ],
    },
  ],

  publications: [
    {
      title: 'Structure-Aware Hybrid Retrieval for Vietnamese Road-Traffic Legal QA [EDIT / SAMPLE]',
      authors: 'tontide1 et al.',
      venue: 'Undergraduate Thesis / Technical Report · 2026',
      note: 'Evaluates Article/Clause/Point hierarchical chunking with BM25 + dense embeddings + Jev reranking.',
      url: 'https://github.com/tontide1/vn-traffic-law-bot',
    },
    {
      title: 'Application of Hybrid U-Net Model in Skin Lesion Boundary Segmentation',
      authors: 'Phan Tan Tai, Nguyen Thanh Quyen, Nguyen Truong Vuong, Le Trong Ngoc',
      venue: 'Student Research Conference, IUH · 2026',
      note: 'Prospective Award (Giải Triển vọng). A Hybrid U-Net with a pretrained ResNet-34 encoder and scSE attention reaches 0.9466 mean Dice and 0.9051 mean IoU on HAM10000-based dermoscopy segmentation.',
      links: [
        { label: 'Paper (PDF)', url: './assets/publications/SSRC 2026/paper-SSRC.pdf' },
        { label: 'Certificate (PDF)', url: './assets/publications/SSRC 2026/giấy chứng nhận.pdf' },
      ],
    },
    {
      title: 'UIT Data Science Challenge 2026 — Finalist',
      authors: 'Phan Tan Tai · Team IUH-Newbie',
      venue: 'UIT Data Science Challenge · 2026',
      note: 'Reached the final round of the UIT Data Science Challenge 2026 with team IUH-Newbie.',
      links: [
        { label: 'Certificate', url: './assets/publications/UIT DSC 2026/giấy chứng nhận.png' },
        { label: 'Finalist badge', url: './assets/publications/UIT DSC 2026/hình ảnh thẻ tham dự vòng chung kết.png' },
      ],
    },
    {
      title: 'Improvement of Convex Optimization Using Ternary Search and Dynamic Programming',
      authors: 'Phan Tan Tai et al.',
      venue: 'Young Scientists Conference, IUH · 2023',
      note: 'Convex-function optimization using ternary search, convex-hull dynamic programming, and the Alien trick.',
      links: [
        { label: 'Poster', url: './assets/publications/YSC 2023/poster-ysc-2023.png' },
        { label: 'Paper (DOC)', url: './assets/publications/YSC 2023/YSC2023_paper__51.doc' },
        { label: 'Abstract (DOC)', url: './assets/publications/YSC 2023/YSC2023_Abstract__51.doc' },
      ],
    },
  ],

  projects: [
    {
      id: 'better-prompt',
      title: 'better-prompt',
      meta: '27★ · TypeScript · OpenCode Plugin',
      year: '2026',
      description:
        'OpenCode plugin that deepens user prompts with real facts from the active repository (code, files, docs, logs), then sends the rewrite only after explicit user review.',
      repoUrl: 'https://github.com/tontide1/better-prompt',
      tags: ['TypeScript', 'OpenCode', 'Context Grounding', 'CLI']
    },
    {
      id: 'herdr-orch',
      title: 'herdr-orch',
      meta: '1★ · Agent Skills · Herdr TUI & herdr-core',
      year: '2026',
      description:
        'Minimal, zero-dependency agent skills to coordinate coding agents across Herdr terminal panes — inspect peers, delegate tasks, spawn helpers, and collect reports.',
      repoUrl: 'https://github.com/tontide1/herdr-orch',
      tags: ['Multi-Agent', 'Herdr', 'Orchestration', 'SKILL.md']
    },
    {
      id: 'pi-open-tui',
      title: 'pi-open-tui',
      meta: 'Terminal UI · Pi Coding Agent',
      year: '2026',
      description:
        'Polished terminal interface for Pi featuring an animated logo header, Starship-style git/runtime footer, turn telemetry, and live thinking-peek preview.',
      repoUrl: 'https://github.com/tontide1/pi-open-tui',
      tags: ['TUI', 'Pi Agent', 'Telemetry', 'UX']
    },
    {
      id: 'pi-blackhole',
      title: 'pi-blackhole',
      meta: 'Context Engineering · Compaction + Memory',
      year: '2026',
      description:
        'Unified deterministic structural compaction (/blackhole) and 3-worker observational memory (Observer, Reflector, Dropper) with per-worker fallback chains.',
      repoUrl: 'https://github.com/tontide1/pi-blackhole',
      tags: ['Compaction', 'Observational Memory', 'Pi', 'Agents']
    },
    {
      id: 'vn-traffic-law-bot',
      title: 'vn-traffic-law-bot',
      meta: 'Python 3.11 · FastAPI · Qdrant · React 19',
      year: '2026',
      description:
        'Vietnamese road-traffic law QA assistant using legal-structure-aware hybrid RAG (BM25 + dense embeddings + Jev reranking) over Article/Clause/Point with verified citations.',
      repoUrl: 'https://github.com/tontide1/vn-traffic-law-bot',
      tags: ['FastAPI', 'Qdrant', 'PostgreSQL', 'Hybrid RAG']
    },
    {
      id: 'skin-cancer-detection',
      title: 'Skin-Cancer-Detection',
      meta: 'Python · PyTorch · Hybrid U-Net',
      year: '2026',
      description:
        'Hybrid U-Net (ResNet-34 encoder + scSE attention) for skin lesion boundary segmentation on ISIC 2018 / HAM10000 dermoscopy images, reaching 0.9466 mean Dice and 0.9051 mean IoU after DullRazor artifact removal.',
      repoUrl: 'https://github.com/tontide1/Skin-Cancer-Detection',
      tags: ['PyTorch', 'U-Net', 'Medical Imaging', 'Segmentation']
    },
    {
      id: 'rice-leaf-diseases-classification',
      title: 'Rice-leaf-diseases-classification',
      meta: '1★ · Python · MobileNetV3 · ECA Attention',
      year: '2026',
      description:
        'Rice leaf disease classification stack comparing ResNet18, EfficientNetV2, MobileNetV3, and lightweight CNNs; MobileNetV3-Small with ECA attention reaches 98.56% validation accuracy at ~1,011 FPS.',
      repoUrl: 'https://github.com/tontide1/Rice-leaf-diseases-classification',
      tags: ['PyTorch', 'MobileNetV3', 'Computer Vision', 'Edge Deployment']
    },
    {
      id: 'villm-eval-fix',
      title: 'ViLLM-Eval-Fix & LLM Benchmarks',
      meta: 'Python 3.11 · PyTorch · VLSP 2023',
      year: '2025',
      description:
        'Modernized the VLSP-2023 ViLLM-Eval academic benchmark suite for Python 3.11 compatibility alongside multi-task LLM fine-tuning experiments.',
      repoUrl: 'https://github.com/tontide1/ViLLM-Eval-Fix',
      tags: ['Python 3.11', 'LLM Eval', 'VLSP', 'PyTorch']
    },
  ],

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
