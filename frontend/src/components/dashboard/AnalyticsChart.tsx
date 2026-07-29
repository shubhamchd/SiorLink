"use client";

import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

import { LineChart } from "lucide-react";

const defaultData = [
    { day: "Mon", clicks: 12 },
    { day: "Tue", clicks: 19 },
    { day: "Wed", clicks: 8 },
    { day: "Thu", clicks: 27 },
    { day: "Fri", clicks: 35 },
    { day: "Sat", clicks: 22 },
    { day: "Sun", clicks: 41 },
];

interface TooltipProps {
    active?: boolean;
    payload?: Array<{
        value?: number;
    }>;
    label?: string;
}

function ChartTooltip({
    active,
    payload,
    label,
}: TooltipProps) {
    if (!active || !payload?.length) {
        return null;
    }

    return (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur-md px-3 py-2 shadow-xl">
            <p className="text-xs font-medium text-[var(--text-muted)]">
                {label}
            </p>

            <p className="mt-1 text-sm font-bold text-[var(--text)]">
                {payload[0].value ?? 0} clicks
            </p>
        </div>
    );
}

interface AnalyticsChartProps {
    loading?: boolean;
    data?: Array<{ day: string; clicks: number }>;
}

export default function AnalyticsChart({ loading, data = defaultData }: AnalyticsChartProps) {
    return (
        <section className="mt-6 overflow-hidden rounded-3xl surface p-5 sm:mt-8 sm:p-6 lg:p-8">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <h2 className="text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
                        Weekly Analytics
                    </h2>

                    <p className="mt-1 text-sm text-[var(--text-muted)] sm:text-base">
                        Click activity over the last 7 days
                    </p>
                </div>

                <span className="mt-2 w-fit rounded-full bg-[var(--wire)]/10 px-3 py-1 text-xs font-semibold text-[var(--wire)] sm:mt-0">
                    Last 7 days
                </span>
            </div>

            <div className="mt-6 h-64 w-full sm:h-72 lg:h-80">
                {loading ? (
                    <div className="flex h-full w-full items-end gap-2 animate-pulse pb-6" aria-busy="true" aria-label="Loading chart">
                        {[40, 70, 45, 90, 65, 80, 50].map((height, i) => (
                            <div key={i} className="w-full rounded-t-md bg-[var(--border)]" style={{ height: `${height}%` }} />
                        ))}
                    </div>
                ) : data.length === 0 || data.every(d => d.clicks === 0) ? (
                    <div className="flex h-full flex-col items-center justify-center text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface-2)]">
                            <LineChart className="text-[var(--text-muted)]" size={24} />
                        </div>
                        <p className="mt-4 font-semibold text-[var(--text)]">No data available</p>
                        <p className="mt-1 text-sm text-[var(--text-muted)]">Share your links to see analytics here.</p>
                    </div>
                ) : (
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={data}
                            margin={{
                                top: 8,
                                right: 0,
                                left: -20,
                                bottom: 0,
                            }}
                        >
                            <defs>
                                <linearGradient
                                    id="clicks-gradient"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="5%"
                                        stopColor="var(--wire)"
                                        stopOpacity={0.3}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="var(--wire)"
                                        stopOpacity={0}
                                    />
                                </linearGradient>
                            </defs>

                            <CartesianGrid
                                vertical={false}
                                stroke="var(--border)"
                                strokeOpacity={0.5}
                                strokeDasharray="4 4"
                            />

                            <XAxis
                                dataKey="day"
                                axisLine={false}
                                tickLine={false}
                                tick={{
                                    fill: "var(--text-muted)",
                                    fontSize: 12,
                                }}
                                dy={10}
                            />

                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{
                                    fill: "var(--text-muted)",
                                    fontSize: 12,
                                }}
                                width={38}
                                allowDecimals={false}
                            />

                            <Tooltip
                                content={<ChartTooltip />}
                                cursor={{
                                    stroke: "var(--wire)",
                                    strokeWidth: 1,
                                    strokeDasharray: "4 4",
                                }}
                            />

                            <Area
                                type="monotone"
                                dataKey="clicks"
                                stroke="var(--wire)"
                                strokeWidth={3}
                                fill="url(#clicks-gradient)"
                                animationDuration={800}
                                animationEasing="ease-out"
                                activeDot={{
                                    r: 5,
                                    fill: "var(--wire)",
                                    stroke: "var(--surface)",
                                    strokeWidth: 3,
                                }}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                )}
            </div>
        </section>
    );
}
