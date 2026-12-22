"use client";

import type { Movie } from "@/types";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const TMDB_POSTER_BASE = "https://image.tmdb.org/t/p/w500";

function buildPosterUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${TMDB_POSTER_BASE}${normalized}`;
}

export default function MovieSlider({ movies }: { movies: Movie[] }) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const el = sliderRef.current;
    if (!el) return;
    const scrollAmount = el.clientWidth * 0.8;
    el.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="group/slider relative">
      {/* Left Arrow (desktop hover) */}
      <button
        type="button"
        onClick={() => scroll("left")}
        aria-label="Scroll left"
        className="absolute top-[42%] left-2 z-20 hidden -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/70 p-2.5 text-white opacity-0 backdrop-blur-md transition-all duration-200 hover:scale-110 hover:bg-black/90 group-hover/slider:opacity-100 md:flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Scrollable Track */}
      <div
        ref={sliderRef}
        className="-mx-4 flex gap-3.5 overflow-x-auto px-4 pb-3 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:px-8 md:mx-0 md:gap-5 md:px-0"
      >
        {movies.map((movie, idx) => {
          const posterUrl = buildPosterUrl(
            movie.poster_path || movie.backdrop_path,
          );
          const year = movie.release_date?.slice(0, 4);

          return (
            <Link
              key={movie.id}
              href={`/watch/${movie.id}`}
              className="group flex w-36 shrink-0 snap-start flex-col gap-2 focus:outline-none sm:w-44 md:w-48 lg:w-52"
            >
              <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl bg-neutral-900 ring-1 ring-white/10 transition-all duration-300 group-hover:scale-[1.03] group-hover:ring-white/30 group-focus-visible:ring-2 group-focus-visible:ring-white">
                {posterUrl ? (
                  <Image
                    src={posterUrl}
                    alt={movie.title}
                    fill
                    priority={idx < 3}
                    sizes="(max-width: 640px) 144px, (max-width: 768px) 176px, 208px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center p-4 text-center text-xs text-white/40">
                    No poster
                  </div>
                )}

                <div className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 text-xs font-semibold text-white backdrop-blur-md">
                  <Star className="h-3 w-3 fill-white text-white" />
                  <span>{(movie.vote_average ?? 0).toFixed(1)}</span>
                </div>
              </div>

              <div className="px-0.5">
                <h3 className="line-clamp-1 text-sm font-semibold text-white/95 transition-colors group-hover:text-white">
                  {movie.title}
                </h3>
                {year && <p className="text-xs text-white/50">{year}</p>}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Right Arrow (desktop hover) */}
      <button
        type="button"
        onClick={() => scroll("right")}
        aria-label="Scroll right"
        className="absolute top-[42%] right-2 z-20 hidden -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/70 p-2.5 text-white opacity-0 backdrop-blur-md transition-all duration-200 hover:scale-110 hover:bg-black/90 group-hover/slider:opacity-100 md:flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}