"use client";

import type { MovieCarouselProps } from "@/types";
import { Info, Play, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState, type JSX } from "react";

const TMDB_BACKDROP_BASE = "https://image.tmdb.org/t/p/original";

const TMDB_GENRES: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};

export default function MovieCarousel({
  movies,
}: MovieCarouselProps): JSX.Element | null {
  const movieKey = useMemo(
    () => (movies ? movies.map((m) => m.id).join(",") : ""),
    [movies],
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [prevMovieKey, setPrevMovieKey] = useState(movieKey);
  const [isPaused, setIsPaused] = useState(false);

  if (movieKey !== prevMovieKey) {
    setPrevMovieKey(movieKey);
    setActiveIndex(0);
  }

  useEffect(() => {
    if (!movies || movies.length <= 1 || isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev === movies.length - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [movieKey, movies, isPaused]);

  if (!movies || movies.length === 0) return null;

  const safeIndex = activeIndex < movies.length ? activeIndex : 0;
  const activeMovie = movies[safeIndex] ?? movies[0];

  const genreNames = (activeMovie.genre_ids ?? [])
    .map((id) => TMDB_GENRES[id])
    .filter(Boolean)
    .slice(0, 2);

  const metadataItems = [
    activeMovie.release_date?.slice(0, 4),
    "Movie",
    ...genreNames,
  ].filter((item): item is string => Boolean(item));

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured movies"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative h-[85vh] min-h-135 w-full overflow-hidden bg-black text-white md:h-[90vh]"
    >
      {/* Slides Track */}
      <div
        className="flex h-full w-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${safeIndex * 100}%)` }}
      >
        {movies.map((movie, idx): JSX.Element => {
          const rawPath = movie.backdrop_path || movie.poster_path;
          const normalizedPath = rawPath
            ? rawPath.startsWith("/")
              ? rawPath
              : `/${rawPath}`
            : null;
          const imageUrl = normalizedPath
            ? `${TMDB_BACKDROP_BASE}${normalizedPath}`
            : null;

          return (
            <div
              key={movie.id}
              className="relative h-full w-full shrink-0 bg-neutral-950"
            >
              {imageUrl && (
                <Image
                  src={imageUrl}
                  alt={movie.title}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  className="object-cover object-top"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Gradient & Content Overlay */}
      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-end gap-6 bg-linear-to-t from-black via-black/40 to-transparent p-6 sm:p-10 md:flex-row md:items-end md:justify-between md:p-14 lg:p-20">
        {/* Movie Info & Actions */}
        <div className="flex max-w-2xl flex-col gap-3 md:my-auto md:gap-4">
          <h1 className="text-3xl font-extrabold tracking-tight text-white drop-shadow-md sm:text-5xl lg:text-6xl">
            {activeMovie.title}
          </h1>

          {/* Rating & Metadata */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-semibold text-white/90 sm:text-base">
            <div className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-white text-white lg:h-4.5 lg:w-4.5" />
              <span>{(activeMovie.vote_average ?? 0).toFixed(1)}</span>
            </div>
            {metadataItems.map((item, i): JSX.Element => (
              <div key={`${item}-${i}`} className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <p className="line-clamp-3 max-w-xl text-sm font-medium text-white/85 sm:text-base md:line-clamp-4 lg:text-lg">
            {activeMovie.overview}
          </p>

          {/* Action Buttons */}
          <div className="pointer-events-auto mt-2 flex flex-wrap items-center gap-3 sm:mt-4">
            <Link
              href={`/watch/${activeMovie.id}`}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white px-5 py-2.5 text-base font-semibold text-black shadow-sm transition-all duration-200 hover:scale-105 hover:bg-white/90 sm:px-6 sm:py-3 sm:text-lg lg:text-xl"
            >
              <Play className="h-5 w-5 fill-current" />
              <span>Play</span>
            </Link>

            <Link
              href={`/movie/${activeMovie.id}`}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-base font-semibold text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-white/30 hover:bg-white/20 sm:px-6 sm:py-3 sm:text-lg lg:text-xl"
            >
              <Info className="h-5 w-5" />
              <span>Details</span>
            </Link>
          </div>
        </div>

        {/* Slide Progress Indicators */}
        <div className="pointer-events-auto flex items-center justify-center gap-2 pb-1 md:justify-end">
          {movies.map((movie, i): JSX.Element => (
            <button
              key={movie.id}
              type="button"
              aria-label={`Go to slide ${i + 1}: ${movie.title}`}
              aria-current={i === safeIndex ? "true" : undefined}
              onClick={() => setActiveIndex(i)}
              className={`h-1.5 cursor-pointer overflow-hidden rounded-full bg-white/40 transition-all duration-300 ${
                i === safeIndex ? "activeSlide w-10" : "w-3 hover:bg-white/70"
              }`}
            >
              {i === safeIndex && <div className="sliding h-full bg-white" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
