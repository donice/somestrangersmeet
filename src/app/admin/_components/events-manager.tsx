"use client";

import Image from "next/image";
import { useActionState, useEffect, useState } from "react";
import {
  type EventRecord,
  fallbackEventImage,
  formatEventDate,
  isoToDatetimeLocal,
} from "@/lib/events";
import {
  type ActionState,
  createEvent,
  deleteEvent,
  updateEvent,
} from "../_actions";

type EventFormProps = {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  initial?: EventRecord;
  submitLabel: string;
  onSuccess: () => void;
  onCancel: () => void;
};

function Field({
  htmlFor,
  label,
  children,
  hint,
}: {
  htmlFor: string;
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-semibold text-zinc-800"
      >
        {label}
      </label>
      {children}
      {hint && <p className="mt-1 text-xs text-zinc-500">{hint}</p>}
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-base outline-none focus:ring-2 focus:ring-pink-500";

function EventForm({
  action,
  initial,
  submitLabel,
  onSuccess,
  onCancel,
}: EventFormProps) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    action,
    { error: null },
  );

  useEffect(() => {
    if (state.ok) onSuccess();
  }, [state, onSuccess]);

  return (
    <form
      action={formAction}
      className="space-y-4 rounded-xl border-2 border-pink-100 bg-zinc-50 p-4"
    >
      {initial && <input type="hidden" name="id" value={initial.id} />}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field htmlFor="event-name" label="Name">
          <input
            id="event-name"
            name="name"
            type="text"
            required
            maxLength={120}
            defaultValue={initial?.name ?? ""}
            placeholder="Strangers Brunch"
            className={inputClass}
          />
        </Field>
        <Field htmlFor="event-location" label="Location">
          <input
            id="event-location"
            name="location"
            type="text"
            required
            maxLength={200}
            defaultValue={initial?.location ?? ""}
            placeholder="Victoria Island, Lagos"
            className={inputClass}
          />
        </Field>
        <Field htmlFor="event-starts" label="Starts" hint="Lagos time (WAT)">
          <input
            id="event-starts"
            name="startsAt"
            type="datetime-local"
            required
            defaultValue={initial ? isoToDatetimeLocal(initial.startsAt) : ""}
            className={inputClass}
          />
        </Field>
        <Field
          htmlFor="event-ends"
          label="Ends (optional)"
          hint="Lagos time (WAT)"
        >
          <input
            id="event-ends"
            name="endsAt"
            type="datetime-local"
            defaultValue={
              initial?.endsAt ? isoToDatetimeLocal(initial.endsAt) : ""
            }
            className={inputClass}
          />
        </Field>
        <Field
          htmlFor="event-url"
          label="Link (optional)"
          hint="Tickets or details page"
        >
          <input
            id="event-url"
            name="url"
            type="url"
            defaultValue={initial?.url ?? ""}
            placeholder="https://…"
            className={inputClass}
          />
        </Field>
        <Field
          htmlFor="event-image"
          label="Image"
          hint={
            initial?.imageUrl
              ? "Leave empty to keep the current image. Max 5MB."
              : "JPG, PNG or WebP. Max 5MB."
          }
        >
          {initial?.imageUrl && (
            <Image
              src={initial.imageUrl}
              alt=""
              width={48}
              height={48}
              unoptimized
              className="mb-2 h-12 w-12 rounded-lg object-cover"
            />
          )}
          <input
            id="event-image"
            name="image"
            type="file"
            accept="image/*"
            className="block w-full text-sm text-zinc-600 file:mr-3 file:rounded-full file:border-0 file:bg-pink-100 file:px-4 file:py-1.5 file:text-sm file:font-semibold file:text-pink-700"
          />
        </Field>
      </div>

      <Field htmlFor="event-description" label="Description (optional)">
        <textarea
          id="event-description"
          name="description"
          rows={3}
          maxLength={2000}
          defaultValue={initial?.description ?? ""}
          placeholder="What should strangers know before showing up?"
          className={inputClass}
        />
      </Field>

      <label className="flex items-center gap-2 text-sm font-medium text-zinc-700">
        <input
          type="checkbox"
          name="published"
          defaultChecked={initial?.published ?? true}
          className="h-4 w-4 rounded border-zinc-300 text-pink-600 focus:ring-pink-500"
        />
        Published — visible on the site
      </label>

      {state.error && (
        <p role="alert" className="text-sm font-medium text-red-600">
          {state.error}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-pink-600 px-5 py-2 text-sm font-bold text-amber-50 disabled:opacity-60"
        >
          {pending ? "Saving…" : submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border-zinc-300 bg-white px-5 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

function DeleteButton({ id, name }: { id: string; name: string }) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    deleteEvent,
    { error: null },
  );

  return (
    <div className="flex flex-col items-end gap-1">
      <form action={formAction}>
        <input type="hidden" name="id" value={id} />
        <button
          type="submit"
          disabled={pending}
          onClick={(event) => {
            if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) {
              event.preventDefault();
            }
          }}
          className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-60"
        >
          {pending ? "…" : "Delete"}
        </button>
      </form>
      {state.error && (
        <p role="alert" className="max-w-40 text-right text-xs text-red-600">
          {state.error}
        </p>
      )}
    </div>
  );
}

export function EventsManager({ events }: { events: EventRecord[] }) {
  const [creating, setCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <button
          type="button"
          onClick={() => {
            setCreating((value) => !value);
            setEditingId(null);
          }}
          className="rounded-full bg-pink-600 px-5 py-2.5 text-sm font-bold text-amber-50"
        >
          {creating ? "Cancel" : "+ New event"}
        </button>
      </div>

      {creating && (
        <EventForm
          action={createEvent}
          submitLabel="Add event"
          onSuccess={() => setCreating(false)}
          onCancel={() => setCreating(false)}
        />
      )}

      <ul className="space-y-4">
        {events.map((event) => (
          <li
            key={event.id}
            className="rounded-xl border-2 border-pink-100 bg-white p-4 shadow-sm"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex min-w-0 gap-3">
                <Image
                  src={event.imageUrl ?? fallbackEventImage(event.id)}
                  alt=""
                  width={56}
                  height={56}
                  unoptimized
                  className="h-14 w-14 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-zinc-900">
                    {event.name}
                  </p>
                  <p className="text-sm text-zinc-500">
                    {formatEventDate(event.startsAt)} · {event.location}
                  </p>
                  <p className="mt-1.5">
                    {event.published ? (
                      <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-800">
                        Published
                      </span>
                    ) : (
                      <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-semibold text-zinc-600">
                        Draft
                      </span>
                    )}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId((id) => (id === event.id ? null : event.id));
                    setCreating(false);
                  }}
                  className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
                >
                  {editingId === event.id ? "Close" : "Edit"}
                </button>
                <DeleteButton id={event.id} name={event.name} />
              </div>
            </div>

            {editingId === event.id && (
              <div className="mt-4">
                <EventForm
                  action={updateEvent}
                  initial={event}
                  submitLabel="Save changes"
                  onSuccess={() => setEditingId(null)}
                  onCancel={() => setEditingId(null)}
                />
              </div>
            )}
          </li>
        ))}
        {events.length === 0 && (
          <li className="rounded-xl border border-dashed border-zinc-300 bg-white p-6 text-center text-sm text-zinc-500">
            No events yet — create the first one.
          </li>
        )}
      </ul>
    </div>
  );
}
