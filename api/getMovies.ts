import type { TMDBResponse } from "@/types";
const BASE_URL = "https://api.themoviedb.org/3";
import { cacheLife } from "next/cache";
export async function getMovies() {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch(`${BASE_URL}/movie/popular?language=en-US&page=1`, {
      headers: {
        accept: "application/json",
        authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
      },
    });
    const data: TMDBResponse = await res.json();
    return data.results.slice(0, 5);
  } catch (error) {
    console.error(error);
  }
}
