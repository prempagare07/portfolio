export const profile = {
  name: 'Prem Pagare',
  fullName: 'Prem Mahendra Pagare',
  role: 'Applied AI engineer',
  focus: 'LLM agents and agent swarms, retrieval and evaluation, on backends built to be secure and scalable',
  location: 'Tempe, Arizona (open to relocation)',
  status: 'Looking for applied AI and ML engineering internships and co-ops',
  email: 'prem.pagare2000@gmail.com',
  github: 'https://github.com/prempagare07',
  linkedin: 'https://www.linkedin.com/in/prempagare007/',
  // Web3Forms keys are public client keys by design. Override with NEXT_PUBLIC_WEB3FORMS_KEY.
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '07a72588-b1a8-46c3-be2a-74a9446859f3',
}

export type Span = {
  id: string
  kind: 'education' | 'work'
  title: string
  org: string
  place: string
  start: string // YYYY-MM
  end: string // YYYY-MM, or 'present'
  summary: string
  points: string[]
  /** Organization logo in /public/logos, shown on a white tile. */
  logo: { src: string; alt: string; wide?: boolean; full?: boolean }
  /** One headline number for the role. */
  metric: { value: string; label: string }
  tags: string[]
}

/** Newest first. */
export const career: Span[] = [
  {
    id: 'aws-teaching',
    kind: 'work',
    title: 'Teaching Fellow, AWS Cloud',
    org: 'ASU Learning Enterprise',
    place: 'Tempe, Arizona',
    start: '2026-05',
    end: 'present',
    summary: 'Teach AWS cloud fundamentals to students preparing for the AWS Certified Cloud Practitioner exam.',
    logo: { src: '/logos/asu.png', alt: 'Arizona State University logo', wide: true },
    metric: { value: '60+', label: 'students each week' },
    tags: ['AWS', 'IAM', 'VPC', 'Lambda', 'DynamoDB', 'CloudWatch'],
    points: [
      'Lead weekly recitations for 60+ students covering IAM, VPC, EC2, Lambda, S3, RDS, DynamoDB and CloudWatch.',
      'Run hands-on labs that deploy full-stack AWS apps, and help students debug real IAM and VPC networking issues.',
      'Grade and give feedback in online cloud systems courses with 200 to 1,000+ learners.',
    ],
  },
  {
    id: 'visa-research',
    kind: 'work',
    title: 'Research Aide',
    org: 'VISA Research Lab, Arizona State University',
    place: 'Tempe, Arizona',
    start: '2026-04',
    end: '2026-08',
    summary: 'Built a multi-agent LLM system that explains why business processes fail and what would fix them.',
    logo: { src: '/logos/visa-lab.png', alt: 'VISA Research Laboratory logo', full: true },
    metric: { value: '7', label: 'tool-calling APIs' },
    tags: ['Python', 'LangGraph', 'ReAct', 'Pydantic', 'LLM-as-judge', 'Multi-agent'],
    points: [
      'Designed agents in Python with LangGraph, ReAct and Pydantic, using 7 tool-calling APIs for root-cause analysis, what-if simulation and ranked fixes, evaluated with LLM-as-judge.',
      'Built a stateful digital twin of a real business process from BPIC 2020 event logs, with 5 indexed data stores and anomaly detection, so every agent answer is grounded in real event-log statistics instead of hallucinated.',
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
    summary: 'Research in NLP and multi-agent LLM systems. GPA 4.00.',
    logo: { src: '/logos/asu.png', alt: 'Arizona State University logo', wide: true },
    metric: { value: '4.00', label: 'GPA' },
    tags: ['Agentic AI', 'NLP', 'Statistical ML', 'Cloud computing'],
    points: [
      'Coursework: Agentic AI, NLP, Statistical Machine Learning, Data Mining, Cloud Computing, Data Processing at Scale.',
      'Agentic AI capstone: led the team that built BYTE (Best Project Presentation Award), and acted as stakeholder for a second team building my SOC alert-triage agent proposal.',
    ],
  },
  {
    id: 'edgeverve',
    kind: 'work',
    title: 'Member of Technical Staff',
    org: 'EdgeVerve Systems (Infosys)',
    place: 'Bangalore, India',
    start: '2022-07',
    end: '2025-08',
    summary: 'Helped move Finacle core banking, used by leading banks in 130+ countries, from a legacy monolith to cloud-native SaaS.',
    logo: { src: '/logos/edgeverve.png', alt: 'EdgeVerve logo' },
    metric: { value: '63%', label: 'fewer failed deployments' },
    tags: ['Java', 'Spring Boot', 'Kafka', 'Kubernetes', 'Istio', 'CQRS'],
    points: [
      'Designed 4 RESTful microservices and 2 internal libraries in Java, Clojure and Spring Boot on Docker and Kubernetes, test-first, and secured service traffic with JWT/OAuth2, ABAC and mTLS on an Istio service mesh.',
      'Implemented CQRS and event sourcing on EventStoreDB and Kafka: 99.99% event durability, 30% faster state recovery and immutable audit logs.',
      'Cut critical deployment failures by 63% and sped up releases by 25% by automating CI/CD with SAST, SCA and DAST scans and ELK observability (Jenkins, GitHub Actions, Argo CD, Prometheus, Grafana).',
      'Used AI coding tools (Cursor, Copilot) daily for about 2x productivity, and led peer code reviews and technical docs.',
      'Mentored 8+ junior engineers, led sprint planning and releases, and earned the "Crusader of the Team" award.',
    ],
  },
  {
    id: 'vnit',
    kind: 'education',
    title: 'B.Tech., Computer Science and Engineering',
    org: 'Visvesvaraya National Institute of Technology',
    place: 'Nagpur, India',
    start: '2018-07',
    end: '2022-05',
    summary: 'Data structures and algorithms, operating systems, distributed systems and computer networks.',
    logo: { src: '/logos/vnit.png', alt: 'Visvesvaraya National Institute of Technology emblem' },
    metric: { value: '25,000+', label: 'festival participants' },
    tags: ['Algorithms', 'Operating systems', 'Distributed systems', 'Networks'],
    points: [
      'Coordinated AXIS, central India\'s largest technical festival, with 30+ events and 25,000+ participants.',
    ],
  },
]

export type Project = {
  /** GitHub repo name. Omit for work without a public repo, and set id instead. */
  repo?: string
  id?: string
  award?: string
  title: string
  year: string
  kind: string
  pitch: string
  flow: string[]
  stack: string[]
  demo?: string
  /** What Prem did, when the project was a team effort. */
  role?: string
  /** Real screenshots set ui: true. Photos come from Unsplash. */
  image: { src: string; alt: string; ui?: boolean }
}

/** Hand-written highlights. Everything else on GitHub is listed live below these. */
export const featured: Project[] = [
  {
    repo: 'Adaptive-Context-for-LLM-Based-Software-Debugging',
    image: { src: 'https://images.unsplash.com/photo-1518773553398-650c184e0bb3', alt: 'A monitor showing source code' },
    award: 'Best Project Presentation, ASU CSE 598 Agentic AI',
    title: 'BYTE: adaptive context for LLM debugging',
    year: '2026',
    kind: 'Context engineering and hybrid RAG',
    pitch: 'Static RAG debuggers pull code once and hope the bug is in there. BYTE is a LangGraph agent that engineers its own context: it blends BM25 keyword search, ChromaDB semantic search, exact symbol lookup and call-graph prefetch, goes looking for the code it is missing, stays inside a token budget, and runs the real tests to prove each fix. Same model, same real open-source bugs: the static baseline fixed 0 of 6, BYTE fixed 4.',
    role: 'Led the team and built the agent\'s core: the tool-calling loop, the fix check that runs failing and related tests and feeds failures back, a small-model-investigates, large-model-fixes setup that solved a multi-file bug with about 3.7x fewer tokens, and the evaluation against the baseline.',
    flow: ['Hybrid retrieval', 'Ask for missing code', 'Compress and pack to budget', 'Propose fix', 'Run tests and retry'],
    stack: ['Python', 'LangGraph', 'BM25', 'ChromaDB', 'Call-graph analysis', 'pytest', 'Token budgeting'],
  },
  {
    repo: 'way-out',
    image: { src: 'https://images.unsplash.com/photo-1615092296061-e2ccfeb2f3d6', alt: 'Wildfire burning across a hillside at dusk' },
    title: 'Way Out',
    year: '2026',
    kind: 'Voice AI platform',
    pitch: 'Finds people who cannot leave a wildfire evacuation zone on their own and matches each one with a neighbor\'s car or an agency van. A voice agent calls every home at once, and Claude turns each call into a structured ride request, with a rule parser as fallback.',
    flow: ['Zone goes to SET', 'Call every home', 'Live census', 'Plan pickups by fire deadline', 'Driver accepts'],
    stack: ['Python', 'FastAPI', 'MongoDB Atlas', 'Next.js', 'deck.gl', 'Claude', 'Vercel', 'Render'],
  },
  {
    repo: 'margin',
    image: { src: 'https://images.unsplash.com/photo-1435527173128-983b87201f4d', alt: 'An open monthly planner on a wooden desk' },
    title: 'Margin',
    year: '2026',
    kind: 'Multi-agent system',
    award: 'Winner, LA Hacks 2026',
    pitch: 'A five-agent AI chief of staff for students. I built the orchestrator that plans the week, triages email and Slack, and sends a daily SMS brief, with every calendar write held for approval.',
    flow: ['Orchestrator', 'Academic agent', 'Inbox agent', 'Planner agent', 'Approval-first writes'],
    stack: ['Python', 'LangGraph', 'FastAPI', 'Fetch.ai uAgents', 'Google APIs', 'Stripe'],
  },
  {
    repo: 'soc-triage-agent',
    image: { src: 'https://images.unsplash.com/photo-1662638600476-d563fffbb072', alt: 'A desk with several monitors in a dark operations room' },
    title: 'SOC alert-triage agent',
    year: '2026',
    kind: 'Agentic AI, as stakeholder',
    pitch: 'A tier-1 security analyst agent for Windows alerts from real attack logs. It maps each alert to a MITRE ATT&CK tactic, sets severity through a fixed policy, backs every claim with quoted evidence and leaves containment to a human.',
    role: 'My proposal, built by another capstone team with me as the stakeholder: I ran the meetings, set scope and success metrics, reviewed their PRs and milestone reports, and gave feedback.',
    flow: ['Enrich', 'Decide', 'Defend with evidence', 'Verify in code', 'Human-approved action'],
    stack: ['Python', 'LLM tool use', 'Sysmon', 'MITRE ATT&CK', 'Evaluation harness'],
  },
  {
    repo: 'jobpilot',
    image: { src: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d', alt: 'A person working on a laptop' },
    title: 'JobPilot',
    year: '2026',
    kind: 'AI automation',
    pitch: 'AI-powered job application automation: scrapes postings, tailors the resume to each one, fills the forms and submits.',
    flow: ['Scrape', 'Tailor resume', 'Fill forms', 'Submit'],
    stack: ['Python', 'LLMs', 'Browser automation'],
  },
  {
    repo: 'Cloudflare_Assignment',
    image: { src: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31', alt: 'Network cables in a data center' },
    title: 'Serverless AI chat assistant',
    year: '2025',
    kind: 'LLM app',
    pitch: 'A real-time chat assistant built entirely on Cloudflare: WebSockets on Workers, conversation memory in Durable Objects and Llama 3.3 70B on Workers AI.',
    flow: ['Pages UI', 'Worker API', 'Durable Object memory', 'Workers AI'],
    stack: ['TypeScript', 'Cloudflare Workers', 'Durable Objects', 'Workers AI'],
  },
  {
    id: 'elastic-face-recognition',
    image: { src: 'https://images.unsplash.com/photo-1695902173528-0b15104c4554', alt: 'Close-up portrait of a face against a dark background' },
    title: 'Elastic face recognition service',
    year: '2026',
    kind: 'ML systems on AWS',
    pitch: 'A face recognition service that handles 1,000+ concurrent requests at under 3 seconds each, with a custom autoscaler that grows from 0 to 15 EC2 instances and back.',
    flow: ['Upload', 'SQS queue', 'Autoscaled PyTorch workers', 'Results in DynamoDB'],
    stack: ['Python', 'Flask', 'PyTorch', 'AWS EC2', 'S3', 'SQS', 'DynamoDB'],
  },
  {
    id: 'federated-learning-iot',
    image: { src: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48', alt: 'A circuit board seen from above' },
    title: 'Federated learning on AWS IoT edge',
    year: '2026',
    kind: 'Distributed ML',
    pitch: 'Trained a CNN across 10 distributed edge workers to 97%+ accuracy in 5 rounds, without ever moving the training data to a central server.',
    flow: ['Edge workers train', 'Send weights over MQTT', 'Aggregate', 'Broadcast new model'],
    stack: ['Python', 'AWS Greengrass', 'Lambda', 'EC2', 'S3', 'MQTT'],
  },
  {
    repo: 'movie-recommendation-system',
    image: { src: 'https://images.unsplash.com/photo-1485095329183-d0797cdc5676', alt: 'An audience in a dark cinema facing the screen' },
    title: 'Production-scale movie recommendation',
    year: '2025',
    kind: 'ML systems',
    pitch: 'End-to-end recommender with automated retraining, A/B testing and real-time monitoring over 1M+ interactions.',
    flow: ['Kafka stream', 'Train', 'A/B test', 'Monitor'],
    stack: ['Python', 'Kafka', 'Docker', 'MLflow'],
  },
  {
    repo: 'slt-sgd-generalization',
    image: { src: 'https://images.unsplash.com/photo-1635372722656-389f87a941b7', alt: 'A blackboard covered in equations' },
    title: 'Do generalization bounds track SGD?',
    year: '2026',
    kind: 'Research',
    pitch: 'Trains linear classifiers with projected SGD on MNIST and UCI Adult and checks whether Rademacher and algorithmic-stability bounds follow the measured train-test gap, including under delayed (asynchronous) gradients.',
    flow: ['Projected SGD', 'Measure gap', 'Rademacher bound', 'Stability bound'],
    stack: ['Python', 'NumPy', 'LaTeX'],
  },
  {
    repo: 'Urban-Flood-Mitigation',
    image: { src: 'https://images.unsplash.com/photo-1772729489726-fa06d98b7181', alt: 'A car driving through a flooded city street' },
    title: 'Urban flood mitigation',
    year: '2025',
    kind: 'Geospatial ML',
    pitch: 'Flood-risk prediction with a deep neural network and random forest over QGIS layers, at 82% accuracy.',
    flow: ['QGIS layers', 'Features', 'DNN and random forest', 'Risk map'],
    stack: ['Python', 'QGIS', 'scikit-learn'],
  },
  {
    repo: 'Expense-Tracker-Prod',
    image: { src: 'https://images.unsplash.com/photo-1772588627342-5ec373e236d8', alt: 'Hands holding receipts beside a calculator and laptop' },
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
    image: { src: '/images/pathfinder.png', alt: 'Pathfinding visualizer showing a search across a grid', ui: true },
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
    image: { src: '/images/sorting.png', alt: 'Sorting visualizer mid-sort with colored bars', ui: true },
  },
  {
    repo: 'SocialMedia-Productivity_App-master',
    image: { src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c', alt: 'A team working together on laptops' },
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
    items: ['LLM agents and tool calling', 'LangGraph, LangChain, ReAct', 'Agent swarms and multi-agent orchestration', 'Guardrails and prompt-injection defense', 'RAG and ChromaDB', 'LLM evaluation and LLM-as-judge', 'Pydantic structured output', 'Prompt engineering', 'PyTorch, TensorFlow', 'Federated learning'],
  },
  {
    area: 'Backend and distributed systems',
    note: 'The services an AI product actually runs on.',
    items: ['Python, Java, Go, C/C++, Clojure', 'FastAPI, Spring Boot, Flask', 'Microservices, REST, gRPC, GraphQL', 'Kafka and horizontal scaling', 'CQRS and event sourcing', 'OAuth2, JWT, ABAC and mTLS', 'PostgreSQL, Redis, MongoDB', 'DynamoDB, EventStoreDB'],
  },
  {
    area: 'Cloud and DevOps',
    note: 'I teach AWS, and have run it in production.',
    items: ['AWS (EC2, EKS, S3, Lambda, RDS, SQS)', 'GCP', 'Kubernetes, Helm, Istio', 'Docker', 'Terraform', 'Argo CD, Jenkins, GitHub Actions', 'Prometheus, Grafana, ELK, Dynatrace', 'Linux'],
  },
  {
    area: 'Frontend and ways of working',
    note: 'Interfaces people can use, shipped by teams that move fast.',
    items: ['TypeScript, React, Next.js', 'Angular, D3.js', 'TDD', 'Agile and sprint planning', 'Code review and mentoring', 'Cursor, Codex, Copilot'],
  },
]

export const projectId = (p: Project) => `project-${p.id ?? p.repo}`
