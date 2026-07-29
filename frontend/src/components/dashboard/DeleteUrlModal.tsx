"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { LoaderCircle, Trash2, X } from "lucide-react";
import { useState } from "react";

interface DeleteUrlModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onDelete: () => Promise<void>;
}

export default function DeleteUrlModal({
    open,
    onOpenChange,
    onDelete,
}: DeleteUrlModalProps) {
    const [loading, setLoading] = useState(false);

    async function handleDelete(
        event: React.MouseEvent<HTMLButtonElement>
    ) {
        event.preventDefault();

        if (loading) return;

        setLoading(true);

        try {
            await onDelete();
            onOpenChange(false);
        } catch {
            // The parent displays the API error and keeps this dialog open.
        } finally {
            setLoading(false);
        }
    }

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />

                <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-2xl)] outline-none sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                            <div className="rounded-2xl bg-red-500/10 p-3 text-red-500">
                                <Trash2 size={22} aria-hidden="true" />
                            </div>

                            <div>
                                <Dialog.Title className="text-xl font-bold tracking-tight text-[var(--text)]">
                                    Delete URL
                                </Dialog.Title>

                                <Dialog.Description className="mt-1 text-sm text-[var(--text-muted)]">
                                    Are you sure you want to delete this URL? This action cannot be undone.
                                </Dialog.Description>
                            </div>
                        </div>

                        <Dialog.Close
                            aria-label="Close delete URL dialog"
                            className="rounded-xl p-2 text-[var(--text-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                        >
                            <X size={20} />
                        </Dialog.Close>
                    </div>

                    <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <Dialog.Close
                            disabled={loading}
                            className="rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--surface-2)] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            Cancel
                        </Dialog.Close>

                        <button
                            onClick={handleDelete}
                            disabled={loading}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-500 focus:outline-none focus:ring-4 focus:ring-red-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? (
                                <>
                                    <LoaderCircle
                                        size={17}
                                        className="animate-spin"
                                    />
                                    Deleting...
                                </>
                            ) : (
                                <>
                                    <Trash2 size={17} />
                                    Delete URL
                                </>
                            )}
                        </button>
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
