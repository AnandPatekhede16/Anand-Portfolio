export type ProjectCategory = 'All' | 'AI & RAG' | 'Cloud & Backend' | 'Full-Stack' | 'ML & Apps';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  repoName: string;
  subtitle: string;
  summary: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured?: boolean;
  liveUrl?: string;
  previewImage?: string;
  secondaryUrl?: { label: string; url: string };
  githubUrl?: string;
  visibility: 'public' | 'private';
  stack: string[];
  metrics?: { label: string; value: string }[];
  highlights: string[];
  architectureNote: string;
  year: string;
}

export interface SecondaryRepo {
  name: string;
  language: string;
  description: string;
  githubUrl: string;
}

export interface SkillGroup {
  domain: string;
  tag: string;
  items: string[];
}

export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  description: string;
}

export interface AchievementItem {
  title: string;
  organization: string;
  date: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date?: string;
  detail?: string;
  credentialUrl?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  score: string;
}

export const PROFILE = {
  name: 'Anand Patekhede',
  fullName: 'Patekhede Anand Ramakant',
  initials: 'AP',
  headline: 'AI Systems, Full-Stack & Cloud Engineer',
  institution: 'MIT Academy of Engineering, Pune',
  degree: 'B.Tech. – Computer Engineering',
  academicYear: '3rd Year · CGPA 8.44 / 10',
  availability: 'Open to Software, AI & Cloud Internships',
  location: 'Pune / Khamgaon, Maharashtra',
  phone: '+91-8459613627',
  githubUrl: 'https://github.com/AnandPatekhede16',
  githubHandle: '@AnandPatekhede16',
  linkedinUrl: 'https://www.linkedin.com/in/Anand-Patekhede16',
  linkedinHandle: 'Anand-Patekhede16',
  leetcodeUrl: 'https://leetcode.com/u/Anandpatekhede/',
  leetcodeHandle: 'Anandpatekhede',
  resumeUrl: '/Anand-Patekhede-Resume.pdf',
  avatarUrl: '/images/anand-hero-portrait.jpg',
  personalEmail: 'anandpatekhede2@gmail.com',
  collegeEmail: '202401040261@mitaoe.ac.in',
  stats: [
    { value: '8.44', label: 'CGPA / 10 · CE' },
    { value: '20+', label: 'Public Repositories' },
    { value: '5', label: 'Live Deployments' },
    { value: '3', label: 'Verified Certifications' },
  ],
  bio: [
    "I'm a third-year B.Tech. Computer Engineering student at MIT Academy of Engineering, Pune (CGPA: 8.44/10), focused on building production-minded AI applications, resilient AWS serverless backends, and clean full-stack web platforms.",
    'From hybrid-search RAG pipelines grounded in real source code and video transcripts, to atomic serverless ticket locking on AWS Lambda and DynamoDB, I enjoy turning complex engineering problems into fast, reliable software people can actually use.',
  ],
  pillars: [
    {
      title: 'AI & Agentic RAG',
      description:
        'Designing grounded retrieval pipelines with pgvector, FAISS, ChromaDB, LangGraph, and streamed line-level citations.',
    },
    {
      title: 'Cloud & Distributed Systems',
      description:
        'Building serverless architectures on AWS (Lambda, DynamoDB, SQS, API Gateway) engineered for concurrency and zero double-booking.',
    },
    {
      title: 'Full-Stack Engineering',
      description:
        'Shipping end-to-end applications across Java Spring Boot, FastAPI, Next.js, React, TypeScript, MySQL, and Docker.',
    },
  ],
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & RAG',
  'Cloud & Backend',
  'Full-Stack',
  'ML & Apps',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'repolens',
    index: '01',
    title: 'RepoLens',
    repoName: 'RepoLens',
    subtitle: 'AI-Powered GitHub Codebase Intelligence & RAG Chat Platform',
    summary:
      'Connects any GitHub repository, semantically indexes source code into PostgreSQL pgvector, and streams answers with line-level GitHub citations and auto-generated architecture diagrams.',
    category: 'AI & RAG',
    featured: true,
    liveUrl: 'https://repolens-frontend-lilac.vercel.app',
    previewImage: '/images/projects/repolens.png',
    secondaryUrl: {
      label: 'Health API',
      url: 'https://repolens-backend-2gdy.onrender.com/api/health',
    },
    githubUrl: 'https://github.com/AnandPatekhede16/RepoLens',
    visibility: 'public',
    stack: ['Java 21', 'Spring Boot 3.5', 'Next.js 15', 'TypeScript', 'PostgreSQL pgvector', 'Docker'],
    metrics: [
      { value: '768-dim', label: 'Embeddings' },
      { value: 'RRF', label: 'Hybrid Search' },
      { value: 'AES-256', label: 'OAuth Vault' },
    ],
    highlights: [
      'GitHub OAuth2 SSO with access tokens encrypted at rest using AES-256-GCM.',
      'Asynchronous code indexing pipeline filtering binaries/lockfiles with live progress tracking and 768-dim embeddings.',
      'Hybrid search combining vector similarity and full-text keyword search fused via Reciprocal Rank Fusion (RRF).',
      'Deployed full-stack across Vercel (frontend), Render (Spring Boot backend), and Neon PostgreSQL.',
    ],
    architectureNote:
      'Spring Boot 3.5 backend orchestrates async repo ingestion and hybrid pgvector retrieval; Next.js 15 frontend streams grounded responses with clickable GitHub line links and Mermaid diagrams.',
    year: '2026',
  },
  {
    id: 'seatmatrix',
    index: '02',
    title: 'SeatMatrix.Cloud',
    repoName: 'SeatMatrix.Cloud',
    subtitle: 'Distributed High-Concurrency Ticket Booking Engine on AWS',
    summary:
      'Serverless flash-sale and seat reservation engine built on AWS Lambda, DynamoDB, SQS, and API Gateway v2 to eliminate double-booking under burst concurrency.',
    category: 'Cloud & Backend',
    featured: true,
    liveUrl: 'https://da43r9ylr8.execute-api.ap-south-1.amazonaws.com',
    previewImage: '/images/projects/seatmatrix.png',
    githubUrl: 'https://github.com/AnandPatekhede16/SeatMatrix.Cloud',
    visibility: 'public',
    stack: ['AWS Lambda', 'DynamoDB', 'Amazon SQS', 'API Gateway v2', 'TypeScript', 'Node.js 20'],
    metrics: [
      { value: '< 2ms', label: 'Atomic Lock' },
      { value: '0.00%', label: 'Overselling' },
      { value: '300s', label: 'TTL Hold' },
    ],
    highlights: [
      'Atomic conditional seat locking on DynamoDB to prevent race conditions during high-traffic ticket drops.',
      '5-minute hold timer with automated TTL reclamation returning abandoned seats to inventory.',
      'Integrated BHIM UPI Smart QR payment flow with 12-digit UTR verification and pass minting.',
      'Executive admin dashboard with live DynamoDB status scanning and AWS Free-Tier cost compliance in ap-south-1.',
    ],
    architectureNote:
      'Event-driven serverless microservices defined with AWS SAM (`template.yaml`), operating live in Mumbai (ap-south-1) with multi-client real-time synchronization.',
    year: '2026',
  },
  {
    id: 'tubemind-ai',
    index: '03',
    title: 'TubeMind AI',
    repoName: 'Youtube-Chatbot_RAG',
    subtitle: 'YouTube RAG, Shorts Generator & Interactive Study Platform',
    summary:
      'Semantic search across 2+ hour YouTube videos with [MM:SS] timestamp citations, synced seeking, auto-generated Shorts directly from long videos, flashcards, quizzes, and Mermaid mind maps.',
    category: 'AI & RAG',
    featured: true,
    liveUrl: 'https://tubemindai.streamlit.app/',
    previewImage: '/images/projects/tubemind.png',
    githubUrl: 'https://github.com/AnandPatekhede16/Youtube-Chatbot_RAG',
    visibility: 'public',
    stack: ['Python 3.11', 'Streamlit', 'LangChain', 'FAISS', 'Google Gemini', 'OpenAI'],
    metrics: [
      { value: '2+ hr', label: 'Video RAG' },
      { value: '0.05s', label: 'Cached Load' },
      { value: '50+', label: 'Chapter Fallback' },
    ],
    highlights: [
      'Timestamp-preserving chunking pipeline that keeps exact [MM:SS] references clickable inside the synced player.',
      'Generates ready-to-share Shorts directly from long-form videos alongside structured executive summaries.',
      'Graceful fallback handling for edge cases like disabled transcripts and long multi-hour recordings.',
      'Study toolkit with flashcards, quizzes, Mermaid mind maps, voice interaction, and audience sentiment analysis.',
    ],
    architectureNote:
      'Modular Python RAG architecture indexing timestamped transcripts in FAISS with Gemini / GPT-4o-mini synthesis, deployed live on Streamlit Community Cloud.',
    year: '2026',
  },
  {
    id: 'agentic-rag',
    index: '04',
    title: 'Nexus AI',
    repoName: 'Agentic-Rag_Assistant',
    subtitle: 'Autonomous Agentic RAG Assistant with Web & Document Research',
    summary:
      'ReAct-driven AI research assistant that inspects private documents in ChromaDB and autonomously queries the live web, streaming every thought step and inline citation over SSE.',
    category: 'AI & RAG',
    featured: true,
    previewImage: '/images/projects/nexus-ai.png',
    githubUrl: 'https://github.com/AnandPatekhede16/Agentic-Rag_Assistant',
    visibility: 'public',
    stack: ['LangGraph', 'FastAPI', 'React 19', 'TypeScript', 'ChromaDB', 'Docker'],
    metrics: [
      { value: '3072-dim', label: 'Embeddings' },
      { value: 'SSE', label: 'Live Stream' },
      { value: '5×', label: 'Retry Backoff' },
    ],
    highlights: [
      'Iterative ReAct decision loop refines queries automatically when initial retrieval is incomplete or stale.',
      'Combines private vector knowledge (ChromaDB) with live web research via DuckDuckGo / Tavily.',
      'Real-time Server-Sent Events (SSE) stream intermediate reasoning timeline and tokens to a React 19 UI.',
      'Containerized backend and frontend with evaluation scripts and clean FastAPI async architecture.',
    ],
    architectureNote:
      'LangGraph state machine orchestrating tool selection and multi-step verification inside a Python 3.12 FastAPI service paired with a Tailwind v4 React interface.',
    year: '2026',
  },
  {
    id: 'library-ms',
    index: '05',
    title: 'Library Management System',
    repoName: 'Library-Management-System',
    subtitle: 'Full-Stack Spring Boot Platform with RBAC, Alerts & Live Chat',
    summary:
      'Complete library workflow platform supporting admin/user dashboards, borrow/return lifecycles, scheduled overdue fine alerts, reviews, socket-based chat, and an AI helper.',
    category: 'Full-Stack',
    liveUrl: 'https://library-management-system-0v3v.onrender.com',
    githubUrl: 'https://github.com/AnandPatekhede16/Library-Management-System',
    visibility: 'public',
    stack: ['Java 21', 'Spring Boot 3.4', 'Hibernate / JPA', 'Spring Security', 'MySQL 8', 'Thymeleaf'],
    metrics: [
      { value: 'RBAC', label: 'Spring Security' },
      { value: '₹20/day', label: 'Auto Fines' },
      { value: 'Sockets', label: 'Live Chat' },
    ],
    highlights: [
      'Role-based access control separating Admin catalog analytics and User borrowing portals with BCrypt security.',
      'Automated Gmail SMTP notifications for confirmations, 3-day reminders, and daily scheduled ₹20/day overdue checks.',
      'Built-in book ratings/reviews, raw Java socket real-time chat, and an integrated library assistant.',
      'Dockerized and configured via `render.yaml`, live on Render.',
    ],
    architectureNote:
      'Layered Spring MVC architecture using Spring Data JPA over MySQL 8, scheduled cron jobs via `@Scheduled`, and custom responsive Thymeleaf templates.',
    year: '2026',
  },
  {
    id: 'ipl-predictor',
    index: '06',
    title: 'IPL Match Predictor',
    repoName: 'ipl-predictor',
    subtitle: 'Machine Learning Web App for Match Win-Probability Forecasting',
    summary:
      'End-to-end ML web application analyzing historical IPL match data to compute real-time win probabilities through a clean interactive frontend.',
    category: 'ML & Apps',
    githubUrl: 'https://github.com/AnandPatekhede16/ipl-predictor',
    visibility: 'public',
    stack: ['Python', 'Flask', 'Scikit-learn', 'Pandas', 'NumPy', 'JavaScript'],
    metrics: [
      { value: 'Flask', label: 'REST API' },
      { value: 'Real-time', label: 'Win % Output' },
    ],
    highlights: [
      'Full ML pipeline covering data preprocessing, feature engineering, model serialization with `joblib`, and web serving.',
      'Flask REST API with CORS dynamically loads the trained model artifact for fast predictions.',
      'Responsive HTML/CSS/JS frontend built for quick team, venue, and match-situation inputs.',
    ],
    architectureNote:
      'Lightweight Flask inference server fetching serialized scikit-learn model weights and serving predictions to a zero-dependency browser UI.',
    year: '2026',
  },
  {
    id: 'prototype-satwik',
    index: '07',
    title: 'Satwik Mobile Prototype',
    repoName: 'Prototype-Satwik',
    subtitle: 'Interactive Mobile-First Web App Prototype',
    summary:
      'High-fidelity responsive prototype designed and shipped as an interactive mobile app experience, accompanied by a live Vercel deployment.',
    category: 'Full-Stack',
    liveUrl: 'https://satwikprototype.vercel.app',
    previewImage: '/images/projects/satwik.png',
    githubUrl: 'https://github.com/AnandPatekhede16/Prototype-Satwik',
    visibility: 'public',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Vercel'],
    metrics: [
      { value: 'Mobile', label: 'First UI' },
      { value: 'Vercel', label: 'Live Deploy' },
    ],
    highlights: [
      'Built mobile-first screens focused on fast navigation, visual clarity, and intuitive user flows.',
      'Iterative prototyping across `Prototype-Satwik` and deployed companion `Prototype_Final` on Vercel.',
      'Lightweight static delivery with instant load times across mobile and desktop viewports.',
    ],
    architectureNote:
      'Self-contained front-end prototype published on Vercel for live stakeholder walkthroughs and mobile usability testing.',
    year: '2025',
  },
  {
    id: 'mitaoe-agent',
    index: '08',
    title: 'MitAoeAgent',
    repoName: 'MitAoeAgent',
    subtitle: 'Campus-Focused Intelligent AI Assistant for MITAOE',
    summary:
      'Dedicated campus agent initiative built for MIT Academy of Engineering students. Currently maintained outside public GitHub visibility — reach out for a walkthrough or demo.',
    category: 'AI & RAG',
    visibility: 'private',
    stack: ['AI Agent', 'Campus Automation', 'MITAOE'],
    highlights: [
      'Focused on streamlining everyday student queries and campus workflows at MITAOE.',
      'Repository is currently private or under active development — happy to share a live walkthrough on request.',
    ],
    architectureNote:
      'Details and deployment link can be plugged in directly as soon as the repository or demo is made public.',
    year: '2026',
  },
];

export const SECONDARY_REPOS: SecondaryRepo[] = [
  {
    name: 'NexusGuard',
    language: 'TypeScript',
    description:
      'Autonomous AI agent security & zero-trust governance control plane (FastAPI, Oracle 11g XE, React + Vite).',
    githubUrl: 'https://github.com/AnandPatekhede16/NexusGuard',
  },
  {
    name: 'Document-Agent',
    language: 'Kotlin',
    description:
      'Android Jetpack Compose (Material 3) bot helping students and citizens check required application documents.',
    githubUrl: 'https://github.com/AnandPatekhede16/Document-Agent',
  },
  {
    name: 'EasyDownloader',
    language: 'Java',
    description: 'Modern Material 3 Android file downloader with built-in media playback and library view.',
    githubUrl: 'https://github.com/AnandPatekhede16/EasyDownloader',
  },
  {
    name: 'DSA_leetcode',
    language: 'Java',
    description: 'Continuously updated repository of Java data structures, algorithms, and LeetCode problem solutions.',
    githubUrl: 'https://github.com/AnandPatekhede16/DSA_leetcode',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    domain: 'AI, LLMs & RAG',
    tag: '01 / INTELLIGENCE',
    items: ['LangChain', 'LangGraph', 'Hybrid RAG (RRF)', 'pgvector', 'FAISS', 'ChromaDB', 'Google Gemini', 'OpenAI API', 'Scikit-learn'],
  },
  {
    domain: 'Backend & Cloud',
    tag: '02 / SYSTEMS',
    items: ['Java 21', 'Spring Boot 3', 'Spring Security', 'Python', 'FastAPI', 'Flask', 'Node.js', 'AWS Lambda', 'DynamoDB', 'Amazon SQS', 'API Gateway'],
  },
  {
    domain: 'Frontend & Mobile',
    tag: '03 / INTERFACES',
    items: ['TypeScript', 'React 19', 'Next.js 15', 'Tailwind CSS', 'Vite', 'Kotlin', 'Jetpack Compose', 'Thymeleaf', 'HTML5 / CSS3'],
  },
  {
    domain: 'Data & Tooling',
    tag: '04 / INFRASTRUCTURE',
    items: ['PostgreSQL', 'MySQL 8', 'Oracle DB', 'Docker', 'AWS SAM', 'Git & GitHub', 'Vercel', 'Render', 'Streamlit Cloud'],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: '2026 — Present',
    title: 'Production AI & AWS Serverless Engineering',
    organization: 'Independent Projects · MITAOE',
    description:
      'Shipped RepoLens (Vercel + Render + pgvector), SeatMatrix.Cloud on AWS Lambda/DynamoDB/SQS, TubeMind AI on Streamlit Cloud, and Nexus AI with LangGraph SSE streaming.',
  },
  {
    period: '2025 — 2026',
    title: 'Competitions, Full-Stack & Mobile Engineering',
    organization: 'SAMARTHYA 2026 · CodeArena 3.0',
    description:
      'Competed in national-level project competitions and AI healthcare hackathons while building Spring Boot & MySQL platforms, Android Jetpack Compose utilities, and ML web apps.',
  },
  {
    period: '2024 — 2028',
    title: 'B.Tech. – Computer Engineering (CGPA: 8.44 / 10)',
    organization: 'MIT Academy of Engineering, Pune',
    description:
      'Core coursework in Data Structures & Algorithms, OOP, DBMS, Operating Systems, Cloud Computing, and Applied AI.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'MIT Academy of Engineering, Pune',
    degree: 'B.Tech. – Computer Engineering',
    period: '2024 – 2028',
    score: 'CGPA: 8.44 / 10',
  },
  {
    institution: 'Sunrise Dnyanpeeth Sasti, Akola',
    degree: '12th · MSBSHSE',
    period: '2023',
    score: '89.33%',
  },
  {
    institution: 'Jagruti Dnyanpeeth Ambetakli, Khamgaon',
    degree: '10th · MSBSHSE',
    period: '2021',
    score: '94.60%',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'SAMARTHYA 2026 – National-Level Project Competition',
    organization: 'SKN IEEE Student Branch, Smt. Kashibai Navale College of Engineering, Pune',
    date: '12 Aug, 2026',
  },
  {
    title: 'CodeArena 3.0 – AI in Healthcare',
    organization: 'PCCOE&R, with ACM-W Student Chapter and CodeCraft',
    date: '8 Sep, 2025',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Agentic AI Certified Foundations Associate',
    issuer: 'Oracle',
    date: 'Aug 2026',
    detail: 'Valid till 8 Aug, 2028',
  },
  {
    title: 'Claude 101 & AI Fluency Track',
    issuer: 'Anthropic Academy',
    detail: 'Framework & Foundations · AI Fluency for Students · AI Fluency for Nonprofits',
  },
  {
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte – Forage',
    date: '23 Jul, 2025',
  },
];
