"use client";

import { Link2, RotateCcw, Sparkles } from "lucide-react";
import { useState } from "react";

interface CreateUrlFormProps {
  onCreate: (url: string, customAlias: string) => Promise<void>;
}
export default function CreateUrlForm({ onCreate }: CreateUrlFormProps) {
  const [url, setUrl] = useState("");
  const [alias, setAlias] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;
    try {
      setLoading(true);
      await onCreate(url, alias);
      setUrl("");
      setAlias("");
    } finally {
      setLoading(false);
    }
  }
  return (
    <section className="surface mt-8 overflow-hidden rounded-3xl">
      <div className="border-b border-[var(--border)] bg-gradient-to-r from-orange-500/[.08] to-transparent px-5 py-5 sm:px-7">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-orange-500 p-2.5 text-white shadow-lg shadow-orange-500/20">
            <Sparkles size={19} />
          </div>
          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              Create a short link
            </h2>
            <p className="mt-0.5 text-sm text-[var(--text-muted)]">
              A fast path from destination to shareable link.
            </p>
          </div>
        </div>
      </div>
      <form
        onSubmit={submit}
        className="grid gap-4 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_210px_auto] lg:items-end"
      >
        <label className="block">
          <span className="mb-2 block text-sm font-medium">
            Destination URL
          </span>
          <div className="relative">
            <Link2
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              size={18}
            />
            <input
              id="url-input"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              type="url"
              required
              placeholder="https://example.com/your-page"
              className="field w-full rounded-xl py-3 pl-10 pr-4 text-sm"
            />
          </div>
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium">
            Custom alias{" "}
            <span className="font-normal text-[var(--text-muted)]">(optional)</span>
          </span>
          <input
            value={alias}
            onChange={(e) => {
              const val = e.target.value.replace(/\s+/g, "-");
              setAlias(val);
            }}
            placeholder="spring-launch"
            className="field w-full rounded-xl px-4 py-3 text-sm"
          />
        </label>
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading}
            className="whitespace-nowrap rounded-xl bg-[var(--wire)] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/15 transition hover:-translate-y-px hover:bg-[var(--wire-strong)] disabled:opacity-60"
          >
            {loading ? "Creating…" : "Create link"}
          </button>
          <button
            type="button"
            aria-label="Clear link form"
            onClick={() => {
              setUrl("");
              setAlias("");
            }}
            className="rounded-xl border border-[var(--border)] p-3 text-[var(--text-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
          >
            <RotateCcw size={17} />
          </button>
        </div>
      </form>
    </section>
  );
}
