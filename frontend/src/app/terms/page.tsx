import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — SiorLink",
  description: "Read the Terms of Service for using the SiorLink URL shortening platform.",
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: `By creating an account or using SiorLink in any way, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the platform. We may update these terms from time to time and will notify users of significant changes.`,
  },
  {
    title: "2. Your Account",
    content: `You are responsible for maintaining the confidentiality of your account credentials. You are responsible for all activities that occur under your account. You must provide accurate information when registering and keep it up to date. You must be at least 13 years old to use SiorLink.`,
  },
  {
    title: "3. Acceptable Use",
    content: `You agree NOT to use SiorLink to shorten links to: illegal content, malware or phishing pages, spam, content that violates third-party intellectual property rights, or any content that is hateful, violent, or sexually exploitative. We reserve the right to remove any links that violate these terms without notice.`,
  },
  {
    title: "4. Link Management",
    content: `You retain ownership of the URLs you shorten using SiorLink. You may delete your links at any time. We do not guarantee permanent availability of short links and reserve the right to remove links that violate our acceptable use policy. We may impose limits on the number of links per account.`,
  },
  {
    title: "5. Service Availability",
    content: `We strive for high availability but do not guarantee 100% uptime. SiorLink is provided "as is" and we may modify, suspend, or discontinue the service at any time. We will make reasonable efforts to provide advance notice of significant changes or shutdowns.`,
  },
  {
    title: "6. Limitation of Liability",
    content: `SiorLink is not liable for any indirect, incidental, or consequential damages arising from your use of the platform. Our total liability to you for any claims arising from these terms shall not exceed the amount you paid to us in the past 12 months (which may be zero for free tier users).`,
  },
  {
    title: "7. Termination",
    content: `We reserve the right to suspend or terminate your account at any time if you violate these Terms of Service. You may also delete your account at any time by contacting us. Upon termination, your links and data will be removed in accordance with our Privacy Policy.`,
  },
  {
    title: "8. Contact",
    content: `For questions about these Terms of Service, please contact us at legal@siorlink.com. We will respond within 48 hours.`,
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-dvh bg-[#07090f]">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Link href="/" className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition-colors hover:text-white">
          <ArrowLeft size={15} /> Back to home
        </Link>

        <div className="mb-10 flex items-center gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-600/15 text-amber-400">
            <FileText size={22} />
          </span>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">Terms of Service</h1>
            <p className="mt-1 text-sm text-zinc-500">Last updated: July 2026</p>
          </div>
        </div>

        <p className="mb-10 text-base leading-7 text-zinc-400">
          These Terms of Service govern your use of SiorLink. By using the platform, you agree to follow these terms. We have written them to be clear and fair — please read them fully.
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
          <Link href="/privacy" className="text-orange-400 hover:underline">Privacy Policy</Link>
          {" · "}
          <Link href="/" className="text-orange-400 hover:underline">Return to SiorLink</Link>
        </div>
      </div>
    </div>
  );
}
