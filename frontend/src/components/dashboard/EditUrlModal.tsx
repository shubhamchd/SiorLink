"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Check, Link2, LoaderCircle, Pencil, X } from "lucide-react";
import { useEffect, useState } from "react";

interface EditUrlModalProps {
    open: boolean;
    originalUrl: string;
    onOpenChange: (open: boolean) => void;
    onSave: (url: string) => Promise<void>;
}

export default function EditUrlModal({
    open,
    originalUrl,
    onOpenChange,
    onSave,
}: EditUrlModalProps) {
    const [url, setUrl] = useState(originalUrl);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (open) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setUrl(originalUrl);
        }
    }, [open, originalUrl]);

    async function handleSubmit(
        event: React.FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        const trimmedUrl = url.trim();

        if (!trimmedUrl || loading) {
            return;
        }

        setLoading(true);

        try {
            await onSave(trimmedUrl);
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
                            <div className="rounded-2xl bg-[var(--wire-soft)] p-3 text-[var(--wire)]">
                                <Pencil size={22} aria-hidden="true" />
                            </div>

                            <div>
                                <Dialog.Title className="text-xl font-bold tracking-tight text-[var(--text)]">
                                    Edit destination URL
                                </Dialog.Title>

                                <Dialog.Description className="mt-1 text-sm text-[var(--text-muted)]">
                                    Update where this short link redirects.
                                </Dialog.Description>
                            </div>
                        </div>

                        <Dialog.Close
                            aria-label="Close edit URL dialog"
                            className="rounded-xl p-2 text-[var(--text-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                        >
                            <X size={20} />
                        </Dialog.Close>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="mt-7 space-y-5"
                    >
                        <div>
                            <label
                                htmlFor="edit-original-url"
                                className="mb-2 block text-sm font-semibold text-[var(--text)]"
                            >
                                Destination URL
                            </label>

                            <div className="relative">
                                <Link2
                                    size={18}
                                    aria-hidden="true"
                                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                                />

                                <input
                                    id="edit-original-url"
                                    type="url"
                                    value={url}
                                    onChange={(event) =>
                                        setUrl(event.target.value)
                                    }
                                    placeholder="https://example.com"
                                    autoComplete="url"
                                    required
                                    disabled={loading}
                                    className="field w-full rounded-xl py-3.5 pl-11 pr-4 text-sm disabled:opacity-60"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            <Dialog.Close
                                disabled={loading}
                                className="rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--surface-2)] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                Cancel
                            </Dialog.Close>

                            <button
                                type="submit"
                                disabled={loading || !url.trim()}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--wire)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[var(--wire-strong)] focus:outline-none focus:ring-4 focus:ring-[var(--ring)] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? (
                                    <>
                                        <LoaderCircle
                                            size={17}
                                            className="animate-spin"
                                        />
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <Check size={17} />
                                        Save changes
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
