"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  createSessionToken,
  isAdmin,
  verifyPassword,
} from "@/lib/admin-auth";
import { datetimeLocalToIso } from "@/lib/events";
import {
  removeEventImage,
  uploadEventImage,
  validateEventImage,
} from "@/lib/events-data";
import { getSupabase } from "@/lib/supabase";

export type ActionState = { error: string | null; ok?: boolean };

type EventInput = {
  name: string;
  description: string | null;
  location: string;
  startsAt: string;
  endsAt: string | null;
  url: string | null;
  published: boolean;
};

function text(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

async function requireAdmin(): Promise<string | null> {
  if (!(await isAdmin())) return "You are not logged in.";
  return null;
}

function revalidateEvents(): void {
  revalidatePath("/admin");
  revalidatePath("/events");
  revalidatePath("/");
}

async function parseEventForm(
  formData: FormData,
): Promise<{ input: EventInput; image: File | null } | { error: string }> {
  const name = text(formData, "name");
  if (!name || name.length > 120) {
    return { error: "Name is required (max 120 characters)." };
  }

  const location = text(formData, "location");
  if (!location || location.length > 200) {
    return { error: "Location is required (max 200 characters)." };
  }

  const startsAt = datetimeLocalToIso(text(formData, "startsAt"));
  if (!startsAt) return { error: "A valid start date and time is required." };

  const endsRaw = text(formData, "endsAt");
  const endsAt = endsRaw ? datetimeLocalToIso(endsRaw) : null;
  if (endsRaw && !endsAt) return { error: "The end time is invalid." };
  if (endsAt && endsAt < startsAt) {
    return { error: "The end time must be after the start time." };
  }

  const description = text(formData, "description") || null;
  if (description && description.length > 2000) {
    return { error: "Description is too long (max 2000 characters)." };
  }

  const url = text(formData, "url") || null;
  if (url) {
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:")
        throw new Error();
    } catch {
      return { error: "Link must be a full http(s) URL." };
    }
  }

  const imageField = formData.get("image");
  const image =
    imageField instanceof File && imageField.size > 0 ? imageField : null;
  if (image) {
    const imageError = validateEventImage(image);
    if (imageError) return { error: imageError };
  }

  return {
    input: {
      name,
      description,
      location,
      startsAt,
      endsAt,
      url,
      published: formData.get("published") === "on",
    },
    image,
  };
}

export async function login(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (!process.env.ADMIN_PASSWORD) {
    return { error: "ADMIN_PASSWORD is not set on the server." };
  }
  if (!verifyPassword(text(formData, "password"))) {
    return { error: "Incorrect password." };
  }

  const token = createSessionToken();
  if (!token) return { error: "ADMIN_PASSWORD is not set on the server." };

  (await cookies()).set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  redirect("/admin");
}

export async function logout(): Promise<void> {
  (await cookies()).delete(ADMIN_COOKIE);
  redirect("/admin");
}

export async function createEvent(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const authError = await requireAdmin();
  if (authError) return { error: authError };

  const parsed = await parseEventForm(formData);
  if ("error" in parsed) return parsed;

  const supabase = getSupabase();
  if (!supabase)
    return { error: "Supabase env vars are missing on the server." };

  let imageUrl: string | null = null;
  if (parsed.image) {
    try {
      imageUrl = await uploadEventImage(parsed.image);
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : "Image upload failed.",
      };
    }
  }

  const { error } = await supabase.from("events").insert({
    name: parsed.input.name,
    description: parsed.input.description,
    location: parsed.input.location,
    starts_at: parsed.input.startsAt,
    ends_at: parsed.input.endsAt,
    url: parsed.input.url,
    image_url: imageUrl,
    published: parsed.input.published,
  });

  if (error) {
    if (imageUrl) await removeEventImage(imageUrl);
    return { error: `Could not save event: ${error.message}` };
  }

  revalidateEvents();
  return { error: null, ok: true };
}

export async function updateEvent(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const authError = await requireAdmin();
  if (authError) return { error: authError };

  const id = text(formData, "id");
  if (!id) return { error: "Missing event id." };

  const parsed = await parseEventForm(formData);
  if ("error" in parsed) return parsed;

  const supabase = getSupabase();
  if (!supabase)
    return { error: "Supabase env vars are missing on the server." };

  const { data: existing, error: lookupError } = await supabase
    .from("events")
    .select("image_url")
    .eq("id", id)
    .maybeSingle();
  if (lookupError) {
    return { error: `Could not load event: ${lookupError.message}` };
  }

  let imageUrl = existing?.image_url ?? null;
  let uploadedUrl: string | null = null;
  if (parsed.image) {
    try {
      uploadedUrl = await uploadEventImage(parsed.image);
      imageUrl = uploadedUrl;
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : "Image upload failed.",
      };
    }
  }

  const { error } = await supabase
    .from("events")
    .update({
      name: parsed.input.name,
      description: parsed.input.description,
      location: parsed.input.location,
      starts_at: parsed.input.startsAt,
      ends_at: parsed.input.endsAt,
      url: parsed.input.url,
      image_url: imageUrl,
      published: parsed.input.published,
    })
    .eq("id", id);

  if (error) {
    if (uploadedUrl) await removeEventImage(uploadedUrl);
    return { error: `Could not update event: ${error.message}` };
  }

  if (
    uploadedUrl &&
    existing?.image_url &&
    existing.image_url !== uploadedUrl
  ) {
    await removeEventImage(existing.image_url);
  }

  revalidateEvents();
  return { error: null, ok: true };
}

export async function deleteEvent(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const authError = await requireAdmin();
  if (authError) return { error: authError };

  const id = text(formData, "id");
  if (!id) return { error: "Missing event id." };

  const supabase = getSupabase();
  if (!supabase)
    return { error: "Supabase env vars are missing on the server." };

  const { data: existing } = await supabase
    .from("events")
    .select("image_url")
    .eq("id", id)
    .maybeSingle();

  const { error } = await supabase.from("events").delete().eq("id", id);
  if (error) return { error: `Could not delete event: ${error.message}` };

  if (existing?.image_url) await removeEventImage(existing.image_url);

  revalidateEvents();
  return { error: null, ok: true };
}
