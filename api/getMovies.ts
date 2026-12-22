import type { TMDBResponse } from "@/types";
const BASE_URL = "https://api.themoviedb.org/3";
import { cacheLife } from "next/cache";
import type { TMDBMovieImagesResponse } from "@/types";
export async function getMovies({ size }: { size: number }) {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch(`${BASE_URL}/trending/movie/day?language=en-US`, {
      headers: {
        accept: "application/json",
        authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
      },
    });
    const data: TMDBResponse = await res.json();
    return data.results.slice(0, size);
  } catch (error) {
    console.error(error);
  }
}

export async function getMovieLogoUrl(
  movieId: number,
  bearerToken: string,
  size: "w300" | "w500" | "original" = "w500",
): Promise<string | null> {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${movieId}/images?include_image_language=en,null`,
    {
      headers: {
        Authorization: `Bearer ${bearerToken}`,
        accept: "application/json",
      },
      next: { revalidate: 86400 },
    },
  );

  if (!res.ok) return null;

  const data: TMDBMovieImagesResponse = await res.json();
  const preferredLogo =
    data.logos.find((logo) => logo.iso_639_1 === "en") ?? data.logos[0];

  return preferredLogo
    ? `https://image.tmdb.org/t/p/${size}${preferredLogo.file_path}`
    : null;
}
