import Image from "next/image";
import { Suspense } from "react";
import { type EventItem, isEventPast, toEventItem } from "@/lib/events";
import { getPublishedEvents } from "@/lib/events-data";

function EventsGridSkeleton() {
  return (
    <ul
      aria-hidden
      className="mt-10 grid list-none grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {["skeleton-1", "skeleton-2", "skeleton-3"].map((id) => (
        <li
          key={id}
          className="animate-pulse overflow-hidden border-2 border-pink-200 bg-white shadow-sm"
        >
          <div className="aspect-4/3 bg-zinc-200 dark:bg-zinc-800" />
          <div className="space-y-2 p-4 sm:p-5">
            <div className="h-3 w-16 rounded bg-zinc-200" />
            <div className="h-5 w-2/3 rounded bg-zinc-200" />
            <div className="h-4 w-1/2 rounded bg-zinc-200" />
          </div>
        </li>
      ))}
    </ul>
  );
}

async function EventsGrid() {
  const events = (await getPublishedEvents()).map(toEventItem);

  if (events.length === 0) {
    return (
      <p className="mt-10 rounded-xl border border-dashed border-pink-300 bg-white/60 px-6 py-10 text-center text-sm text-zinc-600">
        No events on the line yet — check back soon.
      </p>
    );
  }

  return (
    <ul className="mt-10 grid list-none grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </ul>
  );
}

function EventCard({ event }: { event: EventItem }) {
  const past = isEventPast(event);
  return (
    <li className="flex flex-col overflow-hidden hover:shadow-md">
      <div className="rounded-3xl aspect-5/4 overflow-hidden bg-zinc-200 dark:bg-zinc-800">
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
      <div className="flex flex-1 flex-col justify-center items-center p-4 sm:p-5">

        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-pink-900">
          {event.title}
        </h2>
        <p className="font-space-mono text-xs uppercase tracking-widest text-zinc-500">
          {event.date}
        </p>
        {/* <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          {event.location}
        </p> */}
        {event.description && (
          <p className="mt-2 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
            {event.description}
          </p>
        )}
        {event.url && (
          <a
            href={event.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 mx-auto inline-flex items-center justify-center self-start rounded-full bg-pink-600 px-5 py-2 text-sm font-bold text-amber-50 transition-colors hover:bg-pink-700"
          >
            {past ? "See Recap" : "Get ticket"}
          </a>
        )}
      </div>
    </li>
  );
}

export default function EventsPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-16 bg-pink-100">
      <p className="font-space-mono text-xs uppercase tracking-widest text-zinc-500">
        Upcoming
      </p>
      <h1 className="text-brown-500 font-semibold tracking-tight text-5xl">
        Events
      </h1>
      <p className="mt-2 max-w-xl text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
        Join a hangout — everyone&apos;s a stranger until they&apos;re not.
      </p>

      <Suspense fallback={<EventsGridSkeleton />}>
        <EventsGrid />
      </Suspense>
    </div>
  );
}
