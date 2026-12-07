import Image from "next/image";
import { toEventItem } from "@/lib/events";
import { getPublishedEvents } from "@/lib/events-data";

const ROTATIONS = [
  "-rotate-3",
  "rotate-2",
  "-rotate-2",
  "rotate-3",
  "-rotate-1",
  "rotate-2",
  "-rotate-3",
  "rotate-1",
] as const;

function Peg() {
  return (
    <div
      aria-hidden
      className="relative z-10 h-7 w-3.5 rounded-xs bg-linear-to-b from-amber-200 via-amber-400 to-amber-700 shadow-[0_1px_2px_rgba(0,0,0,0.35)] sm:h-8 sm:w-4"
    >
      <div className="absolute inset-x-0.5 top-1/2 h-px -translate-y-1/2 bg-amber-900/70" />
      <div className="absolute inset-x-0.5 top-1.5 h-px bg-amber-900/40" />
      <div className="absolute inset-x-0.5 bottom-1.5 h-px bg-amber-900/40" />
    </div>
  );
}

export async function EventsPolaroid() {
  const events = (await getPublishedEvents()).map(toEventItem);

  return (
    <section
      id="events"
      className="w-full bg-green-100 py-10 sm:py-14"
      aria-labelledby="events-polaroid-heading"
    >
      <div className="mx-auto mb-8 w-full max-w-5xl px-4 sm:mb-10">
        <p className="font-space-mono text-xs uppercase tracking-widest text-zinc-400">
          Upcoming
        </p>
        <h2
          id="events-polaroid-heading"
          className="text-3xl font-semibold tracking-tight text-rose-900 sm:text-4xl md:text-5xl"
        >
          Events on the line
        </h2>
        <p className="mt-2 max-w-xl text-sm text-zinc-400 sm:text-base">
          Scroll sideways to flip through what&apos;s hanging next.
        </p>
      </div>

      <section
        aria-label="Events, horizontally scrollable"
        className="relative w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth pb-6 [-webkit-overflow-scrolling:touch]"
      >
        <div className="relative min-w-max px-6 pt-14 sm:px-10 sm:pt-16">
          <svg
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-10 h-10 w-full sm:top-12 sm:h-12"
            viewBox="0 0 1200 48"
            preserveAspectRatio="none"
          >
            <title>Clothesline</title>
            <path
              d="M0 24 C 75 8, 150 40, 225 24 S 375 8, 450 24 S 600 40, 675 24 S 825 8, 900 24 S 1050 40, 1125 24 S 1200 24, 1200 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="text-zinc-600"
            />
            <path
              d="M0 24 C 75 8, 150 40, 225 24 S 375 8, 450 24 S 600 40, 675 24 S 825 8, 900 24 S 1050 40, 1125 24 S 1200 24, 1200 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="3 6"
              strokeLinecap="round"
              className="text-zinc-500/60"
            />
          </svg>

          <ul className="relative flex list-none flex-row items-start gap-5 sm:gap-8 md:gap-10 lg:gap-12">
            {events.map((event, index) => (
              <li key={event.id} className="snap-center">
                <div
                  className={`flex flex-col items-center ${ROTATIONS[index % ROTATIONS.length]}`}
                >
                  <Peg />
                  <div className="h-5 w-px bg-zinc-700/70 sm:h-6" />
                  <figure className="w-48 rounded-sm bg-white p-2 pb-3 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.45),0_8px_10px_-6px_rgba(0,0,0,0.35)] sm:w-44 md:w-52 lg:w-56">
                    <div className="aspect-square overflow-hidden bg-zinc-200">
                      <Image
                        src={event.image}
                        alt={event.title}
                        width={400}
                        height={400}
                        loading="lazy"
                        unoptimized
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 px-1 text-center">
                      <p className="font-space-mono text-[10px] uppercase tracking-widest text-zinc-500 sm:text-xs">
                        {event.date}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-zinc-900 sm:text-base">
                        {event.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-zinc-500 sm:text-xs">
                        {event.location}
                      </p>
                    </figcaption>
                  </figure>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto mt-4 w-full max-w-5xl px-4">
        <p
          aria-hidden
          className="font-space-mono text-[10px] uppercase tracking-widest text-zinc-500 sm:text-xs"
        >
          ← scroll / drag →
        </p>
      </div>
    </section>
  );
}
