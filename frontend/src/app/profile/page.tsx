"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Shield, User as UserIcon, Copy } from "lucide-react";
import toast from "react-hot-toast";
import { AxiosError } from "axios";

import AuthGuard from "@/components/AuthGuard";
import { getUser, type User } from "@/services/auth";
import api from "@/lib/axios";

export default function ProfilePage() {
    const [user, setUser] = useState<User | null>(null);
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const u = getUser();
        if (u) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setUser(u);
            setName(u.name);
        }
    }, []);

    async function handleSave(e: React.FormEvent) {
        e.preventDefault();
        if (!name.trim()) {
            toast.error("Name cannot be empty.");
            return;
        }
        try {
            setLoading(true);
            await api.put("/user/profile", { name: name.trim() });
            const updated = { ...user!, name: name.trim() };
            localStorage.setItem("user", JSON.stringify(updated));
            setUser(updated);
            toast.success("Profile updated.");
        } catch (err: unknown) {
            const message =
                err instanceof AxiosError &&
                    typeof err.response?.data === "object" &&
                    err.response.data &&
                    "message" in err.response.data
                    ? String(err.response.data.message)
                    : "Unable to update profile.";
            toast.error(message);
        } finally {
            setLoading(false);
        }
    }

    const initials =
        user?.name
            ?.split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase() || "U";

    return (
        <AuthGuard>
            <div className="min-h-dvh bg-[var(--bg)]">
                <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">

                    {/* Back */}
                    <Link
                        href="/dashboard"
                        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
                    >
                        <ArrowLeft size={16} />
                        Back to dashboard
                    </Link>

                    {/* Avatar + header */}
                    <div className="mb-8 flex items-center gap-5">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--wire)] text-2xl font-bold text-white shadow-lg shadow-[var(--wire)]/25">
                            {initials}
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-[var(--text)]">
                                {user?.name || "Your profile"}
                            </h1>
                            <p className="mt-1 text-sm text-[var(--text-muted)]">{user?.email}</p>
                        </div>
                    </div>

                    {/* Profile form card */}
                    <section className="surface rounded-2xl p-6">
                        <div className="mb-5 flex items-center gap-3">
                            <span className="rounded-xl bg-[var(--wire-soft)] p-2 text-[var(--wire)]">
                                <UserIcon size={18} />
                            </span>
                            <div>
                                <h2 className="font-semibold text-[var(--text)]">Personal information</h2>
                                <p className="text-xs text-[var(--text-muted)]">Update your display name</p>
                            </div>
                        </div>

                        <form onSubmit={handleSave} className="space-y-5">
                            <div>
                                <label htmlFor="profile-name" className="mb-1.5 block text-sm font-medium text-[var(--text)]">
                                    Full name
                                </label>
                                <input
                                    id="profile-name"
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Your name"
                                    className="field w-full rounded-xl px-4 py-3 text-sm"
                                    autoComplete="name"
                                />
                            </div>

                            <div>
                                <label htmlFor="profile-email" className="mb-1.5 block text-sm font-medium text-[var(--text)]">
                                    Email address
                                </label>
                                <div className="relative">
                                    <Mail size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                                    <input
                                        id="profile-email"
                                        type="email"
                                        value={user?.email || ""}
                                        readOnly
                                        aria-readonly="true"
                                        className="field w-full cursor-not-allowed rounded-xl py-3 pl-11 pr-4 text-sm opacity-60"
                                    />
                                </div>
                                <p className="mt-1.5 text-xs text-[var(--text-muted)]">
                                    Your email is your login ID and can&apos;t be changed here for security reasons. Contact support if you need to update it.
                                </p>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    disabled={loading || name.trim() === user?.name}
                                    className="rounded-xl bg-[var(--wire)] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[var(--wire-strong)] disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    {loading ? "Saving…" : "Save changes"}
                                </button>
                            </div>
                        </form>
                    </section>

                    {/* Account info card */}
                    <section className="surface mt-4 rounded-2xl p-6">
                        <div className="mb-4 flex items-center gap-3">
                            <span className="rounded-xl bg-[var(--success-soft)] p-2 text-[var(--success)]">
                                <Shield size={18} />
                            </span>
                            <div>
                                <h2 className="font-semibold text-[var(--text)]">Account ID</h2>
                                <p className="text-xs text-[var(--text-muted)]">Used for support requests</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <p className="rounded-lg bg-[var(--surface-2)] px-4 py-2.5 font-mono text-xs text-[var(--text-muted)]/60 select-all">
                                {user?.id || "—"}
                            </p>
                            {user?.id && (
                                <button
                                    onClick={async () => {
                                        await navigator.clipboard.writeText(user.id);
                                        toast.success("Account ID copied");
                                    }}
                                    className="rounded-xl border border-[var(--border)] bg-transparent p-2.5 text-[var(--text-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                                    title="Copy Account ID"
                                    type="button"
                                >
                                    <Copy size={16} />
                                </button>
                            )}
                        </div>
                    </section>

                </div>
            </div>
        </AuthGuard>
    );
}
