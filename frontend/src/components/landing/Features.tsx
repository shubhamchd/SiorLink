"use client";

import { Link2, BarChart3, QrCode, ShieldCheck, Rocket, Globe } from "lucide-react";
import { motion, type Variants } from "framer-motion";

const features = [
  {
    icon: Link2,
    title: "Smart URL Shortening",
    description: "Create short, memorable links with optional custom aliases in seconds. Clean, branded, and always reliable.",
    gradient: "from-orange-500/15 to-orange-600/5",
    iconBg: "bg-orange-500/15",
    iconColor: "text-orange-400",
    borderHover: "hover:border-orange-500/40",
    glow: "hover:shadow-orange-500/10",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description: "Track clicks, monitor engagement and understand link performance with live updates across your whole workspace.",
    gradient: "from-amber-500/15 to-amber-600/5",
    iconBg: "bg-amber-500/15",
    iconColor: "text-amber-400",
    borderHover: "hover:border-amber-500/40",
    glow: "hover:shadow-amber-500/10",
  },
  {
    icon: QrCode,
    title: "QR Code Generation",
    description: "Every shortened URL comes with an automatically generated, downloadable QR code. No extra steps.",
    gradient: "from-cyan-500/15 to-cyan-600/5",
    iconBg: "bg-cyan-500/15",
    iconColor: "text-cyan-400",
    borderHover: "hover:border-cyan-500/40",
    glow: "hover:shadow-cyan-500/10",
  },
  {
    icon: ShieldCheck,
    title: "Secure Authentication",
    description: "JWT authentication keeps every user's links private and protected. Your data, your access, always.",
    gradient: "from-emerald-500/15 to-emerald-600/5",
    iconBg: "bg-emerald-500/15",
    iconColor: "text-emerald-400",
    borderHover: "hover:border-emerald-500/40",
    glow: "hover:shadow-emerald-500/10",
  },
  {
    icon: Rocket,
    title: "Fast REST API",
    description: "Built using NestJS, Prisma and PostgreSQL for blazing speed and enterprise-grade scalability.",
    gradient: "from-orange-500/15 to-orange-600/5",
    iconBg: "bg-orange-500/15",
    iconColor: "text-orange-400",
    borderHover: "hover:border-orange-500/40",
    glow: "hover:shadow-orange-500/10",
  },
  {
    icon: Globe,
    title: "Manage Everything",
    description: "Create, edit, delete and organize all your links from one clean, intuitive dashboard.",
    gradient: "from-pink-500/15 to-pink-600/5",
    iconBg: "bg-pink-500/15",
    iconColor: "text-pink-400",
    borderHover: "hover:border-pink-500/40",
    glow: "hover:shadow-pink-500/10",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

export default function Features() {
  return (
    <section id="features" className="relative overflow-hidden bg-[var(--bg)] py-28">

      {/* Background accent */}
      <div className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/8 blur-[150px]" />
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
            Everything You Need
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.075em] text-[var(--text)]"
          >
            Built for developers,{" "}
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-[var(--wire-strong)] to-[var(--wire)] bg-clip-text text-transparent">
              designed for everyone.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-5 max-w-xl text-base leading-7 text-[var(--text-muted)]"
          >
            SiorLink combines URL shortening, analytics, authentication and QR generation into one modern, fast platform.
          </motion.p>
        </div>

        {/* Feature cards */}
        <motion.div
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                className={`group relative overflow-hidden rounded-3xl border border-[var(--border)] bg-gradient-to-b ${feature.gradient} backdrop-blur-xl p-8 shadow-2xl transition-all duration-500 hover:-translate-y-1.5 hover:border-[var(--wire)] hover:shadow-2xl hover:shadow-[var(--wire)]/10`}
              >
                {/* Icon */}
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${feature.iconBg}`}>
                  <Icon size={20} className={feature.iconColor} />
                </div>

                <h3 className="mt-6 text-[1.05rem] font-semibold text-[var(--text)]">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">{feature.description}</p>

                {/* Shimmer on hover */}
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/4 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
