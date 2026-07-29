"use client";
import Image from "next/image";

import { useState } from "react";
import Link from "next/link";
import { Mail,  ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import toast from "react-hot-toast";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "Sign in", href: "/login" },
    { label: "Register", href: "/register" },
  ],
  Resources: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/shubhamchd",
    Icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shubham-shubham-47746a299/",
    Icon: FaLinkedin,
  },
  {
    label: "X (Twitter)",
    href: "https://x.com",
    Icon: FaXTwitter,
  },
  {
    label: "Email",
    href: "mailto:shubhamkumarchd2020@gmail.com",
    Icon: Mail,
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email address.");
      return;
    }

    setSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitting(false);
    setEmail("");
    toast.success("Thanks for subscribing to our updates!");
  };

  return (
    <footer id="contact" className="relative border-t border-[var(--border)] bg-[var(--bg)] pt-16">

      {/* Top glow line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/25 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">

        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr]">

          {/* Brand column */}
          <div>
            <Link href="/" className="group inline-flex items-center gap-2.5 transition-opacity hover:opacity-80">
              <Image src="/logo.png" alt="SiorLink Logo" width={32} height={32} className="h-8 w-8 rounded-lg object-cover shadow-lg shadow-orange-500/25" />
              <span className="text-xl font-black tracking-tighter">
                <span className="bg-gradient-to-br from-orange-400 to-amber-400 bg-clip-text text-transparent">sior</span>
                <span className="text-[var(--text)]">link</span>
              </span>
            </Link>

            <p className="mt-5 max-w-[260px] text-sm leading-6 text-[var(--text-muted)]">
              The fast, privacy-first URL shortening platform designed for modern creators and growing teams.
            </p>

            {/* Social links */}
            <div className="mt-7 flex gap-2.5">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text-muted)] transition hover:border-[var(--wire-strong)] hover:bg-[var(--surface-2)] hover:text-[var(--wire)]"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">{title}</h3>
              <ul className="mt-5 space-y-3">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    {href.startsWith("#") || href.startsWith("/") ? (
                      <Link
                        href={href}
                        className="text-sm text-[var(--text-muted)] transition hover:text-[var(--text)]"
                      >
                        {label}
                      </Link>
                    ) : (
                      <span className="text-sm text-[var(--text-muted)]">{label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter / CTA column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">Stay Updated</h3>
            <p className="mt-5 text-sm leading-6 text-[var(--text-muted)]">
              Get notified when new features ship and the platform evolves.
            </p>

            {/* Email input (functional) */}
            <form onSubmit={handleSubscribe} className="mt-5 flex overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]/30 focus-within:border-[var(--wire-strong)]">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-transparent px-4 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none disabled:opacity-50"
                aria-label="Email for newsletter"
                disabled={submitting}
              />
              <button
                type="submit"
                disabled={submitting}
                className="flex items-center justify-center px-3 text-[var(--text-muted)] transition hover:text-[var(--wire)] disabled:opacity-50"
                aria-label="Subscribe"
              >
                <ArrowRight size={16} />
              </button>
            </form>

            <Link
              href="/register"
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-[var(--wire)]/15 px-4 py-2.5 text-sm font-medium text-[var(--wire)] transition hover:bg-[var(--wire)]/25 hover:text-[var(--wire-strong)]"
            >
              Start for free
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-8 text-xs text-[var(--text-muted)] sm:flex-row">
          <p>© 2026 SiorLink. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="transition hover:text-[var(--text)]">Privacy Policy</Link>
            <Link href="/terms" className="transition hover:text-[var(--text)]">Terms of Service</Link>
          </div>
          <p>Proudly built for link intelligence.</p>
        </div>
      </div>
    </footer>
  );
}

