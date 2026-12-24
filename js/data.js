// Verified canonical portfolio dataset derived from public GitHub repositories
// on https://github.com/saisreeja6905 and verified profile records.
// Re-audited: 15 public repos total = 13 active project repos + portfolio + PocketPages (empty repo, omitted).
// "Sales Performance Dashboard" was not found as a public repository on saisreeja6905 and is intentionally omitted.

export const PROFILE = {
  name: "Chindukuru Sai Sreeja",
  shortName: "Sai Sreeja",
  initials: "CS",
  identityLine: "AI/ML | Cybersecurity | Software Engineering | Data Analytics",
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
  headline: "Building intelligent applications, defending systems, engineering full-stack software, and turning data into clear decisions.",
  summary:
    "Computer Science graduate specializing in IoT & Cyber Security with practical development experience across AI/ML pipelines, SOC/SIEM security workflows, full-stack web applications, and exploratory data analytics — focused on shipping dependable, well-documented technology solutions.",
  stats: {
    publicRepos: 15,
    showcasedProjects: 13,
    careerDomains: 4,
    certifications: 7,
  },
};

// Ordered to match all 4 target career paths.
export const DOMAIN_SECTIONS = [
  {
    id: "ai-ml",
    sectionId: "domain-ai-ml",
    number: "01",
    label: "AI & Machine Learning",
    shortLabel: "AI / ML",
    accent: "blue",
    targetRole: "AI/ML Engineer",
    roles: [
      "AI/ML Engineer",
      "Machine Learning Engineer",
      "Generative AI Developer",
      "Junior AI Engineer",
      "Python AI Developer",
    ],
    tagline: "Explainable NLP · LLM Applications · Anomaly Detection · Model Evaluation",
    summary:
      "End-to-end machine learning workflows spanning TF-IDF + Logistic Regression classification, NLTK resume parsing and cosine-similarity ranking, ensemble behavioral threat modeling, Google Gemini NL-to-SQL generation, and execution-based LLM evaluation.",
    skills: [
      "Python",
      "Scikit-learn",
      "XGBoost",
      "Isolation Forest",
      "NLTK & TF-IDF",
      "Natural Language Processing",
      "Generative AI",
      "Google Gemini API",
      "Prompt Engineering",
      "Model Evaluation",
      "Data Preprocessing",
      "Joblib",
    ],
    projectIds: [
      "ai-resume-screening-tool",
      "intellisql-gemini",
      "nl-to-sql-evaluation",
      "phishscope",
      "insider-threat-detection",
      "aml-transaction-monitoring",
    ],
  },
  {
    id: "cybersecurity",
    sectionId: "domain-cybersecurity",
    number: "02",
    label: "Cybersecurity",
    shortLabel: "Cybersecurity",
    accent: "cyan",
    targetRole: "Cybersecurity Analyst / Security Engineer",
    roles: [
      "SOC Analyst",
      "Cybersecurity Analyst",
      "Security Engineer",
      "Information Security Analyst",
      "Threat Intelligence Analyst",
    ],
    tagline: "Splunk SIEM · Phishing Triage · Insider Threat Analytics · Financial Crime Screening",
    summary:
      "Practical security engineering across Windows Security Event log monitoring in Splunk Enterprise, hybrid .eml phishing threat analysis with IOC extraction, insider threat behavioral classification, secure web app hardening (JWT/RBAC/Helmet/HMAC), and AML/KYC/sanctions screening prototypes.",
    skills: [
      "Splunk Enterprise",
      "SIEM",
      "SPL",
      "Windows Security Logs",
      "Phishing Analysis",
      "IOC Extraction",
      "Threat Intelligence",
      "MITRE ATT&CK",
      "Wireshark",
      "IBM QRadar",
      "Azure Sentinel",
      "CrowdStrike",
    ],
    projectIds: [
      "phishscope",
      "splunk-soc-monitoring-dashboard",
      "insider-threat-detection",
      "aml-transaction-monitoring",
      "sanctions-screening",
      "kyc-risk-scoring",
      "ecommerce-web-application",
    ],
  },
  {
    id: "software-dev",
    sectionId: "domain-software",
    number: "03",
    label: "Software Engineering",
    shortLabel: "Software Eng",
    accent: "blue",
    targetRole: "Software Engineer / Python or Java Developer",
    roles: [
      "Software Development Engineer",
      "Software Engineer",
      "Python Developer",
      "Java Developer",
      "Junior Full-Stack Developer",
    ],
    tagline: "Full-Stack MERN · Flask & Django · REST APIs · Relational & NoSQL Databases",
    summary:
      "Structured multi-tier web applications built with React, Node.js/Express, MongoDB, Flask, Django, and SQLite/PostgreSQL — featuring authentication, role-based access control, CRUD workflows, automated reporting, and clean API separation.",
    skills: [
      "Python",
      "Java",
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "Express.js",
      "Flask",
      "Django",
      "MongoDB",
      "PostgreSQL",
      "MySQL & SQLite",
      "REST APIs",
      "JWT & RBAC",
      "Git & GitHub",
    ],
    projectIds: [
      "ecommerce-web-application",
      "house-hunt",
      "ai-resume-screening-tool",
      "student-performance-webapp",
      "insider-threat-detection",
    ],
  },
  {
    id: "data-analytics",
    sectionId: "domain-data",
    number: "04",
    label: "Data Analytics",
    shortLabel: "Data Analytics",
    accent: "cyan",
    targetRole: "Data Analyst",
    roles: [
      "Data Analyst",
      "Business Analyst",
      "Data Associate",
      "Reporting Analyst",
      "Junior Data Engineer",
    ],
    tagline: "Exploratory Data Analysis · SQL Querying · Sentiment Insights · Reporting Apps",
    summary:
      "Data cleaning, feature engineering, statistical EDA, visualization, and relational SQL reporting — demonstrated across market sentiment vs. trader performance analysis, academic performance analytics, log aggregation, and natural-language SQL evaluation.",
    skills: [
      "SQL",
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Plotly",
      "Jupyter Notebook",
      "Power BI",
      "Tableau",
      "Excel",
      "SQLite & PostgreSQL",
      "Data Analysis",
    ],
    projectIds: [
      "trader-behavior-insights",
      "student-performance-webapp",
      "splunk-soc-monitoring-dashboard",
      "nl-to-sql-evaluation",
      "intellisql-gemini",
      "ai-resume-screening-tool",
      "aml-transaction-monitoring",
      "sanctions-screening",
      "kyc-risk-scoring",
    ],
  },
];

// Canonical filter list (All + 4 career domains)
export const CAREER_DOMAINS = [
  {
    id: "all",
    label: "All Domains",
    shortLabel: "All",
    tagline: PROFILE.identityLine,
    summary:
      "One canonical catalog covering all 13 verified active public GitHub repositories across AI/ML, Cybersecurity, Software Engineering, and Data Analytics.",
    roles: DOMAIN_SECTIONS.map((d) => d.targetRole),
  },
  ...DOMAIN_SECTIONS,
];

// Canonical single-source-of-truth project entries (13 verified public repos).
// Every project may be referenced by multiple domains without duplicating pages or records.
export const PROJECTS = [
  {
    id: "ai-resume-screening-tool",
    name: "AI-Powered Resume Screening & Parsing Tool",
    subtitle: "Explainable NLP Candidate Matching & ATS Platform",
    primaryCategory: "ai-ml",
    categories: ["ai-ml", "software-dev", "data-analytics"],
    scope: "Full-Stack AI Platform",
    updated: "Nov 2026",
    repoUrl: "https://github.com/saisreeja6905/ai-resume-screening-tool",
    language: "Python",
    summary:
      "Full-stack Flask, NLTK, and Scikit-learn platform that parses multi-page PDF resumes, scores candidate-job fit transparently, and exports PDF/CSV hiring reports.",
    problem:
      "High-volume hiring pipelines often rely on opaque keyword filtering that hides why candidates matched or missed specific role requirements.",
    objective:
      "Build an auditable, explainable decision-support web app that extracts structured candidate attributes from PDFs and computes transparent weighted match indices for human recruiters.",
    metricsHighlight: "5-factor weighted score (0–100) · 500+ skill lexicon",
    features: [
      "Batch PDF ingestion via pdfplumber with automated detection for scanned image-only resumes",
      "NLTK preprocessing (tokenization, stop-word removal, WordNet lemmatization) and synonym normalization across 500+ technical skills",
      "Explainable weighted index: 35% skill overlap, 25% TF-IDF cosine similarity, 20% experience, 10% education, 10% domain keywords",
      "Flask-Login recruiter auth with Werkzeug scrypt password hashing and side-by-side 4-candidate comparison matrix",
      "Chart.js funnel/skill visualizations plus ReportLab PDF and ATS-ready CSV exports",
    ],
    implementation:
      "Decoupled Flask application backed by SQLAlchemy ORM (PostgreSQL or SQLite) with 9 normalized models including MatchResults, ScreeningHistory, and RecruiterNotes. Designed strictly as decision-support for human review without inferring protected attributes.",
    results:
      "Complete runnable local platform with database initialization, sample PDF resumes, seed script, automated verification script, and PDF/CSV report generation documented in the repository.",
    limitations:
      "No public live demo hosted; OCR text recovery for scanned image-only PDFs is flagged with warnings rather than automatically transcribed; matching reflects textual/skill overlap, not predictive hiring performance.",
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
    id: "phishscope",
    name: "PhishScope",
    subtitle: "Hybrid Phishing Email Threat Analysis Platform",
    primaryCategory: "cybersecurity",
    categories: ["cybersecurity", "ai-ml"],
    scope: "Flagship Security App",
    updated: "Apr 2026",
    repoUrl: "https://github.com/saisreeja6905/phishscope",
    language: "Python",
    summary:
      "Real-time .eml phishing investigation platform combining heuristic rule scoring, IOC extraction, sender spoofing checks, and a TF-IDF Logistic Regression classifier.",
    problem:
      "SOC analysts need to triage suspicious emails quickly without relying solely on brittle keyword rules or opaque black-box ML verdicts.",
    objective:
      "Simulate real-world phishing email investigation workflows by combining explainable rule heuristics, IOC extraction, header checks, and ML probability scoring in a single interactive dashboard.",
    metricsHighlight: "98% accuracy reported in README (80k+ email corpus)",
    features: [
      "Real-time .eml file upload, MIME parsing, and mail header analysis (From, Reply-To, Return-Path, relay hops)",
      "Regex-based IOC extraction for URLs, domains, and IPv4 addresses with malicious domain reputation checks",
      "Hybrid weighted scoring: 60% rule-engine score + 40% ML phishing probability",
      "Severity tiers (Low, Medium, High, Critical) with explicit detection reasons inside a Streamlit dashboard",
      "Includes sample legitimate and phishing .eml files plus a PDF reporting module",
    ],
    implementation:
      "Uses Python's email BytesParser for MIME parsing, Scikit-learn TfidfVectorizer (max_features=5000, English stop words) with LogisticRegression serialized via Joblib. Hybrid score = 0.6 × min(rule_score, 100) + 0.4 × ml_probability.",
    results:
      "README reports 98% classification accuracy on an 80k+ phishing email dataset; verified screenshots confirm end-to-end Streamlit assessment outputting Rule Score (55), ML Probability (94.18%), Hybrid Risk Score (70.67), and High/Likely Phishing verdict on a sample spoofed .eml file.",
    limitations:
      "Domain reputation checker uses a small static local blocklist rather than live threat-intel feeds (e.g., VirusTotal). SPF/DKIM/DMARC cryptographic verification is listed as future work, and no live hosted URL is active.",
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
    updated: "May 2026",
    repoUrl: "https://github.com/saisreeja6905/splunk-soc-monitoring-dashboard",
    language: "SPL",
    summary:
      "Real-time Splunk Enterprise SOC dashboard tracking Windows Security Event logs for failed logins, top logged-in accounts, and authentication anomaly investigation.",
    problem:
      "Raw Windows Event Viewer logs are difficult to monitor continuously for brute-force spikes, lockouts, and anomalous authentication patterns.",
    objective:
      "Build a Splunk Enterprise dashboard using reusable SPL queries to visualize key authentication and credential-access Windows Security Event IDs in a SOC-style view.",
    metricsHighlight: "5 Windows Security Event IDs tracked (4624–5379)",
    features: [
      "Failed login spike monitoring (Event ID 4625) with timechart visualizations",
      "Top logged-in account tracking (Event ID 4624) to spot unusual account activity",
      "Event breakdown covering lockouts (4740), Credential Manager (5379), and cryptographic operations (5061)",
      "Reusable SPL (Search Processing Language) queries structured for SOC triage",
      "Includes exported PDF documentation alongside captured dashboard panels",
    ],
    implementation:
      "Configured in Splunk Enterprise ingesting WinEventLog:Security logs. Applies stats, sort, and timechart SPL pipelines to correlate authentication bursts and display recent event details.",
    results:
      "Working local Splunk Enterprise dashboard verified through 3 real dashboard screenshots and documented SPL queries plus PDF summary in the repository.",
    limitations:
      "Built in a single-host local Splunk Enterprise lab environment (localhost:8000); not connected to distributed enterprise forwarders or automated alerting/SOAR playbooks.",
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
    id: "insider-threat-detection",
    name: "Insider Threat Detection",
    subtitle: "Web-Based Behavioral Monitoring & ML Threat Analysis",
    primaryCategory: "cybersecurity",
    categories: ["cybersecurity", "ai-ml", "software-dev"],
    scope: "Security ML Platform",
    updated: "Apr 2026",
    repoUrl: "https://github.com/saisreeja6905/insider-threat-detection",
    language: "Python",
    summary:
      "Django-based security platform for monitoring user behavior, running exploratory cybersecurity threat analytics, and evaluating multiple ML/ensemble classifiers.",
    problem:
      "Internal security threats often blend into normal user workflows, requiring behavioral anomaly analysis paired with structured admin review.",
    objective:
      "Develop a web application with role-based admin/user workflows, exploratory outlier analysis, and comparative machine learning training/prediction pages for cybersecurity threat datasets.",
    metricsHighlight: "8+ ML classifiers integrated (RF, AdaBoost, XGBoost, SVM, etc.)",
    features: [
      "Role-based user and admin flows with hashed passwords (Django make_password / check_password) and admin approval gating",
      "EDA pipeline featuring Z-score and IQR outlier detection, box plots, and categorical threat distributions",
      "Multi-model ML comparison: Logistic Regression, Decision Tree, Random Forest, AdaBoost, XGBoost, SVM, KNN, and Naive Bayes",
      "Server-rendered Matplotlib, Seaborn, and Plotly visualizations plus prediction and training views",
      "SQLite persistence with serialized model and encoder storage",
    ],
    implementation:
      "Django 5.2 project structured into admins/ and users/ apps using LabelEncoder, StandardScaler, imbalanced-learn SMOTE support, and base64-encoded chart rendering.",
    results:
      "End-to-end Django source code with EDA, preprocessing, model training, and user/admin templates verified in the repository.",
    limitations:
      "Repository contains duplicated nested project folders (root and threat_detection/) and does not publish benchmark accuracy tables or a hosted demo. The admin login view currently uses hardcoded placeholder credentials suitable only for local academic demonstration — not production deployment.",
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
    id: "ecommerce-web-application",
    name: "E-Commerce Web Application (ApexStore)",
    subtitle: "Secure Full-Stack MERN Storefront & Admin Operations",
    primaryCategory: "software-dev",
    categories: ["software-dev", "cybersecurity"],
    scope: "Full-Stack MERN App",
    updated: "Nov 2026",
    repoUrl: "https://github.com/saisreeja6905/ecommerce-web-application",
    language: "JavaScript",
    summary:
      "Decoupled three-tier e-commerce platform using React 18, Node.js, Express, and MongoDB with JWT/RBAC security and server-side HMAC-SHA256 Razorpay sandbox verification.",
    problem:
      "Online storefronts must pair responsive multi-facet browsing with backend safeguards against client-side price tampering, brute-force requests, and unauthorized admin access.",
    objective:
      "Engineer a decoupled MERN application demonstrating full CRUD commerce workflows, role-based administration, security middleware, and cryptographic sandbox payment verification.",
    metricsHighlight: "10 REST API modules · 8 Mongoose models · HMAC-SHA256 verification",
    features: [
      "Catalog with live search, category/price/stock filtering, sorting, pagination, wishlist, and persistent cart",
      "Server-side price snapshot resolution and Razorpay sandbox payment verification via HMAC-SHA256 signature validation",
      "JWT auth, bcrypt password hashing, RBAC /admin dashboard for product/category CRUD, customer list, and order fulfillment",
      "Security middleware: Helmet headers, CORS policy, express-rate-limit (300 req / 15 min), and express-validator sanitization",
      "Automated product rating aggregation with compound unique review indexes",
    ],
    implementation:
      "React 18 + Vite 6 SPA using Context API (Auth, Cart, Wishlist) and Axios services; Node.js/Express REST API with Mongoose ODM, Multer, Morgan, compression, and Supertest / mongodb-memory-server integration test scaffolding.",
    results:
      "Structured full-stack repository with complete frontend/backend modules, database seed script, and integration test suite documented.",
    limitations:
      "No public live URL hosted; uses Razorpay test sandbox mode (no real money settlement) and requires local MongoDB or MongoDB Atlas configuration to run.",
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
    id: "trader-behavior-insights",
    name: "Trader Behavior Insights",
    subtitle: "Bitcoin Fear & Greed Sentiment vs. Trading Performance",
    primaryCategory: "data-analytics",
    categories: ["data-analytics"],
    scope: "EDA & Analytics Study",
    updated: "Jul 2026",
    repoUrl: "https://github.com/saisreeja6905/trader-behavior-insights",
    language: "Jupyter Notebook",
    summary:
      "Exploratory data analysis combining Hyperliquid trading records with the Bitcoin Fear & Greed Index to examine profitability, win rate, volume, and fees across sentiment regimes.",
    problem:
      "Analyzing trade history alone misses behavioral shifts driven by macro market psychology such as Extreme Fear versus Extreme Greed.",
    objective:
      "Merge historical trade logs with daily market sentiment ratings to uncover how profitability, trading activity, win rate, and variability shift across sentiment categories.",
    metricsHighlight: "Date-aligned merge of Hyperliquid trades & daily sentiment index",
    features: [
      "Data cleaning, feature engineering, and date-based merging of hyperliquid_trades and fear_greed_index CSV datasets",
      "Average Closed PnL comparison across Extreme Fear, Fear, Greed, and Extreme Greed regimes",
      "Win rate, trade count, daily PnL trend, transaction fee, and profit distribution charts",
      "Risk-management observations noting elevated volatility alongside higher average PnL in Extreme Greed",
    ],
    implementation:
      "Structured Jupyter Notebook pipeline using Python, Pandas, NumPy, and Matplotlib/Seaborn producing exported high-resolution charts.",
    results:
      "3 verified analytical charts exported in the repository showing average PnL, sentiment regime comparison, and volatility distribution across market sentiment categories.",
    limitations:
      "Observational historical EDA only — does not prove causation, implement backtested trading strategies, or connect to live market/sentiment APIs. Only fear_greed_index.csv is committed in data/ (large trade CSV omitted or external).",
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
    updated: "Feb 2026",
    repoUrl: "https://github.com/saisreeja6905/IntelliSQL-Gemini",
    language: "Python",
    summary:
      "AI-powered Natural Language to SQL system using Google Gemini Pro (gemini-1.5-pro-latest) to translate plain English questions into SQLite queries inside a Streamlit app.",
    problem:
      "Non-technical stakeholders often depend on analysts to write SQL queries for routine database exploration and reporting.",
    objective:
      "Enable conversational querying over a relational SQLite database by translating plain English questions into executable SQL via few-shot prompting.",
    features: [
      "Natural-language question input converted to SQL via few-shot Gemini prompt engineering",
      "Automatic execution against a local SQLite database (data.db) with instant tabular output",
      "Displays the generated SQL query transparently alongside returned results",
      "Multi-page Streamlit interface (Home, About, Intelligent Query Assistance)",
      "Full academic/internship lifecycle documentation across planning, data quality, and evaluation phases",
    ],
    implementation:
      "Python app integrating google-generativeai (gemini-1.5-pro-latest), python-dotenv environment variables, sqlite3 execution, and Streamlit UI.",
    results:
      "Working prototype code and phase documentation submitted as part of an AI/ML internship project; 1 GitHub star.",
    limitations:
      "Targets a single fixed STUDENTS table schema; executes LLM-generated SQL directly on SQLite without read-only AST/sandboxing guards or markdown code-fence stripping; requires a user-supplied Gemini API key and has no live hosted deployment.",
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
    name: "House Hunt",
    subtitle: "Multi-Role Property Discovery & Rental Management App",
    primaryCategory: "software-dev",
    categories: ["software-dev"],
    scope: "Full-Stack Web App",
    updated: "Sep 2026",
    repoUrl: "https://github.com/saisreeja6905/house-hunt",
    language: "JavaScript",
    summary:
      "Full-stack rental housing platform designed for Andhra Pradesh, India, connecting property owners, renters, and administrators across dedicated workflows.",
    problem:
      "Finding local rental houses requires structured city-based search, direct owner contact, and administrative moderation of listings and user accounts.",
    objective:
      "Deliver a multi-role web platform supporting owner property uploads, renter search and ratings, and admin user/booking management.",
    features: [
      "Owner workflow: registration, property listing upload with images, address/contact entry, and listing management",
      "Renter workflow: city-based search across Andhra Pradesh, detailed property views, owner contact, and ratings",
      "Admin workflow: dashboard overseeing all bookings, properties, and platform users",
      "Complete SDLC documentation including ER diagram, dataflow docs, UAT templates, and screen-recording demo file in repo",
    ],
    implementation:
      "Contains a full MERN implementation under Project Files/ (React, Express, MongoDB/Mongoose, JWT, bcryptjs, Multer) alongside a separate Vite + React + TypeScript + Tailwind + Supabase root scaffold.",
    results:
      "Complete source modules, ER diagram, design/testing documentation, and walkthrough video stored in the repository.",
    limitations:
      "No verified live demo URL found in GitHub metadata (README mentions Netlify generically). Repo contains two distinct frontend setups (CRA MERN under Project Files/ and Vite/Supabase at root) and includes a tracked .env file that should be rotated/removed from public VCS in production practice.",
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
    name: "Student Performance Web Application",
    subtitle: "Academic Record Management & Performance Analytics",
    primaryCategory: "data-analytics",
    categories: ["data-analytics", "software-dev"],
    scope: "Analytics Web App",
    updated: "Dec 2025",
    repoUrl: "https://github.com/saisreeja6905/student-performance-webapp",
    language: "Python",
    summary:
      "Flask and SQLite web portal to manage student records, branch/year subject assignments, marks entry, and aggregated academic performance summaries.",
    problem:
      "Manually managing marks across departments and academic years slows down identification of student-level and subject-level performance trends.",
    objective:
      "Build a lightweight relational web application enabling cohort filtering, automatic marks initialization for new subjects, and SQL-aggregated average score reports.",
    features: [
      "Filterable student roster by academic year and department (CSE, ECE, etc.)",
      "Subject creation automatically initializes marks rows for matching cohorts",
      "Upsert marks entry using SQLite ON CONFLICT DO UPDATE clauses",
      "Student-wise average leaderboard and subject-wise average performance pages",
    ],
    implementation:
      "Python Flask backend using parameterized sqlite3 queries, normalized 3-table schema (students, subjects, marks), and sidebar-navigated Jinja2 templates.",
    results:
      "Functional local Flask portal verified by 4 real screenshots in the repository capturing the home dashboard, student roster, subjects, and performance analytics.",
    limitations:
      "No user authentication, role separation, or input validation for mark bounds; designed as a local academic management app with no live hosted URL.",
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
    updated: "Jan 2026",
    repoUrl: "https://github.com/saisreeja6905/nl-to-sql-evaluation",
    language: "Python",
    summary:
      "Lightweight execution-based evaluation harness comparing expected ground-truth SQL queries against simulated LLM outputs to classify syntax and logical errors.",
    problem:
      "Text-based string matching fails to determine whether two syntactically different SQL queries return the same database result or fail silently on aggregations.",
    objective:
      "Validate SQL correctness via actual database execution and categorize failures into Correct, Logical Error, or Syntax Error.",
    features: [
      "Seeds a reproducible SQLite sales dataset (orders, products, regions, amounts, dates)",
      "Executes both ground-truth and simulated LLM queries using Pandas read_sql_query",
      "Compares DataFrame result sets to classify Correct, Logical Error, or Syntax Error",
      "Demonstrates common aggregation and GROUP BY failure patterns",
    ],
    implementation:
      "Single-script Python harness using sqlite3 and Pandas for deterministic execution-based comparison.",
    results:
      "Clean reproducible academic mini-project evaluating 5 benchmark SQL queries against simulated LLM outputs (3 correct, 2 logical errors).",
    limitations:
      "Uses 5 hardcoded simulated LLM outputs over an 8-row sample table rather than invoking a live LLM API or standard multi-table benchmarks (e.g., Spider/BIRD); strict DataFrame equality is sensitive to row/column ordering.",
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
    updated: "Feb 2026",
    repoUrl: "https://github.com/saisreeja6905/aml-transaction-monitoring",
    language: "Python",
    summary:
      "Anti-Money Laundering prototype flagging suspicious transactions by combining threshold/velocity rules with Scikit-learn Isolation Forest anomaly detection.",
    problem:
      "Static financial rules miss subtle amount outliers, while purely unsupervised models benefit from transparent compliance thresholds.",
    objective:
      "Demonstrate a hybrid AML monitoring script combining deterministic velocity/amount flags with Isolation Forest outlier scoring.",
    features: [
      "Rule-based flags for high-value transfers (amount > 10,000) and rapid consecutive account transactions (< 60s)",
      "Unsupervised anomaly detection via IsolationForest (contamination=0.02)",
      "Consolidated suspicious-activity flag combining rule triggers and ML outliers",
    ],
    implementation:
      "Focused Python script using Pandas grouping/diffs and Scikit-learn IsolationForest on transactions.csv.",
    results:
      "Minimal runnable prototype demonstrating combined rule-based + unsupervised ML transaction flagging.",
    limitations:
      "Prototype script only — runs on a small synthetic CSV without datetime parsing safeguards, persistent case management, feature scaling, or precision/recall evaluation.",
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
    updated: "Feb 2026",
    repoUrl: "https://github.com/saisreeja6905/sanctions-screening",
    language: "Python",
    summary:
      "Compliance screening prototype using fuzzy string matching to identify potential matches between customer records and restricted sanctions lists.",
    problem:
      "Exact string matching misses spelling variations, typos, and transliteration differences during entity sanctions screening.",
    objective:
      "Illustrate core fuzzy-matching screening logic comparing customer names against a restricted entity list.",
    features: [
      "Compares customer names against restricted entity CSV entries via RapidFuzz similarity ratio",
      "Threshold rule (fuzz.ratio > 85) assigning Match or Clear status",
      "Tabular console output for transparent inspection",
    ],
    implementation:
      "Concise Python prototype combining RapidFuzz and Pandas DataFrame processing.",
    results:
      "Clean runnable prototype demonstrating fuzzy name-matching compliance screening.",
    limitations:
      "Prototype scale only — uses a sample CSV, simple O(N×M) ratio matching without phonetic/alias normalization, case folding, or official OFAC/UN list ingestion.",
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
    updated: "Feb 2026",
    repoUrl: "https://github.com/saisreeja6905/kyc-risk-scoring",
    language: "Python",
    summary:
      "Customer Due Diligence (CDD) prototype computing AML risk scores and assigning Low, Medium, or High risk tiers from regulatory indicators.",
    problem:
      "Onboarding workflows require repeatable, interpretable risk tiering based on jurisdictional risk, PEP status, and expected transaction volume.",
    objective:
      "Prototype a transparent weighted scoring model converting customer regulatory attributes into standardized AML risk tiers.",
    features: [
      "Weighted rules: high-risk country (+40), PEP indicator (+30), transaction volume > 50,000 (+30)",
      "Deterministic tier thresholds: High (≥ 70), Medium (≥ 40), Low (< 40)",
      "Structured customer_id, risk_score, and risk_level summary output",
    ],
    implementation:
      "Focused Python script using Pandas row scoring for explainable onboarding triage.",
    results:
      "Working prototype illustrating rule-based Customer Due Diligence tiering logic.",
    limitations:
      "Uses fixed illustrative weights on a sample CSV without historical calibration, API integration, audit logging, or enhanced due diligence workflows.",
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
    id: "ai-ml",
    title: "AI & Machine Learning",
    accent: "blue",
    items: [
      "Machine Learning",
      "Scikit-learn",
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
    id: "software-dev",
    title: "Software Engineering",
    accent: "blue",
    items: [
      "Python",
      "Java",
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "Express.js",
      "Flask",
      "Django",
      "Streamlit",
      "REST APIs",
      "JWT & RBAC",
      "Tailwind CSS",
      "Git & GitHub",
    ],
  },
  {
    id: "data-analytics",
    title: "Data Analytics & Databases",
    accent: "cyan",
    items: [
      "SQL",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Plotly",
      "Jupyter Notebook",
      "Power BI",
      "Tableau",
      "Excel",
      "PostgreSQL",
      "MongoDB",
      "MySQL & SQLite",
      "Regex & Shell Scripting",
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
    domain: "Software Engineering",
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
  domains: ["Cybersecurity", "AI & ML", "Ensemble Methods"],
  summary:
    "Research examining behavioral insider threat detection through a machine learning framework comparing ensemble classification methods to identify anomalous internal user activity.",
  note: "Publication details listed as published. DOI, page numbers, and external links are intentionally omitted until officially archived; manuscript details available upon request.",
};

export const CERTIFICATIONS = [
  { title: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", category: "Cybersecurity" },
  { title: "Splunk Introduction Course", issuer: "Splunk", category: "SIEM & SOC" },
  { title: "Introduction to Generative AI", issuer: "Google Cloud Skills Boost", category: "AI & GenAI" },
  { title: "Data Analysis Using Python", issuer: "APSSDC", category: "Data Analytics" },
  { title: "Java Programming", issuer: "edX (Codio)", category: "Software Eng" },
  { title: "Cloud Computing Fundamentals", issuer: "IBM SkillsBuild", category: "Cloud & Infra" },
  { title: "Wipro TalentNext Digital Skills Readiness Program", issuer: "Wipro", category: "Digital Readiness" },
];
