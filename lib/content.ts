export const profile = {
  name: 'Prem Pagare',
  fullName: 'Prem Mahendra Pagare',
  role: 'Applied AI engineer',
  focus: 'LLM agents, retrieval and evaluation, on backends built for production',
  location: 'Tempe, Arizona',
  status: 'Looking for applied AI and ML engineering internships and co-ops',
  email: 'prem.pagare2000@gmail.com',
  github: 'https://github.com/prempagare07',
  linkedin: 'https://www.linkedin.com/in/prempagare007/',
  // Web3Forms keys are public client keys by design. Override with NEXT_PUBLIC_WEB3FORMS_KEY.
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '07a72588-b1a8-46c3-be2a-74a9446859f3',
}

export type Span = {
  id: string
  kind: 'education' | 'work' | 'now'
  title: string
  org: string
  place: string
  start: string // YYYY-MM
  end: string // YYYY-MM
  summary: string
  points: string[]
}

export const career: Span[] = [
  {
    id: 'vnit',
    kind: 'education',
    title: 'B.S., Computer Science',
    org: 'Visvesvaraya National Institute of Technology',
    place: 'Nagpur, India',
    start: '2018-07',
    end: '2022-05',
    summary: 'Algorithms, operating systems, networks, distributed systems and security.',
    points: [
      'Event coordinator for AXIS, central India\'s largest technical festival (25,000+ participants).',
    ],
  },
  {
    id: 'edgeverve',
    kind: 'work',
    title: 'Member of Technical Staff',
    org: 'EdgeVerve Systems (Infosys)',
    place: 'Bangalore, India',
    start: '2022-07',
    end: '2023-07',
    summary: 'Moved the Finacle core banking platform, used by banks in 130+ countries, to a containerized cloud-native architecture.',
    points: [
      'Built 4 RESTful microservices and 2 internal libraries in Java, Clojure and Spring Boot on Docker and Kubernetes, test-first.',
      'Secured service traffic with JWT/OAuth2, ABAC, mTLS through the Istio service mesh, and Kyverno policies.',
      'Implemented CQRS and event sourcing on EventStoreDB and Kafka: 99.99% event durability and 30% faster state recovery.',
      'Automated CI/CD with SAST, SCA and DAST gates plus an ELK, Prometheus and Grafana stack: 63% fewer critical deployment failures, 25% more frequent releases.',
      'Brought GenAI developer tools (Cursor, Copilot) into the team workflow, raising productivity by about 60%.',
    ],
  },
  {
    id: 'asu',
    kind: 'education',
    title: 'M.S., Computer Science',
    org: 'Arizona State University',
    place: 'Tempe, Arizona',
    start: '2025-08',
    end: '2027-05',
    summary: 'Focused on agentic AI, LLM systems and statistical learning theory, alongside distributed systems and cloud computing.',
    points: [
      'Built a SOC alert-triage agent that must defend each verdict with quoted log evidence (Agentic AI capstone).', 'Researched adaptive context management for LLM-based debugging, and whether generalization bounds track SGD.',
    ],
  },
]

export type Project = {
  repo: string
  title: string
  year: string
  kind: string
  pitch: string
  flow: string[]
  stack: string[]
  demo?: string
  image?: string
}

/** Hand-written highlights. Everything else on GitHub is listed live below these. */
export const featured: Project[] = [
  {
    repo: 'way-out',
    title: 'Way Out',
    year: '2026',
    kind: 'Voice AI platform',
    pitch: 'Finds people who cannot leave a wildfire evacuation zone on their own and matches each one with a neighbor\'s car or an agency van. A voice agent calls every home at once, and Claude turns each call into a structured ride request, with a rule parser as fallback.',
    flow: ['Zone goes to SET', 'Call every home', 'Live census', 'Plan pickups by fire deadline', 'Driver accepts'],
    stack: ['Python', 'FastAPI', 'MongoDB Atlas', 'Next.js', 'deck.gl', 'Claude', 'Vercel', 'Render'],
  },
  {
    repo: 'soc-triage-agent',
    title: 'SOC alert-triage agent',
    year: '2026',
    kind: 'Agentic AI',
    pitch: 'A tier-1 security analyst agent for Windows endpoint alerts. It decides malicious or benign, maps the MITRE ATT&CK tactic, and must defend its call with quoted log evidence before anything is escalated.',
    flow: ['Enrich', 'Decide', 'Defend with evidence', 'Verify in code', 'Human-approved action'],
    stack: ['Python', 'LLM tool use', 'Sysmon', 'MITRE ATT&CK', 'Evaluation harness'],
  },
  {
    repo: 'margin',
    title: 'Margin',
    year: '2026',
    kind: 'Multi-agent system',
    pitch: 'An AI chief of staff for students: a morning SMS brief, a week planner that writes to Google Calendar after approval, and inbox triage across Gmail, Slack and Canvas.',
    flow: ['Orchestrator', 'Academic agent', 'Inbox agent', 'Planner agent', 'Approval-first writes'],
    stack: ['Python', 'uAgents', 'Agentverse', 'Google APIs', 'Stripe'],
  },
  {
    repo: 'Adaptive-Context-for-LLM-Based-Software-Debugging',
    title: 'Adaptive context for LLM debugging',
    year: '2026',
    kind: 'LLM research',
    pitch: 'Replaces fixed top-K retrieval with an iterative loop that grows context only when evidence is missing, compresses code in four levels and packs it under a token budget. Ships a benchmark that generates thousands of bug cases.',
    flow: ['Retrieve', 'Compress', 'Sequence callers first', 'Pack to budget', 'Ask for more'],
    stack: ['Python', 'pytest', 'Call-graph analysis', 'Benchmarking'],
  },
  {
    repo: 'jobpilot',
    title: 'JobPilot',
    year: '2026',
    kind: 'AI automation',
    pitch: 'AI-powered job application automation: scrapes postings, tailors the resume to each one, fills the forms and submits.',
    flow: ['Scrape', 'Tailor resume', 'Fill forms', 'Submit'],
    stack: ['Python', 'LLMs', 'Browser automation'],
  },
  {
    repo: 'Cloudflare_Assignment',
    title: 'Serverless AI chat assistant',
    year: '2025',
    kind: 'LLM app',
    pitch: 'A real-time chat assistant built entirely on Cloudflare: WebSockets on Workers, conversation memory in Durable Objects and Llama 3.3 70B on Workers AI.',
    flow: ['Pages UI', 'Worker API', 'Durable Object memory', 'Workers AI'],
    stack: ['TypeScript', 'Cloudflare Workers', 'Durable Objects', 'Workers AI'],
  },
  {
    repo: 'movie-recommendation-system',
    title: 'Production-scale movie recommendation',
    year: '2025',
    kind: 'ML systems',
    pitch: 'End-to-end recommender with automated retraining, A/B testing and real-time monitoring over 1M+ interactions.',
    flow: ['Kafka stream', 'Train', 'A/B test', 'Monitor'],
    stack: ['Python', 'Kafka', 'Docker', 'MLflow'],
  },
  {
    repo: 'slt-sgd-generalization',
    title: 'Do generalization bounds track SGD?',
    year: '2026',
    kind: 'Research',
    pitch: 'Trains linear classifiers with projected SGD on MNIST and UCI Adult and checks whether Rademacher and algorithmic-stability bounds follow the measured train-test gap, including under delayed (asynchronous) gradients.',
    flow: ['Projected SGD', 'Measure gap', 'Rademacher bound', 'Stability bound'],
    stack: ['Python', 'NumPy', 'LaTeX'],
  },
  {
    repo: 'Urban-Flood-Mitigation',
    title: 'Urban flood mitigation',
    year: '2025',
    kind: 'Geospatial ML',
    pitch: 'Flood-risk prediction with a deep neural network and random forest over QGIS layers, at 82% accuracy.',
    flow: ['QGIS layers', 'Features', 'DNN and random forest', 'Risk map'],
    stack: ['Python', 'QGIS', 'scikit-learn'],
  },
  {
    repo: 'Expense-Tracker-Prod',
    title: 'ASU expense tracker',
    year: '2026',
    kind: 'Frontend',
    pitch: 'A production-grade single-page expense tracker for ASU students with multi-user profiles, monthly budgets and D3 analytics, all stored in the browser.',
    flow: ['Add expense', 'Budget check', 'D3 analytics'],
    stack: ['React 18', 'Vite', 'D3.js', 'Context API'],
  },
  {
    repo: 'Pathfinding-Visualizer-master',
    title: 'Pathfinding visualizer',
    year: '2021',
    kind: 'Algorithms',
    pitch: 'Watch Dijkstra, A* and best-first search explore a grid side by side.',
    flow: ['Draw walls', 'Pick algorithm', 'Animate search'],
    stack: ['JavaScript'],
    demo: 'https://practical-benz-8a0ad1.netlify.app/',
    image: '/images/pathfinder.png',
  },
  {
    repo: 'SortingVisualizer-master',
    title: 'Sorting visualizer',
    year: '2021',
    kind: 'Algorithms',
    pitch: 'Animated comparison of classic sorting algorithms.',
    flow: ['Shuffle', 'Pick algorithm', 'Animate swaps'],
    stack: ['JavaScript'],
    demo: 'https://wonderful-ptolemy-bed097.netlify.app/',
    image: '/images/sorting.png',
  },
  {
    repo: 'SocialMedia-Productivity_App-master',
    title: 'SocioProd',
    year: '2021',
    kind: 'Full-stack',
    pitch: 'A productivity and social app with authentication, protected routes and deadline tracking.',
    flow: ['Sign in', 'Post', 'Track deadlines'],
    stack: ['React', 'Firebase'],
    demo: 'https://socioprod-app.web.app/',
  },
]

export const skills: { area: string; note: string; items: string[] }[] = [
  {
    area: 'Applied AI',
    note: 'Agents that are checked by code, not trusted by default.',
    items: ['LLM agents and tool use', 'Multi-agent orchestration', 'Retrieval and context engineering', 'Evaluation harnesses and benchmarks', 'Structured output and validation', 'Voice agents', 'Claude, Llama and Workers AI', 'MLflow and A/B testing', 'scikit-learn, NumPy'],
  },
  {
    area: 'Backend and distributed systems',
    note: 'The services an AI product actually runs on.',
    items: ['Python', 'FastAPI', 'Java', 'Spring Boot', 'Go', 'Kafka', 'CQRS and event sourcing', 'REST API design', 'PostgreSQL', 'MongoDB and vector search', 'Elasticsearch'],
  },
  {
    area: 'Cloud and DevOps',
    note: 'From a Dockerfile to a multi-region rollout.',
    items: ['AWS (EC2, S3, EKS, Lambda, IAM)', 'Docker', 'Kubernetes', 'Istio', 'Terraform', 'Cloudflare Workers', 'GitHub Actions', 'Jenkins', 'Argo CD', 'Prometheus', 'Grafana', 'ELK'],
  },
  {
    area: 'Frontend',
    note: 'Interfaces people can actually use.',
    items: ['TypeScript', 'React', 'Next.js', 'Angular', 'D3.js', 'HTML and CSS'],
  },
]
