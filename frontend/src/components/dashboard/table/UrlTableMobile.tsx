"use client";

import { motion } from "framer-motion";
import {
    ExternalLink,
    MousePointerClick,
} from "lucide-react";

import UrlActions from "./UrlActions";
import { Url } from "./UrlTableRow";

const apiUrl =
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:5000";

interface UrlTableMobileProps {
    urls: Url[];
    onCopy: (
        shortCode: string,
        customAlias?: string
    ) => void;
    onDelete: (id: string) => void;
    onEdit?: (url: Url) => void;
}

export default function UrlTableMobile({
    urls,
    onCopy,
    onDelete,
    onEdit,
}: UrlTableMobileProps) {
    return (
        <div className="space-y-4 lg:hidden p-4">

            {urls.map((url, index) => {

                const alias =
                    url.customAlias || url.shortCode;

                const shortUrl =
                    `${apiUrl}/url/${alias}`;

                const qrUrl =
                    `${apiUrl}/qrcodes/${alias}.png`;

                return (

                    <motion.article
                        key={url.id}
                        initial={{
                            opacity: 0,
                            y: 20,
                        }}
                        whileInView={{
                            opacity: 1,
                            y: 0,
                        }}
                        viewport={{
                            once: true,
                        }}
                        transition={{
                            duration: 0.4,
                            delay: index * 0.05,
                        }}
                        whileHover={{
                            scale: 1.01,
                        }}
                        className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm"
                    >

                        <div className="flex items-start justify-between gap-4">

                            <div className="min-w-0">

                                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                                    Original URL
                                </p>

                                <p
                                    title={url.originalUrl}
                                    className="mt-1 truncate text-sm font-medium text-[var(--text)]"
                                >
                                    {url.originalUrl}
                                </p>

                                <p className="mt-1 text-xs text-[var(--text-muted)]">
                                    Created {new Date(url.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                                </p>

                            </div>

                        </div>

                        <a
                            href={shortUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[var(--wire-soft)] px-3 py-2 text-sm font-semibold text-[var(--wire)] hover:bg-[var(--wire-soft-hover)]"
                        >

                            <span className="truncate max-w-[200px]">
                                {alias}
                            </span>

                            <ExternalLink size={15} />

                        </a>

                        <div className="mt-5 flex items-center justify-between">

                            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--success-soft)] px-3 py-1.5 text-sm font-semibold text-[var(--success)]">

                                <MousePointerClick
                                    size={15}
                                />

                                {url.clicks}

                            </span>

                            <UrlActions
                                id={url.id}
                                shortCode={url.shortCode}
                                customAlias={url.customAlias}
                                qrUrl={qrUrl}
                                onCopy={onCopy}
                                onDelete={onDelete}
                                onEdit={
                                    onEdit
                                        ? () => onEdit(url)
                                        : undefined
                                }
                            />

                        </div>

                    </motion.article>

                );

            })}

        </div>
    );
}
