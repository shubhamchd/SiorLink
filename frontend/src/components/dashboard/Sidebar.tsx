"use client";
import Image from "next/image";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    Link2,
    BarChart3,
    Settings,
    LogOut,
    X,
} from "lucide-react";
import { motion } from "framer-motion";
import { logout } from "@/services/auth";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const menuItems = [
    {
        name: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        name: "My Links",
        href: "/dashboard/links",
        icon: Link2,
    },
    {
        name: "Analytics",
        href: "/dashboard/analytics",
        icon: BarChart3,
    },
    {
        name: "Settings",
        href: "/settings",
        icon: Settings,
    },
];

export default function Sidebar({
    isOpen,
    onClose,
}: SidebarProps) {
    const pathname = usePathname();
    const router = useRouter();

    function handleLogout() {
        logout();
        router.replace("/login");
    }

    return (
        <>
            {/* Mobile Overlay */}

            <div
                onClick={onClose}
                className={`fixed inset-0 z-40 bg-black/60 transition lg:hidden ${isOpen
                        ? "opacity-100"
                        : "pointer-events-none opacity-0"
                    }`}
            />

            {/* Sidebar */}

            <aside
                className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col border-r border-[var(--border)] bg-[var(--surface)]/80 backdrop-blur-xl shadow-2xl transition-transform duration-300 lg:sticky lg:translate-x-0 ${isOpen
                        ? "translate-x-0"
                        : "-translate-x-full"
                    }`}
            >
                {/* Header */}

                <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-6">

                    <Link
                        href="/"
                        className="group flex items-center gap-2 transition-opacity hover:opacity-80"
                        aria-label="SiorLink home"
                    >
                        <Image src="/logo.png" alt="SiorLink Logo" width={32} height={32} className="h-8 w-8 rounded-lg object-cover shadow-lg shadow-orange-500/25" />
                        <span className="text-2xl font-black tracking-tighter">
                            <span className="bg-gradient-to-br from-orange-500 to-amber-500 bg-clip-text text-transparent">sior</span>
                            <span className="text-[var(--text)]">link</span>
                        </span>
                    </Link>

                    <button
                        onClick={onClose}
                        className="text-[var(--text-muted)] transition-colors hover:text-[var(--text)] focus-visible:ring-2 focus-visible:ring-[var(--wire)] outline-none rounded-lg lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <X />
                    </button>

                </div>

                {/* Navigation */}

                <nav className="flex-1 space-y-2 p-6" aria-label="Main Navigation">
                    <ul className="space-y-1">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const active = pathname === item.href;

                            return (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        onClick={onClose}
                                        className={`relative flex items-center gap-4 rounded-xl px-4 py-3 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--wire)] ${active
                                                ? "text-[var(--wire)] font-semibold"
                                                : "text-[var(--text-muted)] hover:bg-[var(--surface-2)] hover:text-[var(--text)] font-medium"
                                            }`}
                                    >
                                        {active && (
                                            <motion.div
                                                layoutId="sidebar-active-indicator"
                                                className="absolute inset-0 rounded-xl bg-[var(--wire)]/10"
                                                transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                                            />
                                        )}
                                        <Icon size={20} className="relative z-10" />
                                        <span className="relative z-10">{item.name}</span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Bottom */}

                <div className="border-t border-[var(--border)] p-6">

                    <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-4 rounded-xl px-4 py-3 font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--danger)] hover:text-white outline-none focus-visible:ring-2 focus-visible:ring-[var(--danger)]"
                    >
                        <LogOut size={20} />
                        Logout
                    </button>

                </div>

            </aside>
        </>
    );
}

