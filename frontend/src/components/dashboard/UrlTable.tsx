"use client";

import { useMemo, useState } from "react";

import SearchBar from "./table/SearchBar";
import EmptyState from "./table/EmptyState";
import UrlTableDesktop from "./table/UrlTableDesktop";
import UrlTableMobile from "./table/UrlTableMobile";
import { Url } from "./table/UrlTableRow";
import { TooltipProvider } from "@/components/ui/Tooltip";

interface UrlTableProps {
    urls: Url[];
    onCopy: (
        shortCode: string,
        customAlias?: string
    ) => void;
    onDelete: (id: string) => void;
    onEdit?: (url: Url) => void;
}

export default function UrlTable({
    urls,
    onCopy,
    onDelete,
    onEdit,
}: UrlTableProps) {
    const [search, setSearch] = useState("");

    const filteredUrls = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) {
            return urls;
        }

        return urls.filter((url) => {
            const alias =
                url.customAlias || url.shortCode;

            return (
                url.originalUrl
                    .toLowerCase()
                    .includes(query) ||
                alias
                    .toLowerCase()
                    .includes(query)
            );
        });
    }, [search, urls]);

    return (
        <section className="surface mt-8 overflow-hidden rounded-3xl">

            {/* Header */}

            <div className="border-b border-[var(--border)] p-6">

                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                    <div>

                        <h2 className="text-2xl font-bold text-[var(--text)]">
                            Your Links
                        </h2>

                        <p className="mt-2 text-sm text-[var(--text-muted)]">
                            Manage all your shortened URLs from one place.
                        </p>

                    </div>

                    <SearchBar
                        value={search}
                        onChange={setSearch}
                    />

                </div>

            </div>

            {/* Content */}

            {filteredUrls.length === 0 ? (
                <EmptyState
                    searching={search.length > 0}
                />
            ) : (
                <TooltipProvider>
                    <UrlTableDesktop
                        urls={filteredUrls}
                        onCopy={onCopy}
                        onDelete={onDelete}
                        onEdit={onEdit}
                    />

                    <UrlTableMobile
                        urls={filteredUrls}
                        onCopy={onCopy}
                        onDelete={onDelete}
                        onEdit={onEdit}
                    />
                </TooltipProvider>
            )}

        </section>
    );
}
