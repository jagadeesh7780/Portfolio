"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/profile";

interface IntroOverlayProps {
  onComplete: () => void;
}

const WAVE_BARS = [0.45, 0.85, 0.6, 1.0, 0.7, 0.9, 0.5, 0.75, 0.4];
const SHORT_GREETING = `Hi, I'm ${PROFILE.shortName}, ${PROFILE.designation}.`;

export function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const [visible, setVisible] = useState(true);
  const [step, setStep] = useState<"sweep" | "stage" | "exit">("sweep");
  const [isSpeaking, setIsSpeaking] = useState(true);
  const [photoError, setPhotoError] = useState(false);
  const [videoMissing, setVideoMissing] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const spokenRef = useRef(false);

  const stopSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const dismiss = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    stopSpeech();
    setStep("exit");
    setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 260);
  };

  const trySpeak = () => {
    if (
      spokenRef.current ||
      typeof window === "undefined" ||
      !("speechSynthesis" in window)
    ) {
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(SHORT_GREETING);
      utterance.rate = 1.04;
      utterance.pitch = 1.0;

      utterance.onstart = () => {
        spokenRef.current = true;
        setIsSpeaking(true);
      };
      utterance.onend = () => {
        setIsSpeaking(false);
        timerRef.current = setTimeout(() => dismiss(), 350);
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      // Browser blocked autoplay until user gesture
    }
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
    const onFirstGesture = () => {
      trySpeak();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onFirstGesture, { once: true });

    const t1 = setTimeout(() => {
      setStep("stage");
      trySpeak();
    }, 140);

    // Auto-enter complete website quickly after greeting window
    timerRef.current = setTimeout(() => dismiss(), 3400);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onFirstGesture);
      clearTimeout(t1);
      if (timerRef.current) clearTimeout(timerRef.current);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Portfolio intro"
          initial={{ opacity: 1 }}
          animate={{ opacity: step === "exit" ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#03050c] px-4"
        >
          {/* Fast light sweep */}
          <motion.div
            aria-hidden="true"
            initial={{ x: "-120%", opacity: 0.2 }}
            animate={{ x: "140%", opacity: [0.1, 0.85, 0.1] }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent blur-2xl"
          />

          {/* Centered Talking Photo Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={
              step === "stage" || step === "exit"
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.94, y: 10 }
            }
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-w-md flex-col items-center text-center"
          >
            <div className="relative mb-5">
              {/* Speaking aura */}
              <motion.div
                aria-hidden="true"
                animate={
                  isSpeaking
                    ? { scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }
                    : { scale: 1, opacity: 0.65 }
                }
                transition={{
                  repeat: Infinity,
                  duration: 1.2,
                  ease: "easeInOut",
                }}
                className="absolute -inset-3 rounded-full bg-gradient-to-tr from-cyan-400/45 via-transparent to-amber-400/45 blur-2xl"
              />

              {/* Head-movement animated portrait / optional talking video */}
              <motion.div
                animate={
                  isSpeaking
                    ? {
                        rotate: [0, -1.6, 1.4, -1.0, 0],
                        y: [0, -3, 1, -2, 0],
                        scale: [1, 1.025, 1.01, 1.02, 1],
                      }
                    : { rotate: 0, y: 0, scale: 1 }
                }
                transition={
                  isSpeaking
                    ? { repeat: Infinity, duration: 2.0, ease: "easeInOut" }
                    : undefined
                }
                className="relative h-44 w-44 overflow-hidden rounded-full border-2 border-cyan-400/80 bg-[#0a1020] shadow-2xl sm:h-52 sm:w-52"
              >
                {!videoMissing ? (
                  <video
                    src={PROFILE.media.video}
                    autoPlay
                    playsInline
                    muted={false}
                    onError={() => setVideoMissing(true)}
                    className="h-full w-full object-cover"
                  />
                ) : !photoError ? (
                  <Image
                    src={PROFILE.media.photo}
                    alt={PROFILE.name}
                    fill
                    unoptimized
                    priority
                    onError={() => setPhotoError(true)}
                    className="object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-display text-4xl font-extrabold text-cyan-300">
                    JB
                  </div>
                )}
              </motion.div>

              {/* Voice Waveform Pill */}
              <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-cyan-400/40 bg-[#050811]/95 px-3.5 py-1.5 backdrop-blur-md">
                {WAVE_BARS.map((height, i) => (
                  <motion.span
                    key={i}
                    animate={
                      isSpeaking
                        ? {
                            scaleY: [0.35, height, 0.4, height * 0.85, 0.35],
                          }
                        : { scaleY: 0.3 }
                    }
                    transition={
                      isSpeaking
                        ? {
                            repeat: Infinity,
                            duration: 0.65 + i * 0.05,
                            ease: "easeInOut",
                          }
                        : undefined
                    }
                    className="h-3.5 w-0.5 origin-center rounded-full bg-cyan-400"
                  />
                ))}
              </div>
            </div>

            <p className="mt-2 font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
              {PROFILE.designation}
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              {PROFILE.name}
            </h1>

            <div className="mt-6 flex items-center justify-center">
              <button
                type="button"
                onClick={dismiss}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Enter Portfolio
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>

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
