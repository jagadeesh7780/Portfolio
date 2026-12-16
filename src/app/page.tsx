"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import { CinematicBackdrop } from "@/components/background/CinematicBackdrop";
import { IntroOverlay } from "@/components/layout/IntroOverlay";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { MoreProjects } from "@/components/sections/MoreProjects";
import { AskMyAI } from "@/components/sections/AskMyAI";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050811] text-slate-100">
      <CinematicBackdrop />
      <IntroOverlay onComplete={() => setIntroDone(true)} />
      <Navbar />

      <main className="relative z-10">
        <Hero introDone={introDone} />
        <About />
        <Skills />
        <FeaturedProjects />
        <MoreProjects />
        <AskMyAI />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
