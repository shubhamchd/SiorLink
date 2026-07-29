"use client";
import { Link2, MousePointerClick, QrCode, TrendingUp } from "lucide-react";
import StaggerContainer from "@/components/animations/StaggerContainer";
import FadeUp from "@/components/animations/FadeUp";
import CountUp from "@/components/animations/CountUp";

interface StatsCardsProps {
    totalUrls: number;
    totalClicks: number;
    loading?: boolean;
}

export default function StatsCards({ totalUrls, totalClicks, loading }: StatsCardsProps) {
    const cards = [
        {
            title: "Active links",
            value: totalUrls,
            detail: "All shortened URLs",
            icon: Link2,
            tone: "text-[var(--wire)]",
            bg: "bg-orange-500/10",
        },
        {
            title: "Total clicks",
            value: totalClicks,
            detail: "Lifetime engagement",
            icon: MousePointerClick,
            tone: "text-[var(--success)]",
            bg: "bg-emerald-500/10",
        },
        {
            title: "QR codes",
            value: totalUrls,
            detail: "Ready to download",
            icon: QrCode,
            tone: "text-[var(--warning)]",
            bg: "bg-amber-500/10",
        },
        {
            title: "Avg. clicks",
            value: totalUrls ? Math.round(totalClicks / totalUrls) : 0,
            detail: "Per active link",
            icon: TrendingUp,
            tone: "text-[var(--danger)]",
            bg: "bg-fuchsia-500/10",
        },
    ];

    if (loading) {
        return (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" aria-busy="true" aria-label="Loading stats">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="surface rounded-2xl p-5 animate-pulse">
                        <div className="flex items-start justify-between">
                            <div className="space-y-3">
                                <div className="h-4 w-24 rounded bg-[var(--border)]" />
                                <div className="h-8 w-16 rounded bg-[var(--border)]" />
                            </div>
                            <div className="h-10 w-10 rounded-xl bg-[var(--border)]" />
                        </div>
                        <div className="mt-6 h-3 w-28 rounded bg-[var(--border)]" />
                    </div>
                ))}
            </div>
        );
    }

    return (
        <StaggerContainer stagger={0.08} className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {cards.map((card) => {
                const Icon = card.icon;
                return (
                    <FadeUp key={card.title}>
                        <article className="surface group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-xl)] hover:border-[var(--wire)]/30">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm font-medium text-[var(--text-muted)]">{card.title}</p>
                                    <p className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text)]">
                                        <CountUp end={card.value} />
                                    </p>
                                </div>
                                <span className={`rounded-xl p-2.5 transition-colors ${card.bg} ${card.tone}`}>
                                    <Icon size={19} />
                                </span>
                            </div>
                            <p className="mt-4 text-xs text-[var(--text-muted)]">{card.detail}</p>
                        </article>
                    </FadeUp>
                );
            })}
        </StaggerContainer>
    );
}
