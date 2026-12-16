"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  Volume2,
  VolumeX,
  RotateCcw,
  Captions,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { PROFILE } from "@/data/profile";

interface HeroProps {
  introDone: boolean;
}

export function Hero({ introDone }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const [videoMissing, setVideoMissing] = useState(false);
  const [photoMissing, setPhotoMissing] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 7, y: nx * 7 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  const toggleAudio = () => {
    if (!videoMissing && videoRef.current) {
      const vid = videoRef.current;
      if (isMuted) {
        vid.muted = false;
        vid.currentTime = 0;
        vid.play().catch(() => {});
        setIsMuted(false);
      } else {
        vid.muted = true;
        setIsMuted(true);
      }
      return;
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(PROFILE.introScript);
      utterance.rate = 0.98;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const replayVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    vid.play().catch(() => {});
  };

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-screen max-w-6xl items-center px-4 pb-16 pt-28 sm:px-6 lg:pt-24"
    >
      <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Text Content (stacks below photo on mobile) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1.5 font-mono text-xs text-cyan-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
            {PROFILE.designation} · {PROFILE.education}
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {PROFILE.name}
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            {PROFILE.tagline}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-300 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.28)] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={PROFILE.media.resume}
              download="Koduru_Jagadeesh_Babu_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-amber-400/50 hover:bg-amber-400/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <Download className="h-4 w-4 text-amber-400" />
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <span className="h-4 w-px bg-white/15" />
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-mono text-xs text-slate-400 transition hover:text-amber-300"
            >
              {PROFILE.email}
            </a>
          </div>
        </motion.div>

        {/* Right: Rim-lit Talking Video / Photo Frame (stacks above text on mobile) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={
            introDone ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }
          }
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5"
        >
          <div
            ref={frameRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transition: "transform 0.25s ease-out",
            }}
            className="relative w-full max-w-[380px]"
          >
            {/* Rim lighting (Cyan + Amber backlights) */}
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-[2rem] bg-gradient-to-tr from-cyan-500/35 via-transparent to-amber-500/35 opacity-80 blur-2xl"
            />

            {/* Media container */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#0a1020] shadow-2xl">
              {!videoMissing ? (
                <video
                  ref={videoRef}
                  src={PROFILE.media.video}
                  autoPlay
                  muted
                  playsInline
                  loop
                  onError={() => setVideoMissing(true)}
                  className="animate-slow-zoom h-full w-full object-cover"
                />
              ) : !photoMissing ? (
                <Image
                  src={PROFILE.media.photo}
                  alt={PROFILE.name}
                  fill
                  unoptimized
                  onError={() => setPhotoMissing(true)}
                  className="animate-slow-zoom object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#0d162d] to-[#060a16] p-6 text-center">
                  <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-400/10 font-display text-3xl font-extrabold text-cyan-300 shadow-[0_0_40px_rgba(34,211,238,0.2)]">
                    JB
                  </div>
                  <p className="font-mono text-xs text-slate-400">
                    Add <code className="text-cyan-300">public/intro.mp4</code> or{" "}
                    <code className="text-amber-300">public/photo.png</code>
                  </p>
                </div>
              )}

              {/* Subtle rim vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811] via-transparent to-transparent opacity-80"
              />

              {/* Top controls: Tap to hear me / Captions */}
              <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                {!videoMissing ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={toggleAudio}
                      className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-[#050811]/80 px-3 py-1.5 font-mono text-xs font-medium text-cyan-200 backdrop-blur-md transition hover:border-cyan-300 hover:bg-cyan-400/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      {isMuted ? (
                        <>
                          <VolumeX className="h-3.5 w-3.5 text-amber-400" />
                          Tap to hear me
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-3.5 w-3.5 text-cyan-300" />
                          Sound On
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={replayVideo}
                      aria-label="Replay intro video"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#050811]/80 text-slate-300 backdrop-blur-md transition hover:border-white/30 hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={toggleAudio}
                    className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-[#050811]/80 px-3 py-1.5 font-mono text-xs font-medium text-cyan-200 backdrop-blur-md transition hover:border-cyan-300 hover:bg-cyan-400/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    {isSpeaking ? (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-cyan-300" />
                        Speaking...
                      </>
                    ) : (
                      <>
                        <VolumeX className="h-3.5 w-3.5 text-amber-400" />
                        Tap to hear me
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowCaptions((c) => !c)}
                  aria-label={showCaptions ? "Hide captions" : "Show captions"}
                  aria-pressed={showCaptions}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition ${
                    showCaptions
                      ? "border-cyan-400/40 bg-cyan-400/15 text-cyan-200"
                      : "border-white/15 bg-[#050811]/80 text-slate-400"
                  }`}
                >
                  <Captions className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Captions bar */}
              {showCaptions && (
                <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/10 bg-[#050811]/85 p-3 backdrop-blur-md">
                  <p className="text-xs leading-relaxed text-slate-200">
                    &ldquo;{PROFILE.introScript}&rdquo;
                  </p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
