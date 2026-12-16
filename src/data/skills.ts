export interface SkillGroup {
  category: string;
  accent: "cyan" | "amber";
  description: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    accent: "cyan",
    description: "Responsive interfaces, component architectures, and interactive web apps.",
    items: ["React", "Vite", "Tailwind CSS", "Next.js", "TypeScript"],
  },
  {
    category: "Backend",
    accent: "amber",
    description: "REST APIs, authentication, and AI orchestration services.",
    items: ["FastAPI", "Express", "Flask"],
  },
  {
    category: "Data",
    accent: "cyan",
    description: "Relational, document, and vector persistence layers.",
    items: ["MongoDB", "PostgreSQL", "ChromaDB"],
  },
  {
    category: "AI / ML",
    accent: "amber",
    description: "Multi-agent pipelines, hybrid retrieval, and model inference.",
    items: [
      "RAG",
      "Multi-agent systems",
      "PyTorch",
      "scikit-learn",
      "Groq",
      "LangGraph",
    ],
  },
];
