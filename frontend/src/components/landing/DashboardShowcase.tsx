"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Link2,
  MousePointerClick,
  QrCode,
  BarChart3,
  Plus,
  ExternalLink,
  TrendingUp,
  TrendingDown,
  Copy,
  MoreHorizontal,
  Globe,
} from "lucide-react";
import CountUp from "@/components/animations/CountUp";

const chartData = [
  { day: "Mon", clicks: 420, links: 12 },
  { day: "Tue", clicks: 580, links: 18 },
  { day: "Wed", clicks: 490, links: 14 },
  { day: "Thu", clicks: 780, links: 24 },
  { day: "Fri", clicks: 660, links: 19 },
  { day: "Sat", clicks: 920, links: 31 },
  { day: "Sun", clicks: 1080, links: 38 },
];

const recentLinks = [
  { name: "google.com/maps/api", short: "sior.link/maps", clicks: 1245, trend: 12.4, active: true },
  { name: "github.com/siorlink", short: "sior.link/gh", clicks: 985, trend: -3.2, active: true },
  { name: "youtube.com/watch", short: "sior.link/yt", clicks: 740, trend: 8.7, active: true },
  { name: "vercel.com/dashboard", short: "sior.link/vr", clicks: 528, trend: 21.1, active: false },
];

const statsCards = [
  {
    title: "Total Links",
    value: 1248,
    suffix: "",
    icon: Link2,
    trend: "+12%",
    trendUp: true,
    iconColor: "text-orange-400",
    iconBg: "bg-orange-500/12",
  },
  {
    title: "Total Clicks",
    value: 24500,
    suffix: "",
    icon: MousePointerClick,
    trend: "+18.2%",
    trendUp: true,
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-500/12",
  },
  {
    title: "QR Codes",
    value: 1248,
    suffix: "",
    icon: QrCode,
    trend: "+8%",
    trendUp: true,
    iconColor: "text-amber-400",
    iconBg: "bg-amber-500/12",
  },
  {
    title: "Click Rate",
    value: 98,
    suffix: "%",
    icon: BarChart3,
    trend: "+2.1%",
    trendUp: true,
    iconColor: "text-cyan-400",
    iconBg: "bg-cyan-500/12",
  },
];

const tabs = ["Overview", "Links", "Analytics"] as const;
type Tab = (typeof tabs)[number];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/95 px-4 py-3 shadow-xl backdrop-blur-xl">
        <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">{label}</p>
        {payload.map((p: { name: string; value: number; color: string }) => (
          <p key={p.name} className="text-sm font-semibold" style={{ color: p.color }}>
            {p.name === "clicks" ? `${p.value.toLocaleString()} clicks` : `${p.value} links`}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function DashboardShowcase() {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");

  return (
    <section id="dashboard" className="relative overflow-hidden bg-[var(--bg)] py-28">

      {/* Ambient */}
      <div className="absolute left-1/2 top-1/2 -z-10 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/8 blur-[160px]" />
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
            Product Preview
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.055em] text-[var(--text)]"
          >
            Everything in{" "}
            <span className="bg-gradient-to-r from-[var(--wire-strong)] to-[var(--wire)] bg-clip-text text-transparent">
              one dashboard.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-5 max-w-xl text-base leading-7 text-[var(--text-muted)]"
          >
            Create links, monitor analytics, download QR codes and manage every URL from one clean workspace.
          </motion.p>
        </div>

        {/* Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-16 overflow-hidden rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface-2)] shadow-[0_40px_120px_rgba(0,0,0,0.7)]"
        >
          {/* Subtle top glow inside card */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />

          {/* Browser chrome */}
          <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3.5">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-500/80" />
              <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <div className="h-3 w-3 rounded-full bg-green-500/80" />
            </div>

            {/* URL bar */}
            <div className="mx-4 flex flex-1 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 max-w-xs">
              <Globe size={11} className="text-[var(--text-muted)] shrink-0" />
              <span className="truncate text-[11px] text-[var(--text-muted)]">dashboard.siorlink.com</span>
            </div>

            {/* Right side: Tab strip */}
            <div className="hidden items-center gap-1 sm:flex">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-150 ${
                    activeTab === tab
                      ? "bg-[var(--wire)]/20 text-[var(--wire)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Dashboard toolbar */}
          <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-4">
            <div>
              <h3 className="text-[15px] font-semibold text-[var(--text)]">Dashboard</h3>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">Last updated just now</p>
            </div>
            <button className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-orange-500 active:scale-95">
              <Plus size={13} strokeWidth={2.5} />
              New Link
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {/* Stats row */}
              <div className="grid gap-4 border-b border-[var(--border)] p-6 sm:grid-cols-2 lg:grid-cols-4">
                {statsCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div key={card.title} className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition hover:bg-[var(--surface-2)]">
                      <div className="flex items-start justify-between">
                        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${card.iconBg}`}>
                          <Icon size={17} className={card.iconColor} />
                        </div>
                        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          card.trendUp ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
                        }`}>
                          {card.trendUp ? <TrendingUp size={9} /> : <TrendingDown size={9} />}
                          {card.trend}
                        </span>
                      </div>
                      <p className="mt-4 text-2xl font-bold text-[var(--text)]">
                        <CountUp end={card.value} suffix={card.suffix} duration={1600} />
                      </p>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">{card.title}</p>
                    </div>
                  );
                })}
              </div>

              {activeTab !== "Links" && (
                /* Chart */
                <div className="border-b border-[var(--border)] p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-[var(--text)]">Click Analytics</h4>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">Weekly click distribution</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400">
                      <TrendingUp size={10} />
                      +18.2% this week
                    </span>
                  </div>

                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                        <defs>
                          <linearGradient id="clickGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#6366f1" stopOpacity={0.35} />
                            <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                        <XAxis
                          dataKey="day"
                          tick={{ fill: "#4b5563", fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          tick={{ fill: "#4b5563", fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Area
                          type="monotone"
                          dataKey="clicks"
                          stroke="#6366f1"
                          strokeWidth={2}
                          fill="url(#clickGradient)"
                          dot={false}
                          activeDot={{ r: 4, fill: "#818cf8", strokeWidth: 0 }}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {/* Recent links table */}
              <div className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-[var(--text)]">Recent Links</h4>
                  <span className="text-[11px] text-[var(--text-muted)]">Last updated today</span>
                </div>

                <div className="space-y-2">
                  {recentLinks.map((link) => (
                    <div
                      key={link.name}
                      className="group flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 transition hover:border-[var(--wire)] hover:bg-[var(--surface-2)]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--surface-2)]">
                          <Globe size={13} className="text-[var(--text-muted)]" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[var(--text)]">{link.name}</p>
                          <p className="text-xs text-[var(--wire)]/70">{link.short}</p>
                        </div>
                      </div>

                      <div className="ml-4 flex shrink-0 items-center gap-3">
                        <span className={`hidden rounded-full px-2 py-0.5 text-[10px] font-medium sm:block ${
                          link.active ? "bg-[var(--success-soft)] text-[var(--success)]" : "bg-[var(--surface-2)] text-[var(--text-muted)]"
                        }`}>
                          {link.active ? "Active" : "Paused"}
                        </span>
                        <span className={`text-xs font-semibold ${
                          link.trend > 0 ? "text-emerald-400" : "text-red-400"
                        }`}>
                          {link.trend > 0 ? "+" : ""}{link.trend}%
                        </span>
                        <span className="rounded-full bg-orange-500/10 px-2.5 py-1 text-xs font-medium text-orange-400">
                          {link.clicks.toLocaleString()} clicks
                        </span>
                        <div className="hidden gap-1 group-hover:flex">
                          <button className="rounded-lg p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)]" aria-label="Copy link">
                            <Copy size={12} />
                          </button>
                          <button className="rounded-lg p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)]" aria-label="Open link">
                            <ExternalLink size={12} />
                          </button>
                          <button className="rounded-lg p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)]" aria-label="More options">
                            <MoreHorizontal size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
