import { getMovies } from "@/api/getMovies";
import MovieSlider from "./MovieSlider";
import { notFound } from "next/navigation";

export default async function PopularMovies() {
  const popularMovies = await getMovies({ size: 10 });

  if (!popularMovies || popularMovies.length === 0) {
    notFound();
  }

  return (
    <section
      aria-label="Popular movies"
      className="bg-black px-4 py-8 text-white sm:px-8 md:px-14 md:py-12 lg:px-20"
    >
      <div className="mb-5 flex items-end justify-between gap-4 md:mb-6">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl">
            Popular Movies
          </h2>
          <p className="mt-1 text-xs text-white/60 sm:text-sm">
            Trending titles right now
          </p>
        </div>
        <span className="shrink-0 text-xs font-medium text-white/50 sm:text-sm">
          {popularMovies.length} titles
        </span>
      </div>

      <MovieSlider movies={popularMovies} />
    </section>
  );
}
