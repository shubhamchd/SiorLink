import Image from "next/image";
import Link from "next/link";
import { Home, Link2, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[#07090f] px-4">
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/15 blur-[120px]" />
        <div className="absolute -left-40 top-1/3 h-[300px] w-[400px] rounded-full bg-amber-600/10 blur-[100px]" />
        <div className="absolute -right-32 bottom-1/4 h-[250px] w-[350px] rounded-full bg-blue-600/10 blur-[100px]" />
      </div>

      {/* Logo */}
      <Link href="/" className="mb-12 flex items-center gap-2.5 transition-opacity hover:opacity-80">
        <Image src="/logo.png" alt="SiorLink" width={36} height={36} className="h-9 w-9 rounded-xl object-cover shadow-lg shadow-orange-500/25" />
        <span className="text-2xl font-black tracking-tighter">
          <span className="bg-gradient-to-br from-orange-400 to-amber-400 bg-clip-text text-transparent">sior</span>
          <span className="text-white">link</span>
        </span>
      </Link>

      {/* 404 Display */}
      <div className="relative text-center">
        <p className="bg-gradient-to-br from-orange-500/30 to-amber-500/20 bg-clip-text text-[10rem] font-black leading-none tracking-[-0.05em] text-transparent sm:text-[14rem]">
          404
        </p>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl sm:h-20 sm:w-20">
            <Search size={28} className="text-orange-400" />
          </div>
        </div>
      </div>

      <h1 className="mt-8 text-2xl font-bold tracking-tight text-white sm:text-3xl">Page not found</h1>
      <p className="mt-3 max-w-sm text-center text-base leading-relaxed text-zinc-400">
        Looks like this link went somewhere that does not exist. It may have been moved, deleted, or never created.
      </p>

      <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
        <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-600/25 transition-all hover:-translate-y-0.5 hover:bg-orange-500">
          <Home size={15} />
          Back to Home
        </Link>
        <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10">
          <Link2 size={15} />
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}

