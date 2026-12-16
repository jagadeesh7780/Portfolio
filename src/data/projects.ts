export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  problem: string;
  whatIBuilt: string;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  codeUrl: string;
  accent: "cyan" | "amber";
  previewLabel: string;
  previewMetrics: { label: string; value: string }[];
  screenshot?: string;
}

export interface MoreProject {
  id: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  codeUrl: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "venture-ai",
    title: "Venture AI",
    subtitle: "Multi-Agent Business Feasibility & Operations Platform",
    badge: "9-Node LangGraph Pipeline",
    problem:
      "Aspiring founders and MSMEs struggle to validate commercial viability, statutory compliance, machinery sourcing, and 12-month financials in one cohesive workflow.",
    whatIBuilt:
      "Built an autonomous 9-node LangGraph multi-agent engine backed by FastAPI and React 18 + Vite. It combines Google Maps GIS geocoding, ChromaDB RAG for Udyam/GST/FSSAI compliance, deterministic 12-month INR financial modeling, MSME/NSIC machinery matching, and a scikit-learn feasibility predictor.",
    highlights: [
      "9 specialized LangGraph nodes from taxonomy extraction to composite ML viability scoring",
      "ChromaDB RAG statutory licensing & government scheme compliance",
      "JWT-authenticated operations portal with 2D/3D spatial facility blueprints",
    ],
    stack: ["FastAPI", "React", "LangGraph", "ChromaDB", "scikit-learn", "Tailwind CSS"],
    liveUrl: "https://venture-ai-beta.vercel.app/",
    codeUrl: "https://github.com/jagadeesh7780/Venture-AI",
    accent: "cyan",
    previewLabel: "VENTURE AI // FEASIBILITY ENGINE",
    previewMetrics: [
      { label: "Agent Nodes", value: "9" },
      { label: "Financial Horizon", value: "12 Mo" },
      { label: "RAG Store", value: "ChromaDB" },
    ],
  },
  {
    id: "bis-ai",
    title: "BIS AI",
    subtitle: "Evidence-Grounded RAG & Compliance Platform for Indian Standards",
    badge: "Smart India Hackathon 2026",
    problem:
      "MSMEs, testing labs, and consumers face dense Indian Standards (IS), mandatory Quality Control Orders (QCOs), and fragmented certification workflows where hallucinated answers are unacceptable.",
    whatIBuilt:
      "Engineered an Evidence-First Hybrid RAG platform with FastAPI, React 19 + Vite, and Groq (Llama 3.1). Fuses dense vector search with BM25 via Reciprocal Rank Fusion (RRF) and cross-encoder reranking, paired with a 4-agent domain router, a PyTorch MLP risk-tier classifier, and CV mark inspection (ISI, CRS, HUID).",
    highlights: [
      "Measured 0.9375 MRR and 100% Hit@3 on an 8-query dev evaluation benchmark (16.27 ms mean latency)",
      "PyTorch MLP compliance risk classifier (98.0% test accuracy on 250 structured configs)",
      "3-column workbench with exact clause, page, and Manak Online citations",
    ],
    stack: ["FastAPI", "React", "PyTorch", "Hybrid RAG", "Groq", "BM25 + RRF"],
    liveUrl: "https://bis-assistant-ai.onrender.com/",
    codeUrl: "https://github.com/jagadeesh7780/BIS-AI",
    accent: "amber",
    previewLabel: "BIS AI V2 // EVIDENCE-FIRST RAG",
    previewMetrics: [
      { label: "RAG MRR", value: "0.9375" },
      { label: "PyTorch Acc", value: "98.0%" },
      { label: "Retrieval", value: "16.27 ms" },
    ],
  },
  {
    id: "vintagedreams",
    title: "VintageDreams",
    subtitle: "Full MERN Stack Fashion E-Commerce Platform",
    badge: "MERN + Razorpay",
    problem:
      "Delivering a complete, responsive fashion commerce experience with secure checkout, persistent carts, order tracking, and real-time admin inventory management.",
    whatIBuilt:
      "Developed a full-stack MERN store using React 18, Tailwind CSS, Express.js, and MongoDB Atlas. Implemented JWT authentication, persistent cart & wishlist, coupon discounts, Razorpay online payments with HMAC signature verification + COD, order tracking, and an Admin Control Center.",
    highlights: [
      "JWT auth with role-based access and persistent MongoDB cart & wishlist",
      "Razorpay payment order creation & HMAC signature verification + COD mode",
      "Admin dashboard for product CRUD, live inventory updates, and order fulfillment",
    ],
    stack: ["MongoDB", "Express", "React", "Tailwind CSS", "JWT", "Razorpay"],
    liveUrl: "https://vintagedreams-fashion.vercel.app/",
    codeUrl: "https://github.com/jagadeesh7780/vintagedreams",
    accent: "cyan",
    previewLabel: "VINTAGEDREAMS // MERN COMMERCE",
    previewMetrics: [
      { label: "Auth", value: "JWT" },
      { label: "Payments", value: "Razorpay" },
      { label: "Database", value: "MongoDB" },
    ],
  },
];

export const MORE_PROJECTS: MoreProject[] = [
  {
    id: "email-triage-openenv",
    title: "Email Triage OpenEnv",
    category: "Agent Environment",
    description:
      "Dockerized OpenEnv environment where AI agents triage an inbox across three tasks: label_email, prioritize (1–5), and draft_reply, exposed via /reset, /step, and /state endpoints with custom reward functions.",
    stack: ["Python", "OpenEnv", "Docker", "REST API"],
    liveUrl: "https://jagadeesh77-email-triage-env.hf.space",
    codeUrl: "https://github.com/jagadeesh7780/jagadeesh7780-email-triage-env",
  },
  {
    id: "smart-summarizer",
    title: "Smart Summarizer",
    category: "Document AI",
    description:
      "Flask + Groq (Llama 3.1) & Gemini document intelligence app supporting PDF, DOCX, TXT, MD, OCR images, URLs, and YouTube videos across 10 languages, with audio/video overviews, mind maps, and Q&A.",
    stack: ["Flask", "Groq", "Gemini", "OCR", "gTTS"],
    liveUrl: "https://smart-summarization.vercel.app",
    codeUrl: "https://github.com/jagadeesh7780/Smart-Summarization",
  },
  {
    id: "credit-card-approval",
    title: "Credit Card Approval Prediction",
    category: "Machine Learning",
    description:
      "Full-stack scikit-learn Random Forest pipeline trained on synthetic data matching Kaggle's Credit Card Approval schema, served via Flask with a live interactive credit card UI.",
    stack: ["Python", "scikit-learn", "pandas", "Flask"],
    liveUrl: "https://credit-card-approval-three.vercel.app",
    codeUrl: "https://github.com/jagadeesh7780/Credit-card-Approval",
  },
  {
    id: "plant-care-ai",
    title: "Plant Care AI Chat Assistant",
    category: "Conversational AI",
    description:
      "Flask + Groq (llama-3.1-8b-instant / llama-3.3-70b-versatile) conversational assistant providing symptom-based plant diagnosis, care guidance, and image upload handling.",
    stack: ["Flask", "Groq", "Pillow", "JavaScript"],
    liveUrl: "https://plant-disease-detection-system-kappa.vercel.app",
    codeUrl: "https://github.com/jagadeesh7780/Plant-Disease-Detection-System",
  },
];
