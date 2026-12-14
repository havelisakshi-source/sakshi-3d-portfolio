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
  { value: 6,  suffix: '',    label: 'Featured builds' },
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

/* ===================== STACK (older grouped list, kept for compatibility) ===================== */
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

export const marquee = ['RAG', 'YOLOV8', 'FAISS', 'GROQ', 'LANGGRAPH', 'FASTAPI', 'PX4', 'REACT', 'PYTORCH', 'DOCKER', 'THREE.JS'];

/* ===================== TOOLBOX (logo tiles) ===================== */
const dv = (p) => `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${p}`;
const si = (n) => `https://cdn.simpleicons.org/${n}`;

export const toolbox = [
  // languages & frontend
  { name: 'Python',       logo: dv('python/python-original.svg') },
  { name: 'JavaScript',   logo: dv('javascript/javascript-original.svg') },
  { name: 'HTML5',        logo: dv('html5/html5-original.svg') },
  { name: 'CSS3',         logo: dv('css3/css3-original.svg') },
  { name: 'React',        logo: dv('react/react-original.svg') },
  { name: 'Vite',         logo: dv('vitejs/vitejs-original.svg') },
  // backend
  { name: 'FastAPI',      logo: dv('fastapi/fastapi-original.svg') },
  { name: 'Node.js',      logo: dv('nodejs/nodejs-original.svg') },
  { name: 'Express',      logo: dv('express/express-original.svg') },
  { name: 'SQLite',       logo: dv('sqlite/sqlite-original.svg') },
  // AI / ML
  { name: 'PyTorch',      logo: dv('pytorch/pytorch-original.svg') },
  { name: 'OpenCV',       logo: dv('opencv/opencv-original.svg') },
  { name: 'Hugging Face', logo: si('huggingface') },
  { name: 'LangChain',    logo: si('langchain') },
  { name: 'LangGraph' },
  { name: 'Groq' },
  { name: 'FAISS' },
  { name: 'Qdrant',       logo: si('qdrant') },
  { name: 'YOLOv8' },
  { name: 'PX4' },
  { name: 'Gazebo' },
  // tooling & deploy
  { name: 'Docker',       logo: dv('docker/docker-original.svg') },
  { name: 'Git',          logo: dv('git/git-original.svg') },
  { name: 'GitHub',       logo: dv('github/github-original.svg') },
  { name: 'Ubuntu',       logo: dv('ubuntu/ubuntu-plain.svg') },
  { name: 'VS Code',      logo: dv('vscode/vscode-original.svg') },
  { name: 'Vercel',       logo: dv('vercel/vercel-original.svg') },
  { name: 'Render',       logo: si('render') },
];

/* ===================== FEATURED CASE STUDIES ===================== */
export const featured = [
  {
    category: 'Robotics · Computer Vision',
    status: 'Working in Simulation',
    title: 'Autonomous Surveillance Drone',
    subtitle: 'AI patrol drone with live detection and a mission-control dashboard',
    problem: 'Manual surveillance and search operations are slow, risky and need a pilot on the controls the whole time.',
    solution: 'An end-to-end autonomous drone built in PX4 SITL and Gazebo: MAVSDK-Python flies multi-waypoint patrols with return-to-launch, a live camera feed runs YOLOv8 person and fire/smoke detection, and a FastAPI dashboard shows the feed, GPS-tagged alerts and an interactive mission map.',
    contributions: [
      'Autonomous flight: health-check arming retries, waypoint patrol, return-to-launch and landing',
      'Live Gazebo camera stream over RTP/ffmpeg with real-time YOLOv8 detection',
      'GPS-tagged alerts with confidence threshold and de-duplication',
      'FastAPI dashboard with a Leaflet mission planner and live drone marker',
      'Safety logic: geofencing, low-battery return-to-home and health monitoring',
    ],
    stack: ['PX4 SITL', 'Gazebo', 'MAVSDK-Python', 'YOLOv8', 'FastAPI', 'Docker'],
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
    problem: 'Finding a specific answer inside long documents means slow, manual searching, and general chatbots answer without showing where the answer came from.',
    solution: 'A RAG app with a React chat interface and a Python backend: documents are chunked, embedded locally with Sentence-Transformers, stored in a FAISS index, and the top matches are sent to an LLM on Groq to write a grounded answer.',
    contributions: [
      'Document processing and chunking pipeline',
      'Local embeddings with Sentence-Transformers and similarity search in FAISS',
      'Answer generation through Groq using only the retrieved context',
      'Session handling for multi-turn conversations',
      'React + Vite chat UI, with the backend containerised in Docker',
    ],
    stack: ['Python', 'FAISS', 'Sentence-Transformers', 'Groq', 'React', 'Docker'],
    pattern: 'Ingest → embed locally → FAISS retrieve → Groq generate',
    github: 'https://github.com/havelisakshi-source/rag-document-qa',
    video: null,
    image: null,
  },
  {
    category: 'LLM Agents · Automation',
    status: 'Built',
    title: 'Conversational Workflow Builder',
    subtitle: 'Describe an automation in plain words, get a workflow',
    problem: 'Building automations normally means dragging nodes around or writing config by hand, which is slow for people who just know what they want to happen.',
    solution: 'You describe an automation in plain language. The system asks only what it still needs, as multiple-choice questions, then produces workflow JSON and a Mermaid flow diagram, and runs a few step types for real.',
    contributions: [
      'FastAPI + LangGraph backend with a session API',
      'Clarifying-question loop that asks only for missing details',
      'Workflow JSON and Mermaid diagram generation, with if/otherwise branching',
      'Streamlit chat UI with clickable answer options, using a Groq-hosted LLM',
      'JSONL logs and scripted-LLM tests that need no API key',
    ],
    stack: ['FastAPI', 'LangGraph', 'Streamlit', 'Groq', 'Mermaid'],
    pattern: 'Plain language → clarify → workflow JSON → diagram → run',
    github: 'https://github.com/havelisakshi-source/workflow-builder', // check repo name
    video: null,
    image: null,
  },
  {
    category: 'Multi-Agent Systems',
    status: 'In Development',
    title: 'Agentic Mesh & Persona System',
    subtitle: 'Expert agents, long-term memory and a safety layer',
    problem: 'A single prompt can’t handle specialised tasks, remember users across sessions, or stay safe against prompt injection.',
    solution: 'A LangGraph graph of specialised expert-agent nodes, with Qdrant-backed memory for episodic memories, user traits and persona settings, and a LlamaGuard plus regex layer against prompt injection.',
    contributions: [
      'LangGraph DAG of specialised expert agent nodes',
      'Qdrant hierarchical memory: episodic, cross-session user traits, persona configs',
      'LlamaGuard and regex prompt-injection detection',
      'Docker, with local Kubernetes planned for concurrent user threads',
    ],
    stack: ['LangGraph', 'LlamaIndex', 'Qdrant', 'LlamaGuard', 'Docker', 'Kubernetes'],
    pattern: 'Router → expert agent nodes → memory read/write → guardrails',
    github: 'https://github.com/havelisakshi-source/agentic-mesh', // check repo name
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
    stack: ['Python', 'Machine Learning', 'Backtesting'],
    github: 'https://github.com/havelisakshi-source/titan-platform',
  },
  {
    category: 'LLM Agents', status: 'Built',
    title: 'Inbox Action Agent',
    desc: 'An AI agent that reads incoming email and turns it into actions. Replace this line with what yours really does.', // edit me
    stack: ['Python', 'LLM', 'Agents'], // edit me
    github: 'https://github.com/havelisakshi-source/inbox-action-agent', // check repo name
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
    text: 'Working in industry while shipping larger systems: an autonomous surveillance drone, a RAG document Q&A app, an agent mesh and a conversational workflow builder.',
    chips: ['PX4', 'FAISS', 'LangGraph', 'FastAPI'],
  },
  {
    period: '2027 →', tag: 'NEXT', title: 'Graduating & open to work',
    role: 'Seeking a 6-month AI/ML internship',
    text: 'Looking for a team where I can ship production GenAI features and keep learning fast.',
    chips: ['GenAI', 'Agents', 'RAG'],
  },
];