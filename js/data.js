// Verified portfolio dataset derived directly from public GitHub repositories
// on https://github.com/saisreeja6905 and verified user profile records.
// Total public repos inspected: 14 (13 project repositories + this portfolio repo).

export const PROFILE = {
  name: "Chindukuru Sai Sreeja",
  shortName: "Sai Sreeja",
  initials: "CS",
  location: "Bengaluru, India",
  email: "saisreeja6905@gmail.com",
  github: "https://github.com/saisreeja6905",
  githubHandle: "saisreeja6905",
  linkedin: "https://linkedin.com/in/saisreejachindukuru",
  linkedinHandle: "in/saisreejachindukuru",
  portfolioUrl: "https://saisreeja6905.github.io/portfolio/",
  degree: "B.Tech in Computer Science & Engineering",
  specialization: "IoT & Cyber Security",
  institution: "Annamacharya Institute of Technology & Sciences, Tirupati",
  cgpa: "7.87 / 10",
  headline: "Securing systems, engineering intelligent software, and turning complex data into decisions.",
  summary:
    "Computer Science graduate specializing in IoT & Cyber Security with hands-on projects spanning SOC monitoring, phishing and insider threat detection, explainable AI/ML pipelines, data analytics, and full-stack web engineering.",
  stats: {
    publicRepos: 14,
    showcasedProjects: 13,
    careerDomains: 4,
    certifications: 7,
  },
};

export const CAREER_DOMAINS = [
  {
    id: "all",
    label: "All Domains",
    shortLabel: "All",
    tagline: "Cybersecurity · AI/ML · Data Analytics · Software Engineering",
    summary:
      "Cross-disciplinary engineering across security monitoring, machine learning, analytical reporting, and full-stack application development.",
    roles: [
      "SOC & Security Analyst",
      "AI/ML & GenAI Developer",
      "Data & Business Analyst",
      "Software Development Engineer",
    ],
  },
  {
    id: "cybersecurity",
    label: "Cybersecurity",
    shortLabel: "Cybersecurity",
    tagline: "SOC Monitoring · Threat Detection · IOC Analysis · Compliance Screening",
    summary:
      "Hands-on Splunk SIEM dashboards, SPL log analysis, hybrid phishing detection, behavioral insider threat modeling, and AML/sanctions screening workflows.",
    roles: [
      "SOC Analyst",
      "Security Analyst",
      "Cybersecurity Analyst",
      "Information Security Analyst",
      "Threat Intelligence Analyst",
    ],
  },
  {
    id: "ai-ml",
    label: "AI & Machine Learning",
    shortLabel: "AI / ML",
    tagline: "Explainable NLP · LLM Workflows · Anomaly Detection · Model Evaluation",
    summary:
      "End-to-end machine learning classifiers, TF-IDF + cosine similarity ranking engines, Gemini NL-to-SQL applications, and execution-based LLM evaluation.",
    roles: [
      "AI/ML Engineer",
      "Machine Learning Engineer",
      "Generative AI Developer",
      "Junior AI Engineer",
      "Python AI Developer",
    ],
  },
  {
    id: "data-analytics",
    label: "Data & Analytics",
    shortLabel: "Data & Analytics",
    tagline: "Exploratory Analysis · SQL Reporting · Behavioral Insights · Dashboards",
    summary:
      "Structured data wrangling, sentiment vs. performance correlation studies, SQLite/PostgreSQL query design, and interactive performance reporting apps.",
    roles: [
      "Data Analyst",
      "Business Analyst",
      "Data Associate",
      "Reporting Analyst",
      "Junior Data Engineer",
    ],
  },
  {
    id: "software-dev",
    label: "Software Development",
    shortLabel: "Software Dev",
    tagline: "Full-Stack MERN · Flask & Django · REST APIs · Secure Auth",
    summary:
      "Production-minded three-tier web applications with JWT/RBAC security, payment signature verification, SQLAlchemy/Mongoose schemas, and responsive UIs.",
    roles: [
      "Software Development Engineer",
      "Software Engineer",
      "Java Developer",
      "Python Developer",
      "Junior Full-Stack Developer",
    ],
  },
];

// Order prioritizes strongest flagship evidence while preserving full coverage of all 13 repos.
export const PROJECTS = [
  {
    id: "phishscope",
    name: "PhishScope",
    subtitle: "Hybrid Phishing Email Threat Analysis Platform",
    primaryCategory: "cybersecurity",
    categories: ["cybersecurity", "ai-ml"],
    scope: "Flagship Security App",
    featured: true,
    updated: "Apr 2026",
    repoUrl: "https://github.com/saisreeja6905/phishscope",
    language: "Python",
    summary:
      "Real-time .eml phishing investigation platform combining heuristic rule scoring, IOC extraction, sender spoofing checks, and a TF-IDF Logistic Regression classifier.",
    problem:
      "SOC analysts need to triage suspicious emails quickly without relying solely on brittle keyword rules or opaque black-box ML verdicts.",
    metricsHighlight: "98% accuracy reported on 80k+ phishing email corpus",
    features: [
      "Real-time .eml file upload, body parsing, and mail header analysis (From, Reply-To, Return-Path, relay hops)",
      "Regex-based IOC extraction for URLs, domains, and IPv4 addresses with malicious domain reputation checks",
      "Hybrid weighted risk scoring combining 60% rule-engine score and 40% ML phishing probability",
      "Severity tiers (Low, Medium, High, Critical) with transparent detection reasons inside a Streamlit dashboard",
      "Includes sample legitimate and phishing .eml files plus PDF reporting module",
    ],
    implementation:
      "Uses Python's email BytesParser for MIME parsing, Scikit-learn TfidfVectorizer (max_features=5000, English stop words) with LogisticRegression, serialized via Joblib (ml_model.pkl, vectorizer.pkl). Hybrid score = 0.6 × min(rule_score, 100) + 0.4 × ml_probability.",
    tech: ["Python", "Streamlit", "Scikit-learn", "Pandas", "Joblib", "Regex"],
    screenshots: [
      {
        src: "assets/screenshots/phishscope-assessment.png",
        alt: "PhishScope threat assessment showing Rule Engine Score, ML probability, hybrid risk score, and verdict",
        caption: "Hybrid risk scoring & phishing verdict output",
      },
      {
        src: "assets/screenshots/phishscope-iocs.png",
        alt: "PhishScope IOC extraction and detection breakdown view",
        caption: "Detection reasons & extracted IOCs",
      },
      {
        src: "assets/screenshots/phishscope-home.png",
        alt: "PhishScope Streamlit upload screen for .eml files",
        caption: "Email (.eml) ingestion interface",
      },
    ],
    architecture: [
      ".eml Upload",
      "Header & Body Parser",
      "IOC Extraction + Rules",
      "TF-IDF + Logistic Reg.",
      "Hybrid Risk Verdict",
    ],
  },
  {
    id: "splunk-soc-monitoring-dashboard",
    name: "Splunk SOC Monitoring Dashboard",
    subtitle: "Windows Security Event SIEM Monitoring & Investigation",
    primaryCategory: "cybersecurity",
    categories: ["cybersecurity", "data-analytics"],
    scope: "SIEM Dashboard",
    featured: true,
    updated: "May 2026",
    repoUrl: "https://github.com/saisreeja6905/splunk-soc-monitoring-dashboard",
    language: "SPL",
    summary:
      "Real-time Splunk Enterprise SOC dashboard tracking Windows Security Event logs for failed logins, top logged-in accounts, and authentication anomaly investigation.",
    problem:
      "Raw Windows Event Viewer logs are difficult to monitor continuously for brute-force attempts, lockouts, and anomalous authentication patterns.",
    metricsHighlight: "5 core Windows Security Event IDs investigated (4624–5379)",
    features: [
      "Real-time monitoring of failed login spikes (Event ID 4625) with timechart visualizations",
      "Top logged-in account tracking (Event ID 4624) to spot unusual service or user activity",
      "Event distribution breakdown across authentication, lockout (4740), credential manager (5379), and cryptographic (5061) events",
      "Reusable SPL (Search Processing Language) queries structured for SOC triage workflows",
      "Includes exported documentation PDF alongside live dashboard captures",
    ],
    implementation:
      "Built in Splunk Enterprise ingesting WinEventLog:Security data. Uses stats, sort, and timechart SPL pipelines to correlate authentication bursts and surface recent security events.",
    tech: ["Splunk", "SIEM", "SPL", "Windows Security Logs", "Log Analysis"],
    screenshots: [
      {
        src: "assets/screenshots/splunk-dashboard.jpg",
        alt: "Splunk Enterprise SOC Monitoring Dashboard showing failed login timechart and top logged-in users bar chart",
        caption: "Failed login trends & top logged-in accounts",
      },
      {
        src: "assets/screenshots/splunk-events.png",
        alt: "Splunk security events overview visualization",
        caption: "Security events overview by Event ID",
      },
      {
        src: "assets/screenshots/splunk-recent.png",
        alt: "Splunk recent security event log detail table",
        caption: "Recent security event investigation view",
      },
    ],
    architecture: [
      "WinEventLog:Security",
      "Splunk Enterprise Ingest",
      "SPL Correlation Queries",
      "Timechart & Stats Panels",
      "SOC Alert Investigation",
    ],
  },
  {
    id: "ai-resume-screening-tool",
    name: "AI Resume Screening & Parsing Engine",
    subtitle: "Explainable NLP Candidate Matching & ATS Platform",
    primaryCategory: "ai-ml",
    categories: ["ai-ml", "software-dev", "data-analytics"],
    scope: "Full-Stack AI Platform",
    featured: true,
    updated: "Nov 2026",
    repoUrl: "https://github.com/saisreeja6905/ai-resume-screening-tool",
    language: "Python",
    summary:
      "Full-stack Flask, NLTK, and Scikit-learn platform that parses multi-page PDF resumes, scores candidate-job fit transparently, and exports PDF/CSV hiring reports.",
    problem:
      "High-volume hiring pipelines often rely on opaque filtering that hides why candidates matched or missed role requirements.",
    metricsHighlight: "5-factor explainable scoring index (0–100) & 500+ skill lexicon",
    features: [
      "Batch PDF ingestion via pdfplumber with automated warning detection for scanned image-only resumes",
      "NLTK preprocessing (tokenization, stop-word removal, WordNet lemmatization) and normalized 500+ skill synonym extraction",
      "Explainable weighted matching: 35% skill overlap, 25% TF-IDF cosine similarity, 20% experience, 10% education, 10% domain keywords",
      "Flask-Login recruiter authentication with Werkzeug scrypt password hashing and side-by-side 4-candidate comparison matrix",
      "Interactive Chart.js funnel/skill dashboards plus ReportLab PDF and ATS-ready CSV exports",
    ],
    implementation:
      "Decoupled Flask application with SQLAlchemy ORM compatible with PostgreSQL and SQLite (9 normalized models including MatchResults, ScreeningHistory, and RecruiterNotes). Strictly designed as human decision-support with explicit ethical AI boundaries.",
    tech: ["Python", "Flask", "NLTK", "Scikit-learn", "PostgreSQL", "SQLite", "SQLAlchemy", "pdfplumber", "ReportLab"],
    screenshots: [],
    architecture: [
      "PDF Upload & Validation",
      "pdfplumber + OCR Check",
      "NLTK Entity & Skill Parser",
      "TF-IDF + Weighted Index",
      "Ranking, Charts & PDF/CSV",
    ],
  },
  {
    id: "ecommerce-web-application",
    name: "ApexStore E-Commerce Platform",
    subtitle: "Secure Full-Stack MERN Storefront & Admin Operations",
    primaryCategory: "software-dev",
    categories: ["software-dev", "cybersecurity"],
    scope: "Full-Stack MERN App",
    featured: true,
    updated: "Nov 2026",
    repoUrl: "https://github.com/saisreeja6905/ecommerce-web-application",
    language: "JavaScript",
    summary:
      "Decoupled three-tier e-commerce platform using React 18, Node.js, Express, and MongoDB with JWT/RBAC security and server-side HMAC-SHA256 Razorpay sandbox verification.",
    problem:
      "Modern storefronts must combine responsive multi-facet browsing with server-side protections against client-side price tampering and unauthorized admin actions.",
    metricsHighlight: "10 REST API modules, 8 Mongoose models & HMAC-SHA256 verification",
    features: [
      "Storefront catalog with live search, category/price/stock filtering, sorting, pagination, wishlist, and persistent cart",
      "Server-side price snapshot resolution and Razorpay test sandbox payment verification via HMAC-SHA256 signature validation",
      "JWT authentication, bcrypt password hashing, RBAC /admin dashboard for product/category CRUD, customer directory, and fulfillment status tracking",
      "Security hardening: Helmet HTTP headers, CORS policy, express-rate-limit (300 req / 15 min), and express-validator input sanitization",
      "Automated product rating aggregation using MongoDB compound unique review indexes",
    ],
    implementation:
      "React 18 + Vite 6 frontend using Context API (Auth, Cart, Wishlist) and Axios services; Node.js/Express REST API with Mongoose ODM, Multer uploads, Morgan logging, compression, and integration test scaffolding (Supertest + mongodb-memory-server).",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "JavaScript", "JWT", "REST APIs", "Vite"],
    screenshots: [],
    architecture: [
      "React 18 + Vite SPA",
      "Axios + JWT Bearer Auth",
      "Express API + Security MW",
      "Razorpay HMAC Verification",
      "MongoDB / Mongoose ODM",
    ],
  },
  {
    id: "insider-threat-detection",
    name: "Insider Threat Detection Platform",
    subtitle: "Web-Based Behavioral Monitoring & ML Threat Analysis",
    primaryCategory: "cybersecurity",
    categories: ["cybersecurity", "ai-ml", "software-dev"],
    scope: "Security ML Platform",
    featured: true,
    updated: "Apr 2026",
    repoUrl: "https://github.com/saisreeja6905/insider-threat-detection",
    language: "Python",
    summary:
      "Django-based security platform for monitoring user behavior, running exploratory cybersecurity threat analytics, and evaluating multiple ML/ensemble classifiers.",
    problem:
      "Internal security threats often blend into normal user workflows, requiring behavioral anomaly analysis and structured admin review queues.",
    metricsHighlight: "8+ ML classifiers integrated including Random Forest, AdaBoost & XGBoost",
    features: [
      "Role-based user and admin workflows with hashed password registration (Django make_password / check_password) and admin approval activation",
      "Exploratory data analysis pipeline with Z-score and IQR outlier detection, box plots, and categorical threat distributions",
      "Multi-model ML comparison covering Logistic Regression, Decision Tree, Random Forest, AdaBoost, XGBoost, SVM, KNN, and Naive Bayes",
      "Interactive Matplotlib, Seaborn, and Plotly graph views plus prediction and training pages",
      "SQLite persistence with serialized model and encoder storage",
    ],
    implementation:
      "Django 5.2 web application with separate admins/ and users/ apps, LabelEncoder and StandardScaler preprocessing, SMOTE support via imbalanced-learn, and base64-encoded server-rendered visualizations.",
    tech: ["Python", "Django", "Scikit-learn", "XGBoost", "Pandas", "NumPy", "SQLite", "Plotly", "Bootstrap"],
    screenshots: [],
    architecture: [
      "Role-Based Login / Admin",
      "Dataset Preprocessing",
      "EDA & Outlier Detection",
      "Ensemble ML Classifiers",
      "Risk Prediction & Graphs",
    ],
  },
  {
    id: "trader-behavior-insights",
    name: "Trader Behavior Insights",
    subtitle: "Bitcoin Fear & Greed Sentiment vs. Trading Performance",
    primaryCategory: "data-analytics",
    categories: ["data-analytics"],
    scope: "EDA & Analytics Study",
    featured: true,
    updated: "Jul 2026",
    repoUrl: "https://github.com/saisreeja6905/trader-behavior-insights",
    language: "Jupyter Notebook",
    summary:
      "Exploratory data analysis combining Hyperliquid trading records with the Bitcoin Fear & Greed Index to examine profitability, win rate, volume, and fees across sentiment regimes.",
    problem:
      "Analyzing trade history alone misses behavioral shifts driven by macro market psychology such as Extreme Fear versus Extreme Greed.",
    metricsHighlight: "Date-aligned merge of Hyperliquid trades & daily sentiment index",
    features: [
      "Data cleaning, feature engineering, and date-based merging of hyperliquid_trades and fear_greed_index datasets",
      "Average Closed PnL comparison across Extreme Fear, Fear, Greed, and Extreme Greed market regimes",
      "Win rate, trade count, daily PnL trend, transaction fee, and profitability distribution visualizations",
      "Actionable risk management observations highlighting elevated volatility during Greed phases",
    ],
    implementation:
      "Implemented as a structured Jupyter Notebook pipeline using Python, Pandas, NumPy, and Matplotlib/Seaborn producing high-resolution analytical charts exported to the repository.",
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Jupyter", "Data Analysis"],
    screenshots: [
      {
        src: "assets/screenshots/trader-chart-16.png",
        alt: "Bar chart showing Average Trader PnL across Extreme Fear, Fear, Greed, and Extreme Greed market sentiment",
        caption: "Average trader PnL by market sentiment",
      },
      {
        src: "assets/screenshots/trader-chart-17.png",
        alt: "Market sentiment vs trader behavior analytical chart",
        caption: "Sentiment regime behavior comparison",
      },
      {
        src: "assets/screenshots/trader-chart-20.png",
        alt: "Extended trading performance and sentiment insight chart",
        caption: "Volatility & performance distribution",
      },
    ],
    architecture: [
      "Trades + Sentiment CSVs",
      "Cleaning & Date Merge",
      "Feature Engineering",
      "Sentiment Regime EDA",
      "Business Recommendations",
    ],
  },
  {
    id: "intellisql-gemini",
    name: "IntelliSQL (Gemini NL-to-SQL)",
    subtitle: "Conversational Database Querying with Google Gemini",
    primaryCategory: "ai-ml",
    categories: ["ai-ml", "data-analytics"],
    scope: "GenAI Application · 1 ★",
    featured: false,
    updated: "Feb 2026",
    repoUrl: "https://github.com/saisreeja6905/IntelliSQL-Gemini",
    language: "Python",
    summary:
      "AI-powered Natural Language to SQL system using Google Gemini Pro (gemini-1.5-pro-latest) to translate plain English questions into SQLite queries inside a Streamlit app.",
    problem:
      "Non-technical stakeholders often depend on analysts to write SQL queries for routine data retrieval and educational exploration.",
    features: [
      "Natural-language question input converted to executable SQL via few-shot prompt engineering",
      "Automatic query execution against a local SQLite database (data.db) with instant tabular output",
      "Displays the generated SQL query transparently alongside returned results",
      "Multi-page Streamlit interface (Home, About, Intelligent Query Assistance)",
      "Developed with full lifecycle documentation across planning, data quality, and evaluation phases",
    ],
    implementation:
      "Python application integrating google-generativeai (gemini-1.5-pro-latest), python-dotenv environment configuration, sqlite3 execution, and Streamlit UI.",
    tech: ["Python", "Streamlit", "Generative AI", "Google Gemini API", "SQLite", "NLP", "Prompt Engineering"],
    screenshots: [],
    architecture: [
      "English Question Input",
      "Few-Shot Gemini Prompt",
      "SQL Query Generation",
      "SQLite Execution Engine",
      "Interactive Result Table",
    ],
  },
  {
    id: "house-hunt",
    name: "HouseHunt Rental Platform",
    subtitle: "Multi-Role Property Discovery & Rental Management App",
    primaryCategory: "software-dev",
    categories: ["software-dev"],
    scope: "Full-Stack Web App",
    featured: false,
    updated: "Sep 2026",
    repoUrl: "https://github.com/saisreeja6905/house-hunt",
    language: "JavaScript",
    summary:
      "Full-stack rental housing platform designed for Andhra Pradesh, India, connecting property owners, renters, and administrators across dedicated workflows.",
    problem:
      "Finding verified local rental properties requires structured search by city, direct owner contact, and administrative oversight of listings and accounts.",
    features: [
      "Owner workflow: registration, property listing creation, image upload, address/contact entry, and listing management",
      "Renter workflow: city-based search across Andhra Pradesh, detailed property views, owner contact, and ratings",
      "Admin workflow: dedicated admin dashboard to oversee all bookings, properties, and platform users",
      "Includes complete SDLC artifacts, ER diagram, dataflow docs, and UAT templates",
    ],
    implementation:
      "Contains the full MERN stack under Project Files/ (React, Express, MongoDB/Mongoose, JWT, bcryptjs, Multer, MUI/AntD/Bootstrap) alongside a Vite + React + TypeScript + Tailwind + Supabase frontend scaffold at repository root.",
    tech: ["React", "TypeScript", "JavaScript", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    screenshots: [],
    architecture: [
      "Owner / Renter / Admin UI",
      "Auth Middleware & JWT",
      "Express Controllers",
      "Booking & Property Models",
      "MongoDB Database",
    ],
  },
  {
    id: "student-performance-webapp",
    name: "Student Performance Web App",
    subtitle: "Academic Record Management & Performance Analytics",
    primaryCategory: "data-analytics",
    categories: ["data-analytics", "software-dev"],
    scope: "Analytics Web App",
    featured: false,
    updated: "Dec 2025",
    repoUrl: "https://github.com/saisreeja6905/student-performance-webapp",
    language: "Python",
    summary:
      "Flask and SQLite web portal to manage student records, branch/year subject assignments, marks entry, and aggregated academic performance summaries.",
    problem:
      "Tracking marks across departments and academic years manually slows down identification of student-level and subject-level trends.",
    features: [
      "Filterable student roster by academic year and department (CSE, ECE, etc.)",
      "Subject creation that automatically initializes marks rows for matching student cohorts",
      "Upsert marks management using SQLite ON CONFLICT DO UPDATE clauses",
      "Student-wise average marks leaderboard and subject-wise average analytics dashboards",
    ],
    implementation:
      "Python Flask backend using parameterized sqlite3 queries, normalized 3-table relational schema (students, subjects, marks), and sidebar-navigated Jinja2 HTML/CSS templates.",
    tech: ["Python", "Flask", "SQLite", "SQL", "HTML", "CSS", "JavaScript"],
    screenshots: [
      {
        src: "assets/screenshots/student-performance.png",
        alt: "Student performance analytics view displaying aggregated academic scores",
        caption: "Student performance analytics summary",
      },
      {
        src: "assets/screenshots/student-list.png",
        alt: "Student management table filtered by department and year",
        caption: "Student roster management",
      },
      {
        src: "assets/screenshots/student-dashboard.png",
        alt: "Student Performance Portal home dashboard with sidebar navigation",
        caption: "Portal navigation dashboard",
      },
    ],
    architecture: [
      "Sidebar Web UI (Jinja2)",
      "Flask Route Handlers",
      "Parameterized SQL Queries",
      "SQLite Relational Schema",
      "Student & Subject Averages",
    ],
  },
  {
    id: "nl-to-sql-evaluation",
    name: "NL-to-SQL Evaluation Framework",
    subtitle: "Execution-Based SQL Correctness & Error Classifier",
    primaryCategory: "ai-ml",
    categories: ["ai-ml", "data-analytics"],
    scope: "Academic Evaluation Tool",
    featured: false,
    updated: "Jan 2026",
    repoUrl: "https://github.com/saisreeja6905/nl-to-sql-evaluation",
    language: "Python",
    summary:
      "Lightweight execution-based evaluation harness comparing expected ground-truth SQL queries against simulated LLM outputs to classify syntax and logical errors.",
    problem:
      "String-matching alone cannot verify whether two different SQL queries produce the same real database result or fail silently due to missing aggregations.",
    features: [
      "Seeds a reproducible SQLite sales dataset (orders, products, regions, amounts, dates)",
      "Executes both ground-truth and simulated LLM queries via Pandas read_sql_query",
      "Classifies each query result as Correct, Logical Error, or Syntax Error using DataFrame equality",
      "Highlights aggregation and grouping failure patterns common in NL-to-SQL systems",
    ],
    implementation:
      "Clean single-script Python evaluation pipeline using sqlite3 and Pandas for deterministic result-set comparison.",
    tech: ["Python", "SQLite", "Pandas", "SQL", "Model Evaluation"],
    screenshots: [],
    architecture: [
      "Ground-Truth vs. LLM SQL",
      "SQLite Test Database",
      "Pandas Result Execution",
      "DataFrame Equality Check",
      "Correct / Logic / Syntax",
    ],
  },
  {
    id: "aml-transaction-monitoring",
    name: "AML Transaction Monitoring",
    subtitle: "Hybrid Rule-Based & Isolation Forest Anomaly Prototype",
    primaryCategory: "cybersecurity",
    categories: ["cybersecurity", "ai-ml", "data-analytics"],
    scope: "Focused Prototype",
    featured: false,
    updated: "Feb 2026",
    repoUrl: "https://github.com/saisreeja6905/aml-transaction-monitoring",
    language: "Python",
    summary:
      "Anti-Money Laundering prototype flagging suspicious transactions by combining threshold/velocity rules with Scikit-learn Isolation Forest anomaly detection.",
    problem:
      "Static financial thresholds alone miss unusual transaction amounts, while pure unsupervised models benefit from transparent compliance rules.",
    features: [
      "Rule-based flagging for high-value transfers (amount > 10,000) and rapid consecutive account transactions (< 60s)",
      "Unsupervised anomaly detection using IsolationForest (contamination=0.02)",
      "Combines rule and ML flags into a consolidated suspicious-activity output",
    ],
    implementation:
      "Focused Python script utilizing Pandas for transaction ingestion/grouping and Scikit-learn IsolationForest for outlier scoring.",
    tech: ["Python", "Pandas", "Scikit-learn", "Anomaly Detection", "AML"],
    screenshots: [],
    architecture: [
      "transactions.csv",
      "Threshold & Velocity Rules",
      "IsolationForest Model",
      "Combined Risk Flag",
      "Suspicious Queue Output",
    ],
  },
  {
    id: "sanctions-screening",
    name: "Sanctions Screening Prototype",
    subtitle: "Fuzzy Entity Name Matching Against Restricted Lists",
    primaryCategory: "cybersecurity",
    categories: ["cybersecurity", "data-analytics"],
    scope: "Focused Prototype",
    featured: false,
    updated: "Feb 2026",
    repoUrl: "https://github.com/saisreeja6905/sanctions-screening",
    language: "Python",
    summary:
      "Compliance screening prototype using fuzzy string matching to identify potential matches between customer records and restricted sanctions lists.",
    problem:
      "Exact string matching misses spelling variations, typos, and transliteration differences during entity sanctions screening.",
    features: [
      "Compares customer names against restricted entity CSV lists using RapidFuzz similarity ratio",
      "Configurable match threshold (fuzz.ratio > 85) classifying each record as Match or Clear",
      "Simple tabular output illustrating core financial crime screening logic",
    ],
    implementation:
      "Concise Python prototype combining RapidFuzz string similarity metrics and Pandas DataFrame processing.",
    tech: ["Python", "Pandas", "RapidFuzz", "Compliance"],
    screenshots: [],
    architecture: [
      "customers.csv + sanctions.csv",
      "Pairwise Fuzzy Matching",
      "Threshold Check (> 85)",
      "Match / Clear Status",
    ],
  },
  {
    id: "kyc-risk-scoring",
    name: "KYC Risk Scoring Model",
    subtitle: "Rule-Based Customer Due Diligence Classification",
    primaryCategory: "cybersecurity",
    categories: ["cybersecurity", "data-analytics"],
    scope: "Focused Prototype",
    featured: false,
    updated: "Feb 2026",
    repoUrl: "https://github.com/saisreeja6905/kyc-risk-scoring",
    language: "Python",
    summary:
      "Customer Due Diligence (CDD) prototype computing AML risk scores and assigning Low, Medium, or High risk tiers from regulatory indicators.",
    problem:
      "Onboarding workflows require repeatable, transparent risk tiering based on jurisdictional risk, PEP status, and expected transaction volume.",
    features: [
      "Weighted regulatory scoring: high-risk country (+40), PEP flag (+30), transaction volume > 50,000 (+30)",
      "Deterministic tier classification: High (≥ 70), Medium (≥ 40), Low (< 40)",
      "Outputs structured customer_id, risk_score, and risk_level summary table",
    ],
    implementation:
      "Focused Python prototype using Pandas vectorized row scoring for interpretable AML onboarding triage.",
    tech: ["Python", "Pandas", "KYC / AML", "Risk Scoring"],
    screenshots: [],
    architecture: [
      "Customer KYC Indicators",
      "Weighted Score Engine",
      "Risk Tier Thresholds",
      "Low / Medium / High",
    ],
  },
];

export const SKILL_GROUPS = [
  {
    id: "cybersecurity",
    title: "Cybersecurity & SIEM",
    accent: "cyan",
    items: [
      "Splunk Enterprise",
      "SIEM",
      "SPL",
      "Windows Security Logs",
      "Threat Intelligence",
      "IOC Analysis",
      "Phishing Analysis",
      "MITRE ATT&CK",
      "Wireshark",
      "IBM QRadar",
      "Azure Sentinel",
      "CrowdStrike",
    ],
  },
  {
    id: "programming",
    title: "Programming & Querying",
    accent: "blue",
    items: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "Shell Scripting", "Regex", "HTML5 & CSS3"],
  },
  {
    id: "data",
    title: "Data & Analytics",
    accent: "cyan",
    items: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
      "Plotly",
      "Jupyter Notebook",
      "Power BI",
      "Tableau",
      "Excel",
      "Data Analysis",
    ],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    accent: "blue",
    items: [
      "Machine Learning",
      "Ensemble Methods",
      "XGBoost",
      "Isolation Forest",
      "Generative AI",
      "Google Gemini API",
      "Natural Language Processing",
      "NLTK & TF-IDF",
      "Prompt Engineering",
      "Model Evaluation",
      "Data Preprocessing",
    ],
  },
  {
    id: "development",
    title: "Full-Stack & Tools",
    accent: "cyan",
    items: [
      "React",
      "Node.js",
      "Express.js",
      "Flask",
      "Django",
      "Streamlit",
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "JWT & RBAC",
      "Tailwind CSS",
      "Git & GitHub",
    ],
  },
];

export const EXPERIENCE = [
  {
    role: "Cyber Security & Ethical Hacking Analyst Intern",
    org: "Blackbucks Education Pvt. Ltd.",
    period: "September 2025 – March 2026",
    domain: "Cybersecurity",
    summary:
      "Gained practical exposure to cybersecurity analysis, ethical hacking fundamentals, threat monitoring, and security assessment workflows aligned with SOC operations.",
    highlights: [
      "Cybersecurity & ethical hacking methodologies",
      "Threat detection, log analysis, and security assessment fundamentals",
      "Hands-on alignment with real-world SOC analyst workflows",
    ],
  },
  {
    role: "Generative AI Intern",
    org: "SmartBridge",
    period: "Internship",
    domain: "AI & ML",
    summary:
      "Applied Large Language Models and prompt engineering to build practical conversational AI tooling, including the IntelliSQL Gemini-powered NL-to-SQL project.",
    highlights: [
      "LLM prompt engineering with Google Gemini API",
      "End-to-end project documentation from planning to model evaluation",
      "Streamlit application delivery for interactive NL-to-SQL querying",
    ],
  },
  {
    role: "Full Stack Development (MERN) Intern",
    org: "SmartBridge",
    period: "2 Months",
    domain: "Software Development",
    summary:
      "Developed full-stack web features across MongoDB, Express.js, React, and Node.js, applying structured REST API design, authentication, and multi-role application workflows.",
    highlights: [
      "Built multi-role frontend and backend workflows (Owner, Renter, Admin)",
      "REST API integration, Mongoose data modeling, and UI development",
      "End-to-end SDLC artifacts including ER diagrams and UAT templates",
    ],
  },
];

export const PUBLICATION = {
  title:
    "An Efficient Machine Learning Framework for Behavioral Insider Threat Detection with Comparative Analysis of Ensemble Methods",
  journal: "International Journal of Human Computations and Intelligence (IJHCI)",
  volume: "Volume 5, Issue 3",
  year: "2026",
  domains: ["Cybersecurity", "Machine Learning", "Ensemble Methods"],
  summary:
    "Research examining behavioral insider threat detection through a machine learning framework comparing ensemble classification methods to identify anomalous internal user activity.",
  note: "Publication details listed as published. DOI and full-text link are intentionally omitted until officially archived; manuscript details available upon request.",
};

export const CERTIFICATIONS = [
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    category: "Cybersecurity",
  },
  {
    title: "Splunk Introduction Course",
    issuer: "Splunk",
    category: "SIEM & SOC",
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Google Cloud Skills Boost",
    category: "AI & GenAI",
  },
  {
    title: "Data Analysis Using Python",
    issuer: "APSSDC",
    category: "Data Analytics",
  },
  {
    title: "Java Programming",
    issuer: "edX (Codio)",
    category: "Software Dev",
  },
  {
    title: "Cloud Computing Fundamentals",
    issuer: "IBM SkillsBuild",
    category: "Cloud & Infra",
  },
  {
    title: "Wipro TalentNext Digital Skills Readiness Program",
    issuer: "Wipro",
    category: "Digital Readiness",
  },
];
