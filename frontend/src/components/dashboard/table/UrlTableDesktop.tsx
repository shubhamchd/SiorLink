"use client";

import UrlTableRow, { Url } from "./UrlTableRow";

interface UrlTableDesktopProps {
    urls: Url[];
    onCopy: (
        shortCode: string,
        customAlias?: string
    ) => void;
    onDelete: (id: string) => void;
    onEdit?: (url: Url) => void;
}

export default function UrlTableDesktop({
    urls,
    onCopy,
    onDelete,
    onEdit,
}: UrlTableDesktopProps) {
    return (
        <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[900px] border-separate border-spacing-y-3">

                <thead>
                    <tr className="text-left text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">

                        <th className="px-6 py-4">
                            Original URL
                        </th>

                        <th className="px-6 py-4">
                            Short Link
                        </th>

                        <th className="px-6 py-4">
                            Clicks
                        </th>

                        <th className="px-6 py-4">
                            Actions
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {urls.map((url) => (
                        <UrlTableRow
                            key={url.id}
                            url={url}
                            onCopy={onCopy}
                            onDelete={onDelete}
                            onEdit={onEdit}
                        />
                    ))}

                </tbody>

            </table>
        </div>
    );
}
