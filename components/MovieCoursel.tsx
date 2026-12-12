"use client";

import { JSX } from "react/jsx-runtime";
import Image from "next/image";
import { useEffect, useState } from "react";
export default function MovieCoursel(): JSX.Element {
  const [activeIndex, setActiveIndex] = useState(4);
  const json = [
    {
      albumId: 1,
      id: 37,
      title: "totam voluptas iusto deserunt dolores",
      url: "https://image.tmdb.org/t/p/original/vEfc6KRianTgAw66NXxNtHX0zap.jpg",
      thumbnailUrl: "https://picsum.photos/seed/37/150",
    },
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

  // useEffect(() => {
  setInterval(() => {
    setActiveIndex((prev) => (prev === json.length - 1 ? 0 : prev + 1));
  }, 3000);

  // return () => clearInterval(interval);
  // }, [json.length]);

  return (
    <main className="w-full h-screen bg-black overflow-hidden relative">
      <div
        className=" h-screen w-full flex transition-all duration-500"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {json.map((img, i): JSX.Element => {
          return (
            <div key={i} className="h-screen w-screen relative shrink-0">
              {/*<Image src={img.url} fill alt={img.url} />*/}
            </div>
          );
        })}
        <section className="absolute w-full bg-white h-screen  z-90">
          kas;fjdsfj
        </section>
      </div>
    </main>
  );
}
