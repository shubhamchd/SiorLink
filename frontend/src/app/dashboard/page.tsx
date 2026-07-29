"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import api from "@/lib/axios";

import AuthGuard from "@/components/AuthGuard";
import { useUrls } from "@/hooks/useUrls";

import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";
import StatsCards from "@/components/dashboard/StatsCards";
import CreateUrlForm from "@/components/dashboard/CreateUrlForm";
import UrlTable from "@/components/dashboard/UrlTable";
import AnalyticsChart from "@/components/dashboard/AnalyticsChart";
import EditUrlModal from "@/components/dashboard/EditUrlModal";
import DeleteUrlModal from "@/components/dashboard/DeleteUrlModal";
import type { Url } from "@/hooks/useUrls";

const apiUrl =
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:5000";

export default function DashboardPage() {
    const { urls, loading, mutate } = useUrls();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [selectedUrl, setSelectedUrl] = useState<Url | null>(null);
    const [urlToDelete, setUrlToDelete] = useState<string | null>(null);



    async function createUrl(
        url: string,
        customAlias: string
    ) {
        const toastId =
            toast.loading("Creating short URL...");

        try {
            await api.post("/url/shorten", {
                url,
                // Only include customAlias when the user actually typed one.
                // Sending "" causes class-validator @MinLength/@Matches to fire
                // even though @IsOptional() only skips undefined/null, not "".
                ...(customAlias.trim() ? { customAlias: customAlias.trim() } : {}),
            });

            await mutate();

            toast.success("Short URL created", {
                id: toastId,
            });
        } catch (error) {
            const err = error as { response?: { data?: { message?: string } } };
            toast.error(
                err.response?.data?.message ||
                "Unable to create short URL",
                {
                    id: toastId,
                }
            );
        }
    }

    async function updateUrl(
        originalUrl: string
    ) {
        if (!selectedUrl) {
            return;
        }

        const toastId = toast.loading(
            "Updating destination URL..."
        );

        try {
            await api.put(
                `/url/${selectedUrl.id}`,
                {
                    url: originalUrl,
                }
            );

            await mutate();

            toast.success(
                "Destination URL updated",
                {
                    id: toastId,
                }
            );
        } catch (error) {
            console.error(error);

            const err = error as { response?: { data?: { message?: string } } };
            toast.error(
                err.response?.data?.message ||
                "Unable to update the destination URL",
                {
                    id: toastId,
                }
            );

            throw error;
        }
    }

    async function copyLink(
        shortCode: string,
        customAlias?: string
    ) {
        const link = `${apiUrl}/url/${customAlias || shortCode
            }`;

        try {
            await navigator.clipboard.writeText(
                link
            );

            toast.success("Short link copied");
        } catch (error) {
            console.error(error);

            toast.error(
                "Unable to copy the short link"
            );
        }
    }

    async function deleteUrl(id: string) {
        const toastId =
            toast.loading("Deleting URL...");

        try {
            await api.delete(`/url/${id}`);

            await mutate();

            toast.success(
                "URL deleted successfully",
                {
                    id: toastId,
                }
            );
        } catch (error) {
            console.error(error);

            toast.error(
                "Unable to delete URL",
                {
                    id: toastId,
                }
            );
        }
    }

    const totalUrls = urls.length;
    const totalClicks = urls.reduce((sum, url) => sum + url.clicks, 0);

    // Build last-7-days chart from real url data
    const chartData = (() => {
        const days: { day: string; clicks: number }[] = [];
        const now = new Date();
        for (let i = 6; i >= 0; i--) {
            const d = new Date(now);
            d.setDate(d.getDate() - i);
            const label = d.toLocaleDateString("en-US", { weekday: "short" });
            const dateStr = d.toISOString().split("T")[0];
            const clicks = urls
                .filter((u) => u.createdAt.split("T")[0] === dateStr)
                .reduce((s, u) => s + u.clicks, 0);
            days.push({ day: label, clicks });
        }
        return days;
    })();

    return (
        <AuthGuard>
            <div className="min-h-dvh bg-[var(--bg)] transition-colors lg:flex">
                <Sidebar
                    isOpen={isSidebarOpen}
                    onClose={() =>
                        setIsSidebarOpen(false)
                    }
                />

                <main className="min-w-0 flex-1">
                    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
                        <Header
                            onMenuClick={() =>
                                setIsSidebarOpen(true)
                            }
                        />

                        <StatsCards
                            totalUrls={totalUrls}
                            totalClicks={totalClicks}
                            loading={loading}
                        />

                        <AnalyticsChart loading={loading} data={chartData} />

                        <CreateUrlForm
                            onCreate={createUrl}
                        />

                        {loading ? (
                            <section
                                aria-busy="true"
                                aria-label="Loading your links"
                                className="surface mt-8 overflow-hidden rounded-3xl"
                            >
                                <div className="border-b border-[var(--border)] p-6">
                                    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                                        <div>
                                            <div className="h-8 w-40 animate-pulse rounded-lg bg-[var(--surface-2)]" />
                                            <div className="mt-2 h-4 w-64 animate-pulse rounded-lg bg-[var(--surface-2)]" />
                                        </div>
                                        <div className="h-12 w-64 animate-pulse rounded-xl bg-[var(--surface-2)]" />
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="hidden space-y-3 lg:block">
                                        {[1, 2, 3].map((i) => (
                                            <div key={i} className="flex h-20 items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 shadow-sm">
                                                <div className="h-5 w-64 animate-pulse rounded-md bg-[var(--surface-2)]" />
                                                <div className="h-8 w-32 animate-pulse rounded-lg bg-[var(--wire-soft)]" />
                                                <div className="h-8 w-20 animate-pulse rounded-full bg-[var(--success-soft)]" />
                                                <div className="flex gap-2">
                                                    <div className="h-10 w-10 animate-pulse rounded-xl bg-[var(--surface-2)]" />
                                                    <div className="h-10 w-10 animate-pulse rounded-xl bg-[var(--surface-2)]" />
                                                    <div className="h-10 w-10 animate-pulse rounded-xl bg-[var(--surface-2)]" />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="space-y-4 lg:hidden">
                                        {[1, 2, 3].map((i) => (
                                            <div key={i} className="h-32 animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm" />
                                        ))}
                                    </div>
                                </div>
                            </section>
                        ) : (
                            <UrlTable
                                urls={urls}
                                onCopy={copyLink}
                                onDelete={setUrlToDelete}
                                onEdit={setSelectedUrl}
                            />
                        )}
                    </div>
                </main>

                {selectedUrl && (
                    <EditUrlModal
                        open={Boolean(selectedUrl)}
                        originalUrl={
                            selectedUrl.originalUrl
                        }
                        onOpenChange={(open) => {
                            if (!open) {
                                setSelectedUrl(
                                    null
                                );
                            }
                        }}
                        onSave={updateUrl}
                    />
                )}
                
                {urlToDelete && (
                    <DeleteUrlModal
                        open={Boolean(urlToDelete)}
                        onOpenChange={(open) => {
                            if (!open) {
                                setUrlToDelete(null);
                            }
                        }}
                        onDelete={() => deleteUrl(urlToDelete)}
                    />
                )}
            </div>
        </AuthGuard>
    );
}
