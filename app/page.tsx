import { getMovieLogoUrl, getMovies } from "@/api/getMovies";
import MovieCoursel from "@/components/MovieCoursel";
import PopularMovies from "@/components/popularmovie";
import type { ImageType } from "@/types";
import type { JSX } from "react";

export default async function Rootpage(): Promise<JSX.Element> {
  const movies = await getMovies({ size: 5 });

  if (!movies || movies.length === 0) {
    return (
      <main className="flex h-screen items-center justify-center bg-black text-white">
        <p>Oops! No movies found.</p>
      </main>
    );
  }

  const token = process.env.TMDB_ACCESS_TOKEN;

  const Images: ImageType[] = await Promise.all(
    movies.map(async (movie) => {
      try {
        const logoUrl = token
          ? await getMovieLogoUrl(movie.id, token, "original")
          : null;
        return { id: movie.id, url: logoUrl };
      } catch (err) {
        console.error(`Failed to fetch logo for movie ${movie.id}:`, err);
        return { id: movie.id, url: null };
      }
    }),
  );

  return (
    <main>
      <MovieCoursel movies={movies} Images={Images} />
      <div className="px-2 bg-black">
        <PopularMovies />
        <PopularMovies />
        <PopularMovies />
        <PopularMovies />
        <PopularMovies />
        <PopularMovies />
      </div>
    </main>
  );
}
