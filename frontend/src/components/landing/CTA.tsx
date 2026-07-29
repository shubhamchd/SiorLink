"use client";

import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import { motion } from "framer-motion";

// Simple avatar initials for social proof
const avatars = ["A", "B", "C", "D", "E"];
const avatarColors = [
  "bg-orange-500",
  "bg-amber-500",
  "bg-emerald-500",
  "bg-orange-500",
  "bg-cyan-500",
];

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-[var(--bg)] py-24">

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface-2)] p-12 text-center shadow-2xl md:p-16"
        >
          {/* Top border glow */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/60 to-transparent" />

          {/* Floating orbs */}
          <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-orange-600/18 blur-[80px] animate-float-slow" />
          <div className="absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-amber-600/15 blur-[70px] animate-float" style={{ animationDelay: "3s" }} />
          <div className="absolute left-1/2 top-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/10 blur-[100px] animate-pulse-glow" />

          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/50 px-4 py-2 text-xs font-semibold text-[var(--wire-strong)] backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-[var(--wire)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--wire-strong)]" />
            </span>
            Ready to Get Started?
          </div>

          {/* Headline */}
          <h2 className="mx-auto mt-7 max-w-lg text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.055em] text-[var(--text)]">
            Shorten smarter.{" "}
            <span className="bg-gradient-to-r from-[var(--wire-strong)] to-[var(--wire)] bg-clip-text text-transparent animate-gradient">
              Grow faster.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-[1.05rem] leading-7 text-[var(--text-muted)]">
            Join developers using SiorLink to shorten URLs, track analytics and manage every link from one powerful dashboard.
          </p>

          {/* Social proof */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="flex -space-x-2">
              {avatars.map((letter, i) => (
                <div
                  key={i}
                  aria-hidden="true"
                  className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0e1128] text-[11px] font-bold text-white ${avatarColors[i]}`}
                >
                  {letter}
                </div>
              ))}
            </div>
            <p className="text-sm text-[var(--text-muted)]">
                <span className="text-[11px] font-medium tracking-widest text-[var(--text-muted)] uppercase">1,000+</span> teams scaling with SiorLink
            </p>
          </div>

          {/* CTAs */}
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/register"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[var(--wire)] px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-orange-600/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-orange-500/40 active:translate-y-0 active:scale-[0.98]"
            >
              <Zap size={15} strokeWidth={2.5} className="text-white/80" />
              Get Started Free
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </Link>

            <Link
              href="/login"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/5 px-8 py-4 text-[0.95rem] font-semibold text-[var(--text)] backdrop-blur-sm transition-all duration-300 hover:bg-[var(--surface-2)] active:scale-[0.98]"
            >
              View Demo
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
