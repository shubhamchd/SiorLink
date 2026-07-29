"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface AuthGuardProps {
    children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            router.replace("/login");
            return;
        }
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLoading(false);
    }, [router]);

    if (loading) {
        return (
            <div
                className="flex min-h-screen items-center justify-center bg-[var(--bg)]"
                aria-busy="true"
                aria-label="Authenticating…"
                role="status"
            >
                <div className="flex flex-col items-center gap-5">
                    {/* Spinner */}
                    <div
                        className="h-12 w-12 animate-spin rounded-full border-[3px] border-[var(--border)] border-t-[var(--wire)]"
                        aria-hidden="true"
                    />
                    <p className="text-sm font-medium text-[var(--text-muted)]">
                        Loading dashboard…
                    </p>
                </div>
            </div>
        );
    }

    return children;
}
