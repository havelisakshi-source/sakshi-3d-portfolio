const base = import.meta.env.BASE_URL;
export const asset = (p) => base + p.replace(/^\//, '');

/* ===================== CONTACT LINKS ===================== */
export const links = {
  email: 'havelisakshi@gmail.com',
  github: 'https://github.com/havelisakshi-source',
  linkedin: 'https://in.linkedin.com/in/sakshi-tegwal-6387b0357',
};

/* ===================== PHOTO ===================== */
export const about = {
  photo: asset('sakshi.jpg'),
  cutout: asset('sakshi-cutout.png'),
  fallback: 'https://avatars.githubusercontent.com/u/231819283?v=4',
};

/* ===================== CHAPTERS (nav + side index) ===================== */
export const chapters = [
  { id: 'hero',     num: '01', label: 'HELLO' },
  { id: 'about',    num: '02', label: 'MINDSET' },
  { id: 'skills',   num: '03', label: 'STACK' },
  { id: 'projects', num: '04', label: 'WORK' },
  { id: 'journey',  num: '05', label: 'JOURNEY' },
  { id: 'contact',  num: '06', label: 'CONTACT' },
];

/* ===================== STAT COUNTERS ===================== */
export const stats = [
  { value: 10, suffix: '',    label: 'Public repositories' },
  { value: 5,  suffix: '',    label: 'Featured builds' },
  { value: 3,  suffix: '',    label: 'AI certifications' },
  { value: 3,  suffix: ' mo', label: 'Industry experience' },
];

/* ===================== MINDSET ===================== */
export const principles = [
  'Ground answers in real data',
  'Guardrails are a feature',
  'Small pieces, clear contracts',
  'Evaluate before you scale',
];

export const workflow = [
  { stage: '01', title: 'FRAME',    line: 'Pin down the real problem, the users and what a correct answer looks like.', output: 'Problem brief' },
  { stage: '02', title: 'DESIGN',   line: 'Choose the architecture: retrieval, agents, tools and where the guardrails sit.', output: 'System plan' },
  { stage: '03', title: 'BUILD',    line: 'Implement in small, testable modules with clean APIs between them.', output: 'Working pipeline' },
  { stage: '04', title: 'EVALUATE', line: 'Test against real queries and edge cases; measure accuracy and latency.', output: 'Eval results' },
  { stage: '05', title: 'SHIP',     line: 'Containerise, deploy and keep iterating on what users actually hit.', output: 'Live system' },
];

/* ===================== STACK ===================== */
export const toolkit = [
  {
    module: '01', title: 'LLMs & Agents',
    desc: 'Orchestrating language models into reliable multi-step systems.',
    items: [
      ['LangGraph', 'Multi-agent DAG orchestration'],
      ['LangChain', 'Chains, tools & retrievers'],
      ['Groq / OpenAI', 'Fast inference & structured output'],
      ['LlamaGuard', 'Safety & moderation layer'],
    ],
  },
  {
    module: '02', title: 'Vision, Retrieval & ML',
    desc: 'Grounding models in real knowledge and seeing the real world.',
    items: [
      ['FAISS / Qdrant', 'Vector search & memory'],
      ['Sentence-Transformers', 'Local embeddings for RAG'],
      ['YOLOv8 / OpenCV', 'Real-time object detection'],
      ['PyTorch / HuggingFace', 'Deep learning & open models'],
    ],
  },
  {
    module: '03', title: 'Engineering',
    desc: 'Turning prototypes into services people can use.',
    items: [
      ['Python & FastAPI', 'APIs & backend services'],
      ['Node.js & Express', 'REST APIs with SQLite & JWT'],
      ['React & Vite', 'Interactive frontends'],
      ['Docker · PX4 · Gazebo', 'Containers & drone simulation'],
    ],
  },
];

export const marquee = ['RAG', 'YOLOV8', 'FAISS', 'GROQ', 'FASTAPI', 'PX4', 'REACT', 'PYTORCH', 'DOCKER', 'THREE.JS'];

/* ===================== FEATURED CASE STUDIES ===================== */
export const featured = [
  {
    category: 'Robotics · Computer Vision',
    status: 'Working in Simulation',
    title: 'Autonomous Surveillance Drone',
    subtitle: 'AI patrol drone with live detection and a mission-control dashboard',
    repo: 'autonomous-surveillance-drone',
    problem: 'Manual surveillance and search operations are slow, risky and need a pilot on the controls the whole time.',
    solution: 'An end-to-end autonomous drone built in PX4 SITL and Gazebo: MAVSDK-Python flies multi-waypoint patrols with return-to-launch, a live camera feed runs YOLOv8 person and fire/smoke detection, and a FastAPI dashboard shows the feed, GPS-tagged alerts and an interactive mission map.',
    contributions: [
      'Autonomous flight: health-check arming retries, waypoint patrol, return-to-launch and landing',
      'Live Gazebo camera stream over RTP/ffmpeg with real-time YOLOv8 detection',
      'GPS-tagged alerts with confidence threshold and de-duplication',
      'FastAPI dashboard with a Leaflet mission planner, live drone marker and mission status',
      'Safety logic: geofencing, low-battery return-to-home and health monitoring',
    ],
    stack: ['PX4 SITL', 'Gazebo', 'MAVSDK-Python', 'YOLOv8', 'FastAPI', 'Docker', 'Leaflet.js'],
    pattern: 'Async flight loop + background vision thread sharing live GPS state',
    github: 'https://github.com/havelisakshi-source/autonomous-surveillance-drone',
    video: asset('projects/drone.mp4'),
    image: null,
  },
  {
    category: 'Retrieval-Augmented Generation',
    status: 'Repository',
    title: 'RAG Document QA',
    subtitle: 'Upload documents, ask questions, get answers grounded in them',
    repo: 'rag-document-qa',
    problem: 'Finding a specific answer inside long documents means slow, manual searching, and general chatbots answer without showing where the answer came from.',
    solution: 'A RAG app with a React chat interface and a Python backend: documents are parsed and split into chunks, embedded locally with Sentence-Transformers, stored in a FAISS index, and the top matches are sent to an LLM on Groq to write an answer grounded in those passages.',
    contributions: [
      'Document processing and chunking pipeline',
      'Local embeddings with Sentence-Transformers and similarity search in FAISS',
      'Answer generation through Groq using only the retrieved context',
      'Session handling for multi-turn conversations',
      'React + Vite chat UI, with the backend containerised in Docker',
    ],
    stack: ['Python', 'FAISS', 'Sentence-Transformers', 'Groq', 'React', 'Vite', 'Docker'],
    pattern: 'Ingest → embed locally → FAISS retrieve → Groq generate',
    github: 'https://github.com/havelisakshi-source/rag-document-qa',
    video: null,
    image: null, // e.g. asset('projects/rag.png')
  },
  {
    category: 'Full-Stack Web',
    status: 'Built',
    title: 'Abencivo Biotech',
    subtitle: 'Pharma company website with admin panel and enquiry routing',
    repo: 'abencivo-backend',
    problem: 'A pharmaceutical company needs a credible public website, a product catalogue it can manage itself, and a way to send each customer enquiry to the right department.',
    solution: 'A React + Vite frontend with GSAP and Framer Motion animation, backed by an Express and SQLite API. Enquiries are routed to the right team member by department, and an admin panel manages products, enquiries and an audit log.',
    contributions: [
      'REST API for the product catalogue and the public enquiry form',
      'Department-based enquiry routing with optional email notification (SMTP)',
      'Admin login with JWT, plus image and PDF uploads',
      'Audit log of admin actions',
      'Security: rate limits, Helmet headers, server-side validation, upload checks and parameterised SQL',
    ],
    stack: ['React', 'Vite', 'Node.js', 'Express', 'SQLite', 'JWT', 'GSAP'],
    pattern: 'React SPA + REST API · SQLite storage · JWT-protected admin routes',
    github: 'https://github.com/havelisakshi-source/abencivo-backend',
    github2: 'https://github.com/havelisakshi-source/abencivo-frontend',
    video: null,
    image: null,
  },
];

/* ===================== MORE BUILDS (compact cards) ===================== */
export const moreProjects = [
  {
    category: 'FinTech · Machine Learning', status: 'Phase 1 Complete',
    title: 'Titan Platform',
    desc: 'AI NIFTY 50 trading screener in Python: BUY / SELL / HOLD signals with a confidence score, target and stop-loss, plus a dashboard and backtesting.',
    stack: ['Python', 'Machine Learning', 'Backtesting', 'Technical Indicators'],
    github: 'https://github.com/havelisakshi-source/titan-platform',
  },
  {
    category: 'Real-time AI · Multimodal', status: 'In Development',
    title: 'Digital Human Pipeline',
    desc: 'Interactive talking head: streaming LLM, Faster-Whisper speech-to-text, Kokoro TTS and Wav2Lip lip-sync over WebSockets, targeting low latency and 60fps output.',
    stack: ['Faster-Whisper', 'Kokoro TTS', 'Wav2Lip', 'WebSockets'],
    github: 'https://github.com/havelisakshi-source/digital-human-pipeline',
  },
];

/* ===================== JOURNEY ===================== */
// adjust years / wording so they match your real timeline
export const journey = [
  {
    period: '2023', tag: 'EPOCH 01', title: 'Into Computer Science',
    role: 'B.Tech · Himalayan Institute of Engineering & Technology',
    text: 'Started my B.Tech and built foundations in Python, data science and machine learning.',
    chips: ['Python', 'Data Science', 'ML Basics'],
  },
  {
    period: '2024 – 2025', tag: 'EPOCH 02', title: 'Going deep on Generative AI',
    role: 'Self-directed builder',
    text: 'Moved into LLMs, RAG, computer vision and vector search, and earned certifications from be10x, Future Finders and AI for Techies.',
    chips: ['LLMs', 'RAG', 'YOLOv8', 'HuggingFace'],
  },
  {
    period: '2026', tag: 'EPOCH 03', title: 'Industry & ambitious builds',
    role: 'Inphora Pvt. Limited',
    text: 'Working in industry while shipping larger systems: an autonomous surveillance drone, a RAG document Q&A app, a full-stack pharma website and an AI trading screener.',
    chips: ['PX4', 'FAISS', 'FastAPI', 'React'],
  },
  {
    period: '2027 →', tag: 'NEXT', title: 'Graduating & open to work',
    role: 'Seeking a 6-month AI/ML internship',
    text: 'Looking for a team where I can ship production GenAI features and keep learning fast.',
    chips: ['GenAI', 'Agents', 'RAG'],
  },
];