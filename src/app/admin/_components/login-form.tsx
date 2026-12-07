"use client";

import { useActionState } from "react";
import { type ActionState, login } from "../_actions";

export function LoginForm() {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    login,
    { error: null },
  );

  return (
    <form
      action={formAction}
      className="mt-8 max-w-sm space-y-4 rounded-xl border-2 border-pink-200 bg-white p-6 shadow-sm"
    >
      <div>
        <label
          htmlFor="admin-password"
          className="mb-1.5 block text-sm font-semibold text-zinc-800"
        >
          Password
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-base outline-none focus:ring-2 focus:ring-pink-500"
        />
      </div>
      {state.error && (
        <p role="alert" className="text-sm font-medium text-red-600">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-pink-600 px-6 py-2.5 font-bold text-amber-50 disabled:opacity-60"
      >
        {pending ? "Checking…" : "Enter"}
      </button>
    </form>
  );
}
