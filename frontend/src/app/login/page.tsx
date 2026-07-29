"use client";
import Image from "next/image";

import Link from "next/link";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { AxiosError } from "axios";
import { isAuthenticated, login } from "@/services/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (isAuthenticated()) router.replace("/dashboard");
  }, [router]);
  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    try {
      setLoading(true);
      await login(email, password);
      toast.success("Welcome back!");
      router.replace("/dashboard");
    } catch (err: unknown) {
      const message =
        err instanceof AxiosError &&
        typeof err.response?.data === "object" &&
        err.response.data &&
        "message" in err.response.data
          ? String(err.response.data.message)
          : "Invalid email or password";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }
  return (
    <main className="relative grid min-h-dvh overflow-hidden bg-[var(--bg)] px-5 py-8 lg:grid-cols-2 lg:p-6">
      <div className="absolute right-0 top-0 h-[520px] w-[520px] rounded-full bg-[var(--wire)] opacity-10 blur-[150px]" />
      <section className="relative hidden overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-12 lg:flex lg:flex-col">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_15%,var(--wire),transparent_32%)] opacity-20" />
        <Link
          href="/"
          className="relative flex items-center gap-2.5 text-xl font-semibold tracking-[-.05em] text-[var(--text)]"
        >
          <Image src="/logo.png" alt="SiorLink" width={32} height={32} className="h-8 w-8 rounded-lg object-cover shadow-lg shadow-orange-500/25" />
          <span className="text-xl font-black tracking-tighter">
            <span className="bg-gradient-to-br from-orange-400 to-amber-400 bg-clip-text text-transparent">sior</span>
            <span className="text-white">link</span>
          </span>
        </Link>
        <div className="relative mt-auto max-w-md">
          <p className="text-sm font-medium uppercase tracking-[.18em] text-[var(--wire)]">
            Link intelligence
          </p>
          <h1 className="mt-5 text-5xl font-semibold tracking-[-.06em] text-[var(--text)]">
            Make every share count.
          </h1>
          <p className="mt-5 text-lg leading-8 text-[var(--text-muted)]">
            A focused workspace for the links at the heart of your work.
          </p>
        </div>
        <p className="relative mt-8 text-sm text-[var(--text-muted)]">
          © 2026 SiorLink
        </p>
      </section>
      <section className="relative flex items-center justify-center">
        <form onSubmit={handleLogin} className="w-full max-w-[420px]">
          <Link
            href="/"
            className="mb-12 flex items-center gap-2.5 text-xl font-semibold tracking-[-.05em] text-[var(--text)] lg:hidden"
          >
            <Image src="/logo.png" alt="SiorLink" width={32} height={32} className="h-8 w-8 rounded-lg object-cover shadow-lg shadow-orange-500/25" />
            <span className="text-xl font-black tracking-tighter">
              <span className="bg-gradient-to-br from-orange-400 to-amber-400 bg-clip-text text-transparent">sior</span>
              <span className="text-white">link</span>
            </span>
          </Link>
          <div className="mb-8">
            <p className="text-sm font-medium text-[var(--wire)]">
              WELCOME BACK
            </p>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-.055em] text-[var(--text)]">
              Sign in to SiorLink
            </h2>
            <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">
              Enter your details to continue to your workspace.
            </p>
          </div>
          <div className="space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[var(--text-muted-strong)]">
                Email address
              </span>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                  size={18}
                />
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@company.com"
                  className="field w-full rounded-xl py-3.5 pl-11 pr-4"
                />
              </div>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[var(--text-muted-strong)]">
                Password
              </span>
              <div className="relative">
                <LockKeyhole
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                  size={18}
                />
                <input
                  type={visible ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                  className="field w-full rounded-xl py-3.5 pl-11 pr-12"
                />
                <button
                  type="button"
                  aria-label={visible ? "Hide password" : "Show password"}
                  onClick={() => setVisible(!visible)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-[var(--text-muted)] hover:text-[var(--text)]"
                >
                  {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[var(--wire)] py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-md)] transition hover:-translate-y-px hover:bg-[var(--wire-strong)] disabled:opacity-60"
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </div>
          <p className="mt-7 text-center text-sm text-[var(--text-muted)]">
            New to SiorLink?{" "}
            <Link
              href="/register"
              className="font-semibold text-[var(--wire)] hover:text-[var(--wire-strong)]"
            >
              Create an account
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}

