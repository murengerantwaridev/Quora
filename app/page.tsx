import { getMovieLogoUrl, getMovies } from "@/api/getMovies";
import MovieCoursel from "@/components/MovieCoursel";
import { JSX } from "react/jsx-runtime";
export default async function Rootpage(): JSX.Element {
  const Image = [];
  const getMoviesView = await getMovies();
  if (!getMoviesView) {
    return <p>Opps!</p>;
  }
  getMoviesView.map(async (movie, index) => {
    const movieLogoUrl = await getMovieLogoUrl(
      movie.id,
      `${process.env.TMDB_ACCESS_TOKEN}`,
    );
    Image.push({
      id: movie.id,
      url: movieLogoUrl,
    });
  });
  console.log(getMoviesView);
  return (
    <main>
      <MovieCoursel movies={getMoviesView} />
      <div className="h-screen bg-black"></div>
    </main>
  );
}
