import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.svg";
import { Marquee } from "./marquee";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/contacts", label: "Contacts" },
] as const;

export function SiteNav() {
  return (
    <div className="sticky top-0 z-50">
      <Marquee />
      <header className="border-b border-zinc-800 bg-black">
        <nav className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold tracking-tight text-white"
          >
            <Image
              src={logo}
              alt="somestrangersmeet logo"
              width={32}
              height={32}
              priority
              unoptimized
              className="h-12 w-12"
            />
          </Link>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-zinc-300 transition-colors hover:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </div>
  );
}
