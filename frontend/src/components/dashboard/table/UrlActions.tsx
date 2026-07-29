"use client";

import { Copy, Pencil, Trash2, QrCode, X, Download } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { Tooltip } from "@/components/ui/Tooltip";
import { useState } from "react";

interface UrlActionsProps {
    id: string;
    shortCode: string;
    customAlias?: string;
    qrUrl: string;
    onCopy: (shortCode: string, customAlias?: string) => void;
    onDelete: (id: string) => void;
    onEdit?: () => void;
}

export default function UrlActions({
    id,
    shortCode,
    customAlias,
    qrUrl,
    onCopy,
    onDelete,
    onEdit,
}: UrlActionsProps) {
    const alias = customAlias || shortCode;
    const [qrOpen, setQrOpen] = useState(false);

    return (
        <div className="flex items-center gap-1.5">
            <Tooltip content="Copy Short Link">
                <button
                    onClick={() => onCopy(shortCode, customAlias)}
                    className="rounded-xl border border-transparent bg-transparent p-2 text-[var(--text-muted)] transition-all hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                    type="button"
                >
                    <Copy size={16} />
                </button>
            </Tooltip>

            {onEdit && (
                <Tooltip content="Edit URL">
                    <button
                        onClick={onEdit}
                        className="rounded-xl border border-transparent bg-transparent p-2 text-[var(--text-muted)] transition-all hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                        type="button"
                    >
                        <Pencil size={16} />
                    </button>
                </Tooltip>
            )}

            <Dialog.Root open={qrOpen} onOpenChange={setQrOpen}>
                <Tooltip content="View QR Code">
                    <Dialog.Trigger asChild>
                        <button className="rounded-xl border border-transparent bg-transparent p-2 text-[var(--text-muted)] transition-all hover:bg-[var(--surface-2)] hover:text-[var(--text)]">
                            <QrCode size={16} />
                        </button>
                    </Dialog.Trigger>
                </Tooltip>

                <Dialog.Portal>
                    <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
                    <Dialog.Content className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-sm translate-x-[-50%] translate-y-[-50%] gap-4 border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-2xl">
                        <div className="flex flex-col items-center justify-center space-y-4">
                            <div className="flex w-full items-center justify-between">
                                <Dialog.Title className="text-lg font-semibold text-[var(--text)]">
                                    QR Code
                                </Dialog.Title>
                                <Dialog.Close className="rounded-full p-1.5 hover:bg-[var(--surface-2)] focus:outline-none focus:ring-2 focus:ring-[var(--wire)]">
                                    <X size={18} className="text-[var(--text-muted)]" />
                                    <span className="sr-only">Close</span>
                                </Dialog.Close>
                            </div>
                            <div className="rounded-xl bg-white p-4 shadow-sm flex items-center justify-center">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={qrUrl}
                                    alt={`QR Code for ${alias}`}
                                    className="h-48 w-48 rounded-lg"
                                />
                            </div>
                            <p className="text-sm font-medium text-[var(--text-muted)]">sior.link/{alias}</p>
                            <a
                                href={qrUrl}
                                download={`qrcode-${alias}.png`}
                                target="_blank"
                                rel="noreferrer"
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--wire)] px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[var(--wire-strong)]"
                            >
                                <Download size={16} />
                                Download QR Code
                            </a>
                        </div>
                    </Dialog.Content>
                </Dialog.Portal>
            </Dialog.Root>

            <Tooltip content="Delete URL">
                <button
                    onClick={() => onDelete(id)}
                    className="rounded-xl border border-transparent bg-transparent p-2 text-[var(--danger)] transition-all hover:bg-[var(--danger-soft)] hover:text-[var(--danger-hover)]"
                    type="button"
                >
                    <Trash2 size={16} />
                </button>
            </Tooltip>
        </div>
    );
}
