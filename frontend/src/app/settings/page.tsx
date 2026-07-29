"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";
import { ArrowLeft, Bell, Globe, Lock, Moon, Sun } from "lucide-react";
import toast from "react-hot-toast";
import { AxiosError } from "axios";

import AuthGuard from "@/components/AuthGuard";
import { getUser } from "@/services/auth";
import api from "@/lib/axios";

export default function SettingsPage() {
    const router = useRouter();
    const [darkMode, setDarkMode] = useState(false);
    const [notifications, setNotifications] = useState(true);
    const [currentPw, setCurrentPw] = useState("");
    const [newPw, setNewPw] = useState("");
    const [confirmPw, setConfirmPw] = useState("");
    const [pwLoading, setPwLoading] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem("theme");
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setDarkMode(saved === "dark" || (!saved && prefersDark));
        const savedNotif = localStorage.getItem("notifications");
        if (savedNotif !== null) setNotifications(savedNotif === "true");
    }, []);

    function toggleDark() {
        const next = !darkMode;
        setDarkMode(next);
        document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
        localStorage.setItem("theme", next ? "dark" : "light");
    }

    function toggleNotifications() {
        const next = !notifications;
        setNotifications(next);
        localStorage.setItem("notifications", String(next));
    }

    async function handlePasswordChange(e: React.FormEvent) {
        e.preventDefault();
        if (!currentPw || !newPw || !confirmPw) {
            toast.error("Please fill in all password fields.");
            return;
        }
        if (newPw.length < 8) {
            toast.error("New password must be at least 8 characters.");
            return;
        }
        if (newPw !== confirmPw) {
            toast.error("New passwords do not match.");
            return;
        }
        try {
            setPwLoading(true);
            await api.put("/user/password", { currentPassword: currentPw, newPassword: newPw });
            toast.success("Password changed successfully.");
            setCurrentPw("");
            setNewPw("");
            setConfirmPw("");
        } catch (err: unknown) {
            const message =
                err instanceof AxiosError &&
                    typeof err.response?.data === "object" &&
                    err.response.data &&
                    "message" in err.response.data
                    ? String(err.response.data.message)
                    : "Unable to change password.";
            toast.error(message);
        } finally {
            setPwLoading(false);
        }
    }

    const user = getUser();

    return (
        <AuthGuard>
            <div className="min-h-dvh bg-[var(--bg)]">
                <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">

                    {/* Back */}
                    <button
                        onClick={() => router.back()}
                        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)] outline-none"
                    >
                        <ArrowLeft size={16} />
                        Back
                    </button>

                    <h1 className="mb-8 text-2xl font-bold tracking-tight text-[var(--text)]">
                        Settings
                    </h1>

                    {/* Appearance */}
                    <section className="surface rounded-2xl p-6">
                        <div className="mb-5 flex items-center gap-3">
                            <span className="rounded-xl bg-[var(--wire)/10] p-2 text-[var(--wire)]">
                                {darkMode ? <Moon size={18} /> : <Sun size={18} />}
                            </span>
                            <div>
                                <h2 className="font-semibold text-[var(--text)]">Appearance</h2>
                                <p className="text-xs text-[var(--text-muted)]">Choose your preferred theme</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between rounded-xl bg-[var(--surface-2)] px-4 py-3">
                            <span className="text-sm text-[var(--text)]">
                                {darkMode ? "Dark mode" : "Light mode"}
                            </span>
                            <button
                                type="button"
                                role="switch"
                                aria-checked={darkMode}
                                onClick={toggleDark}
                                className={`relative h-6 w-11 rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-[var(--wire)] outline-none ${darkMode ? "bg-[var(--wire)]" : "bg-[var(--border)]"}`}
                            >
                                <span
                                    className={`absolute top-[2px] h-5 w-5 rounded-full bg-white shadow-sm transition-all duration-200 ${darkMode ? "left-[calc(100%-22px)]" : "left-[2px]"}`}
                                />
                            </button>
                        </div>
                    </section>

                    {/* Notifications */}
                    <section className="surface mt-4 rounded-2xl p-6">
                        <div className="mb-5 flex items-center gap-3">
                            <span className="rounded-xl bg-[var(--warning-soft)] p-2 text-[var(--warning)]">
                                <Bell size={18} />
                            </span>
                            <div>
                                <h2 className="font-semibold text-[var(--text)]">Notifications</h2>
                                <p className="text-xs text-[var(--text-muted)]">Control notification preferences</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between rounded-xl bg-[var(--surface-2)] px-4 py-3">
                            <span className="text-sm text-[var(--text)]">Toast notifications</span>
                            <button
                                type="button"
                                role="switch"
                                aria-checked={notifications}
                                onClick={toggleNotifications}
                                className={`relative h-6 w-11 rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-[var(--wire)] outline-none ${notifications ? "bg-[var(--wire)]" : "bg-[var(--border)]"}`}
                            >
                                <span
                                    className={`absolute top-[2px] h-5 w-5 rounded-full bg-white shadow-sm transition-all duration-200 ${notifications ? "left-[calc(100%-22px)]" : "left-[2px]"}`}
                                />
                            </button>
                        </div>
                    </section>

                    {/* Account info */}
                    <section className="surface mt-4 rounded-2xl p-6">
                        <div className="mb-5 flex items-center gap-3">
                            <span className="rounded-xl bg-[var(--success-soft)] p-2 text-[var(--success)]">
                                <Globe size={18} />
                            </span>
                            <div>
                                <h2 className="font-semibold text-[var(--text)]">Account</h2>
                                <p className="text-xs text-[var(--text-muted)]">Your account details</p>
                            </div>
                        </div>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-[var(--text-muted)]">Name</span>
                                <span className="font-medium text-[var(--text)]">{user?.name || "—"}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-[var(--text-muted)]">Email</span>
                                <span className="font-medium text-[var(--text)]">{user?.email || "—"}</span>
                            </div>
                        </div>
                    </section>

                    {/* Change password */}
                    <section className="surface mt-4 rounded-2xl p-6">
                        <div className="mb-5 flex items-center gap-3">
                            <span className="rounded-xl bg-[var(--danger-soft)] p-2 text-[var(--danger)]">
                                <Lock size={18} />
                            </span>
                            <div>
                                <h2 className="font-semibold text-[var(--text)]">Change password</h2>
                                <p className="text-xs text-[var(--text-muted)]">Update your account password</p>
                            </div>
                        </div>

                        <form onSubmit={handlePasswordChange} className="space-y-4">
                            {[
                                { id: "cur-pw", label: "Current password", value: currentPw, set: setCurrentPw, auto: "current-password" },
                                { id: "new-pw", label: "New password", value: newPw, set: setNewPw, auto: "new-password" },
                                { id: "conf-pw", label: "Confirm new password", value: confirmPw, set: setConfirmPw, auto: "new-password" },
                            ].map(({ id, label, value, set, auto }) => (
                                <div key={id}>
                                    <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-[var(--text)]">{label}</label>
                                    <input
                                        id={id}
                                        type="password"
                                        value={value}
                                        onChange={(e) => set(e.target.value)}
                                        autoComplete={auto}
                                        className="field w-full rounded-xl px-4 py-3 text-sm"
                                        placeholder="••••••••"
                                    />
                                </div>
                            ))}
                            <div className="flex justify-end pt-1">
                                <button
                                    type="submit"
                                    disabled={pwLoading}
                                    className="rounded-xl bg-[var(--danger)] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[var(--danger-hover)] disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    {pwLoading ? "Saving…" : "Change password"}
                                </button>
                            </div>
                        </form>
                    </section>

                </div>
            </div>
        </AuthGuard>
    );
}
