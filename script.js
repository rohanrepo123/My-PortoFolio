const GITHUB_USER = "rohanrepo123";
const LINKEDIN_URL = "https://www.linkedin.com/in/rohan-kumar2027/";

// Curated descriptions from project READMEs and the supplied resume.
const projects = [
  {
    "name": "RoadCap-ReWIn",
    "category": [
      "cv",
      "dl",
      "research"
    ],
    "role": "Traffic Sign Detection & Semantic Captioning",
    "language": "Jupyter Notebook",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/RoadCap-ReWIn-",
    "featured": true,
    "priority": 3,
    "summary": "Built a traffic-sign detection and captioning pipeline with YOLO, BLIP, ViT-GPT2 and Qwen3-VL. Extended ReWaIn-MTS into approximately 11.4K image-caption pairs across 37 classes.",
    "tags": [
      "YOLOv8",
      "Qwen3-VL",
      "BLIP",
      "ViT-GPT2",
      "PyTorch",
      "HuggingFace",
      "LoRA"
    ],
    "metrics": [
      "96.89% mAP@50",
      "93.98% recall",
      "37 classes"
    ],
    "result": "BLIP achieved 0.755 BLEU-4 and 1.799 CIDEr. Region-of-interest crops improved captioning over full-image training.",
    "architecture": "Road Scene → YOLO Detection → Sign Crop → BLIP / ViT-GPT2 / Qwen3-VL → Semantic Explanation"
  },
  {
    "name": "AI Tutor Transformer Based",
    "category": [
      "nlp",
      "dl",
      "ml",
      "backend",
      "research"
    ],
    "role": "Distributed Intelligent Tutoring System",
    "language": "Jupyter Notebook",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/AI-Tutor-Transformer-Based-",
    "featured": true,
    "priority": 17,
    "summary": "Built a distributed tutoring system with separate services for intent detection, topic classification and learning-style prediction, connected to LLM-generated teaching responses.",
    "tags": [
      "FastAPI",
      "Sentence-BERT",
      "Word2Vec",
      "LSTM",
      "Scikit-learn",
      "Gemma",
      "Distributed AI"
    ],
    "metrics": [
      "3 NLP services",
      "FastAPI architecture"
    ],
    "result": "Benchmarked LSTM, SVM and Random Forest classifiers to compare prediction quality and inference speed.",
    "architecture": "Student Query → Topic Detection → Tutor Mode Prediction → Retrieval → Prompt Construction → Gemma → Adaptive Response"
  },
  {
    "name": "Civic Complaint Prioritization",
    "category": [
      "nlp",
      "dl",
      "ml",
      "research"
    ],
    "role": "Multilingual Civic Complaint Classification & Triage",
    "language": "Jupyter Notebook",
    "year": "2025",
    "url": "https://github.com/rohanrepo123/Civic-Complaint-Prioritization-a-NLP-approach",
    "featured": true,
    "priority": 4,
    "summary": "Built multilingual complaint triage for 24,992 citizen complaints, 32 categories and four urgency levels. Compared classical ML models with IndicBERT and XLM-R, and explored NLI for urgency prediction.",
    "tags": [
      "IndicBERT",
      "XLM-R",
      "mBERT",
      "XGBoost",
      "SVM",
      "NLI",
      "HuggingFace"
    ],
    "metrics": [
      "24,992 complaints",
      "32 categories",
      "4 urgency levels"
    ],
    "result": "The NLI-based urgency framework achieved 82.95% accuracy.",
    "architecture": "Complaint → Preprocessing → Category Classification + Urgency Reasoning → Priority Assignment"
  },
  {
    "name": "The Pitch Visualizer",
    "category": [
      "genai",
      "nlp",
      "cv"
    ],
    "role": "Story-to-Storyboard Generation",
    "language": "Python",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/The-Pitch-Visualizer",
    "featured": true,
    "priority": 20,
    "summary": "Generative AI application that converts stories or pitches into coherent visual storyboards. The pipeline decomposes text into panels, creates image prompts, streams generated scenes incrementally, and maintains visual continuity using extracted scene memory and style locking.",
    "tags": [
      "Flask",
      "OpenAI",
      "LangChain",
      "Pydantic",
      "NDJSON",
      "Vision Models",
      "Prompt Engineering"
    ],
    "architecture": "Story → Panel Decomposition → Prompt Enhancement → Image Generation → Visual Memory → Next Panel"
  },
  {
    "name": "Hired",
    "category": [
      "rag",
      "nlp",
      "backend",
      "genai"
    ],
    "role": "Conversational RAG Assessment Recommender",
    "language": "Python",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/Hired",
    "featured": true,
    "priority": 18,
    "summary": "Stateless FastAPI service that recommends SHL assessments through conversational retrieval. It combines semantic search, ChromaDB, OpenAI embeddings, Groq-based reasoning, clarification turns, recommendation validation, and context compression to keep answers grounded in the assessment catalog.",
    "tags": [
      "FastAPI",
      "RAG",
      "ChromaDB",
      "OpenAI Embeddings",
      "Groq",
      "LangChain",
      "Prompt Engineering"
    ],
    "metrics": [
      "Stateless API",
      "GET /health",
      "POST /chat",
      "Live deployment"
    ],
    "result": "Recommendations are validated against the catalog and the system explicitly handles clarification, refusal, prompt-injection, and off-topic cases.",
    "architecture": "User Query → FastAPI → Context Extraction → ChromaDB Retrieval → Context Compression → Groq LLM → Validation → JSON Response"
  },
  {
    "name": "Electricity Consumption ML Project",
    "category": [
      "ml",
      "data-science"
    ],
    "role": "Household Power Consumption Forecasting",
    "language": "Jupyter Notebook",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/Electricity_Consumption_ML_Project",
    "featured": true,
    "priority": 16,
    "summary": "Machine-learning project for forecasting household electricity consumption using gradient-boosting approaches, including XGBoost and Gradient Boosting, with the objective of modeling and predicting power-demand patterns from historical consumption data.",
    "tags": [
      "XGBoost",
      "Gradient Boosting",
      "Machine Learning",
      "Forecasting",
      "Regression",
      "Python"
    ]
  },
  {
    "name": "AI Document Analyzer",
    "category": [
      "rag",
      "nlp",
      "backend"
    ],
    "role": "Document Intelligence & Semantic Search",
    "language": "Python",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/AI-Document-Analyzer-",
    "featured": true,
    "priority": 17,
    "summary": "End-to-end document intelligence application for PDFs, DOCX files, and images. The system combines OCR, transformer-based summarization, named-entity recognition, keyword extraction, document classification logic, and FAISS-powered semantic search.",
    "tags": [
      "Flask",
      "Tesseract OCR",
      "FAISS",
      "Sentence Transformers",
      "KeyBERT",
      "NER",
      "HuggingFace"
    ],
    "architecture": "Upload → OCR / Text Extraction → Cleaning → Summarization → NER → Keywords → Embeddings → FAISS Search"
  },
  {
    "name": "Giftyy for MumzWorld",
    "category": [
      "genai",
      "rag",
      "nlp",
      "recommendation"
    ],
    "role": "Grounded Multimodal Gift Recommendation",
    "language": "Python",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/Giftyy-For-MumzWorld-",
    "featured": true,
    "priority": 18,
    "summary": "Flask-based gift recommendation system for baby and mom products that supports text queries, browser speech input, image uploads, temporary conversational context, and grounded recommendations from a local product catalog.",
    "tags": [
      "Flask",
      "Ollama",
      "Qwen3-VL",
      "Embeddings",
      "Recommendation",
      "LangChain",
      "Multimodal AI"
    ],
    "metrics": [
      "15 deterministic evaluation cases",
      "Quickstart mode",
      "Full Ollama mode"
    ],
    "result": "The repository includes deterministic evaluation coverage for constraint handling, retrieval grounding, uncertainty, conversation carryover, and multimodal behavior.",
    "architecture": "User Text / Speech / Image → Query Understanding → Catalog Retrieval → Ranking → Grounded Recommendation"
  },
  {
    "name": "LearnTube AI",
    "category": [
      "rag",
      "genai",
      "nlp"
    ],
    "role": "YouTube Video Q&A Assistant",
    "language": "Python",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/LearnTube-AI-YouTube-Video-Q-A-Assistant-using-RAG-",
    "featured": true,
    "priority": 19,
    "summary": "RAG application that turns YouTube transcripts into an interactive question-answering system. It extracts multilingual transcripts, chunks the content, generates embeddings, stores them in ChromaDB, retrieves relevant passages, and uses Gemini to generate context-aware responses.",
    "tags": [
      "LangChain",
      "Gemini",
      "ChromaDB",
      "Embeddings",
      "YouTube Transcript API",
      "Streamlit",
      "RAG"
    ],
    "architecture": "YouTube URL → Transcript Extraction → Chunking → Embeddings → ChromaDB → Retrieval → Gemini → Answer"
  },
  {
    "name": "Nemo-Chatbot",
    "category": [
      "genai",
      "nlp"
    ],
    "role": "LLM Chatbot",
    "language": "Python",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/Nemo-Chatbot",
    "featured": false,
    "priority": 20,
    "summary": "Agentic chatbot with streaming conversations, SQLite-backed chat memory, multiple threads, and tools for web search, weather, markets, currency, movies, and calculations.",
    "tags": [
      "LangGraph",
      "SQLite",
      "Streamlit",
      "Tool Calling",
      "Human in the Loop"
    ],
    "demo": "https://omni-nemobot.streamlit.app/"
  },
  {
    "name": "Face Blurring New Approach",
    "category": [
      "cv"
    ],
    "role": "Real-Time Face Privacy Masking",
    "language": "Jupyter Notebook",
    "year": "2025",
    "url": "https://github.com/rohanrepo123/Face_Blurring-New_approach",
    "featured": false,
    "priority": 21,
    "summary": "Computer-vision privacy system that detects faces and applies adaptive masking using OpenCV and facial landmark information, with additional head-pose estimation for more robust handling of live webcam frames.",
    "tags": [
      "OpenCV",
      "MTCNN",
      "Facial Landmarks",
      "Head Pose",
      "Real-Time CV"
    ]
  },
  {
    "name": "YOLO Object Detection",
    "category": [
      "cv",
      "dl"
    ],
    "role": "Object Detection Pipeline",
    "language": "Jupyter Notebook",
    "year": "2025",
    "url": "https://github.com/rohanrepo123/Yolo_Object_Detection",
    "featured": false,
    "priority": 22,
    "summary": "Computer-vision experimentation pipeline built around YOLOv5 and PyTorch, covering model setup, inference, object localization, and visualization of detection results.",
    "tags": [
      "YOLOv5",
      "PyTorch",
      "Object Detection",
      "Computer Vision"
    ]
  },
  {
    "name": "Dark Horse ClaudeSolvathon",
    "category": [
      "rag",
      "nlp",
      "research",
      "hackathon"
    ],
    "role": "Research Search Engine",
    "language": "Jupyter Notebook",
    "year": "2025",
    "url": "https://github.com/rohanrepo123/Dark_Horse_ClaudeSolvathon",
    "featured": false,
    "priority": 23,
    "summary": "Research-oriented RAG search system developed for a dark-matter research problem, combining retrieval and language-model reasoning to make scientific information easier to query.",
    "tags": [
      "RAG",
      "Research Search",
      "Claude",
      "Information Retrieval",
      "Hackathon"
    ],
    "achievement": "4th Place — ClaudeSolvathon, IIIT Nagpur"
  },
  {
    "name": "Visitor Management System",
    "category": [
      "web",
      "fullstack"
    ],
    "role": "Visitor Management Web Application",
    "language": "Python",
    "year": "2025",
    "url": "https://github.com/rohanrepo123/Visitor-management-System",
    "featured": false,
    "priority": 25,
    "summary": "Web-based visitor management application designed to digitize visitor registration and management workflows through a centralized web interface.",
    "tags": [
      "Flask",
      "Python",
      "HTML",
      "CSS",
      "JavaScript",
      "Web Development"
    ]
  },
  {
    "name": "Netflix Like OTT",
    "category": [
      "web",
      "fullstack"
    ],
    "role": "OTT Streaming Platform",
    "language": "Python",
    "year": "2025",
    "url": "https://github.com/rohanrepo123/Netflix_like_OTT",
    "featured": false,
    "priority": 26,
    "summary": "Netflix-inspired OTT web application focused on building a streaming-platform style interface with content browsing, media presentation, and a full web application experience.",
    "tags": [
      "Web Development",
      "OTT",
      "Frontend",
      "Backend",
      "HTML",
      "CSS",
      "JavaScript"
    ]
  },
  {
    "name": "Quiz by Flask",
    "category": [
      "web",
      "backend"
    ],
    "role": "Flask Quiz Application",
    "language": "Python",
    "year": "2025",
    "url": "https://github.com/rohanrepo123/Quiz_byFlask",
    "featured": false,
    "priority": 27,
    "summary": "Lightweight quiz web application built with Flask, demonstrating server-side routing, web forms, question handling, and interactive quiz functionality.",
    "tags": [
      "Flask",
      "Python",
      "HTML",
      "CSS",
      "Web Forms",
      "Backend"
    ]
  },
  {
    "name": "AgentOps",
    "category": [
      "agentic",
      "rag",
      "backend",
      "research"
    ],
    "role": "Incident investigation · In development",
    "language": "Python",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/AgentOps",
    "featured": true,
    "priority": 2,
    "summary": "Building an incident investigation platform with typed LangGraph workflows, read-only tools for logs, metrics and databases, and FAISS retrieval over operational runbooks.",
    "tags": [
      "LangGraph",
      "FastAPI",
      "RAG Evaluation",
      "Observability",
      "LLMOps"
    ],
    "architecture": "Incident → Evidence retrieval → Hypothesis validation → Root-cause recommendation",
    "metrics": [
      "64.44% Recall@5",
      "53-document synthetic corpus"
    ],
    "result": "Multi-query retrieval achieved 64.44% Recall@5 on the synthetic AcmeCloud benchmark. The investigation agent is in development.",
    "caseStudy": [
      ["Problem", "Investigate incidents across documentation, logs, metrics, database state, service health and incident history."],
      ["Approach", "Typed LangGraph workflow with read-only tools, runbook retrieval, evidence tracking and hypothesis validation."],
      ["Evaluation", "Retrieval tuning reached 64.44% Recall@5 on a synthetic incident benchmark."],
      ["Limitations", "The benchmark is synthetic and the incident investigation agent remains in development."],
      ["What I learned", "TODO: add your personal takeaway from this incident-investigation project."]
    ]
  },
  {
    "name": "Corrective RAG",
    "category": [
      "agentic",
      "rag",
      "nlp",
      "research"
    ],
    "role": "Adaptive Retrieval with Evidence Grading",
    "language": "Jupyter Notebook",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/Corrective-RAG",
    "featured": true,
    "priority": 6,
    "summary": "LangGraph CRAG pipeline that grades retrieved chunks, rewrites weak queries, falls back to Tavily web search, and filters retrieved text at sentence level before answer generation.",
    "tags": [
      "LangGraph",
      "LangChain",
      "Tavily",
      "Ollama",
      "Retrieval Grading"
    ],
    "architecture": "Query → Retrieve → Grade → Refine or Search Web → Filter Evidence → Answer"
  },
  {
    "name": "JARVIS Desktop Assistant",
    "category": [
      "agentic",
      "genai",
      "cv",
      "backend"
    ],
    "role": "Local Voice-Enabled Windows Assistant",
    "language": "Python",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/JARVIS-CUDA-Enabled-Desktop-AI-Assistant",
    "featured": true,
    "priority": 13,
    "summary": "Windows desktop assistant combining local Ollama chat, LangGraph tools and memory, faster-whisper transcription with CUDA acceleration and CPU fallback, streaming replies, and optional spoken responses.",
    "tags": [
      "Ollama",
      "LangGraph",
      "Whisper",
      "CUDA",
      "Voice UI"
    ]
  },
  {
    "name": "Cats vs Dogs Classifier",
    "category": [
      "cv",
      "dl",
      "ml"
    ],
    "role": "CNN & VGG16 Transfer Learning",
    "language": "Jupyter Notebook",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/Caty-Dogy",
    "featured": true,
    "priority": 15,
    "summary": "Image-classification study comparing custom CNNs with VGG16 transfer learning, augmentation, and fine-tuning on a 10,028-image Kaggle dataset.",
    "tags": [
      "TensorFlow",
      "Keras",
      "CNN",
      "VGG16",
      "Transfer Learning"
    ],
    "result": "Fine-tuned VGG16 reached 95.06% validation accuracy."
  },
  {
    "name": "Fine-Tuned BERT Emotion Classifier",
    "category": [
      "nlp",
      "dl",
      "ml",
      "research"
    ],
    "role": "Emotion Classification & Selective Fine-Tuning",
    "language": "Jupyter Notebook",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/Fined-Tuned-Bert",
    "featured": true,
    "priority": 16,
    "summary": "Hugging Face training study comparing full BERT fine-tuning with selective unfreezing for sadness, joy, and anger classification on a filtered emotion dataset.",
    "tags": [
      "BERT",
      "Transformers",
      "Hugging Face Trainer",
      "Fine-Tuning",
      "PyTorch"
    ],
    "metrics": [
      "10,028 examples",
      "3 emotion labels",
      "Full and selective tuning"
    ]
  },
  {
    "name": "FastRender",
    "category": [
      "backend",
      "web"
    ],
    "role": "FastAPI Deployment",
    "language": "Python",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/FastRender",
    "featured": false,
    "priority": 30,
    "summary": "FastAPI application configured for deployment on Render.",
    "tags": [
      "FastAPI",
      "Render",
      "Python",
      "Deployment"
    ]
  },
  {
    "name": "Automated Blog Posting",
    "category": [
      "agentic",
      "genai",
      "nlp"
    ],
    "role": "AI-Assisted Blog Publishing (In Development)",
    "language": "Jupyter Notebook",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/Automated-Blog-Posting",
    "featured": false,
    "priority": 31,
    "summary": "An AI blog-posting project currently in development.",
    "tags": [
      "Generative AI",
      "Content Workflow",
      "In Development"
    ]
  },
  {
    "name": "Document Scanner",
    "category": [
      "cv",
      "ml"
    ],
    "role": "Computer Vision Utility",
    "language": "Python",
    "year": "2025",
    "url": "https://github.com/rohanrepo123/Document_Scanner",
    "featured": false,
    "priority": 32,
    "summary": "Python computer-vision repository for document scanning.",
    "tags": [
      "Python",
      "Computer Vision",
      "Image Processing"
    ]
  },
  {
    "name": "Face Detection & Recognition",
    "category": [
      "cv",
      "ml"
    ],
    "role": "OpenCV Face Recognition",
    "language": "Python",
    "year": "2025",
    "url": "https://github.com/rohanrepo123/Face_Detection",
    "featured": false,
    "priority": 33,
    "summary": "Face detection and recognition pipeline using Haar cascades and an LBPH recognizer trained on a custom image dataset.",
    "tags": [
      "OpenCV",
      "Haar Cascades",
      "LBPH",
      "Python"
    ]
  },
  {
    "name": "My Portfolio Website",
    "category": [
      "web",
      "backend"
    ],
    "role": "Personal Portfolio & GitHub Pages",
    "language": "JavaScript",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/My-PortoFolio",
    "featured": false,
    "priority": 34,
    "summary": "This portfolio: a responsive static site with project discovery and live public repository tracking.",
    "tags": [
      "HTML",
      "CSS",
      "JavaScript",
      "GitHub Pages"
    ]
  },
  {
    "name": "GitHub Profile README",
    "category": [
      "web",
      "research"
    ],
    "role": "Developer Profile",
    "language": "Markdown",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/rohanrepo123",
    "featured": false,
    "priority": 35,
    "summary": "GitHub profile README describing research interests, current work, technical stack, and contact links.",
    "tags": [
      "Markdown",
      "GitHub",
      "Developer Profile"
    ]
  },
  {
    "name": "CivicFlow",
    "category": [
      "agentic",
      "rag",
      "backend"
    ],
    "role": "Public-service application assistant",
    "language": "Python / TypeScript",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/Civic-Flow",
    "featured": true,
    "priority": 5,
    "summary": "A collaborative public-service assistant with a checkpointed LangGraph workflow, FastAPI services, a React workspace and an isolated browser worker. Supports requirements discovery and resumable application assistance.",
    "metrics": [
      "Resumable workflows",
      "Human approval controls"
    ],
    "result": "Local demos and mock tests cover the service workflow. Portal verification and production deployment remain separate steps.",
    "tags": [
      "LangGraph",
      "FastAPI",
      "React",
      "FAISS",
      "Playwright"
    ],
    "architecture": "Service request → Source retrieval → Requirements → Citizen review → Guided application"
  },
  {
    "name": "Multi-Agent Research Reporter",
    "category": ["agentic", "rag", "nlp", "research"],
    "role": "Evidence Evaluation & Research Reporting",
    "language": "Python",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/multi-agent-research-reporter",
    "featured": true,
    "priority": 1,
    "summary": "Resumable multi-agent evaluation workspace for comparing retrieval strategies and language-model providers on labeled claim-verification cases, with run logs and an evaluation dashboard.",
    "metrics": ["8 synthetic verification cases", "Retrieval and provider comparisons"],
    "result": "Results are descriptive of a small synthetic fixture, not a general accuracy benchmark.",
    "tags": ["LangGraph", "RAG Evaluation", "BGE", "Reranking", "LLM Providers"],
    "architecture": "Claim → Hybrid Retrieval → Researcher → Analyst → Fact Checker → Writer → Evaluation Report",
    "caseStudy": [
      ["Problem", "Compare evidence retrieval and verdict quality on a small, labeled claim-verification set."],
      ["Approach", "A five-agent LangGraph workflow with conditional routing, typed state, structured outputs and bounded iterations."],
      ["Evaluation", "Hybrid dense + lexical RRF retrieval raised GPT-4o mini verdict accuracy from 87.5% to 100% (8/8 synthetic cases). CI reported 85 passing tests across Python 3.11 and 3.13."],
      ["Limitations", "Eight synthetic cases are a small fixture; the result is descriptive and not a general accuracy benchmark."],
      ["What I learned", "TODO: add your personal takeaway from building and evaluating this workflow."]
    ]
  },
  {
    "name": "JanSetu AI",
    "category": ["agentic", "rag", "nlp"],
    "role": "Civic Service Routing Prototype",
    "language": "Jupyter Notebook",
    "year": "2026",
    "url": "https://github.com/rohanrepo123/JanSetu-AI-or-NagrikFlow-",
    "featured": true,
    "priority": 8,
    "summary": "Notebook prototype for routing civic-service questions by topic and retrieving relevant guidance from documents and service sources using tools and vector search.",
    "tags": ["LangGraph", "FAISS", "Tool Calling", "Civic Tech", "RAG"],
    "architecture": "Citizen Query → Service Category → Guidance Retrieval → Context-Aware Response"
  }
];

const projectGrid = document.querySelector("#project-grid");
const filterButtons = document.querySelectorAll(".filter-button");
const projectSearch = document.querySelector("#project-search");
const projectCount = document.querySelector("#project-count");
const loadMoreButton = document.querySelector("#load-more");
const PROJECTS_PER_PAGE = 6;
let liveRepositories = null;
let activeProjectFilter = "all";
let visibleProjectLimit = PROJECTS_PER_PAGE;

function setupNameReconstruction() {
  const name = document.querySelector(".hero-name");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!name || motionQuery.matches || !window.requestAnimationFrame) return;

  const bounds = name.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;

  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const canvas = document.createElement("canvas");
  canvas.className = "name-reconstruction";
  canvas.setAttribute("aria-hidden", "true");
  canvas.width = Math.ceil(bounds.width * ratio);
  canvas.height = Math.ceil(bounds.height * ratio);
  canvas.style.width = `${bounds.width}px`;
  canvas.style.height = `${bounds.height}px`;

  const offscreen = document.createElement("canvas");
  offscreen.width = canvas.width;
  offscreen.height = canvas.height;
  const source = offscreen.getContext("2d", { willReadFrequently: true });
  const output = canvas.getContext("2d");
  if (!source || !output) return;

  const style = window.getComputedStyle(name);
  source.scale(ratio, ratio);
  source.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  source.textAlign = "center";
  source.textBaseline = "middle";
  source.fillStyle = "#ffffff";
  source.fillText(name.textContent, bounds.width / 2, bounds.height / 2);

  const pixels = source.getImageData(0, 0, canvas.width, canvas.height);
  const targets = [];
  const stride = Math.max(4, Math.round(5 * ratio));
  for (let y = 0; y < canvas.height; y += stride) {
    for (let x = 0; x < canvas.width; x += stride) {
      if (pixels.data[(y * canvas.width + x) * 4 + 3] > 100) {
        targets.push({ x: x / ratio, y: y / ratio });
      }
    }
  }
  if (!targets.length) return;

  const center = { x: bounds.width / 2, y: bounds.height / 2 };
  const particles = targets.map((target, index) => {
    const angle = (index / targets.length) * Math.PI * 2;
    const spoke = Math.floor((angle / (Math.PI * 2)) * 24);
    const spokeAngle = (spoke / 24) * Math.PI * 2;
    const distance = Math.max(bounds.width, bounds.height) * (0.65 + (index % 7) * 0.09);
    return { target, start: { x: center.x + Math.cos(spokeAngle) * distance, y: center.y + Math.sin(spokeAngle) * distance } };
  });

  name.append(canvas);
  name.classList.add("is-reconstructing");
  const start = performance.now();
  const duration = 1550;

  function draw(now) {
    if (motionQuery.matches || !name.isConnected) {
      name.classList.remove("is-reconstructing");
      canvas.remove();
      return;
    }
    const progress = Math.min(1, (now - start) / duration);
    const ease = 1 - Math.pow(1 - progress, 2.4);
    output.clearRect(0, 0, bounds.width, bounds.height);
    for (const particle of particles) {
      const x = particle.start.x + (particle.target.x - particle.start.x) * ease;
      const y = particle.start.y + (particle.target.y - particle.start.y) * ease;
      output.fillStyle = `rgba(255,180,84,${0.25 + 0.75 * progress})`;
      output.fillRect(x, y, 1.8, 1.8);
    }
    if (progress < 1) {
      requestAnimationFrame(draw);
    } else {
      window.setTimeout(() => {
        name.classList.remove("is-reconstructing");
        canvas.remove();
      }, 100);
    }
  }

  requestAnimationFrame(draw);
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function repositorySlug(url) {
  return new URL(url).pathname.split("/").filter(Boolean).at(-1).toLowerCase();
}

function classifyRepository(repo) {
  const signal = `${repo.name} ${repo.description || ""} ${repo.language || ""}`.toLowerCase();
  const categories = [];
  if (/agent|assistant|chatbot|autonomous|workflow/.test(signal)) categories.push("agentic");
  if (/rag|retriev|vector|embedding|search/.test(signal)) categories.push("rag");
  if (/nlp|text|language|bert|llm|chat|transcri|blog/.test(signal)) categories.push("nlp");
  if (/vision|image|face|yolo|cnn|detection|scanner|caption|mri|opencv/.test(signal)) categories.push("cv");
  if (/research|paper|benchmark|dataset|medical|mri/.test(signal)) categories.push("research");
  if (/machine learning|deep learning|classifier|forecast|prediction|tensorflow|pytorch/.test(signal)) categories.push("ml");
  if (/web|website|portfolio|flask|fastapi|html|javascript|php/.test(signal)) categories.push("web");
  return categories.length ? [...new Set(categories)] : [repo.language === "Python" ? "ml" : "web"];
}

function getProjectCatalog() {
  if (!liveRepositories) return projects;

  const curatedBySlug = new Map(projects.map((project) => [repositorySlug(project.url), project]));
  return liveRepositories.map((repo) => {
    const curated = curatedBySlug.get(repo.name.toLowerCase());
    if (curated) {
      return { ...curated, language: repo.language || curated.language, pushedAt: repo.pushed_at, stars: repo.stargazers_count };
    }

    const name = repo.name === GITHUB_USER ? "GitHub Profile README" : repo.name.replace(/[-_]+/g, " ");
    return {
      name,
      category: classifyRepository(repo),
      role: repo.name === GITHUB_USER ? "Developer Profile" : `${repo.language || "Public"} Repository`,
      language: repo.language || "Mixed",
      year: repo.pushed_at ? new Date(repo.pushed_at).getFullYear() : "",
      url: repo.html_url,
      summary: repo.description || "Public repository on GitHub. Open the repository to explore its source and documentation.",
      tags: [repo.language || "GitHub", "Public repository"],
      pushedAt: repo.pushed_at,
      stars: repo.stargazers_count,
    };
  });
}

function matchesProjectFilter(project, filter) {
  if (filter === "all") return true;
  if (filter === "agentic") return project.category.includes("agentic") || project.category.includes("genai");
  return project.category.includes(filter);
}

function renderProjects() {
  const query = projectSearch.value.trim().toLowerCase();
  const catalog = getProjectCatalog()
    .filter((project) => matchesProjectFilter(project, activeProjectFilter))
    .filter((project) => `${project.name} ${project.role} ${project.summary} ${project.tags.join(" ")}`.toLowerCase().includes(query))
    .sort((first, second) => (first.priority ?? 99) - (second.priority ?? 99));
  const visible = catalog.slice(0, visibleProjectLimit);

  projectCount.textContent = `${catalog.length} ${catalog.length === 1 ? "repository" : "repositories"}${query ? " found" : " in the portfolio"}`;
  loadMoreButton.hidden = visible.length >= catalog.length;
  loadMoreButton.textContent = `Show ${Math.min(PROJECTS_PER_PAGE, catalog.length - visible.length)} more`;
  projectGrid.innerHTML = visible
    .map(
      (project) => `
        <article class="project-card ${project.featured ? "featured-project" : ""} ${project.priority <= 2 ? "lead-project" : ""}">
          <div class="project-topline">
            <span>${escapeHTML(project.role)}</span>
            <span>${escapeHTML(project.language)}${project.stars ? ` · ${project.stars} ★` : ""}</span>
          </div>
          <h3>${escapeHTML(project.name)}</h3>
          <p>${escapeHTML(project.summary)}</p>
          ${project.metrics?.length ? `<div class="project-metrics">${project.metrics.map(metric => `<span>${escapeHTML(metric)}</span>`).join("")}</div>` : ""}
          ${project.result ? `<p class="project-result">${escapeHTML(project.result)}</p>` : ""}
          <div class="project-tags">
            ${project.tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join("")}
          </div>
          ${project.architecture ? `<details class="project-details" ${project.priority <= 2 ? "open" : ""}><summary>How it works</summary><div class="architecture-content"><div class="architecture-flow" aria-label="${escapeHTML(project.architecture)}">${project.architecture.split("→").map(step => `<span>${escapeHTML(step.trim())}</span>`).join("<i aria-hidden=\"true\">→</i>")}</div><span class="flow-pulse" aria-hidden="true"></span></div></details>` : ""}
          ${project.caseStudy ? `<details class="case-study"><summary>Case study</summary><div>${project.caseStudy.map(([label, detail]) => `<p><strong>${escapeHTML(label)}</strong> ${escapeHTML(detail)}</p>`).join("")}</div></details>` : ""}
          <div class="project-links">
            <a class="project-link" href="${escapeHTML(project.url)}" target="_blank" rel="noreferrer">Repository</a>
            ${project.demo ? `<a class="project-link" href="${escapeHTML(project.demo)}" target="_blank" rel="noreferrer">Live demo</a>` : ""}
          </div>
        </article>
      `,
    )
    .join("");
  if (!visible.length) projectGrid.innerHTML = `<p class="empty-state">No projects match this search. Try another keyword or choose All.</p>`;
  setupArchitectureFlows();
}

function setupArchitectureFlows() {
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  document.querySelectorAll(".project-details").forEach((details) => {
    if (details.open && !motionQuery.matches) details.classList.add("flow-running");
    details.addEventListener("toggle", () => {
      if (details.open && !motionQuery.matches) {
        details.classList.remove("flow-running");
        requestAnimationFrame(() => details.classList.add("flow-running"));
      } else {
        details.classList.remove("flow-running");
      }
    });
  });
}

function setupSupportingMotion() {
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.prepend(progress);

  const metrics = document.querySelector(".metrics-strip");
  const experience = document.querySelector("#work");
  let metricsPlayed = false;

  function updateScrollEffects() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${scrollable > 0 ? window.scrollY / scrollable : 0})`;
    if (experience) {
      const rect = experience.getBoundingClientRect();
      const amount = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (rect.height + window.innerHeight * 0.35)));
      experience.style.setProperty("--timeline-progress", motionQuery.matches ? "1" : String(amount));
    }
  }

  window.addEventListener("scroll", updateScrollEffects, { passive: true });
  window.addEventListener("resize", updateScrollEffects);
  updateScrollEffects();

  if (!metrics || motionQuery.matches || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting) || metricsPlayed) return;
    metricsPlayed = true;
    observer.disconnect();
    metrics.querySelectorAll("[data-count]").forEach((counter) => {
      const target = Number(counter.dataset.count);
      const decimals = Number(counter.dataset.decimals || 0);
      const suffix = counter.textContent.replace(/[\d,.\s]/g, "");
      const start = performance.now();
      function count(now) {
        const progress = Math.min(1, (now - start) / 800);
        const value = target * (1 - Math.pow(1 - progress, 3));
        const formatted = decimals ? value.toFixed(decimals) : Math.round(value).toLocaleString("en-US");
        counter.innerHTML = `${formatted}${suffix ? `<span>${escapeHTML(suffix)}</span>` : ""}`;
        if (progress < 1) requestAnimationFrame(count);
      }
      requestAnimationFrame(count);
    });
  }, { threshold: 0.35 });
  observer.observe(metrics);
}

function setupLinkedInLinks() {
  document.querySelectorAll(".linkedin-link").forEach((link) => {
    link.href = LINKEDIN_URL;
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => { item.classList.remove("active"); item.setAttribute("aria-pressed", "false"); });
    button.setAttribute("aria-pressed", "true");
    button.classList.add("active");
    activeProjectFilter = button.dataset.filter;
    visibleProjectLimit = PROJECTS_PER_PAGE;
    renderProjects();
  });
});

projectSearch.addEventListener("input", () => {
  visibleProjectLimit = PROJECTS_PER_PAGE;
  renderProjects();
});

loadMoreButton.addEventListener("click", () => {
  visibleProjectLimit += PROJECTS_PER_PAGE;
  renderProjects();
});

async function fetchGitHubRepos() {
  const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`, {
    headers: { Accept: "application/vnd.github+json" },
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status}`);
  }

  const repositories = await response.json();
  return repositories.filter((repo) => repo.private !== true);
}

async function updatePublicProjects() {
  try {
    liveRepositories = await fetchGitHubRepos();
    renderProjects();
  } catch (error) {
    console.info("Using curated project details while GitHub is unavailable.", error);
  }
}

setupLinkedInLinks();
renderProjects();
setupNameReconstruction();
setupSupportingMotion();
updatePublicProjects();


