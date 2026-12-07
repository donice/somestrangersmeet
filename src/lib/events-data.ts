import { type EventRecord, seedEvents } from "./events";
import { getSupabase } from "./supabase";

type EventRow = {
  id: string;
  name: string;
  description: string | null;
  location: string;
  starts_at: string;
  ends_at: string | null;
  url: string | null;
  image_url: string | null;
  published: boolean;
};

const SELECT_COLUMNS =
  "id, name, description, location, starts_at, ends_at, url, image_url, published";

const IMAGE_BUCKET = "event-images";
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

function mapRow(row: EventRow): EventRecord {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    location: row.location,
    startsAt: row.starts_at,
    endsAt: row.ends_at,
    url: row.url,
    imageUrl: row.image_url,
    published: row.published,
  };
}

/** Published events for the public site; falls back to demo seeds if Supabase is unavailable. */
export async function getPublishedEvents(): Promise<EventRecord[]> {
  const supabase = getSupabase();
  if (!supabase) return seedEvents;

  const { data, error } = await supabase
    .from("events")
    .select(SELECT_COLUMNS)
    .eq("published", true)
    .order("starts_at", { ascending: true })
    .returns<EventRow[]>();

  if (error) {
    console.error("[events] failed to load published events:", error.message);
    return seedEvents;
  }
  return data.map(mapRow);
}

/** Every event (including drafts) for the admin. */
export async function getAllEvents(): Promise<{
  events: EventRecord[];
  error: string | null;
}> {
  const supabase = getSupabase();
  if (!supabase) {
    return {
      events: [],
      error: "Supabase env vars are missing on the server.",
    };
  }

  const { data, error } = await supabase
    .from("events")
    .select(SELECT_COLUMNS)
    .order("starts_at", { ascending: true })
    .returns<EventRow[]>();

  if (error) {
    return { events: [], error: `Could not load events: ${error.message}` };
  }
  return { events: data.map(mapRow), error: null };
}

export function validateEventImage(file: File): string | null {
  if (!file.type.startsWith("image/")) return "Image must be an image file.";
  if (file.size > MAX_IMAGE_BYTES) return "Image must be 5MB or smaller.";
  return null;
}

export async function uploadEventImage(file: File): Promise<string> {
  const supabase = getSupabase();
  if (!supabase) throw new Error("Supabase is not configured.");

  const extension =
    (file.name.split(".").pop() ?? "jpg")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "") || "jpg";
  const path = `${crypto.randomUUID()}.${extension}`;

  const { error } = await supabase.storage
    .from(IMAGE_BUCKET)
    .upload(path, file, {
      contentType: file.type,
      cacheControl: "31536000",
      upsert: false,
    });
  if (error) throw new Error(`Image upload failed: ${error.message}`);

  const { data } = supabase.storage.from(IMAGE_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

/** Best-effort cleanup of a previously uploaded image. */
export async function removeEventImage(url: string): Promise<void> {
  const supabase = getSupabase();
  if (!supabase) return;
  const marker = `/object/public/${IMAGE_BUCKET}/`;
  const index = url.indexOf(marker);
  if (index === -1) return;
  const path = url.slice(index + marker.length);
  if (!path) return;
  await supabase.storage.from(IMAGE_BUCKET).remove([path]);
}
