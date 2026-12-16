"use client";

import { motion } from "framer-motion";
import { Cpu, Database, Layout, Server } from "lucide-react";
import { SKILL_GROUPS } from "@/data/skills";

const ICONS = {
  Frontend: Layout,
  Backend: Server,
  Data: Database,
  "AI / ML": Cpu,
} as const;

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="mb-10 flex items-center gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
          02 // Skills
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-cyan-400/30 to-transparent" />
      </div>

      <div className="mb-12 max-w-2xl">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Full-stack engineering meets applied AI.
        </h2>
        <p className="mt-3 text-base text-slate-400">
          Tools and frameworks I use to take agentic workflows and ML models from prototype to deployed web products.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {SKILL_GROUPS.map((group, idx) => {
          const Icon = ICONS[group.category as keyof typeof ICONS] ?? Cpu;
          const isCyan = group.accent === "cyan";

          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`group rounded-3xl border bg-[#090f1e]/80 p-6 backdrop-blur-md transition sm:p-7 ${
                isCyan
                  ? "border-white/10 hover:border-cyan-400/40"
                  : "border-white/10 hover:border-amber-400/40"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                      isCyan
                        ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                        : "border-amber-400/30 bg-amber-400/10 text-amber-300"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {group.category}
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-500">
                  {group.items.length} tools
                </span>
              </div>

              <p className="mt-3 text-sm text-slate-400">{group.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                      isCyan
                        ? "border-white/10 bg-white/[0.04] text-slate-200 group-hover:border-cyan-400/25"
                        : "border-white/10 bg-white/[0.04] text-slate-200 group-hover:border-amber-400/25"
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
