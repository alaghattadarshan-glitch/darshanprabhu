# Darshan Prabhu K — Professional Portfolio Content

> **Source of Truth**: Verified from GitHub Profile ([alaghattadarshan-glitch](https://github.com/alaghattadarshan-glitch)) & Local Repository Context.

---

## 👤 Personal & Professional Profile

- **Name**: Darshan Prabhu K
- **Institution**: Sapthagiri NPS University
- **Role / Identity**: Aspiring Data Scientist, Data Analyst & Full-Stack Engineer
- **Core Philosophy**: Building a rigorous full-stack engineering foundation to master end-to-end data pipelines, AI models, and real-world software architecture.
- **GitHub Profile**: [https://github.com/alaghattadarshan-glitch](https://github.com/alaghattadarshan-glitch)
- **Live Portfolio (Previous)**: [https://darshanprabhu.vercel.app](https://darshanprabhu.vercel.app)
- **Local Assets**:
  - Profile Image: `assets /image/WhatsApp Image 2026-09-01 at 20.33.41 (1).jpeg`
  - Resume: `assets /resume /Darshan_Prabhu_K_Resume (1).pdf`

---

## 🛠️ Unified Technology Stack

### Artificial Intelligence & Machine Learning
- **Frameworks & Solvers**: XGBoost, Scikit-Learn, PuLP (MILP Optimization), Rule-Based Natural Language Triage Engines
- **Data Science & Analytics**: Python 3.12, Pandas, NumPy, Plotly, Streamlit, Matplotlib, Seaborn
- **AI Domains**: Agentic AI, Quantile Regression, Constrained Optimization, Prompt Engineering

### Full-Stack & Engineering
- **Languages**: Python, JavaScript, TypeScript, Java, C++, SQL, HTML5, CSS3
- **Frontend Frameworks**: React, Vite, Tailwind CSS (v3 & v4), Framer Motion, Zustand, Lucide React
- **Backend Frameworks**: FastAPI (Asynchronous Python), Node.js, Express, Socket.IO (WebSockets)
- **Databases & ORM**: PostgreSQL, SQLite / SQLite3, MongoDB Atlas, SQLAlchemy
- **Concurrency & Web APIs**: Web Workers, WebSockets, REST APIs, JSON Web Tokens (JWT)
- **Cloud & Deployment**: Vercel (Edge Frontend), Render (Cloud Backend), Docker/Render Manifests

---

## 🏆 Featured Projects (Selected Portfolio Selection)

---

### 1. 🌟 PRIMARY FEATURED PROJECT: AI Diet Corner Prototype (`diet-corner`)

- **Title**: AI Diet Corner — Quick Commerce Personalized Nutrition Engine
- **Category**: Artificial Intelligence / Data Science Optimization / GenAI / Full-Stack
- **GitHub Repository**: [https://github.com/alaghattadarshan-glitch/diet-corner](https://github.com/alaghattadarshan-glitch/diet-corner)
- **Live Demo**: Local Prototype (FastAPI backend + Vite React frontend)
- **Status**: Complete & Verified Functional Prototype
- **Suitability**: Exceptional — Primary Featured Project

#### 📌 Overview
AI Diet Corner is an AI-powered personalized nutrition engine integrated directly into a **Blinkit-style quick-commerce dark store infrastructure**. It solves the problem of rigid food delivery menus by enabling custom, macro-accurate (protein, carbs, fats, calories) meal preparation and delivery in **under 12 minutes**.

#### 🎯 Problem & Solution
- **Problem**: Traditional food delivery services offer static menu items with fixed portion sizes that fail to meet individual daily macro targets, dietary restrictions, or allergen safety rules, while taking 30–45 minutes to fulfill.
- **Solution**: Operates out of existing quick-commerce dark store warehouses using delivery runners. Formulates meal component weights down to exact grams using a **PuLP Mixed-Integer Linear Programming (MILP) solver**, while constraining preparation to simple prep tiers (Tiers 0, 1, 1.5) for a zero-kitchen-footprint delivery model.

#### ⚙️ Technical Architecture & Key Features
1. **PuLP MILP Solver Engine**: Solves exact ingredient grammage to minimize macro deviation from user targets (Protein, Carbs, Fat, Calories, Budget).
2. **Equivalence Graph & Auto-Substitution**: Swaps out-of-stock items (e.g., Air-Fried Fresh Paneer $\rightarrow$ Air-Fried Organic Tofu) using nutritional similarity metrics and re-runs macro constraint calculations.
3. **Inventory & Allergy Filtering**: Excludes out-of-stock dark store stock and automatically filters out user allergens and dietary profiles (Veg, Vegan, Non-Veg).
4. **Personalized Repetition Penalty**: Algorithmic penalty applied to recently ordered meals to encourage menu variety.
5. **Darkstore Ticketing Engine**: Generates standardized kitchen prep checklists for rapid order assembly by darkstore staff.
6. **Demand & Stock Forecasting**: Predicts future warehouse inventory usage based on active subscriber meal plans to prevent stock-outs.

#### 💻 Technology Stack
- **Frontend**: React, Vite, Tailwind CSS v3, React Router v7, Lucide Icons
- **Backend**: Python 3.12, FastAPI, PuLP Optimization Solver, Pydantic v2
- **Database**: SQLite (schema.sql & seed.sql)

---

### 2. ⚡ RankPilot — KCET Counselling Intelligence Platform (`rankpilot-kcet`)

- **Title**: RankPilot — KCET Counselling Intelligence Platform
- **Category**: Machine Learning / Data Science / Full-Stack Development
- **GitHub Repository**: [https://github.com/alaghattadarshan-glitch/rankpilot-kcet](https://github.com/alaghattadarshan-glitch/rankpilot-kcet)
- **Live Demo**: [https://frontend-flax-two-sacac9j6ii.vercel.app](https://frontend-flax-two-sacac9j6ii.vercel.app)
- **Status**: Complete & Deployed
- **Suitability**: Highly Recommended

#### 📌 Overview
An AI/ML-driven counselling guidance platform designed for Karnataka CET (KCET) engineering aspirants to navigate college seat allotment cutoff volatility.

#### 🎯 Key Features & Technical Innovation
- **XGBoost Quantile Regression**: Replaces crude static margins with 3 separate trained XGBoost Regressors (10th, 50th, and 90th percentiles) to forecast dynamic cutoff percentile ranges based on historical KEA data.
- **Seat Matrix Intelligence**: Integrates real seating capacity data to flag high-risk choices ($\le 3$ available seats statewide).
- **KEA Option Entry PDF Export**: One-click generation of KEA-formatted choice entry lists using `jsPDF`.
- **Automated Data Pipeline**: Background pipeline ingests updated KEA CSVs, retrains ML models, and hot-reloads `.pkl` assets without backend downtime.

#### 💻 Technology Stack
- **Backend**: Python, FastAPI, XGBoost, Scikit-Learn, Pandas, SQLAlchemy, PostgreSQL / SQLite
- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Lucide React, jsPDF
- **Deployment**: Vercel (Frontend), Render (Backend via `render.yaml`)

---

### 3. 🏎️ AlgoArena — Real-Time Algorithm Race Platform (`algoarena`)

- **Title**: AlgoArena — Interactive Algorithm Race & Benchmarking Arena
- **Category**: Full-Stack / Concurrency / Data Structures & Algorithms
- **GitHub Repository**: [https://github.com/alaghattadarshan-glitch/algoarena](https://github.com/alaghattadarshan-glitch/algoarena)
- **Live Demo**: Production-ready deployment setup (Vercel & Render)
- **Status**: Complete & Verified
- **Suitability**: Highly Recommended

#### 📌 Overview
A high-performance full-stack web application designed for real-time visualization and comparative benchmarking of sorting, searching, graph, and dynamic programming algorithms.

#### 🎯 Key Features & Technical Innovation
- **True Concurrency via Web Workers**: Executes algorithms off the main thread in separate Web Workers for true concurrent multithreading and accurate microsecond benchmarking on large datasets.
- **Cyberpunk UI Aesthetic**: Glassmorphism, neon color scheme, interactive race arenas, and Framer Motion animations.
- **Real-Time WebSockets & Authentication**: Socket.IO integration, complete JWT authentication, and global user leaderboards with execution timeline stats.

#### 💻 Technology Stack
- **Frontend**: React, Vite, Tailwind CSS v4, Framer Motion, Zustand, Socket.IO Client, Web Workers
- **Backend**: Node.js, Express, MongoDB Atlas, Socket.IO
- **Assets**: `bst_traversal_diagram.png`

---

### 4. 📊 Climate Condition Analysis & Interactive Dashboard (`climate-condition-analysis`)

- **Title**: Climate Condition Analysis & Interactive Weather Dashboard
- **Category**: Data Science / Data Analysis & Visualization
- **GitHub Repository**: [https://github.com/alaghattadarshan-glitch/climate-condition-analysis](https://github.com/alaghattadarshan-glitch/climate-condition-analysis)
- **Live Demo**: GitHub Pages Entrypoint (`index.html` via Streamlit WASM)
- **Status**: Complete & Verified
- **Suitability**: Highly Recommended

#### 📌 Overview
An end-to-end Python data analysis and visualization dashboard analyzing multi-year weather datasets with meteorologically consistent physical rules.

#### 🎯 Key Features & Technical Innovation
- **Condition-Aware Group-Median Imputation**: Smart missing value cleaning that imputes missing values based on specific weather condition medians (e.g. Rainy day median vs Sunny day median), maintaining physical realism.
- **Dynamic Interactive Dashboards**: Built with Streamlit (`dashboard.py`) and Plotly for real-time exploratory data analysis.
- **Generated Visual Asset Suite**: 5 presentation-ready charts (`correlation_heatmap.png`, `humidity_analysis.png`, `rainfall_analysis.png`, `temperature_trend.png`, `weather_distribution.png`).

#### 💻 Technology Stack
- **Tech Stack**: Python, Pandas, NumPy, Plotly, Streamlit, Matplotlib, Seaborn, HTML5 / Pyodide

---

### 5. 🚨 Smart Emergency Response System (`Emergency_crisis`)

- **Title**: Smart Emergency Response System — Real-Time Crisis Reporting Platform
- **Category**: Full-Stack / Real-Time Systems / AI Triage
- **GitHub Repository**: [https://github.com/alaghattadarshan-glitch/Emergency_crisis](https://github.com/alaghattadarshan-glitch/Emergency_crisis)
- **Live Demo**: [https://emergencycrisis.vercel.app](https://emergencycrisis.vercel.app)
- **Status**: Complete & Deployed
- **Suitability**: Recommended

#### 📌 Overview
A real-time crisis reporting and dispatch coordination platform built for hospitality and campus environments.

#### 🎯 Key Features & Technical Innovation
- **AI Smart Triage Engine**: Rule-based natural language parser that analyzes emergency type and descriptions to automatically assign High, Medium, or Low priority.
- **Real-Time Dispatch Dashboard**: Powered by Socket.IO for instant staff notifications and status workflow management.

#### 💻 Technology Stack
- **Tech Stack**: JavaScript, Node.js, Express, Socket.IO, SQLite3, HTML5, CSS3

---

### 6. 👗 FITLY — Universal Clothing Size & Fit Recommendation Platform (`fitly`)

- **Title**: FITLY — Universal Sizing Intelligence & Cross-Brand Fit Platform
- **Category**: Full-Stack / Sizing Intelligence / Computer Vision
- **GitHub Repository**: [https://github.com/alaghattadarshan-glitch/fitly](https://github.com/alaghattadarshan-glitch/fitly)
- **Live Demo**: Local Next.js 16 Production Build & Staging Pipeline
- **Status**: Complete & Verified (Stages 1–12 Production Architecture)
- **Suitability**: Highly Recommended

#### 📌 Overview
A production-grade fashion technology platform engineered to permanently eliminate clothing size guesswork. Users enter body dimensions or scan silhouettes once to compute their exact clothing size across global fashion retailers such as Zara, H&M, Nike, Adidas, Uniqlo, Levi's, and COS.

#### 🎯 Key Features & Technical Innovation
- **Encrypted Universal Silhouette Profile**: Eliminates vanity sizing variance by computing precise garment dimensions against personal body measurements.
- **MediaPipe Tasks Vision AI**: Integrates computer vision pose and landmark detection for automated body contour extraction.
- **Strict Dimensional Separation**: Enforces dimensional clarity between 360° garment circumference, seam-to-seam flat width, and anatomical human measurements.
- **Multi-Tier Provenance Lifecycle**: Implements a four-tier data verification protocol (`verified`, `pending_review`, `unverified`, `rejected`) to safeguard recommendation accuracy.
- **Modern Next.js 16 Stack**: Turbopack, React 19, TypeScript 5, Tailwind CSS v4, Clerk Auth, Neon Serverless PostgreSQL, and Upstash Redis.

#### 💻 Technology Stack
- **Frontend**: Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS v4, Lucide Icons
- **Backend & Auth**: Node.js, Next.js Server Actions, Clerk Auth, Supabase SSR
- **Database & Cache**: Neon Serverless PostgreSQL, Upstash Redis
- **AI & Vision**: MediaPipe Tasks Vision, Fit Recommendation Engine

---

## 📁 Repository Discovery Summary Table

| Repository | Project Title | Primary Category | Tech Stack | Status | Live Demo | Portfolio Pick |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`diet-corner`** | AI Diet Corner | GenAI / MILP Optimization / Full-Stack | Python, FastAPI, PuLP, React, Vite | Complete | Local Prototype | ⭐ **Primary Featured** |
| **`rankpilot-kcet`** | RankPilot KCET | ML / XGBoost Quantile / Full-Stack | Python, FastAPI, XGBoost, React, TS | Complete | [Vercel Demo](https://frontend-flax-two-sacac9j6ii.vercel.app) | ⭐ **Featured #2** |
| **`algoarena`** | AlgoArena | Full-Stack / Web Workers / Real-Time | React, Vite, Node.js, Express, Socket.IO | Complete | Deployment-ready | ⭐ **Featured #3** |
| **`climate-condition-analysis`** | Climate Analysis | Data Science / Data Visualization | Python, Pandas, Plotly, Streamlit | Complete | GitHub Pages WASM | ⭐ **Featured #4** |
| **`Emergency_crisis`** | Smart Emergency Response | Full-Stack / WebSockets / AI Triage | Node.js, Express, Socket.IO, SQLite3 | Complete | [Vercel Demo](https://emergencycrisis.vercel.app) | ⭐ **Featured #5** |
| **`fitly`** | FITLY Sizing Intelligence | Full-Stack / Vision AI / Next.js 16 | Next.js 16, TypeScript, Neon, Upstash, Clerk | Complete | Local Staging | ⭐ **Featured #6** |
| `darshanprabhu` | Personal Portfolio | Web Development | React, Vite, JavaScript | Active | [Vercel Demo](https://darshanprabhu.vercel.app) | Reference |
| `alaghattadarshan-glitch` | Profile Readme | Markdown Profile | Markdown | Active | Profile | Source Info |
| `test-ai`, `hello-world`, `my-first-repo` | Test Repositories | Testing / Sandbox | Python / Misc | Incomplete | None | Excluded |
