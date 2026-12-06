import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import DashboardClient from "./DashboardClient";

export const metadata: Metadata = {
  title: "User Dashboard — DevAssets",
  description:
    "Manage your purchased developer kits, license keys, prompt libraries, and 100% private browser utilities.",
};

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  const userRole = (session.user as { role?: string }).role;
  if (userRole === "admin") {
    redirect("/dashboard/admin");
  }

  return <DashboardClient />;
}
