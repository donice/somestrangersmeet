import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.svg";
import { navLinks } from "./site-nav";

const IG_HANDLE = "somestrangersmeet";
const IG_URL = `https://www.instagram.com/${IG_HANDLE}/`;

function InstagramIcon() {
  return (
    // biome-ignore lint/a11y/noSvgWithoutTitle: decorative — the link text labels it
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

async function getCachedYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCachedYear();
  return (
    <footer className="border-t border-zinc-800 bg-black text-zinc-300">
      <div className="mx-auto w-full max-w-5xl px-4 py-12">
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src={logo}
                alt="somestrangersmeet logo"
                width={40}
                height={40}
                unoptimized
                className="h-10 w-10"
              />
              <span className="font-sarina text-3xl leading-none text-white">
                somestrangersmeet
              </span>
            </Link>
            <p className="mt-3 text-sm text-zinc-400">
              Come as strangers, leave as friends.
            </p>
            <p className="mt-4 font-space-mono text-xs uppercase tracking-widest text-zinc-500">
              Lagos, NG
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="font-space-mono text-xs uppercase tracking-widest text-zinc-500">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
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

          <div>
            <p className="font-space-mono text-xs uppercase tracking-widest text-zinc-500">
              Follow
            </p>
            <a
              href={IG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-pink-700/50 bg-pink-600 px-5 py-2.5 text-sm font-semibold text-pink-50 transition-colors hover:bg-pink-700"
            >
              <InstagramIcon />@{IG_HANDLE}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-zinc-800 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} somestrangersmeet</p>
          <p className="font-space-mono uppercase tracking-widest">
            Strangers welcome.
          </p>
        </div>
      </div>
    </footer>
  );
}
