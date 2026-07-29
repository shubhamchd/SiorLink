"use client";
import Image from "next/image";

import Link from "next/link";
import { Eye, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { AxiosError } from "axios";
import { register } from "@/services/auth";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setLoading(true);
      await register(name, email, password);
      toast.success("Registration successful!");
      router.push("/login");
    } catch (err: unknown) {
      const message =
        err instanceof AxiosError &&
        typeof err.response?.data === "object" &&
        err.response.data &&
        "message" in err.response.data
          ? String(err.response.data.message)
          : "Registration failed";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }
  const fields = [
    {
      label: "Name",
      type: "text",
      value: name,
      set: setName,
      placeholder: "Your name",
      icon: UserRound,
      autoComplete: "name",
    },
    {
      label: "Email address",
      type: "email",
      value: email,
      set: setEmail,
      placeholder: "you@company.com",
      icon: Mail,
      autoComplete: "email",
    },
  ];
  return (
    <main className="relative grid min-h-dvh overflow-hidden bg-[var(--bg)] px-5 py-8 lg:grid-cols-2 lg:p-6">
      <div className="absolute left-0 top-1/4 h-[480px] w-[480px] rounded-full bg-[var(--wire)] opacity-10 blur-[150px]" />
      <section className="relative order-2 hidden overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-12 lg:order-1 lg:flex lg:flex-col">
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
        <div className="mt-auto">
          <p className="text-sm font-medium uppercase tracking-[.18em] text-[var(--wire)]">
            START SIMPLY
          </p>
          <h1 className="mt-5 max-w-md text-5xl font-semibold tracking-[-.06em] text-[var(--text)]">
            Your links deserve a better home.
          </h1>
          <p className="mt-5 max-w-md text-lg leading-8 text-[var(--text-muted)]">
            Create, share, and understand the links that matter—without the
            clutter.
          </p>
        </div>
      </section>
      <section className="relative order-1 flex items-center justify-center lg:order-2">
        <form onSubmit={submit} className="w-full max-w-[420px]">
          <Link
            href="/"
            className="mb-10 flex items-center gap-2.5 text-xl font-semibold tracking-[-.05em] text-[var(--text)] lg:hidden"
          >
            <Image src="/logo.png" alt="SiorLink" width={32} height={32} className="h-8 w-8 rounded-lg object-cover shadow-lg shadow-orange-500/25" />
            <span className="text-xl font-black tracking-tighter">
              <span className="bg-gradient-to-br from-orange-400 to-amber-400 bg-clip-text text-transparent">sior</span>
              <span className="text-white">link</span>
            </span>
          </Link>
          <div className="mb-7">
            <p className="text-sm font-medium text-[var(--wire)]">
              GET STARTED
            </p>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-.055em] text-[var(--text)]">
              Create your account
            </h2>
            <p className="mt-3 text-sm text-[var(--text-muted)]">
              Free to start. Ready when you are.
            </p>
          </div>
          <div className="space-y-4">
            {fields.map(
              ({
                label,
                type,
                value,
                set,
                placeholder,
                icon: Icon,
                autoComplete,
              }) => (
                <label key={label} className="block">
                  <span className="mb-2 block text-sm font-medium text-[var(--text-muted-strong)]">
                    {label}
                  </span>
                  <div className="relative">
                    <Icon
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                      size={18}
                    />
                    <input
                      type={type}
                      autoComplete={autoComplete}
                      value={value}
                      onChange={(e) => set(e.target.value)}
                      required
                      placeholder={placeholder}
                      className="field w-full rounded-xl py-3.5 pl-11 pr-4"
                    />
                  </div>
                </label>
              ),
            )}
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
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  placeholder="At least 6 characters"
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
              disabled={loading}
              className="mt-2 w-full rounded-xl bg-[var(--wire)] py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-md)] transition hover:-translate-y-px hover:bg-[var(--wire-strong)] disabled:opacity-60"
            >
              {loading ? "Creating account…" : "Create account"}
            </button>
          </div>
          <p className="mt-7 text-center text-sm text-[var(--text-muted)]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-[var(--wire)] hover:text-[var(--wire-strong)]"
            >
              Sign in
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}

