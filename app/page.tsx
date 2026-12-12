import MovieCoursel from "@/components/MovieCoursel";
import React from "react";
export default function Rootpage(): React.ReactNode {
  return (
    <main>
      <MovieCoursel />
      <div className="h-screen bg-black"></div>
    </main>
  );
}
