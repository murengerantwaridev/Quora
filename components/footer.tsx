import { Film } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black px-3  py-10 text-white/70 sm:px-10 md:px-14 lg:px-20 ">
      <div className="mx-auto flex  flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className=" space-y-2 max-w-md">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-lg font-extrabold tracking-tight text-white "
          >
            <Film className="h-5 w-5" />
            <span>Quora Cinema</span>
          </Link>
          <p className="text-sm text-white/55">
            Browse trending titles, explore cast and release details, and jump
            straight into playback.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium"
        >
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <Link href="/movies" className="transition-colors hover:text-white">
            Popular Movies
          </Link>
        </nav>
      </div>

      <div className="mx-auto mt-8 flex  flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {year} All rights reserved.</p>
        <p>Movie metadata provided by TMDB.</p>
      </div>
    </footer>
  );
}
