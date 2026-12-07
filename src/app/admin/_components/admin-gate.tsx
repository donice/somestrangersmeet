import { isAdmin } from "@/lib/admin-auth";
import { connection } from "next/server";
import { AdminDashboard } from "./admin-dashboard";
import { LoginForm } from "./login-form";

export async function AdminGate() {
  // Keep the auth check out of the prerendered shell — it must run per request.
  await connection();
  if (!(await isAdmin())) {
    return (
      <div className="mt-8">
        <LoginForm />
      </div>
    );
  }
  return <AdminDashboard />;
}
