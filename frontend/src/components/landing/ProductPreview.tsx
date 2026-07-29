"use client";

import { motion, type Variants } from "framer-motion";
import { Link2, BarChart3, Download, ArrowRight } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    number: "01",
    icon: Link2,
    title: "Paste your long URL",
    description:
      "Drop any URL — no matter how long — into SiorLink. We instantly generate a clean, short link you can share anywhere.",
    color: "from-orange-500/20 to-orange-600/5",
    iconColor: "text-orange-400",
    borderColor: "border-orange-500/20",
    glowColor: "shadow-orange-500/15",
  },
  {
    number: "02",
    icon: BarChart3,
    title: "Track every click in real-time",
    description:
      "Watch your engagement metrics update live. Understand where your audience is and what content drives the most traffic.",
    color: "from-amber-500/20 to-amber-600/5",
    iconColor: "text-amber-400",
    borderColor: "border-amber-500/20",
    glowColor: "shadow-amber-500/15",
  },
  {
    number: "03",
    icon: Download,
    title: "Share & export your QR code",
    description:
      "Every link auto-generates a scannable QR code. Download it in seconds and use it across print, digital, or social media.",
    color: "from-emerald-500/20 to-emerald-600/5",
    iconColor: "text-emerald-400",
    borderColor: "border-emerald-500/20",
    glowColor: "shadow-emerald-500/15",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

export default function ProductPreview() {
  return (
    <section className="relative overflow-hidden bg-[var(--bg)] py-28">

      {/* Subtle divider glow */}
      <div className="absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block rounded-full border border-orange-500/25 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-orange-400"
          >
            How It Works
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.055em] text-[var(--text)]"
          >
            From long URL to{" "}
            <span className="bg-gradient-to-r from-[var(--wire-strong)] to-[var(--wire)] bg-clip-text text-transparent">
              smart link in seconds.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-5 max-w-xl text-base leading-7 text-[var(--text-muted)]"
          >
            Three simple steps. Zero friction. Powerful results.
          </motion.p>
        </div>

        {/* Steps grid */}
        <motion.div
          className="mt-16 grid gap-6 md:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                variants={cardVariants}
                className={`group relative overflow-hidden rounded-2xl border bg-gradient-to-b ${step.color} ${step.borderColor} p-7 shadow-lg ${step.glowColor} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
              >
                {/* Step number watermark */}
                <span className="absolute right-5 top-4 text-[4.5rem] font-black leading-none tracking-tighter text-white/[0.035] select-none">
                  {step.number}
                </span>

                {/* Icon */}
                <div className={`relative mb-6 flex h-12 w-12 items-center justify-center rounded-xl border ${step.borderColor} bg-white/5 backdrop-blur-sm`}>
                  <Icon size={22} className={step.iconColor} />
                </div>

                {/* Content */}
                <p className="mb-1 text-xs font-semibold tracking-widest text-[var(--text-muted)] uppercase">
                  Step {i + 1}
                </p>
                <h3 className="text-[1.1rem] font-semibold leading-snug text-[var(--text)]">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">{step.description}</p>

                {/* Subtle shimmer on hover */}
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/4 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 flex justify-center"
        >
          <Link
            href="/register"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--text-muted)] transition hover:text-[var(--text)]"
          >
            Start shortening for free
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
