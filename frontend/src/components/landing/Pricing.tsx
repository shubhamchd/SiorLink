"use client";

import { useState } from "react";
import { Check, Sparkles, Zap } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const freeFeatures = [
  "Unlimited URL Shortening",
  "Real-Time Analytics",
  "QR Code Generation",
  "JWT Authentication",
  "Responsive Dashboard",
  "Secure REST API",
];

const proFeatures = [
  "Everything in Free",
  "Custom Domains",
  "Team Collaboration",
  "Advanced Analytics",
  "Full API Access",
  "Priority Support",
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="relative overflow-hidden bg-[var(--bg)] py-28">

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      <div className="absolute left-1/4 top-1/3 -z-10 h-[400px] w-[500px] rounded-full bg-amber-600/7 blur-[130px]" />
      <div className="absolute right-1/4 bottom-1/4 -z-10 h-[300px] w-[400px] rounded-full bg-orange-600/8 blur-[110px]" />

      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block rounded-full border border-orange-500/25 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-orange-400"
          >
            Pricing Plans
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.055em] text-[var(--text)]"
          >
            Built for today,{" "}
            <span className="bg-gradient-to-r from-[var(--wire-strong)] to-[var(--wire)] bg-clip-text text-transparent">
              ready for tomorrow.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mx-auto mt-5 max-w-xl text-base leading-7 text-[var(--text-muted)]"
          >
            Simple, transparent pricing that grows with you. Start for free, upgrade when you need more power.
          </motion.p>

          {/* Billing toggle */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/8 bg-white/4 p-1.5"
          >
            <button
              onClick={() => setYearly(false)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                !yearly ? "bg-[var(--surface-2)] text-[var(--text)] shadow-sm" : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                yearly ? "bg-[var(--surface-2)] text-[var(--text)] shadow-sm" : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              Yearly
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                Save 20%
              </span>
            </button>
          </motion.div>
        </div>

        {/* Pricing cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">

          {/* Free */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-lg transition hover:-translate-y-0.5 hover:border-[var(--wire-strong)]"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--wire)]/12">
                  <Zap size={18} className="text-[var(--wire)]" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-[var(--text)]">Free</h3>
                <p className="mt-1.5 text-sm text-[var(--text-muted)]">Everything to shorten and manage links.</p>
              </div>
            </div>

            <div className="mt-7">
              <div className="flex items-baseline">
                <span className="text-5xl font-bold text-[var(--text)]">$0</span>
                <span className="ml-2 text-sm text-[var(--text-muted)]">/ month</span>
              </div>
              <p className="mt-1 text-xs text-transparent select-none">Free forever</p>
            </div>

            <div className="mt-7 space-y-3.5">
              {freeFeatures.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--wire)]/12">
                    <Check size={11} className="text-[var(--wire)]" strokeWidth={3} />
                  </div>
                  <span className="text-sm text-[var(--text-muted)]">{feature}</span>
                </div>
              ))}
            </div>

            <Link
              href="/register"
              className="mt-8 block w-full rounded-full bg-[var(--wire)] py-3 text-center text-sm font-semibold text-white transition hover:bg-[var(--wire-strong)] active:scale-[0.98]"
            >
              Get started free
            </Link>
          </motion.div>

          {/* Pro */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl border border-[var(--wire)]/30 bg-gradient-to-b from-[var(--wire)]/10 to-[var(--bg)] p-8 shadow-xl shadow-[var(--wire)]/10"
          >
            {/* Animated glow border */}
            <div className="pointer-events-none absolute inset-0 rounded-3xl border border-[var(--wire)]/20 animate-pulse-glow" />

            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[var(--wire-strong)] to-[var(--wire)] px-3 py-1 text-xs font-semibold text-white shadow-lg shadow-[var(--wire)]/25">
              <Sparkles size={11} />
              Most Popular
            </div>

            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold text-[var(--text)]">Pro</h3>
                <p className="mt-1.5 text-sm text-[var(--text-muted)]">Advanced features for growing teams and creators.</p>
              </div>
            </div>

            <div className="mt-7">
              <div className="flex items-baseline">
                <span className="text-5xl font-bold text-[var(--text)]">${yearly ? "9" : "12"}</span>
                <span className="ml-2 text-sm text-[var(--text-muted)]">/ month</span>
              </div>
              <p className={`mt-1 text-xs ${yearly ? "text-[var(--wire-strong)]/70" : "text-transparent select-none"}`}>
                {yearly ? "Billed $108 annually" : "Billed monthly"}
              </p>
            </div>

            <div className="mt-7 space-y-3.5">
              {proFeatures.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--wire)]/12">
                    <Check size={11} className="text-[var(--wire-strong)]" strokeWidth={3} />
                  </div>
                  <span className="text-sm text-[var(--text-muted)]">{feature}</span>
                </div>
              ))}
            </div>

            <Link
              href="/register?plan=pro"
              className="mt-8 block w-full rounded-full bg-[var(--text)] py-3 text-center text-sm font-semibold text-[var(--bg)] transition hover:bg-[var(--text-muted)] active:scale-[0.98]"
            >
              Start 14-day trial
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
