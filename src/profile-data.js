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
      degree: 'Bachelor of Engineering in Information Technology — Major in Data Science',
      highlights: [
        'Expected graduation with Very Good standing.',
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
        'Benchmarked the chatbot against hybrid RAG (BAAI/bge-m3 embedding + BAAI/bge-reranker-v2-m3); retained the lexical + LLM design as hybrid RAG added 40% end-to-end latency without clear accuracy gains.',
        'Built an instructor recommendation system, replacing nearest-distance matching with a tunable weighted scoring model (proximity 0.30, fairness 0.25, rating 0.20, utilization 0.15, completion 0.10) over top 5 Redis GEOSEARCH candidates with distance fallback, helping advance a client pitch to contract discussions.',
        'Set up a Claude Code + Herdr agent workflow to split and review tasks, accelerating delivery of 4 Tourbook ops admin modules (Vue 3, NestJS, MongoDB).',
      ],
    },
  ],

  publications: [
    {
      title: 'Vietnam Traffic Law AI Platform',
      authors: 'Phan Tan Tai',
      venue: 'Undergraduate Thesis',
      note: 'A structure-aware RAG system for Vietnamese road-traffic law using provision-tree chunking, where each chunk is a legal node with its subtree and inherited lead-ins under a token cap, exposed via a remote MCP server. Its admin AI copilot investigates user feedback and scheduled legal reviews, gathers verifiable evidence from the internal corpus and official sources, and drafts verdicts that require human approval before being recorded.',
      url: 'https://github.com/tontide1/VN-traffic-law-assistant',
      links: [
        { label: 'Top 1 Poster', url: './assets/publications/Thesis/top1-thesis-IUH-DS-K18.jpg' },
        { label: 'Demo Video', url: 'https://www.youtube.com/watch?v=FrAa14QQRGY' },
      ],
    },
    {
      title: 'Application of Hybrid U-Net Model in Skin Lesion Boundary Segmentation',
      authors: 'Phan Tan Tai, Nguyen Thanh Quyen, Nguyen Truong Vuong, Le Trong Ngoc',
      venue: 'Student Research Conference, IUH · 2026',
      note: 'Prospective Award. A Hybrid U-Net with a pretrained ResNet-34 encoder and scSE attention reaches 0.9466 mean Dice and 0.9051 mean IoU on HAM10000-based dermoscopy segmentation.',
      links: [
        { label: 'Paper (PDF)', url: './assets/publications/SSRC 2026/paper-SSRC.pdf' },
        { label: 'Certificate', url: './assets/publications/SSRC 2026/Cer-SSRC-2026-Vol1.png' },
        { label: 'Prospective Award', url: './assets/publications/SSRC 2026/Top1-SSRC-2026-Vol1.jpg' },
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
      authors: 'Tran Loc, Lam Quang Phu, Truong Cong Dat, Nguyen Gia Lam, Tran Trong Tri, Mai Thi Dieu My, Phan Tan Tai, Le Phuc Lu, Nguyen Huu Tinh',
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
      meta: '34★ · TypeScript · OpenCode Plugin',
      year: '2026',
      description:
        'OpenCode plugin that deepens user prompts with real facts from the active repository (code, files, docs, logs), then sends the rewrite only after explicit user review.',
      repoUrl: 'https://github.com/tontide1/better-prompt',
      tags: ['OpenCode', 'Context Grounding', 'CLI', 'Plugin']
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
      id: 'Vietnam Traffic Law AI Platform',
      title: 'Vietnam Traffic Law AI Platform',
      year: '2026',
      description:
        'A structure-aware RAG system for Vietnamese road-traffic law using provision-tree chunking, where each chunk is a legal node with its subtree and inherited lead-ins under a token cap, exposed via a remote MCP server. Its admin AI copilot investigates user feedback and scheduled legal reviews, gathers verifiable evidence from the internal corpus and official sources, and drafts verdicts that require human approval before being recorded.',
      repoUrl: 'https://github.com/tontide1/vn-traffic-law-assistant',
      tags: ['FastAPI', 'Qdrant', 'PostgreSQL', 'Hybrid RAG']
    },
    {
      id: 'skin-cancer-detection',
      title: 'Skin-Cancer-Detection',
      year: '2026',
      description:
        'Hybrid U-Net (ResNet-34 encoder + scSE attention) for skin lesion boundary segmentation on ISIC 2018 / HAM10000 dermoscopy images, reaching 0.9466 mean Dice and 0.9051 mean IoU after DullRazor artifact removal.',
      repoUrl: 'https://github.com/tontide1/Skin-Cancer-Detection',
      tags: ['PyTorch', 'U-Net', 'Medical Imaging', 'Segmentation']
    },
    {
      id: 'rice-leaf-diseases-classification',
      title: 'Rice-leaf-diseases-classification',
      year: '2026',
      description:
        'Rice leaf disease classification stack comparing ResNet18, EfficientNetV2, MobileNetV3, and lightweight CNNs; MobileNetV3-Small with ECA attention reaches 98.56% validation accuracy at ~1,011 FPS.',
      repoUrl: 'https://github.com/tontide1/Rice-leaf-diseases-classification',
      tags: ['PyTorch', 'MobileNetV3', 'Computer Vision', 'Edge Deployment']
    },
  ],

  skills: [
    {
      category: 'Programming Languages',
      items: ['Python', 'C/C++', 'TypeScript', 'SQL', 'Bash'],
    },
    {
      category: 'Machine Learning & Deep Learning',
      items: ['PyTorch', 'Scikit-learn', 'Hugging Face Transformers', 'QLoRA'],
    },
    {
      category: 'LLM & Agentic Systems',
      items: ['RAG', 'Graph RAG', 'Agentic Workflows', 'Context Engineering', 'Prompt Engineering', 'MCP server'],
    },
    {
      category: 'Information Retrieval',
      items: ['BM25', 'Dense Retrieval', 'Hybrid Search', 'Reranking', 'Reciprocal Rank Fusion'],
    },
    {
      category: 'Backend & API Development',
      items: ['FastAPI', 'Node.js', 'REST APIs'],
    },
    {
      category: 'Databases & Storage',
      items: ['PostgreSQL', 'MongoDB', 'Qdrant', 'pgvector'],
    },
    {
      category: 'Data Science & Analytics',
      items: ['NumPy', 'Pandas', 'Matplotlib'],
    },
    {
      category: 'Infrastructure & DevOps',
      items: ['Linux', 'Docker', 'Docker Compose', 'GitHub Actions', 'Cloudflare'],
    },
    {
      category: 'Developer Tooling',
      items: ['Git', 'Github', 'Claude Code', 'Codex', 'Pi Coding Agent (My second love))', 'Open Code (My first love)'],
    },
  ],
};
