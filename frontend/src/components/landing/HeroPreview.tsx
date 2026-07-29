export default function HeroPreview() {
    return (
        <div className="relative mx-auto w-full max-w-xl">

            <div className="absolute -top-10 -right-10 h-52 w-52 rounded-full bg-orange-500/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl">

                {/* Top Bar */}

                <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-4">

                    <div className="flex items-center gap-2">

                        <div className="h-3 w-3 rounded-full bg-red-500" />

                        <div className="h-3 w-3 rounded-full bg-yellow-500" />

                        <div className="h-3 w-3 rounded-full bg-green-500" />

                    </div>

                    <div className="text-sm text-[var(--text-muted)]">
                        SiorLink Dashboard
                    </div>

                </div>

                {/* Stats */}

                <div className="grid grid-cols-2 gap-4 p-6">

                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-5">

                        <p className="text-sm text-[var(--text-muted)]">
                            Total Links
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-[var(--text)]">
                            1,248
                        </h2>

                        <span className="mt-3 inline-block rounded-full bg-green-500/15 px-3 py-1 text-xs text-green-400">
                            +18%
                        </span>

                    </div>

                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-5">

                        <p className="text-sm text-[var(--text-muted)]">
                            Total Clicks
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-[var(--text)]">
                            24.5K
                        </h2>

                        <span className="mt-3 inline-block rounded-full bg-orange-500/15 px-3 py-1 text-xs text-orange-400">
                            Live
                        </span>

                    </div>

                </div>

                {/* Chart */}

                <div className="px-6">

                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-5">

                        <div className="mb-5 flex items-center justify-between">

                            <h3 className="font-semibold text-[var(--text)]">
                                Weekly Analytics
                            </h3>

                            <span className="text-xs text-[var(--text-muted)]">
                                Last 7 Days
                            </span>

                        </div>

                        <div className="flex h-36 items-end gap-3">

                            {[30, 45, 60, 40, 80, 65, 90].map((h, i) => (
                                <div
                                    key={i}
                                    className="flex-1 rounded-t-xl bg-gradient-to-t from-[var(--wire-strong)] to-[var(--wire)]"
                                    style={{ height: `${h}%` }}
                                />
                            ))}

                        </div>

                    </div>

                </div>

                {/* Recent Links */}

                <div className="space-y-3 p-6">

                    {[
                        "google.com",
                        "github.com",
                        "youtube.com",
                    ].map((item) => (
                        <div
                            key={item}
                            className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3"
                        >

                            <div>

                                <p className="font-medium text-[var(--text)]">
                                    {item}
                                </p>

                                <p className="text-sm text-[var(--text-muted)]">
                                    sior.link/demo
                                </p>

                            </div>

                            <span className="rounded-full bg-orange-500/15 px-3 py-1 text-xs text-orange-400">
                                Active
                            </span>

                        </div>
                    ))}

                </div>

            </div>

        </div>
    );
}
