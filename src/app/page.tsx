import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EventsPolaroid } from "./_components/events-polaroid";

export default function HomePage() {
  return (
    <>
      <div className="bg-yellow-500 py-40">
        <div className="mx-auto flex h-full w-full max-w-5xl flex-col items-center justify-center px-4 text-center">
          <span className="flex gap-1 items-center text-xs font-bold uppercase tracking-wider text-yellow-900">
            Lagos, NG
          </span>
          <h1 className="text-7xl font-semibold leading-14 text-rose-950">
            Come as Strangers,
            <br /> Leave a friends
          </h1>
          <Link
            href="#events"
            className="mt-8 flex items-center gap-4 rounded-full border-6 border-amber-800/80 bg-pink-600 px-8 py-3 font-bold text-amber-50"
          >
            See events{" "}
            <ArrowRight className="animate-arrow-nudge" aria-hidden />
          </Link>
        </div>
      </div>
      <EventsPolaroid />
    </>
  );
}
