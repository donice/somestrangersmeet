import { getAllEvents } from "@/lib/events-data";
import { logout } from "../_actions";
import { EventsManager } from "./events-manager";

export async function AdminDashboard() {
  const { events, error } = await getAllEvents();

  return (
    <div className="mt-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-zinc-600">
          {events.length} {events.length === 1 ? "event" : "events"}
        </p>
        <form action={logout}>
          <button
            type="submit"
            className="rounded-full border border-zinc-300 px-4 py-1.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-100"
          >
            Log out
          </button>
        </form>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900"
        >
          {error}
        </p>
      )}

      <EventsManager events={events} />
    </div>
  );
}
