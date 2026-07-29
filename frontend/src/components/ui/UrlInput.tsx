"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Link2, Sparkles } from "lucide-react";
import api from "@/lib/axios";
import Button from "./Button";
import { AxiosError } from "axios";

export default function UrlInput() {
    const router = useRouter();

    const [url, setUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [shortUrl, setShortUrl] = useState("");
    const [limitHit, setLimitHit] = useState(false);

    async function handleShorten() {
        setError("");
        setShortUrl("");

        if (!url.trim()) {
            setError("Please enter a valid URL.");
            return;
        }

        const token = localStorage.getItem("token");

        try {
            setLoading(true);
            
            if (token) {
                // Authenticated
                const res = await api.post("/url/shorten", { url });
                setShortUrl(res.data.shortUrl);
            } else {
                // Anonymous
                let anonId = localStorage.getItem("anon_id");
                if (!anonId) {
                    anonId = crypto.randomUUID();
                    localStorage.setItem("anon_id", anonId);
                }

                const res = await api.post("/url/shorten/public", { url }, {
                    headers: { "x-anon-id": anonId }
                });
                setShortUrl(res.data.shortUrl);
            }
            
            setUrl("");
        } catch (err: unknown) {
            const isAxiosErr = err instanceof AxiosError;
            const resData = isAxiosErr ? err.response?.data : null;
            const message = resData && typeof resData === "object" && "message" in resData
                ? String(resData.message)
                : "Unable to shorten URL.";

            if (isAxiosErr && err.response?.status === 403 && message.includes("2 free links")) {
                setLimitHit(true);
                setError("");
            } else {
                setError(message);
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="mt-10 w-full max-w-2xl">
            {/* Input row */}
            <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                    <span
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                        aria-hidden="true"
                    >
                        <Link2 size={18} />
                    </span>
                    <input
                        type="url"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") void handleShorten();
                        }}
                        placeholder="Paste your long URL here…"
                        aria-label="URL to shorten"
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? "url-input-error" : undefined}
                        disabled={loading}
                        className="field h-12 w-full rounded-full pl-11 pr-4 text-sm"
                    />
                </div>

                <Button
                    onClick={() => void handleShorten()}
                    loading={loading}
                    size="lg"
                    iconLeft={<Sparkles size={16} />}
                    className="shrink-0"
                >
                    Shorten URL
                </Button>
            </div>

            {/* Error */}
            {error && !limitHit && (
                <p
                    id="url-input-error"
                    role="alert"
                    className="mt-2.5 text-sm font-medium text-[var(--danger)]"
                >
                    {error}
                </p>
            )}

            {/* Limit Hit CTA */}
            {limitHit && (
                <div className="mt-4 rounded-xl border border-[var(--warning)]/30 bg-[var(--warning-soft)] px-5 py-4">
                    <p className="text-sm font-medium text-[var(--warning)]">
                        You&apos;ve used your 2 free links — sign up to create more.
                    </p>
                    <div className="mt-3 flex gap-3">
                        <button
                            type="button"
                            onClick={() => router.push("/register")}
                            className="rounded-lg bg-[var(--warning)] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[var(--warning-hover)]"
                        >
                            Sign up free
                        </button>
                        <button
                            type="button"
                            onClick={() => router.push("/login")}
                            className="rounded-lg border border-[var(--warning)]/30 bg-transparent px-4 py-2 text-xs font-semibold text-[var(--warning)] transition hover:bg-[var(--warning)]/10"
                        >
                            Log in
                        </button>
                    </div>
                </div>
            )}

            {/* Success result */}
            {shortUrl && (
                <div className="mt-4 flex items-center gap-3 rounded-xl border border-[var(--wire)]/30 bg-[var(--wire-soft)] px-4 py-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--wire)]">
                        Your link
                    </span>
                    <a
                        href={shortUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 truncate text-sm font-medium text-[var(--wire)] underline-offset-2 hover:underline"
                    >
                        {shortUrl}
                    </a>
                    <button
                        type="button"
                        onClick={() => { void navigator.clipboard.writeText(shortUrl); }}
                        className="shrink-0 text-xs font-semibold text-[var(--wire)] hover:text-[var(--wire-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                        aria-label="Copy shortened URL"
                    >
                        Copy
                    </button>
                </div>
            )}
        </div>
    );
}
