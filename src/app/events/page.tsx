import Image from "next/image";
import { getEvents } from "@/lib/events";

export default function EventsPage() {
  const events = getEvents();

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-16">
      <p className="font-space-mono text-xs uppercase tracking-widest text-zinc-500">
        Upcoming
      </p>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
        Events
      </h1>
      <p className="mt-2 max-w-xl text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
        Join a hangout — everyone&apos;s a stranger until they&apos;re not.
      </p>

      <ul className="mt-10 grid list-none grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <li
            key={event.id}
            className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="aspect-[4/3] overflow-hidden bg-zinc-200 dark:bg-zinc-800">
              <Image
                src={event.image}
                alt={event.title}
                width={400}
                height={300}
                loading="lazy"
                unoptimized
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4 sm:p-5">
              <p className="font-space-mono text-xs uppercase tracking-widest text-zinc-500">
                {event.date}
              </p>
              <h2 className="mt-1 text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                {event.title}
              </h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {event.location}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
