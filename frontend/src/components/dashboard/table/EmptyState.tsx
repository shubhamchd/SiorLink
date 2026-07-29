"use client";

import { Search, Link2 } from "lucide-react";

interface EmptyStateProps {
    searching: boolean;
}

export default function EmptyState({ searching }: EmptyStateProps) {
    return (
        <div className="px-6 py-24 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--wire-soft)] shadow-inner">
                {searching ? (
                    <Search size={28} className="text-[var(--wire)]" />
                ) : (
                    <Link2 size={28} className="text-[var(--wire)]" />
                )}
            </div>
            <h3 className="mt-6 text-xl font-bold text-[var(--text)]">
                {searching ? "No links found" : "No links yet"}
            </h3>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
                {searching
                    ? "We couldn't find any links matching your search. Try another keyword."
                    : "Create your first short URL above to start tracking engagement."}
            </p>
            {!searching && (
                <button
                    onClick={() => {
                        const input = document.getElementById("url-input");
                        if (input) {
                            input.focus();
                            input.scrollIntoView({ behavior: "smooth", block: "center" });
                        }
                    }}
                    className="mt-6 rounded-xl bg-[var(--wire)] px-6 py-2.5 font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg hover:bg-[var(--wire-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--wire)]"
                >
                    Create a link
                </button>
            )}
        </div>
    );
}
