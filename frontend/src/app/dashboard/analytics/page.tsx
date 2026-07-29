"use client";

import { useState } from "react";
import { useUrls } from "@/hooks/useUrls";
import AuthGuard from "@/components/AuthGuard";
import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";
import StatsCards from "@/components/dashboard/StatsCards";
import AnalyticsChart from "@/components/dashboard/AnalyticsChart";
import {
  BarChart3,
  ExternalLink,
  Link2,
  MousePointerClick,
  TrendingUp,
  Trophy,
  Copy,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import toast from "react-hot-toast";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type SortKey = "clicks" | "createdAt";

const SortIcon = ({ k, currentSortKey, sortDir }: { k: SortKey; currentSortKey: SortKey; sortDir: "asc" | "desc" }) => {
  if (currentSortKey !== k) return <ChevronDown size={14} className="opacity-30" />;
  return sortDir === "desc"
    ? <ChevronDown size={14} className="text-[var(--wire)]" />
    : <ChevronUp size={14} className="text-[var(--wire)]" />;
};

export default function AnalyticsPage() {
  const { urls, loading } = useUrls();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>("clicks");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const totalUrls = urls.length;
  const totalClicks = urls.reduce((sum, url) => sum + url.clicks, 0);
  const avgClicks = totalUrls ? Math.round(totalClicks / totalUrls) : 0;

  const topLink = [...urls].sort((a, b) => b.clicks - a.clicks)[0];

  const sortedUrls = [...urls].sort((a, b) => {
    if (sortKey === "clicks") {
      return sortDir === "desc" ? b.clicks - a.clicks : a.clicks - b.clicks;
    }
    // sort by date
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return sortDir === "desc" ? dateB - dateA : dateA - dateB;
  });

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "desc" ? "asc" : "desc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  }

  function copyLink(shortCode: string, customAlias?: string) {
    const code = customAlias || shortCode;
    const url = `${API_BASE}/${code}`;
    navigator.clipboard.writeText(url).then(() => toast.success("Copied to clipboard!"));
  }


  return (
    <AuthGuard>
      <div className="min-h-dvh bg-[var(--bg)] transition-colors lg:flex">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        <main className="min-w-0 flex-1">
          <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            <Header onMenuClick={() => setIsSidebarOpen(true)} title="Analytics" />

            {/* Stats */}
            <StatsCards totalUrls={totalUrls} totalClicks={totalClicks} loading={loading} />

            {/* Top Link Highlight */}
            {!loading && topLink && totalClicks > 0 && (
              <div className="mt-6 overflow-hidden rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-orange-500/5 p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                      <Trophy size={18} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-widest text-amber-400/70">Top performing link</p>
                      <p className="mt-0.5 truncate text-sm font-bold text-[var(--text)]">
                        {topLink.customAlias || topLink.shortCode}
                      </p>
                      <p className="truncate text-xs text-[var(--text-muted)]">{topLink.originalUrl}</p>
                    </div>
                  </div>
                  <div className="flex flex-shrink-0 items-center gap-6">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-[var(--text)]">{topLink.clicks}</p>
                      <p className="text-xs text-[var(--text-muted)]">total clicks</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-amber-400">
                        {totalClicks > 0 ? Math.round((topLink.clicks / totalClicks) * 100) : 0}%
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">of all traffic</p>
                    </div>
                    <button
                      onClick={() => copyLink(topLink.shortCode, topLink.customAlias)}
                      className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-2.5 text-amber-400 transition hover:bg-amber-500/20"
                    >
                      <Copy size={14} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Chart */}
            <AnalyticsChart loading={loading} />

            {/* Per-link Breakdown Table */}
            <section className="mt-6 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] sm:mt-8">
              <div className="border-b border-[var(--border)] p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--wire-soft)] text-[var(--wire)]">
                    <BarChart3 size={16} />
                  </span>
                  <div>
                    <h2 className="text-lg font-bold text-[var(--text)]">Link Performance</h2>
                    <p className="text-xs text-[var(--text-muted)]">Breakdown of clicks per shortened URL</p>
                  </div>
                </div>
              </div>

              {loading ? (
                <div className="space-y-px p-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-4 rounded-xl p-4 animate-pulse">
                      <div className="h-8 w-8 rounded-lg bg-[var(--border)]" />
                      <div className="flex-1 space-y-2">
                        <div className="h-3 w-1/3 rounded bg-[var(--border)]" />
                        <div className="h-2 w-1/2 rounded bg-[var(--border)]" />
                      </div>
                      <div className="h-5 w-16 rounded-full bg-[var(--border)]" />
                    </div>
                  ))}
                </div>
              ) : sortedUrls.length === 0 ? (
                <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--surface-2)] text-[var(--text-muted)]">
                    <BarChart3 size={24} />
                  </div>
                  <p className="mt-4 font-semibold text-[var(--text)]">No links yet</p>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">Create your first short link to see analytics here.</p>
                </div>
              ) : (
                <>
                  {/* Table Header */}
                  <div className="hidden grid-cols-[1fr_auto_auto_auto] items-center gap-4 border-b border-[var(--border)] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] sm:grid">
                    <span>Link</span>
                    <button
                      onClick={() => toggleSort("createdAt")}
                      className="flex items-center gap-1 transition hover:text-[var(--text)]"
                    >
                      Created <SortIcon k="createdAt" currentSortKey={sortKey} sortDir={sortDir} />
                    </button>
                    <button
                      onClick={() => toggleSort("clicks")}
                      className="flex items-center gap-1 transition hover:text-[var(--text)]"
                    >
                      Clicks <SortIcon k="clicks" currentSortKey={sortKey} sortDir={sortDir} />
                    </button>
                    <span className="text-right">Share</span>
                  </div>

                  {/* Rows */}
                  <div className="divide-y divide-[var(--border)]">
                    {sortedUrls.map((url) => {
                      const code = url.customAlias || url.shortCode;
                      const shortUrl = `${API_BASE}/${code}`;
                      const barWidth = totalClicks > 0 ? (url.clicks / totalClicks) * 100 : 0;
                      const formattedDate = new Date(url.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

                      return (
                        <div key={url.id} className="px-5 py-4 transition hover:bg-[var(--surface-2)]">
                          {/* Mobile layout */}
                          <div className="flex items-start justify-between gap-3 sm:hidden">
                            <div className="flex min-w-0 items-start gap-3">
                              <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--wire-soft)] text-[var(--wire)]">
                                <Link2 size={14} />
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-[var(--text)]">{code}</p>
                                <p className="truncate text-xs text-[var(--text-muted)]">{url.originalUrl}</p>
                                <p className="mt-1 text-xs text-[var(--text-muted)]">{formattedDate}</p>
                              </div>
                            </div>
                            <div className="flex flex-shrink-0 flex-col items-end gap-1">
                              <span className="flex items-center gap-1 rounded-full bg-[var(--wire-soft)] px-2.5 py-1 text-xs font-bold text-[var(--wire)]">
                                <MousePointerClick size={10} /> {url.clicks}
                              </span>
                              <button onClick={() => copyLink(url.shortCode, url.customAlias)} className="text-[var(--text-muted)] transition hover:text-[var(--wire)]">
                                <Copy size={13} />
                              </button>
                            </div>
                          </div>

                          {/* Desktop layout */}
                          <div className="hidden grid-cols-[1fr_auto_auto_auto] items-center gap-4 sm:grid">
                            <div className="flex min-w-0 items-center gap-3">
                              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--wire-soft)] text-[var(--wire)]">
                                <Link2 size={15} />
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-[var(--text)]">{code}</p>
                                <p className="truncate text-xs text-[var(--text-muted)]">{url.originalUrl}</p>
                                {/* Click bar */}
                                <div className="mt-2 flex items-center gap-2">
                                  <div className="h-1.5 w-32 overflow-hidden rounded-full bg-[var(--border)]">
                                    <div
                                      className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all"
                                      style={{ width: `${barWidth}%` }}
                                    />
                                  </div>
                                  <span className="text-[10px] text-[var(--text-muted)]">{Math.round(barWidth)}% of traffic</span>
                                </div>
                              </div>
                            </div>
                            <span className="text-sm text-[var(--text-muted)]">{formattedDate}</span>
                            <span className="flex items-center gap-1.5 rounded-full bg-[var(--wire-soft)] px-3 py-1 text-xs font-bold text-[var(--wire)]">
                              <MousePointerClick size={11} /> {url.clicks}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button onClick={() => copyLink(url.shortCode, url.customAlias)} title="Copy link" className="rounded-lg p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--wire)]">
                                <Copy size={13} />
                              </button>
                              <a href={shortUrl} target="_blank" rel="noopener noreferrer" title="Open link" className="rounded-lg p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--wire)]">
                                <ExternalLink size={13} />
                              </a>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Summary Footer */}
                  <div className="flex items-center justify-between border-t border-[var(--border)] px-5 py-4 text-xs text-[var(--text-muted)]">
                    <span>{totalUrls} link{totalUrls !== 1 ? "s" : ""} total</span>
                    <span className="flex items-center gap-1.5">
                      <TrendingUp size={12} className="text-[var(--wire)]" />
                      Avg. {avgClicks} clicks per link
                    </span>
                  </div>
                </>
              )}
            </section>
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
