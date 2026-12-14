import { getMovies } from "@/api/getMovies";
import MovieCoursel from "@/components/MovieCoursel";
import { JSX } from "react/jsx-runtime";
export default async function Rootpage() {
  const getMoviesView = await getMovies();
  console.log(getMoviesView);
  return (
    <main>
      <MovieCoursel movies={getMoviesView} />
      <div className="h-screen bg-black"></div>
    </main>
  );
}
