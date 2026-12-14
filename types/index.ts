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
