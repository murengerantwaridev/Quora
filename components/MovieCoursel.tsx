"use client";

import Image from "next/image";

import { useEffect, useState, type JSX } from "react";

const SLIDES = [
  {
    albumId: 1,
    id: 38,
    title: "natus magnam iure rerum pariatur molestias dolore nisi",
    url: "https://picsum.photos/seed/38/600",
    thumbnailUrl: "https://picsum.photos/seed/38/150",
  },
  {
    albumId: 1,
    id: 39,
    title: "molestiae nam ullam et rerum doloribus",
    url: "https://picsum.photos/seed/39/600",
    thumbnailUrl: "https://picsum.photos/seed/39/150",
  },
  {
    albumId: 1,
    id: 40,
    title: "est quas voluptates dignissimos sint praesentium nisi recusandae",
    url: "https://picsum.photos/seed/40/600",
    thumbnailUrl: "https://picsum.photos/seed/40/150",
  },
  {
    albumId: 1,
    id: 41,
    title: "in voluptatem doloremque cum atque architecto deleniti",
    url: "https://picsum.photos/seed/41/600",
    thumbnailUrl: "https://picsum.photos/seed/41/150",
  },
  {
    albumId: 1,
    id: 42,
    title: "voluptatibus a autem molestias voluptas architecto culpa",
    url: "https://picsum.photos/seed/42/600",
    thumbnailUrl: "https://picsum.photos/seed/42/150",
  },
  {
    albumId: 1,
    id: 43,
    title: "eius hic autem ad beatae voluptas",
    url: "https://picsum.photos/seed/43/600",
    thumbnailUrl: "https://picsum.photos/seed/43/150",
  },
  {
    albumId: 1,
    id: 44,
    title: "neque eum provident et inventore sed ipsam dignissimos quo",
    url: "https://picsum.photos/seed/44/600",
    thumbnailUrl: "https://picsum.photos/seed/44/150",
  },
  {
    albumId: 1,
    id: 45,
    title: "praesentium fugit quis aut voluptatum commodi dolore corrupti",
    url: "https://picsum.photos/seed/45/600",
    thumbnailUrl: "https://picsum.photos/seed/45/150",
  },
  {
    albumId: 1,
    id: 46,
    title: "quidem maiores in quia fugit dolore explicabo occaecati",
    url: "https://picsum.photos/seed/46/600",
    thumbnailUrl: "https://picsum.photos/seed/46/150",
  },
];

export default function MovieCoursel(): JSX.Element {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[90vh] w-full overflow-hidden bg-black text-white">
      <div
        className="flex h-full w-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {SLIDES.map((img): JSX.Element => (
          <div key={img.id} className="relative h-full w-full shrink-0">
            <Image
              src={img.url}
              alt={img.title}
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 z-20 flex   bg-linear-to-t from-black via-black/25 to-transparent p-8 md:p-14 gap-2">
        <div className="flex flex-col gap-2 justify-center ">
          <div className="">
            <Image
              src={
                "https://image.tmdb.org/t/p/w500/ggTGX5lMwzoSbm2WmlAFBK0EQdO.png"
              }
              width={500}
              height={500}
              alt="this is it"
            />
          </div>
          <div className="inline-flex gap-2 items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide-icon lucide lucide-star w-4 h-4 lg:w-4.5 lg:h-4.5 text-white fill-white"
            >
              <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
            </svg>
            <p className="text-md font-semibold">6.6</p>
            {["2026", "Movie", "Scientific Fiction", "Action"].map(
              (item): JSX.Element => {
                return (
                  <div key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-white/50 rounded-full"></span>
                    <p className="text-md font-semibold">{item}</p>
                  </div>
                );
              },
            )}
          </div>
          <div className="max-w-xl font-semibold ">
            Beloved heroes from three distinct universes are set on a deadly
            collision course and face an existential threat unlike anything
            they ve ever encountered
          </div>
          <div className=" mt-6">
            <button className="px-4 py-2 bg-white text-black text-xl rounded-full font-semibold">Play</button>
          </div>
        </div>
        <div className=" flex-1 text-black flex items-end justify-end p-4 gap-2">
          {SLIDES.map((movie, i): JSX.Element => {
            return (
              <div
                key={i}
                className={`h-1 w-4 bg-white/50 rounded-full overflow-hidden ${i == activeIndex ? "activeSlide" : ""}`}
              >
                {i == activeIndex ? (
                  <div className="bg-white  h-full sliding"></div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
