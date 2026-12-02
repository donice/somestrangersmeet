import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EventsPolaroid } from "./_components/events-polaroid";

export default function HomePage() {
  return (
    <>
      <div className="relative overflow-hidden bg-yellow-500 py-40">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: [
              "radial-gradient(circle at 12% 18%, rgb(250 204 21 / 0.2) 0 14px, transparent 15px)",
              "radial-gradient(ellipse 10px 18px at 28% 72%, rgb(250 204 21 / 0.2) 0, transparent 100%)",
              "radial-gradient(circle at 41% 34%, rgb(250 204 21 / 0.2) 0 8px, transparent 9px)",
              "radial-gradient(ellipse 20px 12px at 58% 12%, rgb(250 204 21 / 0.2) 0, transparent 100%)",
              "radial-gradient(circle at 72% 58%, rgb(250 204 21 / 0.2) 0 18px, transparent 19px)",
              "radial-gradient(circle at 88% 22%, rgb(250 204 21 / 0.2) 0 10px, transparent 11px)",
              "radial-gradient(ellipse 14px 10px at 16% 48%, rgb(250 204 21 / 0.2) 0, transparent 100%)",
              "radial-gradient(circle at 52% 86%, rgb(250 204 21 / 0.2) 0 12px, transparent 13px)",
              "radial-gradient(ellipse 12px 20px at 94% 78%, rgb(250 204 21 / 0.2) 0, transparent 100%)",
              "radial-gradient(circle at 34% 8%, rgb(250 204 21 / 0.2) 0 6px, transparent 7px)",
              "radial-gradient(circle at 64% 40%, transparent 0 10px, rgb(250 204 21 / 0.2) 11px 12px, transparent 13px)",
              "radial-gradient(ellipse 18px 8px at 8% 90%, rgb(250 204 21 / 0.2) 0, transparent 100%)",
              "radial-gradient(circle at 96% 48%, transparent 0 8px, rgb(250 204 21 / 0.2) 9px 10px, transparent 11px)",
              "radial-gradient(ellipse 9px 14px at 46% 62%, rgb(250 204 21 / 0.2) 0, transparent 100%)",
            ].join(","),
          }}
        />
        <div className="relative mx-auto flex h-full w-full max-w-5xl flex-col items-center justify-center px-4 text-center">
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
