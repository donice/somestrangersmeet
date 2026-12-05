const IG_HANDLE = "somestrangersmeet";
const IG_URL = `https://www.instagram.com/${IG_HANDLE}/`;

function InstagramIcon() {
  return (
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

export function SiteFooter() {
  return (
    <footer className="border-t border-pink-900/40 bg-pink-200 text-pink-950">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:py-10">
        <p className="font-space-mono text-xs uppercase tracking-widest text-pink-800">
          somestrangersmeet
        </p>
        <a
          href={IG_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full border-2 border-pink-700/50 bg-pink-600 px-5 py-2.5 text-sm font-semibold text-pink-50 transition-colors hover:bg-pink-700"
        >
          <InstagramIcon />@{IG_HANDLE}
        </a>
      </div>
    </footer>
  );
}
