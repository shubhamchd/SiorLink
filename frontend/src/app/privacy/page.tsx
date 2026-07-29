import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — SiorLink",
  description: "Learn how SiorLink collects, uses, and protects your personal data.",
};

const sections = [
  {
    title: "1. Information We Collect",
    content: `When you create an account, we collect your name and email address. When you create a shortened URL, we store the original URL, the generated short code, and an optional custom alias you provide. We track a simple aggregate click count per link (just a number — no personal data about who clicked it).`,
  },
  {
    title: "2. Information We Do NOT Collect",
    content: `We do not collect, log, or store the IP addresses of users who click your short links. We do not use tracking cookies on link redirects. We do not fingerprint devices. We do not sell, share, or rent your personal information to any third parties. Your data stays yours.`,
  },
  {
    title: "3. How We Use Your Data",
    content: `Your email is used solely for account authentication and, if you opt in, product updates. Your shortened URLs are stored so you can manage them in your dashboard and view aggregate analytics (total clicks). We do not use your data for advertising purposes.`,
  },
  {
    title: "4. Data Storage & Security",
    content: `Your password is stored as a secure bcrypt hash — we never store plain-text passwords. Your data is stored in a PostgreSQL database with access controls. We use HTTPS for all data in transit. We regularly review our security practices.`,
  },
  {
    title: "5. Data Retention",
    content: `Your account data and links are retained as long as your account is active. You may delete individual links from your dashboard at any time. To request full account deletion, please contact us and we will remove all your data within 7 business days.`,
  },
  {
    title: "6. Third-Party Services",
    content: `SiorLink is built on Next.js and NestJS. We do not embed any third-party advertising scripts or analytics trackers on the platform. Our infrastructure may use third-party cloud hosting providers, which have their own privacy policies.`,
  },
  {
    title: "7. Contact",
    content: `If you have any questions about this Privacy Policy, please contact us at privacy@siorlink.com. We are committed to responding within 48 hours.`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-dvh bg-[#07090f]">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Link href="/" className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition-colors hover:text-white">
          <ArrowLeft size={15} /> Back to home
        </Link>

        <div className="mb-10 flex items-center gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-600/15 text-orange-400">
            <Shield size={22} />
          </span>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">Privacy Policy</h1>
            <p className="mt-1 text-sm text-zinc-500">Last updated: July 2026</p>
          </div>
        </div>

        <p className="mb-10 text-base leading-7 text-zinc-400">
          At SiorLink, your privacy is not an afterthought — it is a core design principle. We built this platform with a minimal-data philosophy from day one. This document explains exactly what we collect and why.
        </p>

        <div className="space-y-6">
          {sections.map((section) => (
            <section key={section.title} className="rounded-2xl border border-white/6 bg-white/[0.025] p-6">
              <h2 className="mb-3 text-base font-semibold text-white">{section.title}</h2>
              <p className="text-sm leading-7 text-zinc-400">{section.content}</p>
            </section>
          ))}
        </div>

        <div className="mt-12 text-center text-sm text-zinc-600">
          <Link href="/terms" className="text-orange-400 hover:underline">Terms of Service</Link>
          {" · "}
          <Link href="/" className="text-orange-400 hover:underline">Return to SiorLink</Link>
        </div>
      </div>
    </div>
  );
}
