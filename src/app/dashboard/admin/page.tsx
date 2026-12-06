import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/auth";
import { getAllCatalogItemsAdmin } from "@/lib/catalog-items";
import AdminWorkspace from "@/components/admin/AdminWorkspace";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard — DevAssets",
  description:
    "Role-protected DevAssets administration console for managing AI Prompts and Learning Guides.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminDashboardPage() {
  const session = await getServerSession();

  if (!session?.user) {
    redirect("/login");
  }

  const userRole = (session.user as { role?: string }).role;
  if (userRole !== "admin") {
    redirect("/dashboard");
  }

  const initialItems = await getAllCatalogItemsAdmin();

  return (
    <AdminWorkspace
      initialItems={initialItems}
      adminUser={{
        name: session.user.name || "Administrator",
        email: session.user.email,
      }}
    />
  );
}
