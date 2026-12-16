"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROFILE } from "@/data/profile";

interface IntroOverlayProps {
  onComplete: () => void;
}

export function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const [visible, setVisible] = useState(true);
  const [step, setStep] = useState<"sweep" | "name" | "exit">("sweep");

  const dismiss = () => {
    setVisible(false);
    onComplete();
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      const tImmediate = setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 0);
      return () => clearTimeout(tImmediate);
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    const t1 = setTimeout(() => setStep("name"), 450);
    const t2 = setTimeout(() => setStep("exit"), 1850);
    const t3 = setTimeout(() => dismiss(), 2450);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Portfolio intro animation"
          initial={{ opacity: 1 }}
          animate={{ opacity: step === "exit" ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#03050c]"
        >
          {/* Light sweep beam */}
          <motion.div
            aria-hidden="true"
            initial={{ x: "-120%", opacity: 0.2 }}
            animate={{ x: "140%", opacity: [0.1, 0.85, 0.1] }}
            transition={{ duration: 1.35, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent blur-2xl"
          />

          {/* Name reveal */}
          <div className="relative z-10 px-6 text-center">
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.35em" }}
              animate={
                step === "name" || step === "exit"
                  ? { opacity: 1, letterSpacing: "0.25em" }
                  : { opacity: 0 }
              }
              transition={{ duration: 0.5 }}
              className="mb-3 font-mono text-xs uppercase text-cyan-400 sm:text-sm"
            >
              {PROFILE.designation}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
              animate={
                step === "name" || step === "exit"
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 18 }
              }
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl"
            >
              {PROFILE.name}
            </motion.h1>
          </div>

          {/* Skip Intro button */}
          <button
            type="button"
            onClick={dismiss}
            className="fixed right-5 top-5 z-20 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs text-slate-300 backdrop-blur-md transition hover:border-cyan-400/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
