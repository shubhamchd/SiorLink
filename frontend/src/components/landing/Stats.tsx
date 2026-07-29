"use client";

import { motion, type Variants } from "framer-motion";
import { MousePointerClick, Link2, QrCode, ShieldCheck } from "lucide-react";
import CountUp from "@/components/animations/CountUp";

const stats = [
  {
    icon: Link2,
    value: 0,
    displayValue: "∞",
    title: "Short Links",
    label: "Unlimited",
    description: "Create and manage as many links as you need from your dashboard.",
    iconColor: "text-orange-400",
    iconBg: "bg-orange-500/12",
    border: "hover:border-orange-500/30",
    glow: "hover:shadow-orange-500/8",
    useCountUp: false,
  },
  {
    icon: MousePointerClick,
    value: 24500,
    displayValue: "24.5K+",
    title: "Clicks Tracked",
    label: "Real-Time",
    description: "Track every click with detailed insights and engagement metrics.",
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-500/12",
    border: "hover:border-emerald-500/30",
    glow: "hover:shadow-emerald-500/8",
    useCountUp: true,
  },
  {
    icon: QrCode,
    value: 0,
    displayValue: "Instant",
    title: "QR Codes",
    label: "Auto-Generated",
    description: "Generate QR codes automatically for every shortened link.",
    iconColor: "text-amber-400",
    iconBg: "bg-amber-500/12",
    border: "hover:border-amber-500/30",
    glow: "hover:shadow-amber-500/8",
    useCountUp: false,
  },
  {
    icon: ShieldCheck,
    value: 0,
    displayValue: "JWT",
    title: "Authentication",
    label: "Secure",
    description: "Protected accounts and APIs with modern authentication standards.",
    iconColor: "text-cyan-400",
    iconBg: "bg-cyan-500/12",
    border: "hover:border-cyan-500/30",
    glow: "hover:shadow-cyan-500/8",
    useCountUp: false,
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

export default function Stats() {
  return (
    <section id="stats" className="relative overflow-hidden bg-[var(--bg)] py-24">

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block rounded-full border border-orange-500/25 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-orange-400"
          >
            Platform Highlights
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.055em] text-[var(--text)]"
          >
            Built for{" "}
            <span className="bg-gradient-to-r from-[var(--wire-strong)] to-[var(--wire)] bg-clip-text text-transparent">
              speed &amp; simplicity.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-5 max-w-xl text-base leading-7 text-[var(--text-muted)]"
          >
            SiorLink combines performance, security, and usability to provide a smooth link management experience.
          </motion.p>
        </div>

        {/* Cards */}
        <motion.div
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={cardVariants}
                className={`group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 text-center shadow-lg transition-all duration-300 ${item.border} hover:-translate-y-1 hover:shadow-xl ${item.glow}`}
              >
                {/* Icon */}
                <div className={`mx-auto flex h-12 w-12 items-center justify-center rounded-xl ${item.iconBg}`}>
                  <Icon size={22} className={item.iconColor} />
                </div>

                {/* Value */}
                <div className="mt-5">
                  {item.useCountUp ? (
                    <CountUp
                      end={24500}
                      suffix="+"
                      className={`text-3xl font-bold ${item.iconColor}`}
                    />
                  ) : (
                    <span className={`text-3xl font-bold ${item.iconColor}`}>{item.displayValue}</span>
                  )}
                </div>

                <p className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                  {item.label}
                </p>
                <h3 className="mt-2 text-base font-semibold text-[var(--text)]">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">{item.description}</p>

                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/3 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
