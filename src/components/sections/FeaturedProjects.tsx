"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { FEATURED_PROJECTS } from "@/data/projects";

export function FeaturedProjects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="mb-10 flex items-center gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
          03 // Featured Work
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-cyan-400/30 to-transparent" />
      </div>

      <div className="mb-12 max-w-2xl">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Production AI systems &amp; full-stack builds.
        </h2>
        <p className="mt-3 text-base text-slate-400">
          Each project below is documented from its repository architecture, benchmarks, and live deployment.
        </p>
      </div>

      <div className="space-y-10">
        {FEATURED_PROJECTS.map((project, idx) => {
          const isCyan = project.accent === "cyan";

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-[#080e1c]/90 backdrop-blur-xl transition hover:border-white/20"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Visual Screenshot / Architecture Preview Frame */}
                <div
                  className={`relative flex flex-col justify-between overflow-hidden border-b border-white/10 p-6 lg:col-span-5 lg:border-b-0 lg:border-r sm:p-8 ${
                    isCyan
                      ? "bg-gradient-to-br from-cyan-500/15 via-[#091124] to-[#050811]"
                      : "bg-gradient-to-br from-amber-500/15 via-[#110e18] to-[#050811]"
                  }`}
                >
                  {/* Simulated browser top bar */}
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#050811]/70 px-3.5 py-2.5 backdrop-blur-md">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                    </div>
                    <span className="truncate font-mono text-[11px] text-slate-400">
                      {project.liveUrl.replace("https://", "")}
                    </span>
                  </div>

                  {/* Center visual card */}
                  <div className="my-8 rounded-2xl border border-white/10 bg-[#050811]/80 p-5 shadow-2xl">
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-[11px] uppercase tracking-wider ${
                          isCyan ? "text-cyan-300" : "text-amber-300"
                        }`}
                      >
                        {project.previewLabel}
                      </span>
                      <Layers className="h-4 w-4 text-slate-500" />
                    </div>

                    <p className="mt-3 font-display text-2xl font-bold text-white">
                      {project.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {project.subtitle}
                    </p>

                    <div className="mt-5 grid grid-cols-3 gap-2.5">
                      {project.previewMetrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5"
                        >
                          <p className="font-mono text-[10px] text-slate-400">
                            {m.label}
                          </p>
                          <p
                            className={`mt-1 font-mono text-sm font-semibold ${
                              isCyan ? "text-cyan-300" : "text-amber-300"
                            }`}
                          >
                            {m.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {project.badge && (
                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-[#050811]/75 px-3.5 py-1.5 font-mono text-xs text-slate-200">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isCyan ? "bg-cyan-400" : "bg-amber-400"
                        }`}
                      />
                      {project.badge}
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="flex flex-col justify-between p-6 lg:col-span-7 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                        {project.title}
                      </h3>
                    </div>

                    <div className="mt-5 space-y-4">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          Problem
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-300">
                          {project.problem}
                        </p>
                      </div>

                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          What I Built
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-300">
                          {project.whatIBuilt}
                        </p>
                      </div>

                      <ul className="space-y-2 pt-1">
                        {project.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm"
                          >
                            <CheckCircle2
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isCyan ? "text-cyan-400" : "text-amber-400"
                              }`}
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-white/10 pt-5">
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:brightness-110 ${
                          isCyan ? "bg-cyan-400" : "bg-amber-400"
                        }`}
                      >
                        Live Demo
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        Source Code
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
