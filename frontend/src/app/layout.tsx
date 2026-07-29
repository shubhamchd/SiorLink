import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "SiorLink — Smart URL Shortener & Analytics",
  description:
    "Create branded short links, track real-time analytics, and generate QR codes instantly. The modern URL management platform for developers and teams.",
  keywords: ["url shortener", "link analytics", "qr code generator", "branded links", "siorlink"],
  authors: [{ name: "SiorLink" }],
  metadataBase: new URL("https://siorlink.com"),
  openGraph: {
    title: "SiorLink — Smart URL Shortener & Analytics",
    description:
      "Create branded short links, track real-time analytics, and generate QR codes instantly.",
    type: "website",
    locale: "en_US",
    siteName: "SiorLink",
  },
  twitter: {
    card: "summary_large_image",
    title: "SiorLink — Smart URL Shortener & Analytics",
    description: "Create branded short links, track real-time analytics, and generate QR codes.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="antialiased">
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              borderRadius: "12px",
              background: "rgba(18, 23, 34, 0.92)",
              backdropFilter: "blur(16px)",
              color: "#f1f5f9",
              border: "1px solid rgba(99, 102, 241, 0.25)",
              boxShadow:
                "0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.05)",
              fontSize: "14px",
              fontWeight: "500",
              padding: "12px 16px",
            },
            success: {
              iconTheme: { primary: "#34d399", secondary: "#07090f" },
            },
            error: {
              iconTheme: { primary: "#f87171", secondary: "#07090f" },
            },
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var savedTheme = localStorage.getItem('theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var theme = savedTheme ? savedTheme : (prefersDark ? 'dark' : 'light');
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {}
              })();
            `,
          }}
        />
        {children}
      </body>
    </html>
  );
}

