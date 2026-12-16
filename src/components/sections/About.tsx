"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6"
    >
      <div className="about-reveal mb-10 flex items-center gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
          01 // About
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-cyan-400/30 to-transparent" />
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Story */}
        <div className="about-reveal lg:col-span-7">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {PROFILE.about.headline}
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300">
            {PROFILE.about.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PROFILE.about.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-sm"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* What I am looking for */}
        <div className="about-reveal lg:col-span-5">
          <div className="h-full rounded-3xl border border-amber-400/20 bg-gradient-to-b from-amber-500/[0.08] via-[#0a1020]/90 to-[#0a1020]/90 p-6 backdrop-blur-md sm:p-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-mono text-xs text-amber-300">
              <Compass className="h-3.5 w-3.5" />
              What I&apos;m Looking For
            </div>

            <ul className="mt-3 space-y-4">
              {PROFILE.about.lookingFor.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm leading-relaxed text-slate-200"
                >
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
