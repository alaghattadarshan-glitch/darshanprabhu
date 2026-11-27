export interface TechnologyNode {
  name: string;
  description: string;
  offset: [number, number, number];
}

export interface SkillClusterData {
  id: string;
  title: string;
  shortTitle: string;
  categoryTag: string;
  position: [number, number, number];
  color: string;
  accentHex: string;
  description: string;
  technologies: TechnologyNode[];
  relatedProjectId: string;
  relatedProjectTitle: string;
  evidenceSummary: string;
}

export const CENTRAL_CORE = {
  title: 'DARSHAN PRABHU K',
  subtitle: 'AI & ENGINEERING CORE',
  tagline: 'Sapthagiri NPS University • Data Science & ML',
};

export const SKILL_CLUSTERS: SkillClusterData[] = [
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    shortTitle: 'AI & ML',
    categoryTag: 'PREDICTIVE ALGORITHMS & REGRESSION',
    position: [-2.7, 1.5, 0.3],
    color: '#00f0ff',
    accentHex: '#00f0ff',
    description:
      'Designing predictive machine learning models, quantile regression architectures, and automated hot-reloading data pipelines.',
    technologies: [
      {
        name: 'Scikit-Learn',
        description: 'Production ML pipelines, regression estimators, feature scaling, and model evaluation.',
        offset: [-0.65, 0.45, 0.2],
      },
      {
        name: 'XGBoost',
        description: 'Gradient boosted regression trees trained on historical cutoff volatility datasets.',
        offset: [0.65, 0.5, -0.15],
      },
      {
        name: 'Quantile Regression',
        description: 'Multi-percentile forecasting (P10, P50, P90) replacing static error margins with dynamic risk envelopes.',
        offset: [-0.6, -0.5, 0.1],
      },
      {
        name: 'Predictive Modeling',
        description: 'Feature engineering, variance stabilization, and zero-downtime hot-reloading pickle assets.',
        offset: [0.6, -0.55, -0.2],
      },
    ],
    relatedProjectId: 'rankpilot-kcet',
    relatedProjectTitle: 'RankPilot — KCET Counselling Intelligence',
    evidenceSummary: 'Trained 3 XGBoost Quantile Regressors for dynamic percentile cutoff forecasting with zero-downtime hot-reloading.',
  },
  {
    id: 'data-science',
    title: 'Data Science & Analytics',
    shortTitle: 'DATA SCIENCE',
    categoryTag: 'STATISTICAL PROFILING & IMPUTATION',
    position: [2.8, 1.4, 0.2],
    color: '#38bdf8',
    accentHex: '#38bdf8',
    description:
      'Statistical data profiling, condition-aware imputation algorithms, and interactive multidimensional analytical dashboards.',
    technologies: [
      {
        name: 'Python 3.12',
        description: 'Core scientific programming, vectorized computations, and automated exploratory data pipelines.',
        offset: [-0.6, 0.5, -0.1],
      },
      {
        name: 'Pandas & NumPy',
        description: 'High-performance tabular transformations, matrix operations, and group aggregations.',
        offset: [0.65, 0.45, 0.2],
      },
      {
        name: 'Plotly',
        description: 'Interactive presentation-ready visualization suites, correlation matrices, and distribution curves.',
        offset: [-0.55, -0.5, 0.15],
      },
      {
        name: 'Streamlit',
        description: 'Rapid analytical Web UI dashboards with dynamic parameter filters and live metric cards.',
        offset: [0.6, -0.5, -0.2],
      },
      {
        name: 'Group-Median Imputation',
        description: 'Condition-aware missing data imputation preserving physical meteorological correlations.',
        offset: [0.0, 0.75, 0.0],
      },
    ],
    relatedProjectId: 'climate-condition-analysis',
    relatedProjectTitle: 'Climate Condition Analysis & Dashboard',
    evidenceSummary: 'Engineered condition-aware group-median imputation preserving physical weather correlations across 1,000+ observations.',
  },
  {
    id: 'optimization',
    title: 'AI Optimization & Solvers',
    shortTitle: 'OPTIMIZATION',
    categoryTag: 'LINEAR PROGRAMMING & CONSTRAINTS',
    position: [-2.5, -1.7, -0.3],
    color: '#10b981',
    accentHex: '#10b981',
    description:
      'Mixed-Integer Linear Programming (MILP) mathematical solvers, constraint satisfaction, and equivalence graph substitution.',
    technologies: [
      {
        name: 'PuLP MILP Solver',
        description: 'Exact component portion weight linear programming minimizing macro nutrient deviation.',
        offset: [-0.6, 0.45, 0.15],
      },
      {
        name: 'Constraint Optimization',
        description: 'Strict boundary satisfaction for protein, carbs, fats, calories, budget, and prep times.',
        offset: [0.65, 0.4, -0.1],
      },
      {
        name: 'Equivalence Graphs',
        description: 'Nutritional similarity graph traversal enabling automatic replacement of out-of-stock items.',
        offset: [-0.55, -0.5, -0.15],
      },
      {
        name: 'Heuristic Triage Engine',
        description: 'Rule-based natural language emergency classification and real-time urgency priority routing.',
        offset: [0.6, -0.5, 0.2],
      },
    ],
    relatedProjectId: 'diet-corner',
    relatedProjectTitle: 'AI Diet Corner Prototype',
    evidenceSummary: 'Formulated a PuLP MILP solver to formulate meal weights to exact grams for <12 min quick-commerce darkstore delivery.',
  },
  {
    id: 'full-stack',
    title: 'Full-Stack Engineering',
    shortTitle: 'FULL-STACK',
    categoryTag: 'CONCURRENCY & MODERN ARCHITECTURE',
    position: [2.6, -1.6, -0.3],
    color: '#06b6d4',
    accentHex: '#06b6d4',
    description:
      'High-performance client-server systems, true multithreaded browser execution, and scalable asynchronous API architectures.',
    technologies: [
      {
        name: 'React & TypeScript',
        description: 'Type-safe reactive component architectures, modular custom hook state, and accessible UX.',
        offset: [-0.65, 0.45, -0.1],
      },
      {
        name: 'FastAPI (Python)',
        description: 'High-throughput asynchronous ASGI microservices with strict Pydantic v2 validation models.',
        offset: [0.6, 0.5, 0.2],
      },
      {
        name: 'Node.js & Express',
        description: 'Event-driven RESTful backends, JWT token authentication, and middleware routing.',
        offset: [-0.55, -0.5, 0.15],
      },
      {
        name: 'Web Workers',
        description: 'True off-main-thread non-blocking multithreading for concurrent algorithm racing.',
        offset: [0.65, -0.45, -0.15],
      },
    ],
    relatedProjectId: 'algoarena',
    relatedProjectTitle: 'AlgoArena — Algorithm Race Platform',
    evidenceSummary: 'Architected Web Workers multithreaded visualizers for real-time concurrent algorithm benchmarking with zero UI lag.',
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure & Systems',
    shortTitle: 'INFRASTRUCTURE',
    categoryTag: 'DATABASES & REAL-TIME DISPATCH',
    position: [0.0, 2.6, -0.7],
    color: '#34d399',
    accentHex: '#34d399',
    description:
      'Relational and document persistence layers, sub-second bidirectional WebSocket broadcasting, and edge deployments.',
    technologies: [
      {
        name: 'PostgreSQL & SQLAlchemy',
        description: 'ACID-compliant relational database modeling and transactional persistence layers.',
        offset: [-0.6, 0.45, 0.1],
      },
      {
        name: 'SQLite / SQLite3',
        description: 'Lightweight schema-driven SQL storage for fast darkstore inventory and incident records.',
        offset: [0.65, 0.45, -0.15],
      },
      {
        name: 'MongoDB Atlas',
        description: 'Distributed document store for persistent user algorithm race metrics and leaderboards.',
        offset: [-0.55, -0.45, -0.1],
      },
      {
        name: 'Socket.IO',
        description: 'Bi-directional real-time alert broadcasting for sub-second emergency response dispatch.',
        offset: [0.6, -0.5, 0.15],
      },
    ],
    relatedProjectId: 'emergency-crisis',
    relatedProjectTitle: 'Smart Emergency Response System',
    evidenceSummary: 'Built sub-second bi-directional Socket.IO alert broadcasting and staff lifecycle dispatch pipelines.',
  },
];

