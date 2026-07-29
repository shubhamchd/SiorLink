"use client";

import { motion } from "framer-motion";
import {
    ExternalLink,
    MousePointerClick,
} from "lucide-react";

import UrlActions from "./UrlActions";

const apiUrl =
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:5000";

export interface Url {
    id: string;
    originalUrl: string;
    shortCode: string;
    customAlias?: string;
    clicks: number;
    createdAt: string;
}

interface UrlTableRowProps {
    url: Url;
    onCopy: (
        shortCode: string,
        customAlias?: string
    ) => void;
    onDelete: (id: string) => void;
    onEdit?: (url: Url) => void;
}

export default function UrlTableRow({
    url,
    onCopy,
    onDelete,
    onEdit,
}: UrlTableRowProps) {
    const alias =
        url.customAlias || url.shortCode;

    const shortUrl =
        `${apiUrl}/url/${alias}`;

    const qrUrl =
        `${apiUrl}/qrcodes/${alias}.png`;

    return (
        <motion.tr
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="group shadow-sm hover:shadow-md transition-all duration-300"
        >
            {/* Original URL */}

            <td className="max-w-sm px-6 py-5 bg-[var(--surface)] border-y border-[var(--border)] group-hover:bg-[var(--surface-2)] transition-colors first:border-l first:rounded-l-2xl last:border-r last:rounded-r-2xl">

                <p
                    className="truncate text-sm font-medium text-[var(--text)]"
                >
                    {url.originalUrl}
                </p>

            </td>

            {/* Short URL */}

            <td className="px-6 py-5 bg-[var(--surface)] border-y border-[var(--border)] group-hover:bg-[var(--surface-2)] transition-colors first:border-l first:rounded-l-2xl last:border-r last:rounded-r-2xl">

                <a
                    href={shortUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[var(--wire)] bg-[var(--wire-soft)] px-2.5 py-1 rounded-lg hover:bg-[var(--wire)] hover:text-white transition-colors"
                >
                    {alias}

                    <ExternalLink
                        size={16}
                    />

                </a>

            </td>

            {/* Clicks */}

            <td className="px-6 py-5 bg-[var(--surface)] border-y border-[var(--border)] group-hover:bg-[var(--surface-2)] transition-colors first:border-l first:rounded-l-2xl last:border-r last:rounded-r-2xl">

                <span className="inline-flex items-center gap-2 rounded-full bg-[var(--success-soft)] px-3 py-1.5 text-sm font-semibold text-[var(--success)]">

                    <MousePointerClick
                        size={15}
                    />

                    {url.clicks}

                </span>

            </td>

            {/* Created date */}

            <td className="px-6 py-5 bg-[var(--surface)] border-y border-[var(--border)] group-hover:bg-[var(--surface-2)] transition-colors first:border-l first:rounded-l-2xl last:border-r last:rounded-r-2xl">
                <span className="text-xs text-[var(--text-muted)] whitespace-nowrap">
                    {new Date(url.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </span>
            </td>

            {/* Actions */}

            <td className="px-6 py-5 bg-[var(--surface)] border-y border-[var(--border)] group-hover:bg-[var(--surface-2)] transition-colors first:border-l first:rounded-l-2xl last:border-r last:rounded-r-2xl">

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

            </td>

        </motion.tr>
    );
}
