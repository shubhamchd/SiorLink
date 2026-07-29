"use client";

import { Check, Link2, MousePointerClick, QrCode, TrendingUp } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import UrlInput from "@/components/ui/UrlInput";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

const statCards = [
  { icon: Link2, label: "Links shortened", value: "10k+", color: "text-orange-300" },
  { icon: MousePointerClick, label: "Clicks tracked", value: "100%", color: "text-emerald-300" },
  { icon: QrCode, label: "QR codes", value: "Free", color: "text-amber-300" },
];

const bars = [30, 48, 40, 58, 52, 76, 92, 68, 100, 82, 96, 72];

const trustItems = ["No credit card", "Custom aliases", "Instant QR codes"];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">

      {/* Background grid */}
      <div className="landing-grid absolute inset-0 -z-10" />

      {/* Ambient blobs */}
      <div className="absolute -top-24 left-1/2 -z-10 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-orange-600/20 blur-[150px] animate-pulse-glow" />
      <div className="absolute top-1/3 -left-40 -z-10 h-[350px] w-[500px] rounded-full bg-amber-600/15 blur-[130px] animate-float-slow" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/4 -right-32 -z-10 h-[300px] w-[420px] rounded-full bg-blue-600/15 blur-[110px] animate-float-slow" style={{ animationDelay: "4s" }} />

      <div className="mx-auto grid min-h-[calc(100dvh-4rem)] max-w-7xl items-center gap-14 px-5 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">

        {/* Left: Copy */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="relative flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/50 px-4 py-1.5 text-sm font-medium text-[var(--wire-strong)] backdrop-blur-md">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-500 opacity-20 blur-xl transition-opacity duration-500 group-hover:opacity-40" />
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-orange-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-300" />
            </span>
            Link intelligence, simplified
          </motion.div>

          {/* Headline */}
          <motion.h1 variants={itemVariants} className="mt-7 text-[clamp(2.6rem,5.5vw,4.25rem)] font-bold leading-[1.08] tracking-[-0.075em] text-[var(--text)]">
            Every link,{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-[var(--wire)] via-[var(--wire-strong)] to-[var(--wire)] bg-clip-text text-transparent animate-gradient">
                working harder.
              </span>
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p variants={itemVariants} className="mt-6 max-w-lg text-base leading-7 text-[var(--text-muted)] sm:text-[1.05rem]">
            A calm, focused home for the links that move your work forward. Create branded URLs, understand engagement, and share confidently.
          </motion.p>

          {/* URL Input */}
          <motion.div variants={itemVariants} className="w-full">
            <UrlInput />
          </motion.div>

          {/* Trust items */}
          <motion.div variants={itemVariants} className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
            {trustItems.map((text) => (
              <span key={text} className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)]">
                <Check size={14} className="text-[var(--wire-strong)]" strokeWidth={2.5} />
                {text}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Dashboard preview card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[520px]"
        >
          {/* Outer glow ring */}
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-orange-500/25 via-amber-500/10 to-transparent blur-2xl" />

          {/* Card */}
          <div className="relative rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface-2)]/90 p-3 shadow-2xl shadow-black/50 backdrop-blur-xl">
            <div className="rounded-[1.35rem] border border-[var(--border)] bg-[var(--surface-2)] p-5 sm:p-6">

              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-medium tracking-widest text-[var(--text-muted)] uppercase">Overview</p>
                  <p className="mt-1 text-[1.15rem] font-semibold text-[var(--text)]">Good morning, Alex 👋</p>
                </div>
                <div className="flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)]/20 px-3 py-2 text-xs font-medium text-[var(--text-muted)]">
                  <TrendingUp size={12} className="text-[var(--success)]" />
                  This week
                </div>
              </div>

              {/* Stat mini cards */}
              <div className="mt-5 grid grid-cols-3 gap-2.5">
                {statCards.map(({ icon: Icon, label, value, color }) => (
                  <div key={label} className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5 transition hover:bg-[var(--surface-2)]/80">
                    <Icon size={16} className={color.replace('text-', 'text-[var(--wire-strong)]')} />
                    <p className="mt-4 text-[1.2rem] font-semibold leading-none text-[var(--text)]">{value}</p>
                    <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">{label}</p>
                  </div>
                ))}
              </div>

              {/* Chart */}
              <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[var(--text)]">Engagement</p>
                    <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">Clicks across your active links</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--success-soft)] px-2.5 py-1 text-xs font-medium text-[var(--success)]">
                    <TrendingUp size={10} strokeWidth={2.5} />
                    +18.2%
                  </span>
                </div>

                {/* Animated bars */}
                <div className="mt-5 flex h-16 items-end gap-1.5">
                  {bars.map((height, i) => (
                    <motion.span
                      key={i}
                      className="flex-1 rounded-t-sm bg-gradient-to-t from-orange-600 to-orange-400/80"
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.5, delay: 0.6 + i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                      style={{ height: `${height}%`, transformOrigin: "bottom" }}
                    />
                  ))}
                </div>
                <div className="mt-2 flex justify-between text-[10px] text-[var(--text-muted)]">
                  {["Jul 16", "Jul 19", "Jul 22", "Jul 25", "Jul 27"].map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating notification — bottom left */}
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-5 -left-5 flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 px-4 py-3 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--success-soft)]">
                <TrendingUp size={14} className="text-[var(--success)]" />
              </div>
              <div>
                <p className="text-[11px] text-[var(--text-muted)]">Link performance</p>
                <p className="text-sm font-semibold text-[var(--text)]">↑ 18.2% this week</p>
              </div>
            </motion.div>

            {/* Floating notification — top right */}
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -right-5 -top-5 flex items-center gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 px-3.5 py-2.5 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--wire)]/15">
                <Link2 size={12} className="text-[var(--wire)]" />
              </div>
              <div>
                <p className="text-[10px] text-[var(--text-muted)]">New link created</p>
                <p className="text-xs font-semibold text-[var(--text)]">sior.link/launch ✓</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
