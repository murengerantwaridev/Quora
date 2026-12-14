"use client";

import { NavBarPaths } from "@/constants/navbarconst";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function LeftNavbar() {
  const pathname = usePathname();

  return (
    <aside className="group fixed top-0 left-0 z-50 flex h-screen w-16 items-center justify-start">
      <nav className="pointer-events-auto flex -translate-x-20 flex-col items-center gap-2 rounded-full border border-white/15 bg-neutral-950/55 p-2 opacity-0 shadow-[0_8px_12px_rgba(0,0,0,0.65)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 ease-out group-hover:translate-x-4 group-hover:opacity-100">
        {NavBarPaths.map((navPath) => {
          const isActive =
            navPath.path === "/"
              ? pathname === "/"
              : pathname.startsWith(navPath.path);

          return (
            <Link
              key={navPath.path}
              href={navPath.path}
              aria-label={navPath.text}
              className={`group/item relative flex cursor-pointer items-center justify-center rounded-full p-2.5 transition-all duration-200 hover:scale-105 ${
                isActive
                  ? "border border-white/15 bg-white text-black shadow-sm"
                  : "border border-transparent text-white/75 hover:bg-white/15 hover:text-white"
              }`}
            >
              <navPath.icon size={20} strokeWidth={1.75} />

              {navPath.text && (
                <span className="pointer-events-none absolute left-14 -translate-x-1 whitespace-nowrap rounded-full border border-white/15 bg-neutral-950/80 px-3 py-1 text-xs font-medium text-white/90 opacity-0 shadow-[0_4px_10px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100">
                  {navPath.text}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
