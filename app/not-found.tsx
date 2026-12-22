import Link from "next/link";
import { Film, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black px-6 text-center text-white">
      {/* Subtle radial glow matching the dark cinema theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08)_0%,transparent_95%)]"
      />

      <div className="relative z-10 flex max-w-md flex-col items-center gap-4">
        <p className="text-sm font-semibold tracking-widest text-white/50 uppercase">
          Error 404
        </p>

        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Scene not found
        </h1>

        <p className="text-sm text-white/75 sm:text-base">
          The page or title you were looking for doesn&apos;t exist or may have
          been moved.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-transform duration-200 hover:scale-105 hover:bg-white/90"
          >
            <Home className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/movies"
            className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-200 hover:border-white/30 hover:bg-white/20"
          >
            <Film className="h-4 w-4" />
            <span>View your list</span>
          </Link>
        </div>
      </div>
    </main>
  );
}