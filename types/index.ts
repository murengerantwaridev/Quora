import type { LucideIcon } from "lucide-react";

export type NavBarPath = {
  text: string;
  path: string;
  icon: LucideIcon;
};
export type Movie = {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string;
  softcore?: boolean;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
};

export type TMDBResponse = {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
};
export type MovieCarouselProps = {
  movies: Movie[];
};
export type TMDBImageAsset = {
  aspect_ratio: number;
  file_path: string;
  height: number;
  iso_639_1: string | null;
  width: number;
};
export type TMDBMovieImagesResponse = {
  id: number;
  backdrops: TMDBImageAsset[];
  logos: TMDBImageAsset[];
  posters: TMDBImageAsset[];
};
export type ImageType = {
  id: number;
  url: string | null;
};
