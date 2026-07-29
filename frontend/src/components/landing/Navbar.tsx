"use client";
import Image from "next/image";

import Link from "next/link";
import { Moon, Sun, Menu, X, Link2, Zap, LayoutDashboard, BarChart3, Settings } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getUser, type User } from "@/services/auth";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUser(getUser());
    setMounted(true);
    setTheme(document.documentElement.getAttribute('data-theme') || 'dark');
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div className="absolute top-4 inset-x-0 z-50 flex justify-center px-4 sm:px-6 lg:px-8">
      <header
        className={`w-full max-w-7xl rounded-full transition-all duration-300 ${
          scrolled
            ? "border border-[var(--border)] bg-[var(--surface)]/70 backdrop-blur-xl shadow-2xl shadow-black/10 py-1"
            : "border border-transparent bg-transparent py-2"
        }`}
      >
        <div className="mx-auto flex h-14 items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2 transition-opacity hover:opacity-80"
          aria-label="SiorLink home"
        >
          <Image src="/logo.png" alt="SiorLink Logo" width={32} height={32} className="h-8 w-8 rounded-lg object-cover shadow-lg shadow-orange-500/25" />
          <span className="text-xl font-black tracking-tighter">
            <span className="bg-gradient-to-br from-[var(--wire-strong)] to-[var(--wire)] bg-clip-text text-transparent">sior</span>
            <span className="text-[var(--text)]">link</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-[var(--text-muted)] transition-all duration-150 hover:bg-[var(--surface-2)] hover:text-[var(--text)] focus-visible:bg-[var(--surface-2)] focus-visible:text-[var(--text)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Section (CTA + Toggles) */}
        <div className="flex items-center gap-3">
          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 md:flex">
            {!mounted ? (
            <div className="h-10 w-48 animate-pulse rounded-xl bg-[var(--surface-2)]" />
          ) : user ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="group flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] transition-all hover:bg-[var(--border)]"
                title="User menu"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--wire)] text-xs font-bold text-white">
                  {user.name?.split(" ").map(n => n[0]).join("").toUpperCase() || "U"}
                </div>
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-3 w-56 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-2 backdrop-blur-2xl shadow-2xl shadow-black/10"
                  >
                    <Link href="/dashboard" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text-muted)] hover:bg-[var(--surface-2)] hover:text-[var(--text)] transition-colors" onClick={() => setDropdownOpen(false)}>
                      <LayoutDashboard size={16} /> Dashboard
                    </Link>
                    <Link href="/dashboard/links" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text-muted)] hover:bg-[var(--surface-2)] hover:text-[var(--text)] transition-colors" onClick={() => setDropdownOpen(false)}>
                      <Link2 size={16} /> My Links
                    </Link>
                    <Link href="/dashboard/analytics" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text-muted)] hover:bg-[var(--surface-2)] hover:text-[var(--text)] transition-colors" onClick={() => setDropdownOpen(false)}>
                      <BarChart3 size={16} /> Analytics
                    </Link>
                    <div className="my-1 border-t border-[var(--border)]"></div>
                    <Link href="/settings" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text-muted)] hover:bg-[var(--surface-2)] hover:text-[var(--text)] transition-colors" onClick={() => setDropdownOpen(false)}>
                      <Settings size={16} /> Settings
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full px-5 py-2 text-sm font-medium text-[var(--text-muted)] transition-all duration-150 hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-[var(--wire)] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--wire-strong)] hover:shadow-orange-500/30 active:translate-y-0 active:scale-[0.98]"
              >
                <Zap size={13} strokeWidth={2.5} className="text-white/80" />
                Start for free
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/12 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
            onClick={() => {
              const next = theme === 'dark' ? 'light' : 'dark';
              setTheme(next);
              document.documentElement.setAttribute('data-theme', next);
              localStorage.setItem('theme', next);
            }}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

        {/* Mobile toggle */}
        <button
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)] md:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "close" : "menu"}
              initial={{ opacity: 0, rotate: -30, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 30, scale: 0.7 }}
              transition={{ duration: 0.18 }}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </motion.span>
          </AnimatePresence>
        </button>
        </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            key="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-2xl md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-1 px-4 py-4"
            >
              {navLinks.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(false);
                    setTimeout(() => {
                      document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 + 0.05 }}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                >
                  {item.label}
                </motion.a>
              ))}

              <div className="mt-3 flex flex-col gap-2 border-t border-[var(--border)] pt-3">
                {!mounted ? (
                  <div className="h-24 w-full animate-pulse rounded-xl bg-[var(--surface-2)]" />
                ) : user ? (
                  <>
                    <Link
                      href="/dashboard"
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-center gap-3 rounded-xl bg-[var(--surface-2)] px-4 py-3 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--border)]"
                    >
                      <LayoutDashboard size={18} className="text-[var(--text-muted)]" />
                      Go to Dashboard
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setOpen(false)}
                      className="rounded-xl border border-[var(--border)] px-4 py-3 text-center text-sm font-medium text-[var(--text-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                    >
                      Sign in
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setOpen(false)}
                      className="rounded-xl bg-[var(--wire)] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[var(--wire-strong)] active:scale-[0.98]"
                    >
                      Start for free
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      </header>
    </div>
  );
}

