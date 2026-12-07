export type EventRecord = {
  id: string;
  name: string;
  description: string | null;
  location: string;
  startsAt: string;
  endsAt: string | null;
  url: string | null;
  imageUrl: string | null;
  published: boolean;
};

export type EventItem = {
  id: string;
  title: string;
  description: string | null;
  date: string;
  location: string;
  image: string;
  url: string | null;
  startsAt: string;
  endsAt: string | null;
};

const LAGOS_TZ = "Africa/Lagos";
const LAGOS_UTC_OFFSET = "+01:00";

export function formatEventDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const day = new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    timeZone: LAGOS_TZ,
  }).format(date);
  const time = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: LAGOS_TZ,
  }).format(date);
  return `${day} · ${time}`;
}

/** "2026-12-11T17:00" (Lagos local time) → ISO string, or null if invalid. */
export function datetimeLocalToIso(value: string): string | null {
  const trimmed = value.trim();
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(trimmed)) return null;
  const normalized = trimmed.length === 16 ? `${trimmed}:00` : trimmed;
  const date = new Date(`${normalized}${LAGOS_UTC_OFFSET}`);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

/** ISO string → "2026-12-11T17:00" in Lagos local time. */
export function isoToDatetimeLocal(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: LAGOS_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`;
}

export function fallbackEventImage(id: string): string {
  return `https://picsum.photos/seed/${id}/400/300`;
}

export function toEventItem(record: EventRecord): EventItem {
  return {
    id: record.id,
    title: record.name,
    description: record.description,
    date: formatEventDate(record.startsAt),
    location: record.location,
    image: record.imageUrl ?? fallbackEventImage(record.id),
    url: record.url,
    startsAt: record.startsAt,
    endsAt: record.endsAt,
  };
}

/** The event counts as over once its end time (or start time, if unset) has passed. */
export function isEventPast(
  item: Pick<EventItem, "startsAt" | "endsAt">,
  now = new Date(),
): boolean {
  const cutoff = new Date(item.endsAt ?? item.startsAt).getTime();
  if (Number.isNaN(cutoff)) return false;
  return now.getTime() >= cutoff;
}

/** Used when Supabase is unreachable or unconfigured. */
export const seedEvents: EventRecord[] = [
  {
    id: "seed-1",
    name: "Tarkwa Bay Sunset",
    description: "Golden hour by the water — bring a blanket.",
    location: "Tarkwa Bay, Lagos",
    startsAt: "2026-12-11T17:00:00+01:00",
    endsAt: null,
    url: null,
    imageUrl: "https://picsum.photos/seed/tarkwa/400/400",
    published: true,
  },
  {
    id: "seed-2",
    name: "Strangers Brunch",
    description: "Pastries, coffee, and names you will not forget.",
    location: "Victoria Island",
    startsAt: "2026-12-18T11:00:00+01:00",
    endsAt: null,
    url: null,
    imageUrl: "https://picsum.photos/seed/brunch/400/400",
    published: true,
  },
  {
    id: "seed-3",
    name: "Beach Volleyball",
    description: "Casual games, no experience needed.",
    location: "Elegushi Beach",
    startsAt: "2026-12-24T16:00:00+01:00",
    endsAt: null,
    url: null,
    imageUrl: "https://picsum.photos/seed/volley/400/400",
    published: true,
  },
  {
    id: "seed-4",
    name: "NYE Bonfire",
    description: "Ring in the new year around the fire.",
    location: "Tarkwa Bay, Lagos",
    startsAt: "2026-12-31T20:00:00+01:00",
    endsAt: null,
    url: null,
    imageUrl: "https://picsum.photos/seed/bonfire/400/400",
    published: true,
  },
  {
    id: "seed-5",
    name: "First Meetup 2027",
    description: "First hangout of the year — everyone is welcome.",
    location: "Lekki Phase 1",
    startsAt: "2027-01-04T17:00:00+01:00",
    endsAt: null,
    url: null,
    imageUrl: "https://picsum.photos/seed/meetup/400/400",
    published: true,
  },
  {
    id: "seed-6",
    name: "Photo Walk",
    description: "Wander the city and shoot what catches your eye.",
    location: "Onikan Heritage",
    startsAt: "2027-01-10T10:00:00+01:00",
    endsAt: null,
    url: null,
    imageUrl: "https://picsum.photos/seed/photowalk/400/400",
    published: true,
  },
  {
    id: "seed-7",
    name: "Sunrise Yoga",
    description: "Start the day slow, together.",
    location: "Ikoyi Shoreline",
    startsAt: "2027-01-17T06:30:00+01:00",
    endsAt: null,
    url: null,
    imageUrl: "https://picsum.photos/seed/yoga/400/400",
    published: true,
  },
  {
    id: "seed-8",
    name: "Open Mic Night",
    description: "Sing, recite, or just cheer people on.",
    location: "Yaba Creative Hub",
    startsAt: "2027-01-24T19:00:00+01:00",
    endsAt: null,
    url: null,
    imageUrl: "https://picsum.photos/seed/openmic/400/400",
    published: true,
  },
];
