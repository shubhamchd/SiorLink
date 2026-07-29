"use client";

import {
    Bell,
    CalendarDays,
    ChevronDown,
    LogOut,
    Menu,
    Moon,
    Settings,
    Sun,
    User,
} from "lucide-react";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import {
    getUser,
    logout,
} from "@/services/auth";

interface HeaderProps {
    onMenuClick?: () => void;
    title?: string;
}

export default function Header({
    onMenuClick,
    title = "Dashboard",
}: HeaderProps) {
    const router = useRouter();

    const dropdownRef =
        useRef<HTMLDivElement>(null);
    const notificationsRef =
        useRef<HTMLDivElement>(null);

    const [darkMode, setDarkMode] =
        useState(false);

    const [dropdownOpen, setDropdownOpen] =
        useState(false);
        
    const [notificationsOpen, setNotificationsOpen] =
        useState(false);

    const [user] = useState(getUser());

    useEffect(() => {
        const savedTheme =
            localStorage.getItem("theme");

        const prefersDark =
            window.matchMedia(
                "(prefers-color-scheme: dark)"
            ).matches;

        const shouldUseDark =
            savedTheme === "dark" ||
            (!savedTheme && prefersDark);

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setDarkMode(shouldUseDark);

        document.documentElement.setAttribute(
            "data-theme",
            shouldUseDark ? "dark" : "light"
        );
    }, []);

    useEffect(() => {
        function handleClickOutside(
            event: MouseEvent
        ) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(
                    event.target as Node
                )
            ) {
                setDropdownOpen(false);
            }
            if (
                notificationsRef.current &&
                !notificationsRef.current.contains(
                    event.target as Node
                )
            ) {
                setNotificationsOpen(false);
            }
        }

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        return () =>
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
    }, []);

    function toggleTheme() {
        const next = !darkMode;

        setDarkMode(next);

        document.documentElement.setAttribute(
            "data-theme",
            next ? "dark" : "light"
        );

        localStorage.setItem(
            "theme",
            next ? "dark" : "light"
        );
    }

    function handleLogout() {
        logout();

        router.replace("/login");
    }

    const today =
        new Date().toLocaleDateString(
            "en-US",
            {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
            }
        );

    const initials =
        user?.name
            ?.split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase() || "U";

    return (
        <header className="mb-6 sm:mb-8 lg:mb-10">

            <div className="flex items-start justify-between gap-3">

                <div className="flex items-start gap-4">
                    <button
                        onClick={onMenuClick}
                        className="mt-1 rounded-xl surface p-2.5 transition-all hover:bg-[var(--surface-2)] focus-visible:ring-2 focus-visible:ring-[var(--wire)] outline-none lg:hidden"
                        aria-label="Open menu"
                    >
                        <Menu size={20} />
                    </button>
                    <div className="min-w-0">

                        <h1 className="truncate text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl">
                            {title}
                        </h1>

                        <p className="mt-2 flex items-center gap-2 text-sm text-[var(--text-muted)]">

                            <CalendarDays
                                size={18}
                            />

                            {today}

                        </p>

                    </div>
                </div>

                <div className="flex items-center gap-3">



                    <button
                        onClick={toggleTheme}
                        className="rounded-xl surface p-2.5 transition-all hover:bg-[var(--surface-2)] focus-visible:ring-2 focus-visible:ring-[var(--wire)] outline-none"
                        aria-label="Toggle theme"
                    >
                        {darkMode ? (
                            <Sun size={20} />
                        ) : (
                            <Moon size={20} />
                        )}
                    </button>

                    <div ref={notificationsRef} className="relative">
                        <button 
                            onClick={() => setNotificationsOpen(!notificationsOpen)}
                            className="relative rounded-xl surface p-2.5 transition-all hover:bg-[var(--surface-2)] focus-visible:ring-2 focus-visible:ring-[var(--wire)] outline-none" 
                            aria-label="Notifications"
                        >

                            <Bell size={20} />

                        </button>
                        
                        {notificationsOpen && (
                            <div className="absolute right-0 sm:-right-2 mt-3 w-80 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-xl shadow-2xl z-50">
                                <div className="border-b border-[var(--border)] p-4 flex justify-between items-center">
                                    <h3 className="font-semibold text-[var(--text)]">Notifications</h3>
                                    <button className="text-xs font-medium text-[var(--wire)] hover:underline outline-none">Mark all as read</button>
                                </div>
                                <div className="p-8 text-center text-sm text-[var(--text-muted)]">
                                    <Bell className="mx-auto mb-3 opacity-20" size={32} />
                                    You&apos;re all caught up!
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Profile */}

                    <div
                        ref={dropdownRef}
                        className="relative"
                    >

                        <button
                            onClick={() =>
                                setDropdownOpen(
                                    !dropdownOpen
                                )
                            }
                            className="hidden items-center gap-3 rounded-xl surface p-2 pr-4 transition-all hover:bg-[var(--surface-2)] focus-visible:ring-2 focus-visible:ring-[var(--wire)] outline-none md:flex"
                            aria-expanded={dropdownOpen}
                            aria-haspopup="true"
                        >

                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--wire)] font-semibold text-white">

                                {initials}

                            </div>

                            <div className="text-left">
                                <p className="font-semibold text-[var(--text)]">
                                    {user?.name || "User"}
                                </p>
                            </div>

                            <ChevronDown
                                size={18}
                            />

                        </button>

                        {dropdownOpen && (

                            <div className="absolute right-0 mt-3 w-64 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-xl shadow-2xl z-50">

                                <div className="border-b border-[var(--border)] p-4">

                                    <p className="font-semibold text-[var(--text)]">

                                        {user?.name}

                                    </p>

                                    <p className="text-sm text-[var(--text-muted)]">

                                        {user?.email}

                                    </p>

                                </div>



                                <button
                                    onClick={() => {
                                        setDropdownOpen(false);
                                        router.push("/profile");
                                    }}
                                    className="flex w-full items-center gap-3 px-4 py-3 text-left text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--text)] focus-visible:bg-[var(--surface-2)] outline-none"
                                >

                                    <User size={18} />

                                    Profile

                                </button>

                                <button
                                    onClick={() => {
                                        setDropdownOpen(false);
                                        router.push("/settings");
                                    }}
                                    className="flex w-full items-center gap-3 px-4 py-3 text-left text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--text)] focus-visible:bg-[var(--surface-2)] outline-none"
                                >

                                    <Settings
                                        size={18}
                                    />

                                    Settings

                                </button>

                                <button
                                    onClick={
                                        handleLogout
                                    }
                                    className="flex w-full items-center gap-3 px-4 py-3 text-left text-[var(--danger)] transition-colors hover:bg-red-500/10 focus-visible:bg-red-500/10 outline-none"
                                >

                                    <LogOut
                                        size={18}
                                    />

                                    Logout

                                </button>

                            </div>

                        )}

                    </div>

                </div>

            </div>



        </header>
    );
}
