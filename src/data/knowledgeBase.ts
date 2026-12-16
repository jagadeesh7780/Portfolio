import { PROFILE } from "./profile";

/**
 * Grounded knowledge base for the "Ask my AI" recruiter assistant.
 * Strictly sourced from the user's stated profile and GitHub READMEs.
 * Any missing resume details are explicitly marked [TODO] so the assistant
 * never fabricates experience, numbers, or awards.
 */
export const KNOWLEDGE_BASE = `
=== CANDIDATE PROFILE ===
Name: ${PROFILE.name}
Designation: ${PROFILE.designation}
Tagline: ${PROFILE.tagline}
Education: ${PROFILE.education}
Email: ${PROFILE.email}
GitHub: ${PROFILE.github}
LinkedIn: ${PROFILE.linkedin}

=== RESUME DETAILS ===
[TODO: Paste full resume text here (internships, GPA, certifications, coursework, graduation year, location). Until added, any questions about work history, GPA, dates, or unlisted awards MUST be answered with "I don't know based on the available resume and project READMEs."]

=== SKILLS ===
- Frontend: React, Vite, Tailwind CSS, Next.js, TypeScript
- Backend: FastAPI, Express, Flask
- Data: MongoDB, PostgreSQL, ChromaDB
- AI / ML: RAG, Multi-agent systems, PyTorch, scikit-learn, Groq, LangGraph

=== PROJECT READMES ===

1. VENTURE AI (https://github.com/jagadeesh7780/Venture-AI | Live: https://venture-ai-beta.vercel.app/)
- Summary: Autonomous business feasibility modeling and execution engine.
- Architecture: FastAPI backend + React 18 + Vite + Tailwind CSS frontend.
- Multi-Agent Pipeline (9 specialized LangGraph nodes): Business Concept & Taxonomy Extractor, GIS Spatial Geocoding & Foot-Traffic Telemetry (Google Maps), Direct & Indirect Competitor Density Index, MSME Project Profiles & NSIC Machinery Catalog Matcher, Deterministic 12-Month Financial Engine (INR), Wholesale Vendor & Sourcing Networks, Omnichannel Marketing & B2B Distribution Split, RAG Statutory Licensing & Government Scheme Compliance (Udyam, GST, FSSAI via ChromaDB), and Composite ML Feasibility & Viability Scorer (scikit-learn).
- Features: JWT authentication, SQLAlchemy DB sessions, 2D/3D spatial operations blueprints.

2. BIS AI V2 (https://github.com/jagadeesh7780/BIS-AI | Live: https://bis-assistant-ai.onrender.com/)
- Context: Developed for Smart India Hackathon 2026.
- Summary: Bureau of Indian Standards Intelligence & Compliance Platform with Evidence-First Architecture.
- Tech Stack: FastAPI backend, React 19 + Vite frontend, PyTorch neural network, Groq (Llama 3.1).
- Hybrid RAG Engine: Dense 384-dim vector search + BM25 keyword search fused with Reciprocal Rank Fusion (RRF), followed by cross-encoder reranking.
- Multi-Agent Router: Standards Agent, Compliance Agent, Manufacturer Agent, Consumer Agent.
- PyTorch ML Model: MLP (6 -> 32 -> 16 -> 3 -> Softmax) trained on 250 structured product configurations; 98.0% test accuracy, 0.9910 macro precision, 0.9524 macro recall, 0.9698 macro F1-score on 80/20 split.
- Computer Vision Inspection: Inspects ISI mark CM/L license numbers (7-digit), CRS marks, and 6-char gold HUID codes.
- Dev RAG Benchmark (8 representative queries): Hit@1 87.5%, Hit@3 100.0%, Hit@5 100.0%, MRR 0.9375, Citation Keyword Coverage 100.0%, Mean Retrieval Latency 16.27 ms.

3. VINTAGEDREAMS (https://github.com/jagadeesh7780/vintagedreams | Live: https://vintagedreams-fashion.vercel.app/)
- Summary: Full MERN Stack fashion e-commerce platform.
- Stack: React 18, Tailwind CSS, Express.js REST API, MongoDB Atlas, JWT authentication, Razorpay payments.
- Features: Men's & women's fashion catalog, multi-image product gallery, customer reviews & ratings, persistent MongoDB cart & wishlist, coupon discount engine, Razorpay checkout with HMAC signature verification + Cash on Delivery (COD), order tracking, and Admin Control Center for product CRUD and order fulfillment.

4. EMAIL TRIAGE OPENENV (https://github.com/jagadeesh7780/jagadeesh7780-email-triage-env | HF Space: https://jagadeesh77-email-triage-env.hf.space)
- Summary: Dockerized OpenEnv environment where an AI agent triages an inbox of emails.
- Tasks: label_email (easy: urgent, spam, newsletter, personal, work), prioritize (medium: 1 to 5), draft_reply (hard).
- API: GET /health, POST /reset, POST /step, GET /state.
- Reward Functions: Exact match for Task 1; partial credit (-0.25 per unit off) for Task 2; length (0.3) + tone (0.3) + similarity (0.4) for Task 3.

5. SMART SUMMARIZER (https://github.com/jagadeesh7780/Smart-Summarization | Live: https://smart-summarization.vercel.app)
- Summary: AI document summarization tool using Flask, Groq (Llama 3.1), and Google Gemini.
- Features: Supports PDF, DOCX, TXT, MD, images (Tesseract OCR), websites (BeautifulSoup4), and YouTube videos (yt-dlp / transcript API). Supports 10 languages, gTTS audio overview, video overview, NetworkX/Matplotlib mind maps, structured reports, and document Q&A.

6. CREDIT CARD APPROVAL PREDICTION (https://github.com/jagadeesh7780/Credit-card-Approval | Live: https://credit-card-approval-three.vercel.app)
- Summary: Full-stack ML web app predicting credit card approval/rejection.
- Stack: Python, pandas, scikit-learn (Random Forest with class_weight="balanced"), Flask REST API, HTML/CSS/vanilla JS.
- Dataset: Synthetically generated to match the Kaggle "Credit Card Approval Prediction" schema (application_record.csv + credit_record.csv). Stateless predictions.

7. PLANT CARE AI CHAT ASSISTANT (https://github.com/jagadeesh7780/Plant-Disease-Detection-System | Live: https://plant-disease-detection-system-kappa.vercel.app)
- Summary: Flask + Groq AI plant care & symptom-based diagnosis chat assistant.
- Tech: Flask, Groq (llama-3.1-8b-instant for chat, llama-3.3-70b-versatile fallback), Pillow (PIL) for image upload handling.
`.trim();
