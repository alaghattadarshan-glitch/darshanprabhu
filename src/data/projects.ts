export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: 'AI & GenAI' | 'Machine Learning' | 'Data Science' | 'Full-Stack' | 'Real-Time Systems';
  featured: boolean;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: {
    frontend?: string[];
    backend?: string[];
    ai_ml?: string[];
    database?: string[];
    tools?: string[];
  };
  githubUrl: string;
  liveDemoUrl?: string;
  image?: string;
  architecture?: string[];
  metrics?: string[];
}

export const PROJECTS: Project[] = [
  {
    id: 'diet-corner',
    number: '01',
    title: 'AI Diet Corner Prototype',
    subtitle: 'Blinkit-Style Quick Commerce Personalized Nutrition Engine',
    category: 'AI & GenAI',
    featured: true,
    description: 'An AI-powered personalized nutrition feature integrated into quick-commerce dark store infrastructure, delivering custom macro-portioned meals in under 12 minutes with zero kitchen footprint.',
    problem: 'Standard food delivery services offer fixed menu items that fail to hit personal macro targets (protein, carbs, fats, calories), accommodate complex allergen exclusions, or deliver in under 15 minutes.',
    solution: 'Formulates meal portion weights down to exact grams using a PuLP Mixed-Integer Linear Programming (MILP) solver, leveraging darkstore inventory and simple prep tiers (Tiers 0, 1, 1.5) for rapid assembly.',
    features: [
      'Quick Commerce Native Dark Store fulfillment model (<12 min delivery)',
      'PuLP Mixed-Integer Linear Programming (MILP) solver for precise gram-level portion optimization',
      'Live Stock-out Detection & Equivalence Graph Auto-Substitution (e.g., Paneer → Tofu)',
      'User Allergen & Dietary Exclusions (Veg, Vegan, Non-Veg)',
      'Personalized Menu Repetition Penalty to prevent meal fatigue',
      'Standardized Darkstore Kitchen Prep Ticketing',
      'Warehouse Inventory Demand Forecasting based on active subscriptions'
    ],
    technologies: {
      frontend: ['React', 'Vite', 'Tailwind CSS v3', 'React Router v7', 'Lucide Icons'],
      backend: ['Python 3.12', 'FastAPI', 'PuLP Solver', 'Pydantic v2'],
      database: ['SQLite (schema.sql & seed.sql)'],
      ai_ml: ['PuLP MILP Optimization', 'Equivalence Graph Scoring', 'Demand Forecasting']
    },
    githubUrl: 'https://github.com/alaghattadarshan-glitch/diet-corner',
    architecture: [
      'Frontend (React/Vite) <-> FastAPI API Routes <-> PuLP MILP Solver <-> SQLite DB'
    ],
    metrics: [
      '<12 Min Delivery Target',
      'Gram-Precision Macro Solver',
      'Zero Kitchen Footprint'
    ]
  },
  {
    id: 'rankpilot-kcet',
    number: '02',
    title: 'RankPilot — KCET Counselling Intelligence',
    subtitle: 'AI/ML Cutoff Prediction & Seat Matrix Risk Analyzer',
    category: 'Machine Learning',
    featured: false,
    description: 'An AI and ML-powered counselling intelligence platform guiding Karnataka CET (KCET) students through college selection using XGBoost Quantile Regression.',
    problem: 'Traditional CET cutoff prediction tools rely on crude static +/- margins that fail to capture historical seat volatility or seat matrix availability risks.',
    solution: 'Trains 3 separate XGBoost Regressors (10th, 50th, 90th percentiles) to forecast dynamic expected ranges and flags high-risk option choices with low seating capacity.',
    features: [
      'XGBoost Quantile Regression models trained on historical KEA cutoff volatility',
      'Seat Matrix Intelligence flagging high-risk choices (≤3 seats available statewide)',
      'One-click KEA-compliant Option Entry PDF Export via jsPDF',
      'Automated data ingestion pipeline with zero-downtime hot-reloading ML models'
    ],
    technologies: {
      frontend: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Lucide React', 'jsPDF'],
      backend: ['Python', 'FastAPI', 'XGBoost', 'Scikit-Learn', 'Pandas', 'SQLAlchemy'],
      database: ['PostgreSQL', 'SQLite'],
      ai_ml: ['XGBoost Quantile Regression', 'Scikit-Learn', 'Data Analytics']
    },
    githubUrl: 'https://github.com/alaghattadarshan-glitch/rankpilot-kcet',
    liveDemoUrl: 'https://frontend-flax-two-sacac9j6ii.vercel.app',
    metrics: [
      '10th, 50th, 90th Percentile Dynamic Prediction Ranges',
      'Automated Hot-Reload ML Model Updates'
    ]
  },
  {
    id: 'algoarena',
    number: '03',
    title: 'AlgoArena — Algorithm Race Platform',
    subtitle: 'High-Concurrency Real-Time Algorithm Visualizer & Benchmarking Engine',
    category: 'Full-Stack',
    featured: false,
    description: 'A high-performance full-stack web application for real-time visualization, concurrent racing, and comparative analysis of algorithms.',
    problem: 'Traditional algorithm visualizers run on the main JavaScript thread, locking the UI during large dataset sorting or graph traversal.',
    solution: 'Built with Web Workers for true multithreaded concurrency, enabling side-by-side benchmarking on large datasets with live execution timelines and metrics.',
    features: [
      'Real-time side-by-side algorithm race visualizers',
      'Web Workers for off-main-thread non-blocking execution',
      'Complete JWT user authentication system & persistent user stats',
      'Cyberpunk Glassmorphism UI with neon gradients and smooth Framer Motion animations',
      'Global leaderboard and execution timeline analytics'
    ],
    technologies: {
      frontend: ['React', 'Vite', 'Tailwind CSS v4', 'Framer Motion', 'Zustand', 'Web Workers'],
      backend: ['Node.js', 'Express', 'Socket.IO'],
      database: ['MongoDB Atlas'],
      tools: ['JWT', 'Socket.IO Client']
    },
    githubUrl: 'https://github.com/alaghattadarshan-glitch/algoarena',
    liveDemoUrl: 'https://github.com/alaghattadarshan-glitch/algoarena',
    metrics: [
      'True Concurrency via Web Workers',
      'Microsecond Execution Timelines'
    ]
  },
  {
    id: 'climate-condition-analysis',
    number: '04',
    title: 'Climate Condition Analysis & Dashboard',
    subtitle: 'Python Data Preprocessing, Statistical Modeling & Interactive Visualizations',
    category: 'Data Science',
    featured: false,
    description: 'An interactive Python data analysis and visualization dashboard for weather datasets with physical meteorologically consistent rules.',
    problem: 'Raw weather observation datasets often contain missing values and duplicates that distort climate trends if cleaned using simple global medians.',
    solution: 'Applies condition-aware group-median imputation (filling missing values based on specific weather condition medians) to maintain physical realism before statistical graphing.',
    features: [
      'Condition-aware group-median imputation preserving physical weather correlations',
      'Descriptive statistical analysis & correlation heatmaps',
      'Interactive Streamlit Web UI Dashboard (`dashboard.py`)',
      'GitHub Pages static WASM entrypoint (`index.html`)'
    ],
    technologies: {
      frontend: ['Streamlit', 'Plotly', 'HTML5 WASM'],
      backend: ['Python 3', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
      ai_ml: ['Statistical Modeling', 'Group-Median Imputation']
    },
    githubUrl: 'https://github.com/alaghattadarshan-glitch/climate-condition-analysis',
    liveDemoUrl: 'https://alaghattadarshan-glitch.github.io/climate-condition-analysis/',
    metrics: [
      '1,000+ Climate Observation Records',
      '5 Presentation-Ready Visualization Suites'
    ]
  },
  {
    id: 'emergency-crisis',
    number: '05',
    title: 'Smart Emergency Response System',
    subtitle: 'Real-Time Hospitality Crisis Reporting & AI Triage Dispatch',
    category: 'Real-Time Systems',
    featured: false,
    description: 'A real-time crisis reporting platform for hospitality environments enabling instant distress alerts and automated AI priority triage.',
    problem: 'In emergency situations, manual report routing causes delays in dispatching appropriate security or medical personnel.',
    solution: 'Leverages Socket.IO for sub-second alert broadcasting and an AI rule-based natural language triage engine to prioritize incident urgency.',
    features: [
      'Real-time bi-directional Socket.IO alert broadcasting',
      'AI Smart Triage (rule-based NLP emergency classification)',
      'Staff monitoring dashboard with status lifecycle management',
      'Persistent SQLite incident record storage'
    ],
    technologies: {
      frontend: ['HTML5', 'CSS3', 'JavaScript', 'Socket.IO Client'],
      backend: ['Node.js', 'Express', 'Socket.IO'],
      database: ['SQLite3'],
      ai_ml: ['Rule-Based NLP Triage Engine']
    },
    githubUrl: 'https://github.com/alaghattadarshan-glitch/Emergency_crisis',
    liveDemoUrl: 'https://emergencycrisis.vercel.app',
    metrics: [
      'Sub-Second Real-Time Alert Dispatch',
      'Automated High/Medium/Low Priority Classification'
    ]
  },
  {
    id: 'fitly',
    number: '06',
    title: 'FITLY — Universal Sizing Intelligence',
    subtitle: 'Cross-Brand Fit Recommendation Engine & Body Silhouette Platform',
    category: 'Full-Stack',
    featured: false,
    description: 'A production-grade fashion technology platform engineered to permanently eliminate clothing size guesswork. Users enter body dimensions or scan silhouettes to compute precise garment sizes across global retailers including Zara, H&M, Nike, and Uniqlo.',
    problem: 'Sizing inconsistency across fashion brands results in 30-40% e-commerce return rates, mismatched vanity sizing, and high shopper uncertainty.',
    solution: 'Constructs an encrypted universal silhouette profile and cross-maps dimensional body measurements (circumference vs flat-width) against official multi-tier verified brand technical garment specifications.',
    features: [
      'Encrypted Universal Silhouette Profile mapping one body across every brand',
      'MediaPipe Vision AI for automated pose estimation and body measurement detection',
      'Strict measurement dimensionality separation (garment circumference vs seam-to-seam flat width)',
      'Four-tier data provenance verification lifecycle (verified, pending_review, unverified, rejected)',
      'Modern web architecture powered by Next.js 16 App Router, Turbopack, and TypeScript 5',
      'Serverless persistence via Neon PostgreSQL, Upstash Redis caching, and Clerk / Supabase Auth'
    ],
    technologies: {
      frontend: ['Next.js 16', 'React 19', 'TypeScript 5', 'Tailwind CSS v4', 'Lucide Icons'],
      backend: ['Node.js', 'Next.js Server Actions', 'Clerk Auth', 'Supabase SSR'],
      database: ['Neon Serverless PostgreSQL', 'Upstash Redis'],
      ai_ml: ['MediaPipe Tasks Vision', 'Sizing Fit Recommendation Algorithm']
    },
    githubUrl: 'https://github.com/alaghattadarshan-glitch/fitly',
    liveDemoUrl: 'https://github.com/alaghattadarshan-glitch/fitly',
    metrics: [
      '8+ Global Fashion Brands Calibrated',
      'Sub-Millimeter Measurement Precision',
      'Zero Sizing Guesswork'
    ]
  }
];
