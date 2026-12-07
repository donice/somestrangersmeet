import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminGate } from "./_components/admin-gate";

export const metadata: Metadata = {
  title: "Admin | Some Strangers",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16">
      <p className="font-space-mono text-xs uppercase tracking-widest text-zinc-500">
        Behind the scenes
      </p>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Admin
      </h1>
      <Suspense
        fallback={<p className="mt-8 text-sm text-zinc-500">Loading…</p>}
      >
        <AdminGate />
      </Suspense>
    </div>
  );
}
