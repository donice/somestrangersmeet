import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { EventsPolaroid } from "./_components/events-polaroid";

export default function HomePage() {
  return (
    <>
      <div className="relative overflow-hidden bg-purple-500/40 pt-40 pb-48">
        <div
          aria-hidden
          className="animate-eclipse-drift pointer-events-none absolute -inset-[6%]"
          style={{
            backgroundImage: [
              "radial-gradient(ellipse 120px 70px at 10% 20%, rgb(236 72 153 / 0.2) 0, transparent 100%)",
              "radial-gradient(ellipse 90px 130px at 30% 75%, rgb(236 72 153 / 0.2) 0, transparent 100%)",
              "radial-gradient(ellipse 150px 60px at 55% 15%, rgb(236 72 153 / 0.2) 0, transparent 100%)",
              "radial-gradient(ellipse 70px 140px at 75% 55%, rgb(236 72 153 / 0.2) 0, transparent 100%)",
              "radial-gradient(ellipse 130px 100px at 92% 25%, rgb(236 72 153 / 0.2) 0, transparent 100%)",
              "radial-gradient(ellipse 160px 80px at 18% 88%, rgb(236 72 153 / 0.2) 0, transparent 100%)",
              "radial-gradient(ellipse 100px 120px at 48% 60%, rgb(236 72 153 / 0.2) 0, transparent 100%)",
              "radial-gradient(ellipse 140px 70px at 85% 85%, rgb(236 72 153 / 0.2) 0, transparent 100%)",
              "radial-gradient(ellipse 80px 160px at 5% 55%, rgb(236 72 153 / 0.2) 0, transparent 100%)",
              "radial-gradient(ellipse 110px 90px at 65% 90%, rgb(236 72 153 / 0.2) 0, transparent 100%)",
            ].join(","),
          }}
        />
        <div className="relative mx-auto flex h-full w-full max-w-5xl flex-col items-center justify-center px-4 text-center">
          <span className="flex gap-1 items-center text-xs font-bold uppercase tracking-wider text-yellow-900">
            Lagos, NG
          </span>
          <h1 className="text-7xl font-semibold leading-14 text-rose-950">
            Come as Strangers,
            <br /> Leave as friends
          </h1>
          <Link
            href="#events"
            className="mt-8 flex items-center gap-4 rounded-full border-6 border-amber-800/80 bg-pink-600 px-8 py-3 font-bold text-amber-50"
          >
            See events{" "}
            <ArrowRight className="animate-arrow-nudge" aria-hidden />
          </Link>
        </div>
        {/* biome-ignore lint/a11y/noSvgWithoutTitle: decorative wave divider */}
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -bottom-px h-24 w-full sm:h-32 md:h-40"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
        >
          <path
            fill="currentColor"
            className="text-green-100"
            d="M0 96 C 180 160, 360 40, 540 80 S 900 160, 1080 96 S 1320 40, 1440 80 L 1440 160 L 0 160 Z"
          />
        </svg>
      </div>
      <Suspense
        fallback={
          <section aria-hidden className="w-full bg-green-100 py-10 sm:py-14">
            <div className="mx-auto h-64 w-full max-w-5xl px-4" />
          </section>
        }
      >
        <EventsPolaroid />
      </Suspense>
    </>
  );
}
